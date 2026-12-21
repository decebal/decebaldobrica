# publish-bot

Announces each new post on decebaldobrica.com: one email to every active
newsletter subscriber, a LinkedIn share and an X thread. Every outcome is
recorded in AllSource. It runs on this Mac under launchd, once an hour, and
reads the live feed at https://decebaldobrica.com/rss.xml. It replaces the Fly
app `decebal-newsletter-cron`.

## What one run does

1. Takes a file lock in the state directory. If another run holds it, exits.
2. Exits if the bot is paused (see [Pause](#pause-and-resume)).
3. Reads the cutoff. On the very first real run there is none: the run stores
   its own start time as the cutoff and sends nothing. Every post already live
   at go-live is baseline and is never announced.
4. Fetches the feed and keeps posts with `pubDate` after the cutoff and not in
   the future, oldest first. The slug is the last path segment of the link.
5. Reads `issue.created`, `issue.sent`, `issue.social_posted` and the subscriber
   lifecycle events from AllSource. Any read error stops the run before
   anything is sent, with a non-zero exit.
6. For each post not yet emailed (no `issue.created` for its slug with an
   `issue.sent` on the same stream, as `wasIssueSentForSlug` decides):
   appends `issue.created` on a new `issue:<uuid>` stream, emails every active
   subscriber through Resend, and appends `issue.sent` if at least one email
   went out. With no active subscribers the issue stays unsent and the next run
   reuses the same stream.
7. Posts to LinkedIn and X once per post and appends one `issue.social_posted`
   per platform (`platform`, `ok`, `url`, `error`, `posted_at`). A failed or
   unconfigured platform is recorded and not retried, except by
   `run --retry-social <slug>`.

Every link in an email must be under `https://decebaldobrica.com`; otherwise the
send is refused. The email is built from the feed's title and description only.

If an email or a successful social post goes out and its AllSource record fails,
the next run would repeat it. The bot then writes the pause file with the
reason and exits with code 2. Record the outcome by hand, then resume.

## Secrets

Read from the login keychain, one generic password per secret, service
`publish-bot.<NAME>`. An environment variable of the same name overrides the
keychain. The bot never prints a secret.

```bash
security add-generic-password -U -a "$USER" -s publish-bot.RESEND_API_KEY      -w
security add-generic-password -U -a "$USER" -s publish-bot.EMAIL_FROM          -w
security add-generic-password -U -a "$USER" -s publish-bot.ALLSOURCE_API_URL   -w   # https://allsource-query.fly.dev
security add-generic-password -U -a "$USER" -s publish-bot.ALLSOURCE_API_KEY   -w
security add-generic-password -U -a "$USER" -s publish-bot.ALLSOURCE_TENANT_ID -w

# Optional. A missing pair records that platform as {ok:false, error:"not configured"}.
security add-generic-password -U -a "$USER" -s publish-bot.LINKEDIN_ACCESS_TOKEN -w
security add-generic-password -U -a "$USER" -s publish-bot.LINKEDIN_PERSON_URN   -w
security add-generic-password -U -a "$USER" -s publish-bot.TWITTER_API_KEY       -w
security add-generic-password -U -a "$USER" -s publish-bot.TWITTER_API_SECRET    -w
security add-generic-password -U -a "$USER" -s publish-bot.TWITTER_ACCESS_TOKEN  -w
security add-generic-password -U -a "$USER" -s publish-bot.TWITTER_ACCESS_SECRET -w
```

`-w` last with no value prompts for the secret, so it stays out of shell
history. The first launchd run may raise a keychain prompt for
`/usr/bin/security`; choose "Always Allow".

LinkedIn access tokens expire after 60 days. A post made with an expired token
is recorded as `ok:false` with LinkedIn's message.

## Dry run

```bash
cd tooling/publish-bot
cargo run -p publish-bot -- run --dry-run
```

Fetches the live feed and reads AllSource, then prints which posts would go,
how many recipients each would reach (a count, never addresses) and which
platforms would be posted to. Sends nothing and writes nothing to AllSource. It
runs even while paused. Without a cutoff yet it previews against "now", so it
normally lists nothing.

## Test send

```bash
cargo run -p publish-bot -- run --test-recipient you@example.com [--slug <slug>]
```

Sends one email, for `--slug` or the newest post in the feed, to that address
only. No AllSource reads or writes, no social posts. Needs `RESEND_API_KEY` and
`EMAIL_FROM` only.

## Install

```bash
cargo install --path tooling/publish-bot
publish-bot install
```

`install` writes `~/Library/LaunchAgents/com.decebaldobrica.publish-bot.plist`
from [`launchd/com.decebaldobrica.publish-bot.plist`](launchd/com.decebaldobrica.publish-bot.plist)
(every 3600 s, not at load) and bootstraps it into the `gui/<uid>` domain. It
refuses to install a binary from a cargo `target/` directory. `publish-bot
uninstall` boots it out and removes the plist. Re-run `cargo install` after
changing the code; the agent runs the installed binary.

To set the go-live cutoff explicitly instead of letting the first run pick it:

```bash
echo 2026-12-21T12:00:00Z > "$HOME/Library/Application Support/publish-bot/cutoff"
```

`PUBLISH_CUTOFF` (RFC3339) in the environment overrides the file.

## Logs

`~/Library/Logs/publish-bot.log`, stdout and stderr together. Each run starts
with a `publish-bot <timestamp>` line and ends with `done: …` or `error: …`.

```bash
tail -n 50 ~/Library/Logs/publish-bot.log
launchctl print gui/$(id -u)/com.decebaldobrica.publish-bot | head -30
```

## Pause and resume

```bash
publish-bot pause "reason"   # writes the pause file; scheduled runs exit at once
publish-bot resume
```

State lives in `~/Library/Application Support/publish-bot/` (`cutoff`,
`paused`, `run.lock`); `PUBLISH_BOT_STATE_DIR` points it elsewhere.

## Tests

```bash
cargo test -p publish-bot
```

No network: feed parsing against a snapshot of the live feed, the cutoff, the
slug, the dedupe rule, the subscriber fold, the link guard, the run lock, the
OAuth 1.0a signature against X's reference vector, and whole runs against an
in-memory AllSource, mailer and social poster.
