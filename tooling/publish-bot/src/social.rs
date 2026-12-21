//! LinkedIn and X, ported from packages/social/src/{linkedin,twitter,index}.ts:
//! same endpoints, same auth, same text generators.

use anyhow::{anyhow, Context, Result};
use base64::Engine;
use hmac::{Hmac, Mac};
use percent_encoding::{utf8_percent_encode, AsciiSet, NON_ALPHANUMERIC};
use serde_json::{json, Value};
use sha1::Sha1;

use crate::feed::Item;
use crate::ledger::Platform;

#[derive(Debug, Clone, PartialEq)]
pub struct Outcome {
    pub ok: bool,
    pub url: Option<String>,
    pub error: Option<String>,
}

impl Outcome {
    pub fn failed(error: impl Into<String>) -> Self {
        Outcome {
            ok: false,
            url: None,
            error: Some(error.into()),
        }
    }
}

pub trait Social {
    fn post(&self, platform: Platform, item: &Item) -> Outcome;
}

fn hashtag(tag: &str) -> String {
    format!("#{}", tag.split_whitespace().collect::<String>())
}

/// `generateLinkedInPost`.
pub fn linkedin_text(item: &Item) -> String {
    let tags: Vec<String> = item.categories.iter().map(|t| hashtag(t)).collect();
    format!(
        "🚀 New post: {}\n\n{}\n\nRead the full article: {}\n\n{}\n\n#SoftwareEngineering #WebDevelopment #TechBlog",
        item.title,
        item.description,
        item.link,
        tags.join(" ")
    )
}

/// `generateTwitterThread`, including its quirk that the excerpt chunks are
/// only kept when an overflow already split them.
pub fn x_thread(item: &Item) -> Vec<String> {
    let mut thread = vec![format!(
        "🧵 New post: {}\n\n{}",
        item.title, item.description
    )];
    let mut current = String::new();
    for sentence in item.description.split(". ") {
        if current.chars().count() + sentence.chars().count() > 250 {
            if !current.is_empty() {
                thread.push(current.trim().to_string());
            }
            current = format!("{sentence}. ");
        } else {
            current.push_str(sentence);
            current.push_str(". ");
        }
    }
    if !current.trim().is_empty() && thread.len() > 1 {
        thread.push(current.trim().to_string());
    }
    let tags = if item.categories.is_empty() {
        "#SoftwareEngineering #WebDev".to_string()
    } else {
        item.categories
            .iter()
            .take(3)
            .map(|t| hashtag(t))
            .collect::<Vec<_>>()
            .join(" ")
    };
    thread.push(format!("Read the full article:\n{}\n\n{}", item.link, tags));
    thread
}

/// `postToLinkedIn` with a link and no image: the ARTICLE share shape.
pub fn linkedin_body(person_urn: &str, item: &Item) -> Value {
    json!({
        "author": person_urn,
        "lifecycleState": "PUBLISHED",
        "specificContent": {
            "com.linkedin.ugc.ShareContent": {
                "shareCommentary": { "text": linkedin_text(item) },
                "shareMediaCategory": "ARTICLE",
                "media": [{
                    "status": "READY",
                    "originalUrl": item.link,
                    "title": { "text": item.title },
                    "description": { "text": item.description },
                }],
            }
        },
        "visibility": { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
    })
}

pub struct LinkedInCreds {
    pub access_token: String,
    pub person_urn: String,
}

pub struct XCreds {
    pub api_key: String,
    pub api_secret: String,
    pub access_token: String,
    pub access_secret: String,
}

pub struct Live {
    pub agent: ureq::Agent,
    pub linkedin: Option<LinkedInCreds>,
    pub x: Option<XCreds>,
}

impl Social for Live {
    fn post(&self, platform: Platform, item: &Item) -> Outcome {
        let result = match platform {
            Platform::LinkedIn => match &self.linkedin {
                None => return Outcome::failed("not configured"),
                Some(c) => post_linkedin(&self.agent, c, item),
            },
            Platform::X => match &self.x {
                None => return Outcome::failed("not configured"),
                Some(c) => post_x(&self.agent, c, item),
            },
        };
        result.unwrap_or_else(|e| Outcome::failed(format!("{e:#}")))
    }
}

fn read_json(resp: &mut ureq::http::Response<ureq::Body>) -> Value {
    resp.body_mut()
        .read_to_string()
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or(Value::Null)
}

fn post_linkedin(agent: &ureq::Agent, c: &LinkedInCreds, item: &Item) -> Result<Outcome> {
    let mut resp = agent
        .post("https://api.linkedin.com/v2/ugcPosts")
        .header("Authorization", &format!("Bearer {}", c.access_token))
        .header("X-Restli-Protocol-Version", "2.0.0")
        .send_json(linkedin_body(&c.person_urn, item))
        .context("calling LinkedIn")?;
    let status = resp.status();
    let data = read_json(&mut resp);
    if !status.is_success() {
        let msg = data
            .get("message")
            .and_then(Value::as_str)
            .unwrap_or("Failed to post to LinkedIn");
        return Ok(Outcome::failed(format!("HTTP {status}: {msg}")));
    }
    let id = data
        .get("id")
        .and_then(Value::as_str)
        .ok_or_else(|| anyhow!("LinkedIn answered {status} without an id"))?;
    Ok(Outcome {
        ok: true,
        url: Some(format!("https://www.linkedin.com/feed/update/{id}/")),
        error: None,
    })
}

const X_TWEETS: &str = "https://api.twitter.com/2/tweets";

fn post_x(agent: &ureq::Agent, c: &XCreds, item: &Item) -> Result<Outcome> {
    let mut first: Option<String> = None;
    let mut reply_to: Option<String> = None;
    let parts = x_thread(item);
    for (i, part) in parts.iter().enumerate() {
        let mut body = json!({ "text": part });
        if let Some(id) = &reply_to {
            body["reply"] = json!({ "in_reply_to_tweet_id": id });
        }
        let nonce = uuid::Uuid::new_v4().simple().to_string();
        let ts = chrono::Utc::now().timestamp().to_string();
        let auth = oauth1_header("POST", X_TWEETS, &[], c, &nonce, &ts);
        let mut resp = agent
            .post(X_TWEETS)
            .header("Authorization", &auth)
            .send_json(&body)
            .context("calling X")?;
        let status = resp.status();
        let data = read_json(&mut resp);
        let id = data
            .pointer("/data/id")
            .and_then(Value::as_str)
            .map(str::to_string);
        let Some(id) = id.filter(|_| status.is_success()) else {
            let detail = data
                .get("detail")
                .or_else(|| data.get("title"))
                .and_then(Value::as_str)
                .unwrap_or("no detail");
            return Ok(Outcome {
                ok: false,
                url: first.map(|f| tweet_url(&f)),
                error: Some(format!(
                    "HTTP {status} on part {} of {}: {detail}",
                    i + 1,
                    parts.len()
                )),
            });
        };
        first.get_or_insert_with(|| id.clone());
        reply_to = Some(id);
    }
    Ok(Outcome {
        ok: true,
        url: first.map(|f| tweet_url(&f)),
        error: None,
    })
}

fn tweet_url(id: &str) -> String {
    format!("https://twitter.com/user/status/{id}")
}

/// RFC 3986 unreserved characters stay; everything else is escaped.
const OAUTH: &AsciiSet = &NON_ALPHANUMERIC
    .remove(b'-')
    .remove(b'.')
    .remove(b'_')
    .remove(b'~');

fn enc(s: &str) -> String {
    utf8_percent_encode(s, OAUTH).to_string()
}

/// OAuth 1.0a HMAC-SHA1 signature. `extra` are query or form parameters; a
/// JSON body is not part of the signature base.
pub fn oauth1_signature(
    method: &str,
    url: &str,
    params: &[(&str, &str)],
    consumer_secret: &str,
    token_secret: &str,
) -> String {
    let mut pairs: Vec<(String, String)> = params.iter().map(|(k, v)| (enc(k), enc(v))).collect();
    pairs.sort();
    let param_str = pairs
        .iter()
        .map(|(k, v)| format!("{k}={v}"))
        .collect::<Vec<_>>()
        .join("&");
    let base = format!("{}&{}&{}", method, enc(url), enc(&param_str));
    let key = format!("{}&{}", enc(consumer_secret), enc(token_secret));
    let mut mac = Hmac::<Sha1>::new_from_slice(key.as_bytes()).expect("hmac takes any key length");
    mac.update(base.as_bytes());
    base64::engine::general_purpose::STANDARD.encode(mac.finalize().into_bytes())
}

pub fn oauth1_header(
    method: &str,
    url: &str,
    extra: &[(&str, &str)],
    c: &XCreds,
    nonce: &str,
    timestamp: &str,
) -> String {
    let oauth = [
        ("oauth_consumer_key", c.api_key.as_str()),
        ("oauth_nonce", nonce),
        ("oauth_signature_method", "HMAC-SHA1"),
        ("oauth_timestamp", timestamp),
        ("oauth_token", c.access_token.as_str()),
        ("oauth_version", "1.0"),
    ];
    let mut all: Vec<(&str, &str)> = oauth.to_vec();
    all.extend_from_slice(extra);
    let sig = oauth1_signature(method, url, &all, &c.api_secret, &c.access_secret);
    let mut fields: Vec<String> = oauth
        .iter()
        .map(|(k, v)| format!("{}=\"{}\"", enc(k), enc(v)))
        .collect();
    fields.push(format!("oauth_signature=\"{}\"", enc(&sig)));
    fields.sort();
    format!("OAuth {}", fields.join(", "))
}
