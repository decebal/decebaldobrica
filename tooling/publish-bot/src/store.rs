//! AllSource over HTTP: the same `/api/v1/events/query` and `/api/v1/events`
//! calls the web app's `@allsourcedev/client` makes.

use anyhow::{anyhow, Context, Result};
use serde::Deserialize;
use serde_json::{json, Value};

const PAGE_SIZE: usize = 500;

#[derive(Debug, Clone, Deserialize, PartialEq)]
pub struct Event {
    #[serde(default)]
    pub id: String,
    pub event_type: String,
    pub entity_id: String,
    #[serde(default)]
    pub payload: Value,
    #[serde(default)]
    pub metadata: Value,
    #[serde(default)]
    pub timestamp: String,
}

pub trait EventStore {
    /// Every event of one type, all pages. An error means "unknown", never
    /// "none".
    fn by_type(&self, event_type: &str) -> Result<Vec<Event>>;
    fn append(&self, event_type: &str, entity_id: &str, payload: Value) -> Result<()>;
}

pub struct HttpStore {
    agent: ureq::Agent,
    base_url: String,
    api_key: String,
    tenant_id: String,
}

impl HttpStore {
    pub fn new(agent: ureq::Agent, base_url: &str, api_key: &str, tenant_id: &str) -> Self {
        Self {
            agent,
            base_url: base_url.trim_end_matches('/').to_string(),
            api_key: api_key.to_string(),
            tenant_id: tenant_id.to_string(),
        }
    }
}

/// The gateway has answered with a bare array, `{events}` and `{data}`.
pub fn page_events(body: Value) -> Result<Vec<Event>> {
    let list = match body {
        Value::Array(a) => a,
        Value::Object(mut o) => match o.remove("events").or_else(|| o.remove("data")) {
            Some(Value::Array(a)) => a,
            _ => return Err(anyhow!("query response has no events array")),
        },
        _ => return Err(anyhow!("query response is not JSON object or array")),
    };
    list.into_iter()
        .map(|v| serde_json::from_value(v).context("malformed event in query response"))
        .collect()
}

impl EventStore for HttpStore {
    fn by_type(&self, event_type: &str) -> Result<Vec<Event>> {
        let url = format!("{}/api/v1/events/query", self.base_url);
        let limit = PAGE_SIZE.to_string();
        let mut all = Vec::new();
        let mut offset = 0usize;
        loop {
            let off = offset.to_string();
            let mut resp = self
                .agent
                .get(&url)
                .header("X-API-Key", &self.api_key)
                // Without tenant_id Core answers an empty 200, indistinguishable
                // from "no events"; see rv2-allsource tenant_query.rs.
                .query("tenant_id", &self.tenant_id)
                .query("event_type", event_type)
                .query("limit", &limit)
                .query("offset", &off)
                .call()
                .with_context(|| format!("querying {event_type}"))?;
            if !resp.status().is_success() {
                return Err(anyhow!("querying {event_type}: HTTP {}", resp.status()));
            }
            let body: Value = resp
                .body_mut()
                .read_json()
                .with_context(|| format!("decoding {event_type} page"))?;
            let page = page_events(body)?;
            let n = page.len();
            all.extend(page);
            if n < PAGE_SIZE {
                return Ok(all);
            }
            offset += PAGE_SIZE;
        }
    }

    fn append(&self, event_type: &str, entity_id: &str, payload: Value) -> Result<()> {
        let body = json!({
            "event_type": event_type,
            "entity_id": entity_id,
            "payload": payload,
            "metadata": { "source": "publish-bot", "schema_version": 1 },
        });
        let resp = self
            .agent
            .post(format!("{}/api/v1/events", self.base_url))
            .header("X-API-Key", &self.api_key)
            .send_json(&body)
            .with_context(|| format!("appending {event_type} to {entity_id}"))?;
        if !resp.status().is_success() {
            return Err(anyhow!(
                "appending {event_type} to {entity_id}: HTTP {}",
                resp.status()
            ));
        }
        Ok(())
    }
}
