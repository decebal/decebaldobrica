//! Secrets come from the login keychain, one generic password per name under
//! service `publish-bot.<NAME>`. An environment variable of the same name
//! overrides the keychain, for tests and one-off runs.

use std::process::{Command, Stdio};

use anyhow::{anyhow, Result};

pub const SERVICE_PREFIX: &str = "publish-bot.";

pub fn optional(name: &str) -> Option<String> {
    if let Ok(v) = std::env::var(name) {
        if !v.trim().is_empty() {
            return Some(v.trim().to_string());
        }
    }
    // `output()` waits for the child, so it is reaped even on a non-zero exit.
    let out = Command::new("/usr/bin/security")
        .args([
            "find-generic-password",
            "-s",
            &format!("{SERVICE_PREFIX}{name}"),
            "-w",
        ])
        .stdin(Stdio::null())
        .stderr(Stdio::null())
        .output()
        .ok()?;
    if !out.status.success() {
        return None;
    }
    let v = String::from_utf8(out.stdout).ok()?;
    let v = v.trim_end_matches('\n').to_string();
    (!v.is_empty()).then_some(v)
}

pub fn required(name: &str) -> Result<String> {
    optional(name).ok_or_else(|| {
        anyhow!("secret {name} missing: set env {name} or keychain service {SERVICE_PREFIX}{name}")
    })
}
