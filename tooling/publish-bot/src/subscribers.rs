//! Port of `foldSubscriber` / `getAllSubscribers` /
//! `getActiveSubscribers('all')` in packages/newsletter/src/index.ts. Only the
//! fields that decide who gets mail are folded.

use std::collections::BTreeMap;

use anyhow::Result;
use serde_json::Value;

use crate::store::{Event, EventStore};

pub const LIFECYCLE_TYPES: [&str; 7] = [
    "subscriber.subscribed",
    "subscriber.confirmation_requested",
    "subscriber.confirmed",
    "subscriber.unsubscribed",
    "subscriber.bounced",
    "subscriber.tier_changed",
    "subscriber.engagement_updated",
];

const STREAM_PREFIX: &str = "subscriber:";

#[derive(Debug, Clone, PartialEq)]
pub struct Subscriber {
    pub email: String,
    pub status: String,
}

fn str_field<'a>(payload: &'a Value, key: &str) -> Option<&'a str> {
    payload
        .get(key)
        .and_then(Value::as_str)
        .filter(|s| !s.is_empty())
}

/// Fold one `subscriber:<email>` stream, events in append order. `None` when
/// the stream has no `subscriber.subscribed` seed.
pub fn fold(email: &str, events: &[Event]) -> Option<Subscriber> {
    let mut seeded = false;
    let mut sub = Subscriber {
        email: email.to_string(),
        status: "pending".into(),
    };
    for ev in events {
        match ev.event_type.as_str() {
            "subscriber.subscribed" => {
                seeded = true;
                sub.email = str_field(&ev.payload, "email").unwrap_or(email).to_string();
                sub.status = str_field(&ev.payload, "status")
                    .unwrap_or("pending")
                    .to_string();
            }
            "subscriber.confirmed" => sub.status = "active".into(),
            "subscriber.unsubscribed" => sub.status = "unsubscribed".into(),
            "subscriber.bounced" => sub.status = "bounced".into(),
            _ => {}
        }
    }
    seeded.then_some(sub)
}

/// Group lifecycle events by stream and fold each one. Events were fetched per
/// type, so each stream is re-sorted by timestamp (stable, as the TS sort).
pub fn fold_all(events: Vec<Event>) -> Vec<Subscriber> {
    let mut by_stream: BTreeMap<String, Vec<Event>> = BTreeMap::new();
    for ev in events {
        if ev.entity_id.starts_with(STREAM_PREFIX) {
            by_stream.entry(ev.entity_id.clone()).or_default().push(ev);
        }
    }
    by_stream
        .into_iter()
        .filter_map(|(stream, mut evs)| {
            evs.sort_by(|a, b| a.timestamp.cmp(&b.timestamp));
            fold(&stream[STREAM_PREFIX.len()..], &evs)
        })
        .collect()
}

pub fn active(subs: Vec<Subscriber>) -> Vec<Subscriber> {
    subs.into_iter().filter(|s| s.status == "active").collect()
}

pub fn load_active(store: &dyn EventStore) -> Result<Vec<Subscriber>> {
    let mut all = Vec::new();
    for t in LIFECYCLE_TYPES {
        all.extend(store.by_type(t)?);
    }
    Ok(active(fold_all(all)))
}
