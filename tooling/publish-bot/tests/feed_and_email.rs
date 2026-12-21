use chrono::{TimeZone, Utc};
use publish_bot::email::{assert_site_link, compose, UNSUBSCRIBE_URL};
use publish_bot::feed::{after_cutoff, parse, slug};

const FIXTURE: &str = include_str!("fixtures/rss.xml");

#[test]
fn parses_live_feed_fixture() {
    let items = parse(FIXTURE).unwrap();
    assert_eq!(items.len(), 3);
    let first = &items[0];
    assert_eq!(
        first.title,
        "What I still want to be good at after a year with Claude Code and Codex"
    );
    assert!(first.description.starts_with("Two Rust tools"));
    assert_eq!(
        first.link,
        "https://decebaldobrica.com/blog/2026-12-19-why-i-still-read-ai-generated-code"
    );
    assert_eq!(first.guid, first.link);
    assert_eq!(
        first.pub_date,
        Utc.with_ymd_and_hms(2026, 12, 19, 22, 56, 0).unwrap()
    );
    assert_eq!(first.categories[0], "ai-agents");
    assert_eq!(first.categories.len(), 5);
    assert_eq!(
        items[1].title,
        "Rust & AI Weekly #24: test the lifetime you depend on"
    );
}

#[test]
fn bad_pub_date_fails_the_parse() {
    let xml = r#"<rss><channel><item><title>t</title><link>https://decebaldobrica.com/blog/a</link><pubDate>yesterday</pubDate></item></channel></rss>"#;
    assert!(parse(xml).is_err());
}

#[test]
fn slug_is_last_path_segment() {
    assert_eq!(
        slug("https://decebaldobrica.com/blog/2026-12-14-rust-ai-weekly-24"),
        "2026-12-14-rust-ai-weekly-24"
    );
    assert_eq!(slug("https://decebaldobrica.com/blog/post/"), "post");
    assert_eq!(
        slug("https://decebaldobrica.com/blog/post?utm=x#top"),
        "post"
    );
}

#[test]
fn cutoff_skips_baseline_and_future_posts() {
    let items = parse(FIXTURE).unwrap();
    let cutoff = Utc.with_ymd_and_hms(2026, 12, 14, 9, 0, 0).unwrap();
    let now = Utc.with_ymd_and_hms(2026, 12, 21, 0, 0, 0).unwrap();
    let due = after_cutoff(&items, cutoff, now);
    let slugs: Vec<_> = due.iter().map(|i| i.slug()).collect();
    // Equal to the cutoff is baseline, not new.
    assert_eq!(slugs, ["2026-12-19-why-i-still-read-ai-generated-code"]);

    let before_post = Utc.with_ymd_and_hms(2026, 12, 19, 0, 0, 0).unwrap();
    assert!(after_cutoff(
        &items,
        Utc.with_ymd_and_hms(2026, 1, 1, 0, 0, 0).unwrap(),
        before_post
    )
    .iter()
    .all(|i| i.pub_date <= before_post));

    let all = after_cutoff(
        &items,
        Utc.with_ymd_and_hms(2026, 1, 1, 0, 0, 0).unwrap(),
        now,
    );
    assert!(
        all.windows(2).all(|w| w[0].pub_date <= w[1].pub_date),
        "oldest first"
    );
}

#[test]
fn link_guard_accepts_only_the_site() {
    assert!(assert_site_link("https://decebaldobrica.com/blog/x").is_ok());
    assert!(assert_site_link(UNSUBSCRIBE_URL).is_ok());
    for bad in [
        "http://localhost:3000/blog/x",
        "http://decebaldobrica.com/blog/x",
        "https://decebaldobrica.com.evil.example/blog/x",
        "https://127.0.0.1/blog/x",
    ] {
        assert!(assert_site_link(bad).is_err(), "{bad}");
    }
}

#[test]
fn compose_builds_from_feed_fields_and_refuses_foreign_links() {
    let mut item = parse(FIXTURE).unwrap().remove(1);
    let mail = compose(&item).unwrap();
    assert_eq!(
        mail.subject,
        "New Post: Rust & AI Weekly #24: test the lifetime you depend on"
    );
    assert!(mail.html.contains("Rust &amp; AI Weekly #24"));
    assert!(mail
        .html
        .contains(r#"href="https://decebaldobrica.com/blog/2026-12-14-rust-ai-weekly-24""#));
    assert!(mail.html.contains("Read the post"));
    assert!(mail.html.contains(UNSUBSCRIBE_URL));
    assert!(mail
        .text
        .contains("Read the post: https://decebaldobrica.com/blog/2026-12-14-rust-ai-weekly-24"));
    assert!(mail.text.contains(UNSUBSCRIBE_URL));

    item.link = "http://localhost:3000/blog/2026-12-14-rust-ai-weekly-24".into();
    assert!(compose(&item).is_err());
}

#[test]
fn compose_escapes_html_in_feed_text() {
    let mut item = parse(FIXTURE).unwrap().remove(0);
    item.title = "<script>alert(1)</script>".into();
    let mail = compose(&item).unwrap();
    assert!(!mail.html.contains("<script>"));
    assert!(mail.html.contains("&lt;script&gt;"));
}
