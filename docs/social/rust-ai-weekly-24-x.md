# Connected X thread draft

Tarpaulin’s December 7 fork-bug write-up explains a timing failure: a child reached a breakpoint before the tracer knew its parent. Keep that failure case separate from the latest release announcement. Rust & AI Weekly #24. 1/6

cargo-tarpaulin 0.38.1 reverts a Rust 1.100.x-only build regression. The ptrace fork fix is historical. Trial the upgrade with explicit engine, test selection and expected covered branches. 2/6

process-wrap 11.1.0 adds suspended-child resume control. For a runner, test a parent that exits while its descendant remains. Choose the platform wrapper and verify the intended cleanup boundary. Trial. 3/6

tikv-jemallocator 0.8.0 is carry-over. Profile the workload before changing allocators; include values allocated and freed on different threads. rateguard 0.9.0 is Assess for approximate fleet limits, not exact prepaid accounting. 4/6

Four source-reviewed tools, with exact versions, licence checks and proposed acceptance cases. No independently reproduced performance win. Start with one failure your service must detect. 5/6

Read Rust & AI Weekly #24 and the current crate radar: https://decebaldobrica.com/blog/2026-12-14-rust-ai-weekly-24?utm_source=x&utm_medium=organic_social&utm_campaign=rust_ai_weekly_24&utm_content=thread_6 6/6
