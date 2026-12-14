# LinkedIn draft

Tarpaulin’s fork bug depended on an event arriving late.

A child could hit a breakpoint before the tracer received the event connecting it to its parent.

The maintainer’s December 7 write-up explains the fix. The current release tells a separate story: cargo-tarpaulin 0.38.1 reverts a build restriction to Rust 1.100.x.

Before approving an upgrade, keep the failure case and first shipped version beside the announcement date.

In Rust & AI Weekly #24, I review Tarpaulin, process-wrap, tikv-jemallocator and rateguard. Each has a scoped Trial or Assess verdict and a proposed acceptance check.

For a subprocess runner, start with one test: the parent exits while a descendant remains. Check which owner detects and ends the remaining work.

These are source reviews. I have not reproduced the projects’ performance measurements.

Read the issue:
https://decebaldobrica.com/blog/2026-12-14-rust-ai-weekly-24?utm_source=linkedin&utm_medium=organic_social&utm_campaign=rust_ai_weekly_24&utm_content=launch
