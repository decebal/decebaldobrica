//! What AllSource already says about each post: was it emailed, which issue
//! stream to continue, which social platforms have a recorded outcome.
//! The sent rule is `wasIssueSentForSlug` in packages/newsletter/src/index.ts.

use std::collections::{BTreeMap, BTreeSet};

use anyhow::Result;
use serde_json::Value;

use crate::store::{Event, EventStore};

pub const ISSUE_CREATED: &str = "issue.created";
pub const ISSUE_SENT: &str = "issue.sent";
pub const SOCIAL_POSTED: &str = "issue.social_posted";

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub enum Platform {
    LinkedIn,
    X,
}

impl Platform {
    pub const ALL: [Platform; 2] = [Platform::LinkedIn, Platform::X];

    pub fn as_str(self) -> &'static str {
        match self {
            Platform::LinkedIn => "linkedin",
            Platform::X => "x",
        }
    }

    fn parse(s: &str) -> Option<Self> {
        Self::ALL.into_iter().find(|p| p.as_str() == s)
    }
}

#[derive(Debug, Default, Clone, PartialEq)]
pub struct SlugState {
    /// An `issue:<uuid>` stream for this slug carries `issue.sent`.
    pub sent: bool,
    /// An unsent stream this bot created earlier, reused so a post that could
    /// not be mailed yet does not grow a new issue every hour.
    pub resumable_stream: Option<String>,
    /// The stream social outcomes go on: the sent one, else the resumable one.
    pub stream: Option<String>,
    /// Latest recorded outcome per platform, `true` = ok.
    pub social: BTreeMap<Platform, bool>,
}

#[derive(Debug, Default)]
pub struct Ledger {
    by_slug: BTreeMap<String, SlugState>,
}

fn slug_of(ev: &Event) -> Option<&str> {
    ev.payload
        .get("blog_post_slug")
        .and_then(Value::as_str)
        .filter(|s| !s.is_empty())
}

impl Ledger {
    pub fn build(created: &[Event], sent: &[Event], social: &[Event]) -> Self {
        let sent_streams: BTreeSet<&str> = sent.iter().map(|e| e.entity_id.as_str()).collect();
        let mut stream_slug: BTreeMap<&str, &str> = BTreeMap::new();
        let mut by_slug: BTreeMap<String, SlugState> = BTreeMap::new();

        for ev in created {
            let Some(slug) = slug_of(ev) else { continue };
            stream_slug.insert(&ev.entity_id, slug);
            let st = by_slug.entry(slug.to_string()).or_default();
            if sent_streams.contains(ev.entity_id.as_str()) {
                st.sent = true;
                st.stream = Some(ev.entity_id.clone());
            } else if ev.metadata.get("source").and_then(Value::as_str) == Some("publish-bot")
                && st.resumable_stream.is_none()
            {
                st.resumable_stream = Some(ev.entity_id.clone());
            }
        }
        for st in by_slug.values_mut() {
            if st.stream.is_none() {
                st.stream = st.resumable_stream.clone();
            }
        }

        let mut social_sorted: Vec<&Event> = social.iter().collect();
        social_sorted.sort_by(|a, b| a.timestamp.cmp(&b.timestamp));
        for ev in social_sorted {
            let Some(slug) = stream_slug.get(ev.entity_id.as_str()) else {
                continue;
            };
            let Some(platform) = ev
                .payload
                .get("platform")
                .and_then(Value::as_str)
                .and_then(Platform::parse)
            else {
                continue;
            };
            let ok = ev
                .payload
                .get("ok")
                .and_then(Value::as_bool)
                .unwrap_or(false);
            if let Some(st) = by_slug.get_mut(*slug) {
                st.social.insert(platform, ok);
            }
        }
        Ledger { by_slug }
    }

    pub fn load(store: &dyn EventStore) -> Result<Self> {
        let created = store.by_type(ISSUE_CREATED)?;
        let sent = store.by_type(ISSUE_SENT)?;
        let social = store.by_type(SOCIAL_POSTED)?;
        Ok(Self::build(&created, &sent, &social))
    }

    pub fn state(&self, slug: &str) -> SlugState {
        self.by_slug.get(slug).cloned().unwrap_or_default()
    }

    pub fn was_sent(&self, slug: &str) -> bool {
        self.by_slug.get(slug).is_some_and(|s| s.sent)
    }
}
