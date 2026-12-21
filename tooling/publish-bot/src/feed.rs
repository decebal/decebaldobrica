//! The live RSS feed is the only source of what a post says; the bot never
//! reads the repo's MDX, so what goes out is what the site already serves.

use anyhow::{anyhow, Context, Result};
use chrono::{DateTime, Utc};

pub const FEED_URL: &str = "https://decebaldobrica.com/rss.xml";

#[derive(Debug, Clone, PartialEq)]
pub struct Item {
    pub title: String,
    pub description: String,
    pub link: String,
    pub guid: String,
    pub pub_date: DateTime<Utc>,
    pub categories: Vec<String>,
}

impl Item {
    pub fn slug(&self) -> &str {
        slug(&self.link)
    }
}

/// Last non-empty path segment of a post link.
pub fn slug(link: &str) -> &str {
    let path = link.split(['?', '#']).next().unwrap_or(link);
    path.trim_end_matches('/').rsplit('/').next().unwrap_or("")
}

/// Parse an RSS 2.0 document. An item missing its title, link or a valid
/// pubDate fails the whole parse: a half-read feed must not look like "no new
/// posts".
pub fn parse(xml: &str) -> Result<Vec<Item>> {
    let doc = roxmltree::Document::parse(xml).context("feed is not well-formed XML")?;
    let mut items = Vec::new();
    for node in doc.descendants().filter(|n| n.has_tag_name("item")) {
        let field = |name: &str| -> String {
            node.children()
                .find(|c| c.has_tag_name(name))
                .map(|c| c.text().unwrap_or("").trim().to_string())
                .unwrap_or_default()
        };
        let title = field("title");
        let link = field("link");
        let raw_date = field("pubDate");
        if title.is_empty() || link.is_empty() {
            return Err(anyhow!(
                "feed item without title or link: {title:?} {link:?}"
            ));
        }
        let pub_date = DateTime::parse_from_rfc2822(&raw_date)
            .with_context(|| format!("item {link}: bad pubDate {raw_date:?}"))?
            .with_timezone(&Utc);
        let guid = match field("guid") {
            g if g.is_empty() => link.clone(),
            g => g,
        };
        let categories = node
            .children()
            .filter(|c| c.has_tag_name("category"))
            .filter_map(|c| c.text().map(|t| t.trim().to_string()))
            .filter(|t| !t.is_empty())
            .collect();
        items.push(Item {
            title,
            description: field("description"),
            link,
            guid,
            pub_date,
            categories,
        });
    }
    Ok(items)
}

/// Items published after `cutoff` and not dated in the future, oldest first.
pub fn after_cutoff(items: &[Item], cutoff: DateTime<Utc>, now: DateTime<Utc>) -> Vec<Item> {
    let mut out: Vec<Item> = items
        .iter()
        .filter(|i| i.pub_date > cutoff && i.pub_date <= now)
        .cloned()
        .collect();
    out.sort_by_key(|i| i.pub_date);
    out
}

pub fn fetch(agent: &ureq::Agent) -> Result<String> {
    let mut resp = agent
        .get(FEED_URL)
        .header("User-Agent", "publish-bot (+https://decebaldobrica.com)")
        .call()
        .context("fetching the feed")?;
    if !resp.status().is_success() {
        return Err(anyhow!("feed returned HTTP {}", resp.status()));
    }
    resp.body_mut()
        .read_to_string()
        .context("reading the feed body")
}
