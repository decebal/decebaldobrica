//! The announcement email, built from RSS fields only, and the Resend sender.

use anyhow::{anyhow, Context, Result};
use serde_json::json;

use crate::feed::Item;

pub const SITE: &str = "https://decebaldobrica.com";
pub const UNSUBSCRIBE_URL: &str = "https://decebaldobrica.com/newsletter/unsubscribe";

#[derive(Debug, Clone, PartialEq)]
pub struct Email {
    pub subject: String,
    pub preview: String,
    pub html: String,
    pub text: String,
}

/// Port of `assertProductionBaseUrl`, tightened: every link that leaves in a
/// real send must sit under the production site, not merely avoid localhost.
pub fn assert_site_link(url: &str) -> Result<()> {
    let ok = url == SITE || url.starts_with(&format!("{SITE}/"));
    if ok {
        Ok(())
    } else {
        Err(anyhow!(
            "refusing to send: link {url:?} is not under {SITE}; subscribers would get a link that is not the site"
        ))
    }
}

fn escape(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for c in s.chars() {
        match c {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(c),
        }
    }
    out
}

pub fn compose(item: &Item) -> Result<Email> {
    assert_site_link(&item.link)?;
    assert_site_link(UNSUBSCRIBE_URL)?;
    let title = escape(&item.title);
    let desc = escape(&item.description);
    let link = escape(&item.link);
    let html = format!(
        r#"<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title}</title></head>
<body style="margin:0;padding:0;background:#f6f6f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#1a1a1a">
<div style="display:none;max-height:0;overflow:hidden">{desc}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:8px">
<tr><td style="padding:32px 28px">
<p style="margin:0 0 8px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#6b6b6b">New post</p>
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3">{title}</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.6">{desc}</p>
<p style="margin:0"><a href="{link}" style="display:inline-block;padding:12px 20px;background:#1a1a1a;color:#ffffff;text-decoration:none;border-radius:6px;font-size:15px">Read the post</a></p>
</td></tr></table>
<p style="max-width:560px;margin:16px auto 0;font-size:12px;line-height:1.5;color:#6b6b6b">You get this because you subscribed at decebaldobrica.com. <a href="{UNSUBSCRIBE_URL}" style="color:#6b6b6b">Unsubscribe</a>.</p>
</td></tr></table>
</body>
</html>
"#
    );
    let text = format!(
        "New post: {}\n\n{}\n\nRead the post: {}\n\n--\nUnsubscribe: {UNSUBSCRIBE_URL}\n",
        item.title, item.description, item.link
    );
    Ok(Email {
        subject: format!("New Post: {}", item.title),
        preview: item.description.clone(),
        html,
        text,
    })
}

pub trait Mailer {
    fn send(&self, to: &str, email: &Email) -> Result<()>;
}

pub struct Resend {
    pub agent: ureq::Agent,
    pub api_key: String,
    pub from: String,
}

impl Mailer for Resend {
    fn send(&self, to: &str, email: &Email) -> Result<()> {
        let body = json!({
            "from": self.from,
            "to": [to],
            "subject": email.subject,
            "html": email.html,
            "text": email.text,
            "headers": { "List-Unsubscribe": format!("<{UNSUBSCRIBE_URL}>") },
        });
        let mut resp = self
            .agent
            .post("https://api.resend.com/emails")
            .header("Authorization", &format!("Bearer {}", self.api_key))
            .send_json(&body)
            .context("calling Resend")?;
        if resp.status().is_success() {
            return Ok(());
        }
        let status = resp.status();
        let detail = resp.body_mut().read_to_string().unwrap_or_default();
        // The log is plain text on disk; keep subscriber addresses out of it.
        let detail = detail.replace(to, "<recipient>");
        Err(anyhow!("Resend HTTP {status}: {}", detail.trim()))
    }
}
