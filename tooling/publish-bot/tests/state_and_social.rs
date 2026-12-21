use std::path::Path;

use chrono::{TimeZone, Utc};
use publish_bot::feed::parse;
use publish_bot::launchd::render;
use publish_bot::social::{linkedin_body, linkedin_text, oauth1_signature, x_thread};
use publish_bot::state::{parse_cutoff, try_lock, write_cutoff, StateDir};

const FIXTURE: &str = include_str!("fixtures/rss.xml");

#[test]
fn second_lock_holder_is_refused_until_release() {
    let dir = tempfile::tempdir().unwrap();
    let path = dir.path().join("nested/run.lock");
    let first = try_lock(&path).unwrap().expect("first run gets the lock");
    assert!(
        try_lock(&path).unwrap().is_none(),
        "overlapping run refused"
    );
    drop(first);
    assert!(try_lock(&path).unwrap().is_some(), "released on drop");
}

#[test]
fn cutoff_file_roundtrip_and_validation() {
    let dir = tempfile::tempdir().unwrap();
    let state = StateDir(dir.path().join("state"));
    let at = Utc.with_ymd_and_hms(2026, 12, 21, 12, 0, 0).unwrap();
    write_cutoff(&state, at).unwrap();
    let raw = std::fs::read_to_string(state.cutoff_file()).unwrap();
    assert_eq!(raw.trim(), "2026-12-21T12:00:00Z");
    assert_eq!(parse_cutoff(&raw).unwrap(), at);
    assert_eq!(parse_cutoff("2026-12-21T14:00:00+02:00").unwrap(), at);
    assert!(parse_cutoff("21 Dec 2026").is_err());
}

#[test]
fn pause_file_holds_reason() {
    let dir = tempfile::tempdir().unwrap();
    let state = StateDir(dir.path().to_path_buf());
    assert!(state.paused().is_none());
    state.pause("issue.sent not recorded").unwrap();
    assert_eq!(state.paused().unwrap().trim(), "issue.sent not recorded");
}

#[test]
fn oauth1_matches_twitter_reference_vector() {
    // The worked example from X's "Creating a signature" documentation.
    let sig = oauth1_signature(
        "POST",
        "https://api.twitter.com/1.1/statuses/update.json",
        &[
            (
                "status",
                "Hello Ladies + Gentlemen, a signed OAuth request!",
            ),
            ("include_entities", "true"),
            ("oauth_consumer_key", "xvz1evFS4wEEPTGEFPHBog"),
            ("oauth_nonce", "kYjzVBB8Y0ZFabxSWbWovY3uYSQ2pTgmZeNu2VS4cg"),
            ("oauth_signature_method", "HMAC-SHA1"),
            ("oauth_timestamp", "1318622958"),
            (
                "oauth_token",
                "370773112-GmHxMAgYyLbNEtIKZeRNFsMKPR9EyMZeS9weJAEb",
            ),
            ("oauth_version", "1.0"),
        ],
        "kAcSOqF21Fu85e7zjz7ZN2U4ZRhfV3WpwPAoE3Z7kBw",
        "LswwdoUaIvS8ltyTt5jkRh4J50vUPVVHtR2YPi5kE",
    );
    assert_eq!(sig, "hCtSmYh+iHYCEqBWrE7C7hYmtUk=");
}

#[test]
fn social_texts_follow_the_ts_generators() {
    let item = parse(FIXTURE).unwrap().remove(0);
    let li = linkedin_text(&item);
    assert!(li.starts_with(&format!(
        "🚀 New post: {}\n\n{}",
        item.title, item.description
    )));
    assert!(li.contains(&format!("Read the full article: {}", item.link)));
    assert!(li.contains("#ai-agents #rust #claude-code #codex #engineering"));
    assert!(li.ends_with("#SoftwareEngineering #WebDevelopment #TechBlog"));

    let body = linkedin_body("urn:li:person:abc", &item);
    let share = &body["specificContent"]["com.linkedin.ugc.ShareContent"];
    assert_eq!(body["author"], "urn:li:person:abc");
    assert_eq!(share["shareMediaCategory"], "ARTICLE");
    assert_eq!(share["media"][0]["originalUrl"], item.link.as_str());
    assert_eq!(
        body["visibility"]["com.linkedin.ugc.MemberNetworkVisibility"],
        "PUBLIC"
    );

    let thread = x_thread(&item);
    assert_eq!(thread.len(), 2, "short excerpt: opener + link tweet");
    assert!(thread[0].starts_with("🧵 New post: "));
    assert_eq!(
        thread[1],
        format!(
            "Read the full article:\n{}\n\n#ai-agents #rust #claude-code",
            item.link
        )
    );
}

#[test]
fn launchd_template_renders_paths() {
    let plist = render(
        Path::new("/Users/u/.cargo/bin/publish-bot"),
        Path::new("/Users/u"),
    );
    assert!(plist.contains("<string>/Users/u/.cargo/bin/publish-bot</string>"));
    assert!(plist.contains("<string>/Users/u/Library/Logs/publish-bot.log</string>"));
    assert!(plist.contains("<integer>3600</integer>"));
    assert!(!plist.contains("@BIN@") && !plist.contains("@HOME@"));
}
