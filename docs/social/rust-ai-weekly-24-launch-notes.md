# Rust & AI Weekly #24 · December 14, 2026

Status: local review pack prepared. Not publication-ready until saved Substack checks finish. User authorised branch codex/rust-ai-weekly-24, asset commit, push and draft PR on December 14. Newsletter send and social publication remain unauthorised. Chronis `t-0da0fa` remains in progress.

## Review assets

- [Dated MDX article](../../apps/web/content/blog/2026-12-14-rust-ai-weekly-24.mdx)
- [Substack HTML](rust-ai-weekly-24-substack.html), [rendered readability copy](rust-ai-weekly-24-readability.html), [unpublished syndication](rust-ai-weekly-24-syndication.md)
- [LinkedIn draft](rust-ai-weekly-24-linkedin.md), [connected six-post X thread](rust-ai-weekly-24-x.md)
- [Artwork and prompt](rust-ai-weekly-24-artwork.md), [original hero](../../apps/web/public/images/blog/2026-12-14-rust-ai-weekly-24-3d-hero.png), [radar snapshot](../../apps/web/public/images/radar/2026-12-14-radar.png)
- [Registry/checksum evidence](assets/weekly24-verification/registry.json), [source-link outcomes](assets/weekly24-verification/source-links.json), [copy checks](assets/weekly24-verification/copy.json), [thread lengths](assets/weekly24-verification/x-lengths.json), [radar counts](assets/weekly24-verification/radar.json), [preservation check](assets/weekly24-verification/preservation.json), [asset hashes](assets/weekly24-verification/hashes.json)

Canonical destination: https://decebaldobrica.com/blog/2026-12-14-rust-ai-weekly-24 . Intended unpublished URL, not a claim that the route is live.

## Edition state and carry-over

Read registered worktrees, fetched origin/main at 8d7f394 and checked the inherited primary branch. Its PR #21 is merged; no commits made on it. Primary checkout contains unrelated modifications. Issue #23 exists in its own detached worktree as a December 7 review pack and was preserved. No December 14 draft existed in registered repository worktrees. Issue #24 uses a new detached worktree; no branch created.

Substack publisher drafts route redirected to sign-in on December 14. Server-side draft inventory could not be inspected. No draft created, so no duplicate introduced. After authentication, search for this title/date before saving anything. Never modify an already published issue during this unattended run.

Issue #23's saved Substack preview remains outstanding in its launch notes. Issue #21 send status and #22 social completion remain unresolved in the repository carry-over. No earlier edition resent or altered. Rustup's distributed stable manifest still says 1.29.3; planned maintenance release remains unresolved. Public radar URL returned 200 today, which does not verify domain-account ownership or an earlier newsletter receipt.

## Claim-to-source verification ledger

Primary bodies and exact published packages govern claims. Registry metadata captured December 14. All four archives matched the registry SHA-256; packaged manifests, READMEs, relevant changelogs and full MIT licence texts inspected. Commercial-use wording refers to those MIT grants and notice requirements; native/transitive dependency terms remain separate. No download or star figure collected. No benchmark independently reproduced.

| Claim | Primary source | Verified scope and limit |
|---|---|---|
| Tarpaulin 0.38.1 date, edition and absent rust-version | [Published package](https://docs.rs/crate/cargo-tarpaulin/0.38.1/source/Cargo.toml), registry record | December 7 12:48:59 UTC, edition 2024, no declared MSRV. No invented minimum compiler. |
| Current patch removes 1.100.x-only build restriction; 0.38.0 changes LLVM instrumentation | [Versioned changelog](https://docs.rs/crate/cargo-tarpaulin/0.38.1/source/CHANGELOG.md) | 0.38.1 December 7 and 0.38.0 December 6 read. Fork SIGILL fix appears in April 0.35.3, marked yanked; 0.35.4 reverts a dependency choice. Story is retrospective, not a new December fix. |
| Child breakpoint can precede parent fork event; simulation checks event ordering | [Maintainer account](https://xd009642.github.io/2026/12/07/fork-off-fixing-an-old-tarpaulin-bug/) | Full mechanism, PPID correction, mock EventSource and HashMap caveat read. Proposed newsletter fixture not run. No claim to have reproduced CI. |
| process-wrap 11.1.0 adds resume_process for suspended children | [Changelog](https://docs.rs/crate/process-wrap/11.1.0/source/CHANGELOG.md), [README](https://docs.rs/crate/process-wrap/11.1.0/source/README.md) | December 9 05:26:27 UTC. 11.0 MSRV increase and older wrapper changes distinguished. Platform wrappers and std/tokio1 selection read. Caller retains lifecycle policy. |
| process-wrap Rust 1.88.0; MSRV can rise without major bump | Same package README and manifest | Latest-stable support policy stated; no guarantee of indefinite 1.88 support. No native integration suite run. |
| tikv-jemallocator 0.8.0, alloc_trait Rust 1.100+ | [Versioned README](https://docs.rs/crate/tikv-jemallocator/0.8.0/source/README.md), package manifest | December 6 18:15:55 UTC, labelled carry-over. No package rust-version. Global allocator and collection-specific feature distinguished. Native jemalloc-sys licence not inferred from wrapper. |
| Allocator case uses Ion service and cross-thread ownership topology | [Matthew Pope, December 3](https://dial9-rs.github.io/blog/allocator-contention-in-a-tokio-service/) | Full body including change log, hardware variation, retained-data limitations and arbitrary jemalloc/mimalloc choice read. No exact speed figure repeated; case does not establish tested wrapper 0.8.0. |
| rateguard 0.9.0, Rust 1.88, optional Tower/metrics | [Published package](https://docs.rs/crate/rateguard/0.9.0/source/Cargo.toml), registry record | December 4 08:19:50 UTC, edition 2024, pre-1.0 version. No fresh release invented for discovery week. |
| Local admission with approximate fleet coordination; authenticated gossip not encryption | [Packaged README](https://docs.rs/crate/rateguard/0.9.0/source/README.md), [project](https://github.com/donmiro/rateguard) | Limits and security sections read. Exact prepaid accounting excluded. No 25 ns claim, simulator-derived bound or production adoption asserted as independently verified. |
| Current stable announcement / rustup distribution | [Rust blog](https://blog.rust-lang.org/), [official manifest](https://static.rust-lang.org/rustup/release-stable.toml) | Rust 1.100.1 announcement remains latest on inspected index; manifest says 1.29.3. No assertion that merged/FCP items are all stable. |
| AI logic-bug evaluation has historical-bug and grading/memorisation limits | [Anthropic, December 2](https://www.anthropic.com/research/finding-logic-bugs) | Full research body, methods, model comparison and examples read. No numerical model ranking, new vulnerability reproduction or security guarantee repeated. |
| Honeycomb report describes load-sensitive contention | [Full incident report](https://www.honeycomb.io/blog/incident-report-ingestion-outage) | Context and mitigation sections reviewed; incident and article discovery dates separated. No cross-language speed ranking or new Go release verification inferred. |

Discovery sources: [TWiR 681](https://this-week-in-rust.org/blog/2026/12/09/this-week-in-rust-681/), [Rust Bytes #149](https://weeklyrust.substack.com/p/rust-meet-laravel) via complete publisher RSS body when homepage parser was empty, Rust project and Foundation blogs, and [Go Weekly 628](https://golangweekly.com/issues/628). Rust Bytes main story explicitly sponsored; framework/speed claims excluded. Older allocator and rate-limit items date-labelled rather than presented as this week's launches.

## Verdicts, preservation and framework map

Four new entries: cargo-tarpaulin Trial, process-wrap Trial, tikv-jemallocator Trial, rateguard Assess. No existing verdict changed. Base main contains 103 entries; new data contains **107 = 17 Adopt + 43 Trial + 45 Assess + 2 Hold**. Snapshot uses existing generator/placement logic. Issue #23's unmerged two additions remain in its separate worktree; this run does not silently combine or overwrite them. Reconcile both radar diffs before any combined publication PR.

Principal reader: engineer qualifying a tool upgrade or subprocess runner. Decision-maker: lead deciding whether to trial platform wrappers, allocator changes or approximate admission control. Adoption tests are proposals, clearly separated from observed package facts.

| Placement | Event/problem | Lesson/consequence | Bounded action |
|---|---|---|---|
| Lead | Tarpaulin parent event can arrive after child breakpoint | Success signal can omit lifecycle evidence | Record owner/cancellation/descendant exit for one runner. |
| Tarpaulin | Retrospective article and current patch differ | Story publication date cannot identify first fixed version | Engine-specific positive and negative coverage fixture. |
| process-wrap | Wrapper exposes platform-specific lifecycle mechanisms | Application must choose remaining-descendant policy | Parent-exits-first and cancellation test per target. |
| Allocator | Local benchmark omitted cross-thread ownership topology | Workload transfer can affect choice | Same-topology allocator comparison with memory/latency limits. |
| Rateguard | Approximation supports backend protection | Paid entitlement may require a different accounting boundary | Define units and overshoot rejection before trial. |
| Closing | Reader owns a runner | One observable criterion makes trial reviewable | Specific descendant-exit question. |

Ralph copywriter structure pass followed by no-ai-slop evaluation: editing principles 1–11, word checks, patterns 1–9 and final read 1–4 passed manually. Technical detail retained; no personal test experience invented. What changed: removed numerical benchmark hooks, separated the April fork fix from December patch, and replaced universal allocator advice with a scoped experiment. Approximately 1,968 words including frontmatter, deliberately below suggested range; four substantiated evaluations without padding. No prose paragraph over 100 words in saved copy check.

## Discovery-to-subscription experiment

Hypothesis: distinguishing a retrospective bug explanation from a current release attracts engineers making upgrade decisions. Social packaging leads with one reproducible failure and offers the four evaluations. One editorial variable, no reach prediction. Ryan's written outline remains a discovery hypothesis; creator payouts and the unreviewed video establish no newsletter lift.

Tracked article links use source linkedin/x, medium organic_social, campaign rust_ai_weekly_24 and placement launch/thread_6. Optional subscription links:

- https://ddonprogramming.substack.com/subscribe?utm_source=linkedin&utm_medium=organic_social&utm_campaign=rust_ai_weekly_24&utm_content=launch
- https://ddonprogramming.substack.com/subscribe?utm_source=x&utm_medium=organic_social&utm_campaign=rust_ai_weekly_24&utm_content=thread_6

Only fixed channel/edition/placement values; no personal data. Verify deployed destination after authorised publication. Existing shared intro/footer signup CTA is absent from fetched article route, an unresolved growth-feature carry-over. No CTA duplicated into MDX or subscriber email.

Issue #24 publication timestamp, article visits, visible CTA views, outbound clicks, provider-confirmed subscriptions and later engagement are unavailable. Earlier equal-age comparison cohorts/denominators unavailable in this run. Missing is not zero. Exclude controlled QA and compare platforms separately. Impressions/followers/offline writing checks establish no conversion lift.

## Verification and remaining checks

All 14 distinct article links returned HTTP 200. Email HTML and syndication derive from dated MDX; email has absolute links and both image references. Article/public images remain unpublished. Six connected X posts weighted 227/193/206/234/192/82, below 280 with URLs weighted 23. No social scheduling performed.

Actual ReactMarkdown + remark-gfm + rehype-raw + rehype-highlight pipeline matches the site route. Local browser layout inspected at desktop and 390×844: both images loaded with descriptive alt text; six evaluation/reading headings; mobile width and scroll width both 390. Paragraph gaps and body headings inspected visually. This is browser email-layout testing, not a saved Substack preview or delivered-mailbox test.

Substack is signed out. Saved editor content, settled email-length warning state and provider/mobile previews remain unverified. Search existing drafts after login before saving issue #24. Actual Next 15.5.29 production build passed after complete workspace dependency seeding, generating 251 static pages. Existing configuration skips TypeScript and lint validation; this is not a full type/lint pass. Existing warnings concern AI SDK dynamic dependency, bigint fallback, edge static generation, Calendar configuration and Node localStorage. See [build record](assets/weekly24-verification/build.json).

Required before publication: finish signed-in draft/preview checks, reconcile issue #23 radar carry-over if both issues ship together, and obtain this edition's Git/send/social approval. Do not resend older issues or publish this draft unattended.

Production route verified at desktop width: correct title/date, 34 article paragraphs, both editorial images loaded, 107-tool banner and no shared signup links. Existing author avatar did not load. Production mobile check remains unverified: browser viewport override did not affect this tab, and tab-specific control expired. Local email mirror mobile check did pass at 390px with no overflow. Browser failure prevented further authenticated draft work. Both bounded local servers ended; no publication performed.
