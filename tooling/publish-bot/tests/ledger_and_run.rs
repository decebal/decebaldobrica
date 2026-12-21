use std::cell::RefCell;
use std::collections::BTreeMap;

use anyhow::{anyhow, Result};
use chrono::{TimeZone, Utc};
use publish_bot::email::{Email, Mailer};
use publish_bot::feed::{parse, Item};
use publish_bot::ledger::{Ledger, Platform};
use publish_bot::run::{run, Deps, Mode, RunError};
use publish_bot::social::{Outcome, Social};
use publish_bot::store::{page_events, Event, EventStore};
use publish_bot::subscribers::{active, fold, fold_all, load_active};
use serde_json::{json, Value};

const FIXTURE: &str = include_str!("fixtures/rss.xml");

fn ev(event_type: &str, entity_id: &str, payload: Value, ts: &str) -> Event {
    Event {
        id: format!("{entity_id}-{event_type}-{ts}"),
        event_type: event_type.into(),
        entity_id: entity_id.into(),
        payload,
        metadata: Value::Null,
        timestamp: ts.into(),
    }
}

fn bot(mut e: Event) -> Event {
    e.metadata = json!({ "source": "publish-bot", "schema_version": 1 });
    e
}

/// In-memory AllSource. `fail_reads` makes every read error;
/// `fail_append_type` makes appends of that event type error.
#[derive(Default)]
struct FakeStore {
    events: RefCell<Vec<Event>>,
    fail_reads: bool,
    fail_append_type: Option<&'static str>,
}

impl FakeStore {
    fn with(events: Vec<Event>) -> Self {
        FakeStore {
            events: RefCell::new(events),
            ..Default::default()
        }
    }
    fn of_type(&self, t: &str) -> Vec<Event> {
        self.events
            .borrow()
            .iter()
            .filter(|e| e.event_type == t)
            .cloned()
            .collect()
    }
}

impl EventStore for FakeStore {
    fn by_type(&self, event_type: &str) -> Result<Vec<Event>> {
        if self.fail_reads {
            return Err(anyhow!("gateway 502"));
        }
        Ok(self.of_type(event_type))
    }
    fn append(&self, event_type: &str, entity_id: &str, payload: Value) -> Result<()> {
        if self.fail_append_type == Some(event_type) {
            return Err(anyhow!("gateway 503"));
        }
        let n = self.events.borrow().len();
        let mut e = bot(ev(
            event_type,
            entity_id,
            payload,
            &format!("2026-12-21T10:00:{n:02}Z"),
        ));
        e.id = format!("new-{n}");
        self.events.borrow_mut().push(e);
        Ok(())
    }
}

#[derive(Default)]
struct FakeMailer {
    sent: RefCell<Vec<(String, String)>>,
    fail: bool,
}

impl Mailer for FakeMailer {
    fn send(&self, to: &str, email: &Email) -> Result<()> {
        if self.fail {
            return Err(anyhow!("resend 500"));
        }
        self.sent
            .borrow_mut()
            .push((to.into(), email.subject.clone()));
        Ok(())
    }
}

#[derive(Default)]
struct FakeSocial {
    calls: RefCell<Vec<(Platform, String)>>,
    x_fails: bool,
}

impl Social for FakeSocial {
    fn post(&self, p: Platform, item: &Item) -> Outcome {
        self.calls.borrow_mut().push((p, item.slug().to_string()));
        if p == Platform::X && self.x_fails {
            return Outcome::failed("not configured");
        }
        Outcome {
            ok: true,
            url: Some(format!("https://example.test/{}", p.as_str())),
            error: None,
        }
    }
}

fn subscriber_events() -> Vec<Event> {
    vec![
        ev(
            "subscriber.subscribed",
            "subscriber:a@x.test",
            json!({"email":"a@x.test","status":"pending"}),
            "2026-01-01T00:00:00Z",
        ),
        ev(
            "subscriber.confirmed",
            "subscriber:a@x.test",
            json!({}),
            "2026-01-02T00:00:00Z",
        ),
        ev(
            "subscriber.subscribed",
            "subscriber:b@x.test",
            json!({"email":"b@x.test","status":"pending"}),
            "2026-01-01T00:00:00Z",
        ),
        ev(
            "subscriber.subscribed",
            "subscriber:c@x.test",
            json!({"email":"c@x.test"}),
            "2026-01-01T00:00:00Z",
        ),
        ev(
            "subscriber.confirmed",
            "subscriber:c@x.test",
            json!({}),
            "2026-01-02T00:00:00Z",
        ),
        ev(
            "subscriber.unsubscribed",
            "subscriber:c@x.test",
            json!({}),
            "2026-02-01T00:00:00Z",
        ),
    ]
}

fn new_post() -> Item {
    parse(FIXTURE).unwrap().remove(0)
}

const SLUG: &str = "2026-12-19-why-i-still-read-ai-generated-code";

fn now() -> chrono::DateTime<Utc> {
    Utc.with_ymd_and_hms(2026, 12, 21, 10, 0, 0).unwrap()
}

fn go(
    store: &FakeStore,
    mailer: &FakeMailer,
    social: &FakeSocial,
    mode: Mode,
) -> Result<String, RunError> {
    let id = || "11111111-2222-4333-8444-555555555555".to_string();
    let deps = Deps {
        store,
        mailer,
        social,
        new_issue_id: &id,
    };
    let mut out = Vec::new();
    run(&[new_post()], &mode, now(), &deps, &mut out)?;
    Ok(String::from_utf8(out).unwrap())
}

// ---- subscriber fold ----

#[test]
fn fold_matches_lifecycle() {
    let subs = fold_all(subscriber_events());
    let by: BTreeMap<_, _> = subs
        .iter()
        .map(|s| (s.email.as_str(), s.status.as_str()))
        .collect();
    assert_eq!(by["a@x.test"], "active");
    assert_eq!(by["b@x.test"], "pending");
    assert_eq!(by["c@x.test"], "unsubscribed");
    let act: Vec<_> = active(subs).into_iter().map(|s| s.email).collect();
    assert_eq!(act, ["a@x.test"]);
}

#[test]
fn fold_needs_seed_and_sorts_per_type_reads_by_timestamp() {
    let confirmed_only = [ev(
        "subscriber.confirmed",
        "subscriber:z@x.test",
        json!({}),
        "2026-01-02T00:00:00Z",
    )];
    assert_eq!(fold("z@x.test", &confirmed_only), None);

    // Queried per type, the unsubscribe can arrive before the confirm.
    let shuffled = vec![
        ev(
            "subscriber.unsubscribed",
            "subscriber:d@x.test",
            json!({}),
            "2026-03-01T00:00:00Z",
        ),
        ev(
            "subscriber.subscribed",
            "subscriber:d@x.test",
            json!({"email":"d@x.test"}),
            "2026-01-01T00:00:00Z",
        ),
        ev(
            "subscriber.confirmed",
            "subscriber:d@x.test",
            json!({}),
            "2026-01-02T00:00:00Z",
        ),
        ev(
            "subscriber.subscribed",
            "contact:d@x.test",
            json!({"email":"d@x.test","status":"active"}),
            "2026-01-01T00:00:00Z",
        ),
    ];
    let subs = fold_all(shuffled);
    assert_eq!(subs.len(), 1, "non-subscriber streams ignored");
    assert_eq!(subs[0].status, "unsubscribed");
}

#[test]
fn load_active_reads_every_lifecycle_type() {
    let store = FakeStore::with(subscriber_events());
    assert_eq!(load_active(&store).unwrap().len(), 1);
}

#[test]
fn page_envelopes() {
    let e = json!({"id":"1","event_type":"issue.sent","entity_id":"issue:1","payload":{},"timestamp":"t"});
    assert_eq!(page_events(json!([e.clone()])).unwrap().len(), 1);
    assert_eq!(
        page_events(json!({"events":[e.clone()],"count":1}))
            .unwrap()
            .len(),
        1
    );
    assert_eq!(page_events(json!({"data":[e]})).unwrap().len(), 1);
    assert!(page_events(json!({"error":"nope"})).is_err());
}

// ---- dedupe ----

#[test]
fn sent_needs_created_for_slug_and_sent_on_same_stream() {
    let created = [
        ev(
            "issue.created",
            "issue:a",
            json!({"blog_post_slug": SLUG}),
            "1",
        ),
        ev(
            "issue.created",
            "issue:b",
            json!({"blog_post_slug": "other"}),
            "1",
        ),
    ];
    let sent_elsewhere = [ev("issue.sent", "issue:b", json!({}), "2")];
    assert!(!Ledger::build(&created, &sent_elsewhere, &[]).was_sent(SLUG));
    let sent_here = [ev("issue.sent", "issue:a", json!({}), "2")];
    assert!(Ledger::build(&created, &sent_here, &[]).was_sent(SLUG));
    assert!(!Ledger::build(&[], &sent_here, &[]).was_sent(SLUG));
}

#[test]
fn already_sent_slug_is_not_emailed_again() {
    let mut events = subscriber_events();
    events.push(ev(
        "issue.created",
        "issue:old",
        json!({"blog_post_slug": SLUG}),
        "2026-12-20T00:00:00Z",
    ));
    events.push(ev(
        "issue.sent",
        "issue:old",
        json!({"recipients_count": 1}),
        "2026-12-20T00:01:00Z",
    ));
    for p in ["linkedin", "x"] {
        events.push(ev(
            "issue.social_posted",
            "issue:old",
            json!({"platform": p, "ok": true}),
            "2026-12-20T00:02:00Z",
        ));
    }
    let store = FakeStore::with(events);
    let (mailer, social) = (FakeMailer::default(), FakeSocial::default());
    let out = go(&store, &mailer, &social, Mode::Real).unwrap();
    assert!(mailer.sent.borrow().is_empty());
    assert!(social.calls.borrow().is_empty());
    assert!(out.contains("already emailed"));
    assert_eq!(store.of_type("issue.created").len(), 1);
}

#[test]
fn read_error_sends_nothing() {
    let store = FakeStore {
        fail_reads: true,
        ..FakeStore::with(subscriber_events())
    };
    let (mailer, social) = (FakeMailer::default(), FakeSocial::default());
    let err = go(&store, &mailer, &social, Mode::Real).unwrap_err();
    assert!(matches!(err, RunError::Safe(_)));
    assert!(mailer.sent.borrow().is_empty());
    assert!(social.calls.borrow().is_empty());
    assert!(
        store.events.borrow().len() == subscriber_events().len(),
        "nothing written"
    );
}

// ---- end-to-end over fakes ----

#[test]
fn real_run_records_created_sent_and_social_then_second_run_is_a_noop() {
    let store = FakeStore::with(subscriber_events());
    let (mailer, social) = (
        FakeMailer::default(),
        FakeSocial {
            x_fails: true,
            ..Default::default()
        },
    );
    go(&store, &mailer, &social, Mode::Real).unwrap();

    assert_eq!(
        *mailer.sent.borrow(),
        [(
            "a@x.test".to_string(),
            format!("New Post: {}", new_post().title)
        )]
    );
    let created = store.of_type("issue.created");
    assert_eq!(created.len(), 1);
    let stream = "issue:11111111-2222-4333-8444-555555555555";
    assert_eq!(created[0].entity_id, stream);
    let p = &created[0].payload;
    assert_eq!(p["subject"], format!("New Post: {}", new_post().title));
    assert_eq!(p["tier"], "all");
    assert_eq!(p["blog_post_slug"], SLUG);
    assert_eq!(p["status"], "draft");
    assert_eq!(p["scheduled_for"], Value::Null);
    for k in [
        "title",
        "preview_text",
        "content_html",
        "content_text",
        "created_at",
    ] {
        assert!(p[k].is_string(), "{k}");
    }
    let sent = store.of_type("issue.sent");
    assert_eq!(sent.len(), 1);
    assert_eq!(sent[0].entity_id, stream);
    assert_eq!(sent[0].payload["recipients_count"], 1);

    let social_events = store.of_type("issue.social_posted");
    assert_eq!(social_events.len(), 2);
    let x = social_events
        .iter()
        .find(|e| e.payload["platform"] == "x")
        .unwrap();
    assert_eq!(x.payload["ok"], false);
    assert_eq!(x.payload["error"], "not configured");
    assert_eq!(x.payload["url"], Value::Null);
    assert!(x.payload["posted_at"].is_string());
    let li = social_events
        .iter()
        .find(|e| e.payload["platform"] == "linkedin")
        .unwrap();
    assert_eq!(li.payload["ok"], true);
    assert_eq!(li.entity_id, stream);

    // Next hour: nothing sent, nothing posted, the failed X post not retried.
    let (mailer2, social2) = (FakeMailer::default(), FakeSocial::default());
    go(&store, &mailer2, &social2, Mode::Real).unwrap();
    assert!(mailer2.sent.borrow().is_empty());
    assert!(social2.calls.borrow().is_empty());

    // Explicit retry re-attempts only X.
    let social3 = FakeSocial::default();
    go(
        &store,
        &FakeMailer::default(),
        &social3,
        Mode::RetrySocial(SLUG.into()),
    )
    .unwrap();
    assert_eq!(*social3.calls.borrow(), [(Platform::X, SLUG.to_string())]);
    let social4 = FakeSocial::default();
    go(
        &store,
        &FakeMailer::default(),
        &social4,
        Mode::RetrySocial(SLUG.into()),
    )
    .unwrap();
    assert!(social4.calls.borrow().is_empty(), "X now recorded ok");
}

#[test]
fn dry_run_writes_nothing_and_counts_recipients() {
    let store = FakeStore::with(subscriber_events());
    let (mailer, social) = (FakeMailer::default(), FakeSocial::default());
    let out = go(&store, &mailer, &social, Mode::DryRun).unwrap();
    assert!(
        out.contains(&format!("{SLUG}: would email 1 recipient(s)")),
        "{out}"
    );
    assert!(out.contains("would post to linkedin"));
    assert!(out.contains("would post to x"));
    assert!(!out.contains("a@x.test"), "never print addresses");
    assert!(mailer.sent.borrow().is_empty());
    assert!(social.calls.borrow().is_empty());
    assert_eq!(store.events.borrow().len(), subscriber_events().len());
}

#[test]
fn no_subscribers_reuses_the_unsent_issue_next_run() {
    let store = FakeStore::default();
    let (mailer, social) = (FakeMailer::default(), FakeSocial::default());
    go(&store, &mailer, &social, Mode::Real).unwrap();
    assert_eq!(store.of_type("issue.created").len(), 1);
    assert!(
        store.of_type("issue.sent").is_empty(),
        "sent==0 records no issue.sent"
    );

    store.events.borrow_mut().extend(subscriber_events());
    let mailer2 = FakeMailer::default();
    let social2 = FakeSocial::default();
    go(&store, &mailer2, &social2, Mode::Real).unwrap();
    assert_eq!(store.of_type("issue.created").len(), 1, "stream reused");
    assert_eq!(mailer2.sent.borrow().len(), 1);
    assert!(social2.calls.borrow().is_empty(), "social already recorded");
    assert_eq!(
        store.of_type("issue.sent")[0].entity_id,
        store.of_type("issue.created")[0].entity_id
    );
}

#[test]
fn failed_issue_sent_record_is_unrecorded_error() {
    let store = FakeStore {
        fail_append_type: Some("issue.sent"),
        ..FakeStore::with(subscriber_events())
    };
    let (mailer, social) = (FakeMailer::default(), FakeSocial::default());
    let err = go(&store, &mailer, &social, Mode::Real).unwrap_err();
    assert!(matches!(err, RunError::Unrecorded(_)));
    assert!(social.calls.borrow().is_empty(), "stop before social");
}

#[test]
fn all_sends_failing_records_no_issue_sent() {
    let store = FakeStore::with(subscriber_events());
    let mailer = FakeMailer {
        fail: true,
        ..Default::default()
    };
    go(&store, &mailer, &FakeSocial::default(), Mode::Real).unwrap();
    assert!(store.of_type("issue.sent").is_empty());
}
