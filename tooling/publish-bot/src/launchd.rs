//! `install` / `uninstall`: the hourly LaunchAgent.

use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

use anyhow::{anyhow, Context, Result};

pub const LABEL: &str = "com.decebaldobrica.publish-bot";
const TEMPLATE: &str = include_str!("../launchd/com.decebaldobrica.publish-bot.plist");

pub fn render(bin: &Path, home: &Path) -> String {
    TEMPLATE
        .replace("@BIN@", &bin.display().to_string())
        .replace("@HOME@", &home.display().to_string())
}

fn home() -> Result<PathBuf> {
    std::env::var("HOME")
        .map(PathBuf::from)
        .context("HOME is not set")
}

fn plist_path(home: &Path) -> PathBuf {
    home.join("Library/LaunchAgents")
        .join(format!("{LABEL}.plist"))
}

fn uid() -> Result<String> {
    let out = Command::new("/usr/bin/id")
        .arg("-u")
        .stdin(Stdio::null())
        .output()
        .context("running id -u")?;
    Ok(String::from_utf8_lossy(&out.stdout).trim().to_string())
}

fn launchctl(args: &[&str]) -> Result<bool> {
    let status = Command::new("/bin/launchctl")
        .args(args)
        .stdin(Stdio::null())
        .status()
        .context("running launchctl")?;
    Ok(status.success())
}

pub fn install() -> Result<()> {
    let home = home()?;
    let bin = std::env::current_exe().context("locating this binary")?;
    if bin.components().any(|c| c.as_os_str() == "target") {
        return Err(anyhow!(
            "refusing to install {}: a cargo target dir is rebuilt and cleaned; `cargo install --path tooling/publish-bot` first and run the installed binary",
            bin.display()
        ));
    }
    let path = plist_path(&home);
    std::fs::create_dir_all(path.parent().expect("plist path has a parent"))?;
    std::fs::create_dir_all(home.join("Library/Logs"))?;
    std::fs::write(&path, render(&bin, &home))
        .with_context(|| format!("writing {}", path.display()))?;
    let domain = format!("gui/{}", uid()?);
    let _ = launchctl(&["bootout", &format!("{domain}/{LABEL}")]);
    if !launchctl(&["bootstrap", &domain, &path.display().to_string()])? {
        return Err(anyhow!(
            "launchctl bootstrap {domain} {} failed",
            path.display()
        ));
    }
    println!(
        "installed {} (hourly), logs {}/Library/Logs/publish-bot.log",
        path.display(),
        home.display()
    );
    Ok(())
}

pub fn uninstall() -> Result<()> {
    let home = home()?;
    let path = plist_path(&home);
    let domain = format!("gui/{}", uid()?);
    let _ = launchctl(&["bootout", &format!("{domain}/{LABEL}")]);
    if path.exists() {
        std::fs::remove_file(&path).with_context(|| format!("removing {}", path.display()))?;
    }
    println!("uninstalled {LABEL}");
    Ok(())
}
