---
title: "Rust & AI Weekly #22: a score still needs a reviewer"
canonical_url: https://decebaldobrica.com/blog/2026-11-30-rust-ai-weekly-22
published: false
---

![A silver mechanical wolf watches a human hand lift an amber package from a tray of ceramic packages beside a magnifying glass.](https://decebaldobrica.com/images/blog/2026-11-30-rust-ai-weekly-22-3d-hero.png)

*Selecting a finding for inspection. Original 3D editorial illustration, not a representation of scanner output.*

The Rust Foundation is testing decision models against newly published crates. Its [November 23 report](https://rustfoundation.org/media/needles-haystacks-and-numbers-between-0-and-1/) describes 135,548 crate files scanned for signs of deliberate maliciousness. Findings go to people. The scanner takes no automated enforcement action.

If you are evaluating a similar system, write down who reviews a finding and what evidence they receive before selecting a threshold. A score only becomes useful when someone can investigate it, record a decision and correct a mistake. An alert queue without that operating path creates another unattended inbox.

This issue covers November 23–30. Alongside that experiment: Rust 1.100.1, Roto 0.14.0, iOverlay 9.2.1 and a clearly labelled carry-over on ntpd-rs becoming Statime. The verdicts below come from source review. Application tests are proposals; I have not deployed these upgrades or independently reproduced project benchmarks.

![Rust and AI Crate Radar for November 30: 103 tools across Adopt, Trial, Assess and Hold.](https://decebaldobrica.com/images/radar/2026-11-30-radar.png)

*Three additions bring the radar to 103 tools: 17 Adopt, 40 Trial, 44 Assess and 2 Hold. Older entries retain their previous review dates. [Explore the radar](https://decebaldobrica.com/radar).*

## Give the screening result somewhere to go

The Foundation's trial is about identifying potentially malicious crates. It is not a general bug detector or a certification that a dependency is secure. The report describes an initial analysis of approximately 1,000 crate files, followed by a larger November–December experiment. Those are different stages of evaluation.

The result I would ask for in a team trial is an investigation record. Keep the package version, the files that triggered concern, the model and prompt revision, the reviewer's conclusion and the action taken. If a future reviewer cannot reconstruct why a release was flagged, they cannot reliably distinguish a repeated problem from a changed detector.

### The unknown denominator stays unknown

The report identifies false negatives as difficult to quantify. Finding known malware does not establish how much malware the system missed. Its threshold table also contains totals that do not equal the displayed true-positive and false-positive counts; I would not silently assign the remainder a classification or calculate a new accuracy percentage from it.

For an internal trial, separate the queue's workload from the detector's coverage. Count findings awaiting review, reviewed findings and decisions overturned later. Keep an explicit unknown category. Record how long a finding can remain unreviewed before an owner must act, and what happens when that owner is unavailable.

The distinction affects a deployment decision. A team might have capacity to inspect ten useful leads while being unable to process hundreds of noisy ones. That tells you something about the queue you can operate. It does not tell you that unflagged packages are safe, or justify removing existing dependency review.

I would keep this experiment in observation mode before giving it authority over a release. Pick a bounded dependency set, retain ordinary review and inspect disagreements. A reviewer should be able to explain an override without reverse-engineering a score. The Foundation's human-review boundary is a concrete design choice worth preserving when borrowing the idea.

## Rust 1.100.1: Adopt the patch for an affected stable build

The [November 27 release](https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/) fixes a regression in which some types with valid `Iterator` implementations were not inferred as implementing the trait. The team reverted a change involving the unstable const form of `Iterator` that had affected stable code. This is a shipped stable patch, separate from last issue's nightly parallel-frontend trial.

My verdict is **Adopt for projects affected by that regression**, after running the existing build checks. If 1.100.0 broke a previously accepted iterator implementation, preserve a reduced reproducer and compare it on the two exact toolchains. Record the compiler version in the failure report so another engineer can reproduce the change.

A failed compiler upgrade can produce distracting source edits. Before rewriting a trait implementation to satisfy a new error, check whether the release team has identified a regression. Keep any workaround in a separate change from the compiler update. That makes it possible to establish whether the patch fixed the original failure or the workaround merely hid it.

For a workspace with a pinned toolchain, update the pin deliberately rather than assuming a developer's `stable` alias matches CI. Include the target and feature set used by the failing job. A passing default build says little about a failure that occurred only in an optional integration or a cross-compiled target.

- **Maintenance:** official Rust Release Team patch and linked regression report.
- **Latest checked:** stable 1.100.1, released November 27, 2026.
- **Adoption signal:** an official stable release; no fresh deployment survey is claimed.
- **Scope:** the patch addresses the documented inference regression. It does not establish that every application upgrade is free of regressions.

## Roto 0.14.0: Trial a narrow host interface

**Trial for embedded policies with a controlled host interface.** Roto embeds a statically typed scripting language in Rust applications. Its [0.14.0 announcement](https://community.nlnetlabs.nl/t/release-roto-v0-14-0/3511) calls out a breaking Rust-side change to `List::contains` and `List::index`: arguments move from reference to value to correct behaviour and a soundness issue.

The first upgrade check is therefore the Rust boundary, even if the scripts themselves still look familiar. Identify the registered types and functions, then test the call sites that pass list values. Keep script compilation errors separate from host invocation errors in the result. They belong to different parts of the interface.

The [published package](https://docs.rs/crate/roto/0.14.0/source/README.md) documents Cranelift JIT compilation, hot reload and restrictions on registered types. Registered types need `Clone` or `Copy`; exported parameter and return types need a static lifetime. Those constraints should be visible in the proposed integration, rather than discovered after choosing the language for a large policy surface.

### Start with one decision the host already makes

For a hypothetical routing policy, I would choose one existing accept-or-reject decision and capture its expected results before introducing scripting. Include an accepted input, a rejected input, a malformed policy and a policy that cannot compile. Keep the old implementation available while comparing outputs on recorded inputs.

Then test the replacement path. Load a valid policy, attempt an invalid update and inspect which policy remains active. Define that outcome before running the test. A failed update should produce an observable state that an operator can understand; the application must decide whether to retain the old policy or stop accepting work.

Untrusted scripts need a separate evaluation. Roto's packaged README warns about indefinite loops, recursion exhausting memory and compilation cost. It recommends limiting script size and using a separate process with timeout and crash handling. I would not describe an in-process embedding as a general sandbox. Review every function exposed by the host alongside the script's own operations.

The narrow trial should answer whether maintainers can change a real policy, diagnose a failed update and recover the previous behaviour. If the team only needs a few fixed configuration fields, an embedded language may add more integration work than it removes. Keep that simpler option in the review.

- **Maintenance:** NLnet Labs release notes credit multiple contributors and describe specific fixes.
- **Latest checked:** 0.14.0, published November 23 at 15:37:28 UTC; not yanked; declared Rust 1.96.
- **Adoption signal:** the project identifies Rotonda as its principal use case. No independent deployment count was verified.
- **Licence:** BSD-3-Clause, with notice and non-endorsement conditions in the published `LICENSE`. Commercial use is permitted subject to those terms; dependency terms need separate review.

## iOverlay 9.2.1: Trial against the geometry you retain

**Trial for polygon operations with an application-owned geometry corpus.** The [9.2.1 changelog](https://docs.rs/crate/i_overlay/9.2.1/source/CHANGELOG.md) fixes assignment of holes when a sibling hole touches the outer shell during OGC extraction. The earlier 9.2.0 change altered rounding near grid nodes and can change vertices, components or holes in thin geometry.

That gives an existing user a better upgrade test than checking a single rectangle intersection. Retain the input that exercises touching holes, then inspect the resulting topology. An output can render plausibly while associating a hole with the wrong polygon. Choose acceptance criteria that describe the geometry your application promises to preserve.

The [versioned documentation](https://docs.rs/i_overlay/9.2.1/i_overlay/) also specifies coordinate bounds. Integer engines do not accept the full storage-type range. Floating-point inputs must be finite and stay within documented limits; infallible APIs can panic on invalid bounds, while fixed-scale APIs return errors. Validate inputs at the boundary that receives them.

### Inspect topology before timing the operation

For a hypothetical map-processing service, I would store a small corpus containing a polygon with a hole, touching contours and a thin region near the chosen grid scale. Record the expected relationships between components. Save the scale and fill rule with each fixture, because changing either can change the question the operation answers.

Run the corpus through the current and proposed dependency versions. Review changed outputs individually. Comparing byte-for-byte vertex sequences may be useful for an application that promises deterministic serialisation, but it should not replace checking the topology the user sees. Specify which differences are acceptable before approving them.

I would also test the application's response to invalid coordinates. A request handler needs a defined failure response when input cannot be processed. A desktop tool may need to preserve the user's unsaved geometry and identify the offending item. Those are application decisions; a geometry library's return type cannot establish them alone.

Only after those checks would I measure performance on representative inputs. The project publishes performance material, but this review makes no speed comparison. A benchmark using a different engine, threading feature or geometry distribution would need its own conditions attached to the result.

- **Maintenance:** release-specific changelog and a substantial published test corpus were inspected; those tests were not executed in this review.
- **Latest checked:** 9.2.1, November 27 at 13:51:52 UTC; not yanked; declared Rust 1.88.
- **Adoption signal:** the repository identifies `geo` as a consumer. This is a maintainer claim, not a fresh user survey.
- **Licence:** package manifest says MIT OR Apache-2.0. The repository's MIT terms were read; its licence files were not included in the downloaded crate archive. Review the exact distribution and dependency notices before release.

## ntpd-rs becoming Statime: Assess the migration plan

**Assess the proposed 2.0 migration; keep a working production clock configuration intact during evaluation.** This is a November 17 carry-over, surfaced in this week's TWiR. The [Trifecta Tech announcement](https://trifectatech.org/blog/new-name-for-ntpd-rs-statime/) plans a December release and changes binary, systemd unit, crate and repository names. It is not evidence that stable 2.0 has shipped.

The names are operational inputs. Inventory what starts the daemon, reads its status and collects its metrics. Search service units, package rules, monitoring checks and operator runbooks. A source repository redirect cannot update a systemd dependency or an alert query on a deployed machine.

The announcement maps `ntp-ctl` to `statime`, `ntp-daemon` to `statime-daemon` and the metrics exporter to `statime-metrics`. It also explains that the previous PTP library called Statime will receive a different name. That makes the exact package and version important when looking up migration advice.

For a hypothetical staging host, I would record the currently installed package and service name, the status command an operator uses and the monitoring signal that demonstrates synchronisation. Preserve a rollback route before changing the service. Then verify that the intended daemon starts after a reboot and that monitoring reads the new process rather than stale output from the old installation.

Treat new protocol support as a separate acceptance question. The announcement describes plans to bring NTP/NTS and PTP capabilities together. An application that relies on one protocol needs a check of its own configuration and failure behaviour; the new umbrella name cannot establish that the replacement is ready for that deployment.

- **Maintenance:** Trifecta Tech published a migration outline and identifies the destination organisation.
- **Latest checked:** the `ntpd` registry lists stable 1.9.0 from June 12 and prerelease `2.0.0-alpha.20261113` from November 13. This check does not establish all releases under renamed crate names.
- **Adoption signal:** the announcement and packaged README cite Let's Encrypt's 2024 deployment of ntpd-rs. That historical deployment does not validate the planned 2.0 migration.
- **Licence:** the inspected 1.9.0 package includes MIT and Apache-2.0 licence files. This does not constitute a licence review of an unreleased replacement.

## Reading and checks carried forward

[This Week in Rust 679](https://this-week-in-rust.org/blog/2026/11/25/this-week-in-rust-679/) supplied the Roto, Statime and iOverlay discovery routes. Its merge lists remain discovery material: a merged stabilisation change needs a shipped toolchain reference before it becomes a stable-build recommendation.

[Rust Bytes 147](https://weeklyrust.substack.com/p/the-best-rust-release-ever) revisits Rust 1.100 and vector rendering. [Go Weekly 626](https://golangweekly.com/issues/626) links a refreshed tooling guide and Yaegi's interpreter rewrite. Those are useful comparison routes for teams evaluating embedded languages; this issue makes no cross-language performance or compatibility ranking.

The parallel-frontend experiment from issue #21 remains a nightly trial. Its proposed workload checks have not become benchmark results in this issue. Earlier Miri cache cleanup and Cargo update-policy reviews also remain application-owned work; a new weekly edition cannot establish that a reader completed them.

For your next dependency review, keep one input that should be rejected and record what the upgraded system does with it. Which component owns that decision, and where can another engineer inspect the result?
