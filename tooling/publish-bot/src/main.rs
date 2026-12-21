use std::process::ExitCode;
use std::time::Duration;

use anyhow::{anyhow, Context, Result};
use chrono::{SecondsFormat, Utc};

use publish_bot::email::{Email, Mailer, Resend};
use publish_bot::feed::{self, Item};
use publish_bot::ledger::Platform;
use publish_bot::run::{self, Deps, Mode, RunError};
use publish_bot::social::{LinkedInCreds, Live, Outcome, Social, XCreds};
use publish_bot::state::{self, StateDir};
use publish_bot::store::HttpStore;
use publish_bot::{launchd, secrets};

const USAGE: &str = "usage:
  publish-bot run [--dry-run] [--retry-social <slug>]
  publish-bot run --test-recipient <addr> [--slug <slug>]
  publish-bot pause [reason] | resume
  publish-bot install | uninstall";

#[derive(Default)]
struct RunArgs {
    dry_run: bool,
    test_recipient: Option<String>,
    slug: Option<String>,
    retry_social: Option<String>,
}

fn parse_run(args: &[String]) -> Result<RunArgs> {
    let mut r = RunArgs::default();
    let mut it = args.iter();
    while let Some(a) = it.next() {
        let mut value = |flag: &str| {
            it.next()
                .cloned()
                .ok_or_else(|| anyhow!("{flag} needs a value"))
        };
        match a.as_str() {
            "--dry-run" => r.dry_run = true,
            "--test-recipient" => r.test_recipient = Some(value(a)?),
            "--slug" => r.slug = Some(value(a)?),
            "--retry-social" => r.retry_social = Some(value(a)?),
            other => return Err(anyhow!("unknown argument {other}\n{USAGE}")),
        }
    }
    if r.test_recipient.is_some() && (r.dry_run || r.retry_social.is_some()) {
        return Err(anyhow!("--test-recipient runs alone"));
    }
    if r.dry_run && r.retry_social.is_some() {
        return Err(anyhow!("--dry-run and --retry-social are separate runs"));
    }
    Ok(r)
}

fn agent() -> ureq::Agent {
    ureq::Agent::config_builder()
        .http_status_as_error(false)
        .timeout_global(Some(Duration::from_secs(30)))
        .build()
        .into()
}

/// Stands in for the mailer and the social poster on a dry run, so a logic
/// slip there fails loudly instead of sending.
struct Inert;

impl Mailer for Inert {
    fn send(&self, _to: &str, _email: &Email) -> Result<()> {
        Err(anyhow!("dry run: mailer must not be called"))
    }
}

impl Social for Inert {
    fn post(&self, _p: Platform, _i: &Item) -> Outcome {
        Outcome::failed("dry run: social must not be called")
    }
}

fn live_feed(agent: &ureq::Agent) -> Result<Vec<Item>> {
    feed::parse(&feed::fetch(agent)?)
}

fn resend(agent: &ureq::Agent) -> Result<Resend> {
    Ok(Resend {
        agent: agent.clone(),
        api_key: secrets::required("RESEND_API_KEY")?,
        from: secrets::required("EMAIL_FROM")?,
    })
}

fn cmd_run(args: RunArgs) -> Result<ExitCode> {
    let dir = StateDir::resolve()?;
    let Some(_lock) = state::try_lock(&dir.lock_file())? else {
        println!("another publish-bot run holds the lock; exiting");
        return Ok(ExitCode::SUCCESS);
    };
    let now = Utc::now();
    println!(
        "publish-bot {}",
        now.to_rfc3339_opts(SecondsFormat::Secs, true)
    );
    let agent = agent();

    if let Some(to) = &args.test_recipient {
        let items = live_feed(&agent)?;
        let item = match &args.slug {
            Some(s) => items.iter().find(|i| i.slug() == s),
            None => items.iter().max_by_key(|i| i.pub_date),
        }
        .ok_or_else(|| anyhow!("no matching post in the feed"))?;
        run::test_send(item, to, &resend(&agent)?)?;
        println!("test email for {} sent to the test recipient", item.slug());
        return Ok(ExitCode::SUCCESS);
    }

    let mode = match (&args.retry_social, args.dry_run) {
        (Some(slug), _) => Mode::RetrySocial(slug.clone()),
        (None, true) => Mode::DryRun,
        (None, false) => Mode::Real,
    };
    if mode != Mode::DryRun {
        if let Some(reason) = dir.paused() {
            println!("paused ({}): {}", dir.pause_file().display(), reason.trim());
            return Ok(ExitCode::SUCCESS);
        }
    }

    let cutoff = match (state::read_cutoff(&dir)?, &mode) {
        (Some(c), _) => c,
        (None, Mode::Real) => {
            state::write_cutoff(&dir, now)?;
            println!(
                "no cutoff yet: baseline set to {}; every post already live is skipped",
                now.to_rfc3339_opts(SecondsFormat::Secs, true)
            );
            return Ok(ExitCode::SUCCESS);
        }
        (None, Mode::DryRun) => {
            println!(
                "no cutoff yet: the first real run sets it to its start time; previewing with now"
            );
            now
        }
        (None, Mode::RetrySocial(_)) => return Err(anyhow!("no cutoff yet; nothing was posted")),
    };
    println!(
        "cutoff {}",
        cutoff.to_rfc3339_opts(SecondsFormat::Secs, true)
    );

    let items = feed::after_cutoff(&live_feed(&agent)?, cutoff, now);
    let store = HttpStore::new(
        agent.clone(),
        &secrets::required("ALLSOURCE_API_URL")?,
        &secrets::required("ALLSOURCE_API_KEY")?,
        &secrets::required("ALLSOURCE_TENANT_ID")?,
    );

    let (mailer, social): (Box<dyn Mailer>, Box<dyn Social>) = if mode == Mode::DryRun {
        (Box::new(Inert), Box::new(Inert))
    } else {
        let both = |a: &str, b: &str| Some((secrets::optional(a)?, secrets::optional(b)?));
        let linkedin = both("LINKEDIN_ACCESS_TOKEN", "LINKEDIN_PERSON_URN").map(
            |(access_token, person_urn)| LinkedInCreds {
                access_token,
                person_urn,
            },
        );
        let x = both("TWITTER_API_KEY", "TWITTER_API_SECRET").and_then(|(api_key, api_secret)| {
            let (access_token, access_secret) =
                both("TWITTER_ACCESS_TOKEN", "TWITTER_ACCESS_SECRET")?;
            Some(XCreds {
                api_key,
                api_secret,
                access_token,
                access_secret,
            })
        });
        (
            Box::new(resend(&agent)?),
            Box::new(Live {
                agent: agent.clone(),
                linkedin,
                x,
            }),
        )
    };

    let new_id = || uuid::Uuid::new_v4().to_string();
    let deps = Deps {
        store: &store,
        mailer: mailer.as_ref(),
        social: social.as_ref(),
        new_issue_id: &new_id,
    };
    match run::run(&items, &mode, now, &deps, &mut std::io::stdout()) {
        Ok(s) => {
            println!(
                "done: {} post(s) considered, {} emailed, {} social attempt(s)",
                s.considered, s.emailed, s.social_attempts
            );
            Ok(ExitCode::SUCCESS)
        }
        Err(e @ RunError::Unrecorded(_)) => {
            dir.pause(&format!("{e}"))?;
            eprintln!("error: {e}");
            eprintln!("paused: record the outcome in AllSource by hand, then `publish-bot resume`");
            Ok(ExitCode::from(2))
        }
        Err(e) => {
            eprintln!("error: {e}");
            Ok(ExitCode::FAILURE)
        }
    }
}

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let result = match args.first().map(String::as_str) {
        Some("run") => parse_run(&args[1..]).and_then(cmd_run),
        Some("pause") => StateDir::resolve().and_then(|d| {
            let reason = if args.len() > 1 {
                args[1..].join(" ")
            } else {
                "paused by hand".into()
            };
            d.pause(&reason)?;
            println!("paused: {}", d.pause_file().display());
            Ok(ExitCode::SUCCESS)
        }),
        Some("resume") => StateDir::resolve().and_then(|d| {
            match std::fs::remove_file(d.pause_file()) {
                Ok(()) => println!("resumed"),
                Err(e) if e.kind() == std::io::ErrorKind::NotFound => println!("was not paused"),
                Err(e) => return Err(e).context("removing the pause file"),
            }
            Ok(ExitCode::SUCCESS)
        }),
        Some("install") => launchd::install().map(|()| ExitCode::SUCCESS),
        Some("uninstall") => launchd::uninstall().map(|()| ExitCode::SUCCESS),
        _ => {
            eprintln!("{USAGE}");
            return ExitCode::from(64);
        }
    };
    result.unwrap_or_else(|e| {
        eprintln!("error: {e:#}");
        ExitCode::FAILURE
    })
}
