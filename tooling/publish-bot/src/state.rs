//! Local state: the run lock, the go-live cutoff and the pause switch, all in
//! one directory (`PUBLISH_BOT_STATE_DIR`, default
//! `~/Library/Application Support/publish-bot`).

use std::fs::{self, File, OpenOptions, TryLockError};
use std::path::{Path, PathBuf};

use anyhow::{anyhow, Context, Result};
use chrono::{DateTime, SecondsFormat, Utc};

pub struct StateDir(pub PathBuf);

impl StateDir {
    pub fn resolve() -> Result<Self> {
        if let Ok(dir) = std::env::var("PUBLISH_BOT_STATE_DIR") {
            if !dir.is_empty() {
                return Ok(Self(PathBuf::from(dir)));
            }
        }
        let home = std::env::var("HOME").context("HOME is not set")?;
        Ok(Self(
            Path::new(&home).join("Library/Application Support/publish-bot"),
        ))
    }

    pub fn ensure(&self) -> Result<()> {
        fs::create_dir_all(&self.0).with_context(|| format!("creating {}", self.0.display()))
    }

    pub fn cutoff_file(&self) -> PathBuf {
        self.0.join("cutoff")
    }

    pub fn pause_file(&self) -> PathBuf {
        self.0.join("paused")
    }

    pub fn lock_file(&self) -> PathBuf {
        self.0.join("run.lock")
    }

    /// The reason text when paused.
    pub fn paused(&self) -> Option<String> {
        fs::read_to_string(self.pause_file()).ok()
    }

    pub fn pause(&self, reason: &str) -> Result<()> {
        self.ensure()?;
        fs::write(self.pause_file(), format!("{}\n", reason.trim()))
            .context("writing the pause file")
    }
}

pub fn parse_cutoff(raw: &str) -> Result<DateTime<Utc>> {
    DateTime::parse_from_rfc3339(raw.trim())
        .map(|d| d.with_timezone(&Utc))
        .map_err(|e| anyhow!("cutoff {raw:?} is not RFC3339: {e}"))
}

/// `PUBLISH_CUTOFF` wins over the cutoff file. `None` means no baseline yet.
pub fn read_cutoff(dir: &StateDir) -> Result<Option<DateTime<Utc>>> {
    if let Ok(raw) = std::env::var("PUBLISH_CUTOFF") {
        if !raw.trim().is_empty() {
            return parse_cutoff(&raw).map(Some);
        }
    }
    match fs::read_to_string(dir.cutoff_file()) {
        Ok(raw) => parse_cutoff(&raw).map(Some),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(e).context("reading the cutoff file"),
    }
}

pub fn write_cutoff(dir: &StateDir, at: DateTime<Utc>) -> Result<()> {
    dir.ensure()?;
    fs::write(
        dir.cutoff_file(),
        format!("{}\n", at.to_rfc3339_opts(SecondsFormat::Secs, true)),
    )
    .context("writing the cutoff file")
}

/// Held for the life of a run; the OS drops the lock when the process exits,
/// so a crashed run never leaves it stuck.
pub struct RunLock {
    _file: File,
}

/// `Ok(None)` when another run holds the lock.
pub fn try_lock(path: &Path) -> Result<Option<RunLock>> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).with_context(|| format!("creating {}", parent.display()))?;
    }
    let file = OpenOptions::new()
        .create(true)
        .truncate(false)
        .write(true)
        .open(path)
        .with_context(|| format!("opening {}", path.display()))?;
    match file.try_lock() {
        Ok(()) => Ok(Some(RunLock { _file: file })),
        Err(TryLockError::WouldBlock) => Ok(None),
        Err(TryLockError::Error(e)) => Err(e).context("locking the run lock"),
    }
}
