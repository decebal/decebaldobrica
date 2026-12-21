//! One pass over the feed. Every AllSource read happens before anything is
//! sent, so a read error sends nothing.

use std::io::Write;

use anyhow::{anyhow, Result};
use chrono::{DateTime, SecondsFormat, Utc};
use serde_json::{json, Value};

use crate::email::{self, Mailer};
use crate::feed::Item;
use crate::ledger::{Ledger, Platform, ISSUE_CREATED, ISSUE_SENT, SOCIAL_POSTED};
use crate::social::{Outcome, Social};
use crate::store::EventStore;
use crate::subscribers;

#[derive(Debug, Clone, PartialEq)]
pub enum Mode {
    DryRun,
    Real,
    /// Re-attempt the platforms whose latest outcome for this slug failed.
    RetrySocial(String),
}

#[derive(Debug)]
pub enum RunError {
    /// Nothing was sent, or what was sent is recorded; the next run is safe.
    Safe(anyhow::Error),
    /// Something went out and its record did not land. The next run would
    /// repeat it, so the caller pauses the bot.
    Unrecorded(anyhow::Error),
}

impl std::fmt::Display for RunError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            RunError::Safe(e) => write!(f, "{e:#}"),
            RunError::Unrecorded(e) => write!(f, "sent but not recorded: {e:#}"),
        }
    }
}

impl From<anyhow::Error> for RunError {
    fn from(e: anyhow::Error) -> Self {
        RunError::Safe(e)
    }
}

#[derive(Debug, Default, PartialEq)]
pub struct Summary {
    pub considered: usize,
    pub emailed: usize,
    pub social_attempts: usize,
}

pub struct Deps<'a> {
    pub store: &'a dyn EventStore,
    pub mailer: &'a dyn Mailer,
    pub social: &'a dyn Social,
    pub new_issue_id: &'a dyn Fn() -> String,
}

fn ts(at: DateTime<Utc>) -> String {
    at.to_rfc3339_opts(SecondsFormat::Millis, true)
}

fn created_payload(item: &Item, mail: &email::Email, now: DateTime<Utc>) -> Value {
    json!({
        "title": item.title,
        "subject": mail.subject,
        "preview_text": mail.preview,
        "content_html": mail.html,
        "content_text": mail.text,
        "tier": "all",
        "blog_post_slug": item.slug(),
        "scheduled_for": Value::Null,
        "status": "draft",
        "created_at": ts(now),
    })
}

fn social_payload(platform: Platform, o: &Outcome, now: DateTime<Utc>) -> Value {
    json!({
        "platform": platform.as_str(),
        "ok": o.ok,
        "url": o.url,
        "error": o.error,
        "posted_at": ts(now),
    })
}

/// `items` are the posts after the cutoff, oldest first.
pub fn run(
    items: &[Item],
    mode: &Mode,
    now: DateTime<Utc>,
    deps: &Deps,
    out: &mut dyn Write,
) -> Result<Summary, RunError> {
    let ledger = Ledger::load(deps.store)?;
    let recipients = subscribers::load_active(deps.store)?;
    let mut summary = Summary::default();
    let _ = writeln!(
        out,
        "{} post(s) after cutoff, {} active subscriber(s)",
        items.len(),
        recipients.len()
    );

    for item in items {
        let slug = item.slug();
        if let Mode::RetrySocial(target) = mode {
            if target != slug {
                continue;
            }
        }
        summary.considered += 1;
        let state = ledger.state(slug);
        // Also the link guard for the social posts, which reuse `item.link`.
        let mail = email::compose(item)?;

        let mut stream = state.stream.clone();
        let email_due = !state.sent && !matches!(mode, Mode::RetrySocial(_));
        if email_due {
            match mode {
                Mode::DryRun => {
                    let _ = writeln!(out, "{slug}: would email {} recipient(s)", recipients.len());
                }
                _ => {
                    let id = match &state.resumable_stream {
                        Some(s) => s.clone(),
                        None => {
                            let s = format!("issue:{}", (deps.new_issue_id)());
                            deps.store.append(
                                ISSUE_CREATED,
                                &s,
                                created_payload(item, &mail, now),
                            )?;
                            s
                        }
                    };
                    stream = Some(id.clone());
                    let (sent, failed) = send_all(deps.mailer, &recipients, &mail);
                    let _ = writeln!(out, "{slug}: emailed {sent} ok, {failed} failed");
                    if sent > 0 {
                        deps.store
                            .append(
                                ISSUE_SENT,
                                &id,
                                json!({ "sent_at": ts(now), "recipients_count": sent }),
                            )
                            .map_err(|e| {
                                RunError::Unrecorded(e.context(format!(
                                    "{slug}: {sent} email(s) went out but issue.sent was not recorded"
                                )))
                            })?;
                        summary.emailed += 1;
                    }
                }
            }
        } else if !matches!(mode, Mode::RetrySocial(_)) {
            let _ = writeln!(out, "{slug}: already emailed");
        }

        for platform in Platform::ALL {
            let due = match (mode, state.social.get(&platform)) {
                (Mode::RetrySocial(_), Some(false)) => true,
                (Mode::RetrySocial(_), _) => false,
                (_, recorded) => recorded.is_none(),
            };
            let p = platform.as_str();
            if !due {
                let _ = writeln!(out, "{slug}: {p} already recorded");
                continue;
            }
            if *mode == Mode::DryRun {
                let _ = writeln!(out, "{slug}: would post to {p}");
                continue;
            }
            let Some(stream) = &stream else {
                return Err(RunError::Safe(anyhow!(
                    "{slug}: no issue stream to record {p} on"
                )));
            };
            summary.social_attempts += 1;
            let outcome = deps.social.post(platform, item);
            let _ = writeln!(
                out,
                "{slug}: {p} {}",
                if outcome.ok {
                    outcome.url.clone().unwrap_or_else(|| "ok".into())
                } else {
                    format!("failed: {}", outcome.error.clone().unwrap_or_default())
                }
            );
            let recorded = deps.store.append(
                SOCIAL_POSTED,
                stream,
                social_payload(platform, &outcome, now),
            );
            if let Err(e) = recorded {
                let e = e.context(format!("{slug}: {p} outcome was not recorded"));
                return Err(if outcome.ok {
                    RunError::Unrecorded(e)
                } else {
                    RunError::Safe(e)
                });
            }
        }
    }

    if let Mode::RetrySocial(target) = mode {
        if summary.considered == 0 {
            return Err(RunError::Safe(anyhow!(
                "{target} is not a post after the cutoff"
            )));
        }
    }
    Ok(summary)
}

fn send_all(
    mailer: &dyn Mailer,
    recipients: &[subscribers::Subscriber],
    mail: &email::Email,
) -> (usize, usize) {
    let mut sent = 0;
    let mut failed = 0;
    for r in recipients {
        match mailer.send(&r.email, mail) {
            Ok(()) => sent += 1,
            Err(e) => {
                failed += 1;
                eprintln!("send failed: {e:#}");
            }
        }
    }
    (sent, failed)
}

/// `run --test-recipient`: one email to one address; no AllSource, no social.
pub fn test_send(item: &Item, to: &str, mailer: &dyn Mailer) -> Result<()> {
    let mail = email::compose(item)?;
    mailer.send(to, &mail)
}
