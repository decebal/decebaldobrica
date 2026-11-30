# Rust & AI Weekly #22 launch pack

Status: Substack published November 30, 2026 at 17:07 Europe/Lisbon for Everyone, with email/app delivery enabled. Blog publication branch and PR authorised; LinkedIn and X posting authorised after the blog is live.

## Edition and assets

- [Article](../../apps/web/content/blog/2026-11-30-rust-ai-weekly-22.mdx)
- [Email HTML](rust-ai-weekly-22-substack.html), [local readability preview](rust-ai-weekly-22-readability.html), [unpublished syndication](rust-ai-weekly-22-syndication.md)
- [LinkedIn copy](rust-ai-weekly-22-linkedin.md), [connected X thread](rust-ai-weekly-22-x.md)
- [Artwork and source prompt](rust-ai-weekly-22-artwork.md)
- [Copy metrics](assets/weekly22-verification/copy.json), [radar verification](assets/weekly22-verification/radar.json), [thread lengths](assets/weekly22-verification/x-lengths.json)

Canonical candidate: `https://decebaldobrica.com/blog/2026-11-30-rust-ai-weekly-22`.

Subtitle: Human review for crate screening; scoped decisions on Rust 1.100.1, Roto, iOverlay and the planned Statime migration.

Repository base: `0c8f8e59214a0af7874c5386d8584dbda64c77ef`. Publication worktree: `/Users/decebaldobrica/.codex/worktrees/rust-ai-weekly-22/portofolio-monorepo`. Registered worktrees and current content checked before creation; no November 30 draft existed there. Latest numbered repository edition was 21. Issue 21's Substack send remains unconfirmed behind email verification; this run does not retry it or modify its reviewed assets. Chronis `t-951bb1` tracks publication. Branch: `docs/rust-ai-weekly-22`.

## Claim-to-source ledger

All sources below were read beyond snippets. Registry timestamps are UTC. Application acceptance checks in the article are proposals, not executed project tests or personal deployment results.

| Claim | Primary evidence | Verification and limits |
|---|---|---|
| Foundation scanned 135,548 crate files, human review, no automated enforcement | [November 23 report](https://rustfoundation.org/media/needles-haystacks-and-numbers-between-0-and-1/) | Full body read. Initial approximately 1,000-file corpus distinguished from larger experiment. Maliciousness screening does not establish general dependency security. |
| Coverage and table limits | Same report | False negatives not established. Displayed threshold totals do not equal displayed TP+FP; no invented classification, accuracy or remainder rate. |
| Rust 1.100.1 shipped November 27; Iterator inference regression reverted | [Release](https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/), [regression](https://github.com/rust-lang/rust/issues/166229) | Full release read. Stable patch distinguished from unstable const Iterator implementation and issue 21's nightly frontend. No general regression-free upgrade claim. |
| Roto Rust-side list API break and soundness correction | [0.14.0 announcement](https://community.nlnetlabs.nl/t/release-roto-v0-14-0/3511), [published README](https://docs.rs/crate/roto/0.14.0/source/README.md) | Full announcement and downloaded crate README/Cargo manifest read. List arguments reference to value. JIT, hot reload, Clone/Copy and static-lifetime restrictions checked. |
| Roto resource isolation limits | Published README and [manual](https://roto.docs.nlnetlabs.nl/en/stable/) | Loops, recursion/memory and compilation cost documented. Separate process, size limit, timeout and crash handling recommended. No general sandbox claim. |
| Roto version and licence | [Registry index](https://index.crates.io/ro/to/roto), published 0.14.0 archive | November 23 15:37:28; not yanked; Rust 1.96. BSD-3-Clause full LICENSE read. Notice and non-endorsement conditions retained; commercial eligibility scoped to these terms, dependencies separate. |
| iOverlay hole assignment and rounding | [Versioned changelog](https://docs.rs/crate/i_overlay/9.2.1/source/CHANGELOG.md), [API](https://docs.rs/i_overlay/9.2.1/i_overlay/) | Full changelog and docs read. 9.2.1 hole assignment distinguished from 9.2.0 grid rounding. Input bounds and panic/error distinctions retained. No benchmark comparison. |
| iOverlay version and licence | [Registry index](https://index.crates.io/i_/ov/i_overlay), published archive; [repository MIT](https://raw.githubusercontent.com/iShape-Rust/iOverlay/main/LICENSE-MIT) | 9.2.1 November 27 13:51:52, not yanked, Rust 1.88. Manifest MIT OR Apache-2.0. Licence files absent from downloaded archive; current repository MIT and release-tag 9.2.1 MIT/Apache-2.0 files read in full. MIT notice-retention requirement and Apache redistribution/patent conditions checked. Exact crate archive omits these files; downstream packaging notices still need review. Published test corpus inspected, not run. `geo` adoption attributed to maintainer. |
| Statime migration remains plan | [November 17 announcement](https://trifectatech.org/blog/new-name-for-ntpd-rs-statime/) | Explicit carry-over. Full body read. Planned December 2.0, binary/systemd/metrics renames and PTP naming distinguished from shipped releases. |
| ntpd release status and licence | [Registry index](https://index.crates.io/nt/pd/ntpd), 1.9.0 archive README/licences | Stable 1.9.0 June 12 12:57:14; alpha 2.0.0-alpha.20261113 November 13 13:06:43. Limited to ntpd index, no assertion about every renamed crate. MIT read, Apache file present. Historical 2024 Let's Encrypt deployment does not validate 2.0. |

Discovery coverage: [TWiR 679, November 25](https://this-week-in-rust.org/blog/2026/11/25/this-week-in-rust-679/), [Rust Bytes 147, November 23](https://weeklyrust.substack.com/p/the-best-rust-release-ever), Rust project release blog, Foundation report, [Go Weekly 626, November 27](https://golangweekly.com/issues/626). Rust Bytes read through its complete RSS body after page access failed; Go Weekly full HTML fetched after browser fetch failed. No unsupported Go benchmark, Chrono maintenance or search-based absence claim carried forward. Rust merge lists are discovery, not evidence of shipped stabilization.

## Verdicts and radar

Rust 1.100.1: Adopt for affected builds. Roto: Trial narrow host interface. iOverlay: Trial application geometry corpus. Statime: Assess proposed migration. Three new radar entries; existing 100 entries preserved. Totals: 103 = 17 Adopt + 40 Trial + 44 Assess + 2 Hold. Prior review dates retained; no fresh star/download claims. Snapshot generated from data with existing geometry generator.

## Framework map

| Placement | Sourced event/problem | Lesson/consequence | Bounded action and reader ending |
|---|---|---|---|
| Lead | Foundation experiment routes findings to people | A threshold needs an operating review path; coverage remains unknown | Define reviewer and evidence before choosing threshold. Closing asks which component owns a rejected-input decision. |
| Rust | Shipped inference regression patch | Valid code can fail after compiler update | Compare exact toolchains with retained reproducer. |
| Roto | Rust boundary API break and resource risks | Existing scripts do not establish host compatibility or isolation | Test one policy and failed reload; assess process isolation. |
| iOverlay | Touching-hole assignment repair | Plausible rendering can hide changed topology | Retained corpus with scale and fill rule before timing. |
| Statime | Announced operational renames | A redirect cannot update installed service references | Inventory staging service, status and metrics; retain rollback. |

Practitioner: engineer owning dependency/runtime changes. Decision-maker: lead approving adoption and migration conditions. Education, sourced incident/release and operational checks coexist without forcing a single story onto every tool. No invented offer or personal results.

## Copy evaluation

No-ai-slop evaluation: editing principles 1–11 PASS; words-to-cut PASS; patterns-to-cut 1–9 PASS; final read 1–4 PASS. Detect-only check not applicable. Factual qualifications preserved; first-person statements describe proposed checks, never past deployments. Generic leadership framing, repeated conclusions and forced analogies excluded. Concrete application examples labelled hypothetical. One closing practitioner question. Full edited copies linked above.

What changed: front-loaded the review-owner decision; separated shipped versions from plans and prereleases; kept maintenance, release, adoption and licence signals separate; used short paragraphs and useful subheadings. 2,336 words is below the suggested range deliberately: no extra evaluations without sufficient evidence. Longest measured prose paragraph 61 words; no paragraph over 100.

## Discovery-to-subscription experiment

Hypothesis: naming the reviewer decision before listing tools attracts relevant article visits from engineers responsible for dependency review. Observational comparison only; preserve Monday cadence and existing social slots. Ryan's written outline remains a hypothesis; creator payouts establish no newsletter conversion result, and full video was not reviewed.

Tracked article candidates are in each social copy: source `linkedin` or `x`, medium `organic_social`, campaign `rust_ai_weekly_22`, placements `launch`, `thread_1`, `thread_6`. These are fixed editorial labels without personal data. Optional subscription destinations:

- LinkedIn: `https://ddonprogramming.substack.com/subscribe?utm_source=linkedin&utm_medium=organic_social&utm_campaign=rust_ai_weekly_22&utm_content=launch`
- X: `https://ddonprogramming.substack.com/subscribe?utm_source=x&utm_medium=organic_social&utm_campaign=rust_ai_weekly_22&utm_content=thread_6`

Current base still lacks shared intro/footer Substack signup CTAs; production-rendered local article exposes no Substack subscribe links. Do not duplicate the pending shared feature inside MDX or subscriber email. Deployed destination/query checks await authorised publication and domain repair.

All issue 22 outcome metrics unavailable: publication timestamps, article landings, visible CTA views, outbound clicks, provider-confirmed subscriptions and later engagement. No zero substituted. No equal-age cohort denominator established for either platform. Exclude controlled QA. Preserve source count, denominator, definition and observation timestamp independently per platform at equal publication ages; do not infer lift from impressions, followers or offline copy scores.

## Verification and remaining work

Frozen dependency install succeeded, 1,642 packages. Production Next.js build passed, and static generation. The checked-in Next configuration skips TypeScript and ESLint validation, so this build is not evidence of a full type or lint pass. Existing warnings: AI SDK dynamic dependency, pure-JS bigint binding fallback, edge-runtime static-generation limitation, absent local Calendar credentials and Node localStorage warning. No secret configuration copied into this worktree.

Actual production route opened at `http://localhost:4122/blog/2026-11-30-rust-ai-weekly-22`, using Next's real Markdown rendering path. At 390×844, document width and scroll width both 390; both editorial images loaded with descriptive alt text; all nine editorial subheadings present. Unrelated avatar image did not load at inspection. Browser screenshot retained separately. Local email HTML uses the same Markdown plugin chain, absolute public links and both images; it does not establish saved Substack rendering or delivered-mailbox behaviour.

Substack editor: https://ddonprogramming.substack.com/publish/post/227150726. Reloaded saved content: title, subtitle, all nine headings, both CDN-hosted images and descriptive alt text, and closing paragraph retained. Failed domain-hosted images were replaced with uploaded assets; [uploaded-image mirror](rust-ai-weekly-22-substack-uploaded.html) preserves the same body and primary links. Mobile and Email paid-subscriber previews inspected. No length/clipping warning appeared after reload, editor visibility wait, preview inspection and return to the settled Saved state. This is browser preview verification, not delivered-mailbox testing.

Everyone audience was selected after explicit user approval. User completed email verification; publisher dashboard confirms publication at 17:07. Live article inspected through its closing paragraph. Delivery analytics were processing, so mailbox delivery is not claimed.

Remaining gates: exact iOverlay distribution licence notices; deployed CTA feature and analytics; final live destination checks after approval. Domain-hosted radar and canonical destinations remain carry-over checks; CDN-hosted images are independent of that domain. Never mark a missing warning as cleared from an immediate snapshot. Substack publication completed; no social post performed yet.


[Rendered evidence report](rust-ai-weekly-22-evidence.html). Build output and warnings retained under `assets/weekly22-verification/`. Blog publication assets are on `docs/rust-ai-weekly-22`; branch creation, commit, push and publication PR explicitly authorised by the user.

Additional primary checks: [iOverlay 9.2.1 MIT](https://raw.githubusercontent.com/iShape-Rust/iOverlay/9.2.1/LICENSE-MIT), [Apache-2.0](https://raw.githubusercontent.com/iShape-Rust/iOverlay/9.2.1/LICENSE-APACHE), [X character rules](https://docs.x.com/fundamentals/counting-characters). Thread uses Latin/punctuation, no emoji; valid URLs count as 23 under the documented 280-character rule. Registry archive SHA-256 values match sparse-index checksums for all three downloaded versions; see [registry verification](assets/weekly22-verification/registry.json).

Saved-body comparison: [verification](assets/weekly22-verification/saved-copy.json) confirms full text matches local HTML after whitespace and typographic-quote normalisation; uploaded-image mirror differs only in image destinations. Both uploaded images loaded with alt text. Email body paragraph spacing and heading wrap inspected after scrolling.


## Substack publication

Published November 30, 2026 at 17:07 Europe/Lisbon, after user entered email verification code. Public URL: https://ddonprogramming.substack.com/p/rust-and-ai-weekly-22-a-score-still . Everyone selected and email/app delivery enabled before send. Publisher dashboard confirms Published at 17:07; live article inspected through closing paragraph, both image links and source links present. Recipient and delivery analytics remain processing, not confirmed mailbox delivery. No repeat send performed. Git/blog publication and social posting remain separate; no new push or social post performed in this continuation.

## Blog-first publication gate

User authorised blog publication before social distribution. Fresh domain probe on November 30 still fails with `curl: (6) Could not resolve host: decebaldobrica.com`. DNS recovery remains separate from committing the article. Do not publish social posts until the blog is reachable. LinkedIn and X use the published Substack URL as requested, retaining channel-specific attribution. Git hooksPath points to `/Users/decebaldobrica/.git-hooks`, whose pre-commit/pre-push files are absent; no hook was bypassed. Rebase merge is the only enabled repository merge method.
