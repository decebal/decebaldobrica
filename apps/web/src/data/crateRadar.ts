// Rust & AI Crate Radar — data source for the /radar page.
//
// This file is the on-site snapshot of the tools featured across the blog &
// newsletter. It is meant to be regenerated from AllSource Prime (the
// `tool` nodes, domain `rust-ai`) as part of the publish flow — see
// docs/SOCIAL_POSTING_SETUP.md / the rust-ai-weekly-roundup skill. Until the
// generator is wired, update it here when an issue ships.
//
// Rings are the editorial verdict (ThoughtWorks Tech Radar vocabulary):
//   Adopt  — proven, safe to standardize on
//   Trial  — worth using on real work, with eyes open
//   Assess — promising; explore before betting
//   Hold   — proceed with caution / don't newly depend yet

export type RadarRing = 'Adopt' | 'Trial' | 'Assess' | 'Hold'
export type RadarQuadrant = 'agentic' | 'inference' | 'data' | 'dev'

export interface RadarTool {
  name: string
  url: string
  category: string
  quadrant: RadarQuadrant
  ring: RadarRing
  maintenance: string
  latest: string
  stars?: string
  downloads?: string
  adopters?: string
  mentions: string
  /** true if featured in more than one issue/article */
  returning: boolean
  note?: string
}

export const RADAR_GENERATED_AT = '2026-11-30'

/** Issue number shown in the generated radar image subtitle. Bump per issue. */
export const RADAR_ISSUE = 22

export const RADAR_QUADRANTS: { key: RadarQuadrant; label: string }[] = [
  { key: 'agentic', label: 'Agentic & LLM' },
  { key: 'inference', label: 'Inference & Serving' },
  { key: 'data', label: 'Data & Search' },
  { key: 'dev', label: 'Dev Tools & Editors' },
]

export const RADAR_RINGS: RadarRing[] = ['Adopt', 'Trial', 'Assess', 'Hold']

export const crateRadarTools: RadarTool[] = [
  {
    "name": "rustup",
    "url": "https://github.com/rust-lang/rustup",
    "category": "dev-tools/toolchains",
    "quadrant": "dev",
    "ring": "Adopt",
    "maintenance": "Rustup team; November 3 patch and tagged changelog reviewed November 9, 2026",
    "latest": "1.29.3 (November 3, 2026)",
    "adopters": "Recommended installer by Rust project; no install-count claim",
    "mentions": "Rust & AI Weekly #20 (2026-11-09)",
    "returning": false,
    "note": "Fixes illegal instruction on affected x86_64 CPUs without SSE4.1 and Solaris lock error. Scope installer update separately from project compiler pins. MIT OR Apache-2.0; MIT file checked. Acceptance check proposed, not run."
  },
  {
    "name": "tellus",
    "url": "https://github.com/tellus-rs/tellus",
    "category": "infra/actors",
    "quadrant": "agentic",
    "ring": "Assess",
    "maintenance": "tellus-rs; published source 819cdbb and explicit persistence contract checked November 9, 2026; API settling",
    "latest": "0.5.3 (November 1, 2026)",
    "adopters": "TWiR 676 selection; no independent production adopter verified",
    "mentions": "Rust & AI Weekly #20 (2026-11-09)",
    "returning": false,
    "note": "Event-sourced actors on Tokio. Durable append precedes application and then; continuation can be lost after append and is not replayed. Conditional append is optimistic concurrency, not exclusive ownership. Apache-2.0. No declared rust-version in released manifest. Keep cluster-dev out of production. Backend tests proposed, not run."
  },
  {
    "name": "sysinfo",
    "url": "https://github.com/GuillaumeGomez/sysinfo",
    "category": "infra/observability",
    "quadrant": "dev",
    "ring": "Trial",
    "maintenance": "Guillaume Gomez; tagged 0.40.1 and October 30 investigation checked November 9, 2026",
    "latest": "0.40.1 (October 30, 2026)",
    "adopters": "No new deployment or popularity claim verified",
    "mentions": "Rust & AI Weekly #20 (2026-11-09)",
    "returning": false,
    "note": "0.40 adds process GPU APIs and breaks collection/name APIs; 0.40.1 restores conversions and marks Windows load average unsupported. Rust 1.95; MIT file checked. Measure required refresh workload; author performance results not reproduced."
  },
  {
    name: 'tar-codec', url: 'https://github.com/astral-sh/astral-codec', category: 'infra/archive-parsing', quadrant: 'dev',
    ring: 'Assess', maintenance: 'Astral; main revision Oct 30 checked Nov 2, 2026', latest: 'v0.0.15 (Oct 13, 2026)',
    adopters: 'Astral reports default use in uv 0.13; integration not independently exercised',
    mentions: 'Rust & AI Weekly #19 (2026-11-02)', returning: false,
    note: 'Explicit tar-family classification and rejection of mixed conventions. README warns early and not production-ready. Assess accepted archive corpus and extraction policy. MIT OR Apache-2.0; MIT notice checked. No benchmark reproduced.',
  },
  {
    name: 'CGA', url: 'https://github.com/OpenDevicePartnership/cga', category: 'dev-tools/static-analysis', quadrant: 'dev',
    ring: 'Assess', maintenance: 'OpenDevicePartnership; source revision Oct 20 and author walkthrough Oct 27 checked Nov 2, 2026', latest: 'source manifest 0.1.0, publish=false; nightly-2026-10-18 pin',
    adopters: 'no independent deployment verified in this review',
    mentions: 'Rust & AI Weekly #19 (2026-11-02)', returning: false,
    note: 'Monomorphized MIR panic paths; compiler/profile and false-positive caveats. Blacklists cannot enforce isolation across assembly or external objects. MIT. No analysis executed here.',
  },
  {
    name: 'cargo-audit', url: 'https://github.com/rustsec/rustsec', category: 'dev-tools/security', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'RustSec project; tagged documentation and registry checked Oct 26, 2026', latest: 'v0.22.2 (Jun 5, 2026; Rust 1.88)',
    adopters: 'documented CI integration; no independent production adopter verified',
    mentions: 'Rust & AI Weekly #18 (2026-10-26)', returning: false,
    note: 'Adopt for RustSec advisory checking of the intended Cargo.lock. Record advisory database state. Binary scans without cargo-auditable metadata recover partial dependency coverage. No scan executed here. Apache-2.0 OR MIT; component MIT file checked. Source: https://github.com/rustsec/rustsec/tree/cargo-audit/v0.22.2/cargo-audit',
  },
  {
    name: 'Creusot', url: 'https://github.com/creusot-rs/creusot', category: 'dev-tools/verification', quadrant: 'dev',
    ring: 'Assess', maintenance: 'public experimental verifier; tagged changelog and examples checked Oct 19, 2026', latest: 'v0.14.0 (GitHub Oct 12, 2026; nightly-2026-08-03 pin)',
    adopters: 'tagged README names CreuSAT and Krabka; usage claims not independently validated',
    mentions: 'Rust & AI Weekly #17 (2026-10-19)', returning: false,
    note: 'Snapshot logic-call verification conditions and specification navigation. Partial-order change dates to 0.13. Assess one isolated algorithm and review the contract; no proof executed here. Root LGPL licence; creusot-std specifies LGPL-2.1-or-later. Review component and redistribution obligations. Source: https://github.com/creusot-rs/creusot/releases/tag/v0.14.0.',
  },
  {
    name: 'hotcode', url: 'https://github.com/alordash/hotcode', category: 'dev-tools/hot-reload', quadrant: 'dev',
    ring: 'Assess', maintenance: 'Aleksei Orazov project; source commit d125836c7ea80d6ee70067675e8c0a49aa6d3bd0 checked Oct 19, 2026', latest: 'crates.io 1.0.3 (Oct 17, 2026; Rust 1.89.0; not yanked)',
    adopters: 'examples and TWiR 673 spotlight; independent production use not established',
    mentions: 'Rust & AI Weekly #17 (2026-10-19)', returning: false,
    note: 'Development reloads only after defining fixed ABI and ownership constraints. Docs warn about stale callers after ABI edits and dangling static references after unload; generics unsupported. Default debug_assertions behavior differs from hotreload(always). MIT. No local execution or overhead measurement. Source: https://docs.rs/hotcode/1.0.3/hotcode/.',
  },
  {
    name: 'mold', url: 'https://github.com/rui314/mold', category: 'dev-tools/linker', quadrant: 'dev',
    ring: 'Trial', maintenance: 'established Rui Ueyama project; first Rust release checked Oct 12, 2026', latest: 'stable v3.0.0 (Oct 5, 2026; building requires Rust 1.95 and a C compiler)',
    adopters: 'project reports production use since 2021; version-specific adoption of 3.0 not established',
    mentions: 'Rust & AI Weekly #16 (2026-10-12)', returning: false,
    note: 'First Rust version; 2.42.1 final C++ release. Cargo replaces CMake; target selection uses features. Upstream reports compatibility and performance parity, not independently reproduced. August README benchmark predates the rewrite and measures linker-only wall time. MIT. Sources: https://github.com/rui314/mold/releases/tag/v3.0.0 and tagged README/LICENSE.',
  },
  {
    name: 'GitHub MCP Server', url: 'https://github.com/github/github-mcp-server', category: 'agentic/mcp-peer', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'GitHub-owned Go implementation; tagged release and configuration inspected Oct 12, 2026', latest: 'stable v2.0.0 (Oct 6, 2026)',
    adopters: 'official vendor provenance; independent programmatic-calling results not reproduced',
    mentions: 'Rust & AI Weekly #16 (2026-10-12)', returning: false,
    note: 'Cross-ecosystem peer for Rust agents. Structured output schemas advertised only to MCP 2026-07-28+ clients. Tagged README documents scoped toolsets and read-only mode; exported Go API remains unstable. A hosted endpoint is not verified by a local binary tag. MIT. Source: https://github.com/github/github-mcp-server/releases/tag/v2.0.0.',
  },
  {
    name: 'Fullbleed', url: 'https://github.com/fullbleed-engine/fullbleed-official', category: 'data/document-generation', quadrant: 'data',
    ring: 'Assess', maintenance: 'public Rust engine with versioned release evidence and author-described Windows/Linux validation', latest: 'stable v2.5.22 (GitHub release Oct 9, 2026; published package requires Rust 1.85)',
    adopters: 'runnable examples; independent production adoption not established',
    mentions: 'Rust & AI Weekly #16 (2026-10-12)', returning: false,
    note: 'Static HTML/CSS to PDF. 2.5.22 fixes floated first-letter layout in a scoped plain-text block path. Authors retain source-corpus failures and separate public-package checks; no independent reproduction, full CSS parity or standards-conformance claim. Rust font assets require explicit registration and their own notice review. MIT. Sources: https://github.com/fullbleed-engine/fullbleed-official/releases/tag/v2.5.22 and https://docs.fullbleed.dev/getting-started/rust/.',
  },
  {
    name: 'wasm-bindgen Emscripten integration', url: 'https://wasm-bindgen.github.io/wasm-bindgen/reference/emscripten.html', category: 'dev-tools/wasm', quadrant: 'dev',
    ring: 'Assess', maintenance: 'experimental integration; Cloudflare and upstream collaboration, with Tokio/Mio/Emscripten patchsets still required (checked Oct 5, 2026)', latest: 'wasm-bindgen 0.2.129 (Sep 25, 2026; Rust 1.81); integration preview Sep 28',
    adopters: 'adapted Cloudflare demonstration; independent production use of this integration not verified',
    mentions: 'Rust & AI Weekly #15 (2026-10-05)', returning: false,
    note: 'Verdict applies only to the experimental Emscripten/Tokio integration. Tagged Mio 1.2.3-cf.emscripten and Tokio 1.53.1-cf.emscripten plus unstable cfgs; network readiness/DNS need patched Emscripten. Guide says the Emscripten test harness compiles test bodies without executing them. Test the exported operation in the intended host. wasm-bindgen is MIT OR Apache-2.0; native dependencies need their own licence inventory. Sources: guide URL and https://blog.cloudflare.com/rust-workers-emscripten-target/.',
  },
  {
    name: 'Deser', url: 'https://github.com/mitsuhiko/deser', category: 'data/serialization', quadrant: 'data',
    ring: 'Assess', maintenance: 'active experimental project led by Armin Ronacher; release sequence checked Oct 5, 2026', latest: 'v0.10.0 (Oct 4, 2026; Rust 1.88)',
    adopters: 'design informed by Sentry Relay experience; Relay adoption of Deser not established',
    mentions: 'Rust & AI Weekly #15 (2026-10-05)', returning: false,
    note: 'Event-driven serialisation for self-describing formats; nested state in a driver, location-preserving buffering and composable adapters. Non-self-describing formats excluded; Send/Sync requirements exclude Rc and RefCell. Incremental input support varies by format. Derive feature opt-in. Apache-2.0. No independent performance reproduction or complete 0.9-to-0.10 migration checklist. Sources: https://lucumr.pocoo.org/2026/9/29/deser/ and LIMITATIONS.md at e4ba19c34229987c0af98dfc56e8095812744990.',
  },
  {
    name: 'ying-profiler', url: 'https://github.com/velvia/ying-profiler', category: 'dev-tools/observability', quadrant: 'dev',
    ring: 'Assess', maintenance: 'Evan Chan; published allocator re-entry/deadlock implementation notes and stress guidance', latest: 'v0.3.0 (Sep 10, 2026; Rust 1.85); TWiR spotlight Sep 30',
    adopters: 'packaged example and self-nominated community spotlight; independent production overhead unverified',
    mentions: 'Rust & AI Weekly #15 (2026-10-05)', returning: false,
    note: 'Sampling retained-memory profiler using the global allocator slot over System. Collection and reporting are separate. start_profiling uses a five-minute check interval and 10% retained-memory change trigger; profile_spans is incomplete. Test release-build stacks, pressure, shutdown and overhead before rollout. Apache-2.0. Published 0.3.0 README/source checked at 415e022da7c76764c5c7040c96a3c7994a82400f.',
  },
  // ── Agentic & LLM ──
  {
    name: 'goose', url: 'https://github.com/block/goose', category: 'agentic', quadrant: 'agentic',
    ring: 'Adopt', maintenance: 'very actively maintained (Block-backed, 400+ contributors)',
    latest: 'v1.29.1 (Apr 2026)', stars: '~35k★', adopters: 'Block (internal use)',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
    note: 'Rust-core agent/CLI; desktop UI is TypeScript',
  },
  {
    name: 'rmcp', url: 'https://github.com/modelcontextprotocol/rust-sdk', category: 'agentic', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'official MCP organisation; tagged release and auth PRs checked Oct 26, 2026', latest: 'v3.7.0 (GitHub Oct 22, 2026; Rust 1.88)',
    stars: '~4.0k★ (Sep 28, 2026)', downloads: '~29.8M (Sep 28, 2026)', adopters: 'official Rust MCP SDK',
    mentions: 'Rust & AI Weekly #1 (2026-06-19); Rust & AI Weekly #11 (2026-09-07); Rust & AI Weekly #14 (2026-09-28); Rust & AI Weekly #16 (2026-10-12); Rust & AI Weekly #18 (2026-10-26)', returning: true,
    note: '3.7.0 retains HTTP 401/403 without challenges for JSON-RPC bodies, allows cross-origin resource metadata through the auth-server SSRF host check, and adds an OIDC ID-token exchange constructor. Caller owns freshness. Trial retained at #18; release and PRs 1341/1302/1385 checked. Adopt to Trial at #11 because of migration churn; Trial retained at #14 and #16. 3.5.0 rejects duplicate SEP-2243 headers, fixes explicit default-port Origin matching and empty cacheScope handling, and adds LATEST_WITH_INITIALIZE. 3.5.1 keeps handler-generated invalid params in-band, defaults missing cache hints for modern peers and adds a refresh-token-rejection store callback whose default is a no-op. Test deployed peer error handling and custom credential policy. Package says Apache-2.0; LICENSE retains legacy MIT contributions. Sources: https://github.com/modelcontextprotocol/rust-sdk/releases/tag/rmcp-v3.5.1 and PRs 1322/1285. Historical 3.5.0 sources: release tag and PRs 1274, 1270, 1281.',
  },
  {
    name: 'Symposium', url: 'https://github.com/symposium-dev/symposium', category: 'agentic/developer-context', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'Niko Matsakis, Jack Huey and Symposium core team; repository active Sep 25, 2026', latest: 'v0.4.0 (May 14, 2026; pre-alpha project)',
    stars: '~227★ (Sep 28, 2026)', downloads: '~440 (Sep 28, 2026)', adopters: 'no production adoption established in this review',
    mentions: 'Rust & AI Weekly #14 (2026-09-28)', returning: false,
    note: 'Dependency-matched agent skills, hooks and MCP servers. Website/main-branch guidance differs from the tagged README; verify the installed version. Start with project-scoped hooks and reviewed sync/update settings. MIT OR Apache-2.0 confirmed in LICENSE.txt. Sources: https://symposium.dev/install.html and https://github.com/symposium-dev/symposium/releases/tag/symposium-v0.4.0.',
  },
  {
    name: 'Miri', url: 'https://github.com/rust-lang/miri', category: 'safety/testing', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'Rust project tooling; security patch merged Sep 21, 2026', latest: 'cache-environment fix verified in nightly-2026-09-22 source',
    adopters: 'project documents real-world bugs found; targeted tests, not proof of soundness',
    mentions: 'Rust & AI Weekly #14 (2026-09-28)', returning: false,
    note: 'Adopt for targeted undefined-behaviour testing on a patched nightly. Clear affected CI caches and review exposed credentials separately; upgrading does not erase prior caches. Interpreter/FFI limits apply; isolation is not a security sandbox. MIT/Apache-2.0. Source: https://blog.rust-lang.org/2026/09/21/github-actions-leaking-secrets-when-miri-output-is-cached/; patch https://github.com/rust-lang/miri/pull/5337.',
  },
  {
    name: 'Wild', url: 'https://github.com/wild-linker/wild', category: 'dev/linker', quadrant: 'dev',
    ring: 'Trial', maintenance: 'active project led by David Lattimore with contributors and sponsors', latest: 'v0.10.0 (Aug 4, 2026)',
    stars: '~4.0k★ (Sep 28, 2026)', adopters: 'project reports popular-crate tests; no independent deployment claim here',
    mentions: 'Rust & AI Weekly #14 (2026-09-28)', returning: false,
    note: 'Trial for supported Linux builds. Incremental linking remains a goal in the 0.10.0 README. September 18 author benchmark explains filesystem, output deletion, fork and version differences against Mold; not independently reproduced and not end-to-end build times. MIT OR Apache-2.0. Source: https://davidlattimore.github.io/posts/2026/09/18/benchmarking-wild-vs-mold.html.',
  },
  {
    name: 'fastlogging', url: 'https://github.com/brmmm3/fastlogging-rs', category: 'observability/logging', quadrant: 'dev',
    ring: 'Assess', maintenance: 'Marty B. (brmmm3), sole registry owner; repository active Sep 26, 2026', latest: 'v0.9.0 (Sep 17, 2026)',
    stars: '14★ (Sep 28, 2026)', downloads: '26 (Sep 28, 2026)', adopters: 'early public signals; no production adoption established',
    mentions: 'Rust & AI Weekly #14 (2026-09-28)', returning: false,
    note: 'Mixed-language logging with background writers; 0.9 adds OpenTelemetry support. Test queue pressure, shutdown/drain and collector outages before shared use. No speedup claim adopted from the README table. MIT OR Apache-2.0. Sources: https://crates.io/crates/fastlogging/0.9.0 and repository CHANGELOG.md.',
  },
  {
    name: 'rig', url: 'https://github.com/0xPlaygrounds/rig', category: 'agentic', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'actively maintained', latest: 'rig-core 0.38.2 (Jun 2026)',
    stars: '~7k★', downloads: '~1.2M', adopters: 'Neon, St. Jude, Nethermind, Dria, Coral Protocol',
    mentions: 'Crate Radar (2026-06-18); Rust & AI Weekly #2 (2026-06-22)', returning: true,
  },
  {
    name: 'genai', url: 'https://github.com/jeremychone/rust-genai', category: 'agentic/client', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'actively maintained (solo maintainer — bus-factor)', latest: 'v0.6.0 (May 2026)',
    stars: '~800★', adopters: "AIPack (author's tooling); 25+ providers",
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'async-openai', url: 'https://github.com/64bit/async-openai', category: 'agentic/client', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'actively maintained (solo)', latest: 'v0.41.0 (Jun 2026)',
    stars: '~1.9k★', downloads: '~5.7M', adopters: 'de-facto OpenAI client across ecosystem',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'swiftide', url: 'https://github.com/bosun-ai/swiftide', category: 'agentic/RAG', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'maintained, pre-1.0, small team', latest: 'v0.32.1 (Nov 2025)',
    stars: '~710★', downloads: '~82k', adopters: 'bosun.ai (primary)',
    mentions: 'Crate Radar (2026-06-18); Rust & AI Weekly #2 (2026-06-22)', returning: true,
  },
  {
    name: 'kalosm', url: 'https://github.com/floneum/floneum', category: 'agentic/local-models', quadrant: 'agentic',
    ring: 'Hold', maintenance: 'slowing — mid-rewrite (WGPU backend)', latest: 'v0.4.0 (Feb 2025)',
    stars: '~2.2k★', adopters: 'none named',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false, note: 'experimental',
  },
  {
    name: 'AutoAgents', url: 'https://github.com/liquidos-ai/AutoAgents', category: 'agentic', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'actively developed (liquidos-ai)', latest: 'active 2026',
    adopters: 'benchmark-led; autoagents-py on PyPI',
    mentions: 'Rust & AI Weekly #2 (2026-06-22)', returning: false,
    note: 'multi-agent; <1.1GB peak vs Python >4.7GB; reportedly ~43% lower latency than LangGraph',
  },
  {
    name: 'rs-graph-llm', url: 'https://github.com/a-agmon/rs-graph-llm', category: 'agentic/workflows', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'actively maintained (solo — bus-factor)', latest: 'v1.4.2',
    adopters: 'one named logistics deployment (reported 99.99% uptime)',
    mentions: 'Rust & AI Weekly #2 (2026-06-22)', returning: false,
    note: 'graph-based multi-agent workflows with distributed execution',
  },

  // ── Inference & Serving ──
  {
    name: 'candle', url: 'https://github.com/huggingface/candle', category: 'inference', quadrant: 'inference',
    ring: 'Adopt', maintenance: 'actively maintained (Hugging Face)', latest: 'candle-core 0.10.2 (Apr 2026)',
    stars: '~20k★', adopters: 'anchors mistral.rs, kalosm; Hugging Face',
    mentions: 'Crate Radar (2026-06-18); Rust & AI Weekly #2 (2026-06-22)', returning: true,
  },
  {
    name: 'ort', url: 'https://github.com/pykeio/ort', category: 'inference', quadrant: 'inference',
    ring: 'Adopt', maintenance: 'actively maintained', latest: 'v2.0.0-rc.12 (Mar 2026; pre-1.0 API)',
    downloads: '~10.8M', adopters: 'Twitter/X, SurrealDB, Bloop, Google Magika, Wasmtime',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'tract', url: 'https://github.com/sonos/tract', category: 'inference', quadrant: 'inference',
    ring: 'Adopt', maintenance: 'actively maintained (Sonos)', latest: 'v0.21.15 (Mar 2026)',
    stars: '~2.9k★', downloads: 'sub-crates ~1M each', adopters: 'Sonos (wake-word + ASR on millions of devices)',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'mistral.rs', url: 'https://github.com/EricLBuehler/mistral.rs', category: 'inference', quadrant: 'inference',
    ring: 'Trial', maintenance: 'actively maintained — high velocity, single maintainer (bus-factor)', latest: 'v0.8.2 (2026)',
    stars: '~6.5k★', adopters: 'none named',
    mentions: 'Crate Radar (2026-06-18); Rust & AI Weekly #2 (2026-06-22)', returning: true,
  },
  {
    name: 'llama-cpp-2', url: 'https://github.com/utilityai/llama-cpp-rs', category: 'inference', quadrant: 'inference',
    ring: 'Trial', maintenance: 'actively maintained, tracks upstream llama.cpp (no semver — pin)', latest: '0.1.146 (Apr 2026)',
    stars: '~580★', downloads: 'llama-cpp-sys-2 ~655k', adopters: 'UtilityAI',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'burn', url: 'https://github.com/tracel-ai/burn', category: 'inference/training', quadrant: 'inference',
    ring: 'Assess', maintenance: 'actively maintained (Tracel AI)', latest: 'v0.20.0 (Jan 2026, CubeK)',
    stars: '~15k★', adopters: 'none named',
    mentions: 'Crate Radar (2026-06-18); Rust & AI Weekly #2 (2026-06-22)', returning: true,
  },
  {
    name: 'luminal', url: 'https://github.com/luminal-ai/luminal', category: 'inference/training', quadrant: 'inference',
    ring: 'Assess', maintenance: 'actively developed via main (release tags lag; pre-1.0)', latest: 'active commits mid-2026 (last tag 0.2)',
    stars: '~2.9k★', adopters: 'YC S25, $5.3M seed; research use at Yale',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false, note: 'one-to-watch / pre-1.0',
  },
  {
    name: 'cuTile Rust', url: 'https://github.com/NVlabs/cutile-rs', category: 'inference/GPU', quadrant: 'inference',
    ring: 'Trial', maintenance: 'actively developed (NVIDIA / NVlabs; Melih Elibol, Jared Roesch, Isaac Gelado, Eric Buehler, Michael Garland); five releases since May 16', latest: 'cutile 0.3.1 (Sep 2, 2026); NVIDIA announced CUDA Rust Sep 8',
    stars: '~900★', adopters: 'Hugging Face Grout (Qwen3 inference engine); mistral.rs',
    mentions: 'Rust & AI Weekly #2 (2026-06-22); Rust & AI Weekly #12 (2026-09-14)', returning: true,
    note: 'UPGRADE Assess to Trial. In June this was an arXiv paper (Fearless Concurrency on the GPU) and a repo; today it is `cargo add cutile` on stable Rust 1.89+, NVIDIA has put a technical-blog announcement and a 2027-and-beyond commitment behind it, and it has two named adopters outside NVIDIA. Tile-based DSL: mutable tensors are partitioned into disjoint pieces before launch so the compiler, not the developer, proves there is no aliasing across the GPU launch boundary; kernels JIT through CUDA Tile IR. 0.3.0 made bounds-check placement provable at compile time or launch (flash-attention prefill within 2.5% of the unchecked floor). 0.3.1 ships breaking changes in a patch version to close soundness holes from a September audit (load_module_from_bytes and the *_tko ops are unsafe fn, DType is an unsafe trait, allocations return Result), and the changelog says so plainly: pin exact. Still Linux, CUDA 13.3, sm_80+, NVIDIA-only; exit cost is real because the kernel DSL is cutile-specific, softened by Tile IR being shared with the C++ and Python frontends',
  },
  {
    name: 'cuda-oxide', url: 'https://github.com/NVlabs/cuda-oxide', category: 'inference/GPU', quadrant: 'inference',
    ring: 'Assess', maintenance: 'actively developed (NVIDIA / NVlabs); 827 commits, early alpha', latest: 'no tagged release; installs from git with nightly-2026-04-03 (Sep 2026)',
    stars: '~3k★', adopters: 'none named',
    mentions: 'Rust & AI Weekly #12 (2026-09-14)', returning: false,
    note: 'The SIMT track of NVIDIA CUDA Rust: a custom rustc codegen backend that routes #[kernel] functions through Rust MIR, the community Pliron IR framework and LLVM IR down to PTX, so host and device code live in one file and build with one `cargo oxide build`. DisjointSlice hands each thread exclusive access to its own element, and #[launch_contract] lets the generated launcher validate a LaunchConfig against the kernel and hand back a proof the safe launch method requires. The cost is the toolchain: pinned nightly, LLVM 21+, clang headers, Linux, sm_80+, and shared memory still requires unsafe. NVIDIA calls it early alpha and says the nightly pin is the thing they most want to stop asking for. Read it, run the vecadd, do not ship it yet',
  },

  // ── Data & Search ──
  {
    name: 'qdrant', url: 'https://github.com/qdrant/qdrant', category: 'data/vectors', quadrant: 'data',
    ring: 'Adopt', maintenance: 'actively maintained', latest: 'v1.17.1 (Mar 2026)',
    stars: '~31k★', adopters: 'Tripadvisor, HubSpot; Qdrant Cloud',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'lancedb', url: 'https://github.com/lancedb/lancedb', category: 'data/vectors', quadrant: 'data',
    ring: 'Adopt', maintenance: 'very actively maintained, nearing 1.0', latest: 'v0.33.x beta (Jun 2026)',
    stars: '~10.5k★', adopters: 'Netflix, CodeRabbit; Cloud/Enterprise',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
    note: 'Rust-core (Lance format) with Python/JS/Java bindings',
  },
  {
    name: 'tantivy', url: 'https://github.com/quickwit-oss/tantivy', category: 'data/search', quadrant: 'data',
    ring: 'Adopt', maintenance: 'actively maintained (Quickwit)', latest: 'v0.26.x (2026)',
    downloads: 'sub-crates ~10M each', adopters: 'Quickwit, ParadeDB',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'fastembed-rs', url: 'https://github.com/Anush008/fastembed-rs', category: 'data/embeddings', quadrant: 'data',
    ring: 'Trial', maintenance: 'actively maintained (frequent releases)', latest: 'v5.17.2 (Jun 2026)',
    stars: '~900★', downloads: '~1.5M', adopters: 'integrates with rig',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'Stoolap', url: 'https://github.com/stoolap/stoolap', category: 'data/vectors', quadrant: 'data',
    ring: 'Assess', maintenance: 'actively maintained but early/pre-1.0', latest: 'v0.3.1 (2026)',
    stars: '~540★', adopters: 'none yet',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false, note: 'one-to-watch',
  },
  {
    name: 'text-splitter', url: 'https://github.com/benbrandt/text-splitter', category: 'data/RAG', quadrant: 'data',
    ring: 'Trial', maintenance: 'actively maintained (benbrandt)', latest: 'v0.30.x',
    adopters: 'widely used across Rust RAG stacks; semantic-text-splitter on PyPI',
    mentions: 'Rust & AI Weekly #2 (2026-06-22)', returning: false,
    note: 'semantic chunking by token/char budget; callable from Rust and Python',
  },

  // ── Dev Tools & Editors ──
  {
    name: 'Zed', url: 'https://github.com/zed-industries/zed', category: 'dev-tools/editor', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'actively maintained (Zed Industries)', latest: 'stable Jun 2026; v1.0 in 2026',
    stars: '~83k★', adopters: 'VC-backed; native agentic editing',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'aichat', url: 'https://github.com/sigoden/aichat', category: 'dev-tools/cli', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained', latest: 'v0.28.0 (Feb 2026)',
    stars: '~10k★', adopters: '20+ LLM providers',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false,
  },
  {
    name: 'Tabby', url: 'https://github.com/TabbyML/tabby', category: 'dev-tools/coding-assistant', quadrant: 'dev',
    ring: 'Hold', maintenance: 'maintained, but release cadence slowed', latest: 'v0.30 (Jul 2025) — ~11mo gap; commits continue',
    stars: '~24k★', adopters: 'self-hosted Copilot alternative',
    mentions: 'Rust & AI Weekly #1 (2026-06-19)', returning: false, note: 'watch-cadence',
  },
  {
    name: 'Diplomat', url: 'https://github.com/rust-diplomat/diplomat', category: 'dev-tools/FFI', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (rust-diplomat; ICU4X lineage)', latest: 'active 2026 (Java/Panama backend WIP)',
    adopters: "ICU4X's cross-language bindings",
    mentions: 'Rust & AI Weekly #2 (2026-06-22)', returning: false,
    note: 'idiomatic C/C++/JS bindings from tagged "bridge" Rust; compare against UniFFI',
  },
  {
    name: 'Iroh', url: 'https://www.iroh.computer/blog/v1', category: 'dev-tools/networking', quadrant: 'dev',
    ring: 'Trial', maintenance: 'very actively maintained (n0 / N0 Inc.)', latest: 'v1.0 (Jun 2026)',
    adopters: '200M+ endpoints created in last 30 days; Python/Node/Swift/Kotlin bindings',
    mentions: 'Rust & AI Weekly #2 (2026-06-22); Rust & AI Weekly #3 (2026-07-08)', returning: true,
    note: 'dial devices by public key over QUIC; committed wire-protocol stability; P2P substrate for distributed/multi-agent systems; GuardianDB 0.17 now ships on it',
  },
  {
    name: 'agent-client-protocol', url: 'https://github.com/agentclientprotocol/agent-client-protocol', category: 'agentic/protocol', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'actively maintained (Zed Industries + ACP org)', latest: 'v1.2.0 (Jul 2026)',
    adopters: 'registry live: Claude Code, Codex CLI, Copilot CLI, Gemini CLI, OpenCode',
    mentions: 'Rust & AI Weekly #3 (2026-07-08)', returning: false,
    note: 'the LSP move replayed for agents; JSON-RPC seam keeps exit cost modest; spec young and Zed-steered',
  },
  {
    "name": "Slint",
    "url": "https://github.com/slint-ui/slint",
    "category": "dev-tools/gui",
    "quadrant": "dev",
    "ring": "Trial",
    "maintenance": "Slint team; stable 1.19 release and tagged migration notes checked November 23, 2026",
    "latest": "1.19.0 (November 16, 2026); Rust 1.95",
    "adopters": "Returning evaluation; no new independent deployment verified",
    "mentions": "Rust & AI Weekly #3 (2026-07-08); Crate Radar Deep Dive (2026-07-08); Rust & AI Weekly #13 (2026-09-21); Rust & AI Weekly #21 (2026-11-23)",
    "returning": true,
    "note": "Second mention at #13 for 1.18: FlexboxLayout brings the web layout model to the DSL, z-order can change at runtime, spring animations and animate-along-a-path, push/remove/insert on models, an experimental Vello-based renderer, a WindowMoveArea element for custom title bars, and screen-reader support for text inputs; the compiler also emits leaner code. Verdict holds at Trial. Earlier: desktop-ready push (DnD, tray, tooltips) + embedded MCP server so agents can drive a running UI; tri-license needs a legal read Issue 21: Trial retained. Review edition 1.19 layout, named experimental features and deployment-specific licence route. Royalty-free terms exclude embedded deployments. Prior maintenance/adoption notes: actively maintained (SixtyFPS GmbH; NLnet-funded features); ~23.9k★; LibrePCB; broad embedded base"
  },
  {
    name: 'curve25519-dalek', url: 'https://github.com/dalek-cryptography/curve25519-dalek', category: 'dev-tools/crypto', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'actively maintained (dalek-cryptography org)', latest: 'v5.0.0 (Jul 2026)',
    adopters: 'foundational; huge transitive dep tree',
    mentions: 'Rust & AI Weekly #3 (2026-07-08)', returning: false,
    note: 'coordinated dalek-family major; breaking BasepointTable trait, so schedule one family upgrade PR and don’t let pins drift',
  },
  {
    name: 'image-png', url: 'https://github.com/image-rs/image-png', category: 'data/media', quadrant: 'data',
    ring: 'Adopt', maintenance: 'actively maintained (image-rs)', latest: 'ongoing perf work (Jun 2026)',
    adopters: 'Chromium default since M139; GNOME 49 via glycin',
    mentions: 'Rust & AI Weekly #3 (2026-07-08)', returning: false,
    note: 'memory safety with a performance receipt: fastest PNG decoder, already in the browsers',
  },
  {
    name: 'kache', url: 'https://github.com/kunobi-ninja/kache', category: 'dev-tools/build-cache', quadrant: 'dev',
    ring: 'Trial', maintenance: 'very actively maintained (Kunobi; seven minor releases since June)', latest: 'v0.14.0 (Aug 12, 2026)',
    adopters: 'young vs. entrenched sccache',
    mentions: 'Radar Digest (2026-06-15); Rust & AI Weekly #3 (2026-07-08); Rust & AI Weekly #5 (2026-07-20); Rust & AI Weekly #6 (2026-08-03); Rust & AI Weekly #7 (2026-08-11); Rust & AI Weekly #8 (2026-08-17)', returning: true,
    note: 'verdict holds at Trial: 0.14 adds debuggable restores and cross-clone convergence, so a cache miss is now explainable rather than mysterious; seventh minor since June, near-zero exit cost',
  },
  {
    name: 'Test That!', url: 'https://hovinen.me/announcements/2026/06/24/introducing-test-that.html', category: 'dev-tools/testing', quadrant: 'dev',
    ring: 'Assess', maintenance: 'brand new, solo (original googletest-rust author)', latest: 'pre-1.0 (Jun 2026)',
    adopters: 'none yet; googletest alias features ease migration',
    mentions: 'Rust & AI Weekly #3 (2026-07-08)', returning: false,
    note: 'googletest-rust forked by its own creator over the 0.12 matcher redesign; watch for contributors before betting',
  },
  {
    name: 'hotpath', url: 'https://hotpath.rs', category: 'dev-tools/profiling', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively developed; tagged release and Oct 12 Grafana tutorial checked Oct 19, 2026', latest: '0.28.6 (Oct 8, 2026; registry metadata declares no MSRV)',
    adopters: 'author describes own backend and profiler; minimal-traffic tutorial results are not independent production validation',
    mentions: 'Rust & AI Weekly #3 (2026-07-08); Rust & AI Weekly #17 (2026-10-19)', returning: true,
    note: 'Trial retained. Route-scoped profiling, inclusive timing and allocation accounting require explicit interpretation; some Tokio worker series require tokio_unstable. Prometheus export feature checked in tagged manifest. Tagged changelog starts at 0.28.5, so no unverified 0.28.6-specific feature claim. MIT. No overhead reproduced. Source: https://hotpath.rs/blog/rust-performance-grafana.',
  },
  {
    name: 'cargo-rdme', url: 'https://github.com/orium/cargo-rdme', category: 'dev-tools/cargo', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'maintained', latest: 'TWiR 657 Crate of the Week',
    mentions: 'Rust & AI Weekly #3 (2026-07-08)', returning: false,
    note: 'README generated from crate docs; CI step, adoption risk ~zero',
  },
  {
    name: 'AimDB', url: 'https://github.com/aimdb-dev/aimdb', category: 'data/edge', quadrant: 'data',
    ring: 'Assess', maintenance: 'actively developed, small team, pre-1.0', latest: 'BYO-connector transport layer (Jun 2026)',
    mentions: 'Rust & AI Weekly #3 (2026-07-08)', returning: false,
    note: 'typed record hub for MCU-to-cloud dataflows; swap transports via 3 traits (~40 lines); std + no_std/Embassy',
  },
  {
    name: 'copper-rs', url: 'https://github.com/copper-project/copper-rs', category: 'agentic/robotics', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'actively maintained (Copper Project / Copper Robotics; Guillaume Binet)', latest: 'v1.0.0 (Jul 3, 2026)',
    mentions: 'Rust & AI Weekly #4 (2026-07-13)', returning: false,
    note: 'deterministic robotics runtime ("game engine for robots") hits 1.0 after 1043 PRs; semver promise, keyframes, cu_memmon heap monitor, ROS2 bridge; the Rust substrate for physical AI',
  },
  {
    name: 'rama', url: 'https://github.com/plabayo/rama', category: 'networking/framework', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (Plabayo full-time; Glen De Cauwsemaecker + Brecht Stamper)', latest: 'v0.4.0 (Aug 21, 2026; six weeks after 0.3)',
    adopters: 'commercial partners in data extraction, security, AI (LLM harness, AI proxy gateways), cloud infra',
    mentions: 'Rust & AI Weekly #4 (2026-07-13); Rust & AI Weekly #9 (2026-08-24)', returning: true,
    note: 'UPGRADE Assess to Trial: in #4 the open question was whether the promised 2-8 week release train would hold, and 0.4 landed at six weeks. 0.4 adds system-proxy and PAC support, running PAC JavaScript inside a wasmtime sandbox so a crashing JS engine cannot take the process down, plus ttRPC, proto-free gRPC codegen macros, and streamed HAR export. Still breaking changes between minors, so pin and read the changelog',
  },
  {
    name: 'Sōzu', url: 'https://github.com/sozu-proxy/sozu', category: 'networking/load-balancer', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (Clever Cloud)', latest: 'v2.1.0 (Jul 2026)',
    adopters: 'Clever Cloud production edge',
    mentions: 'Rust & AI Weekly #4 (2026-07-13)', returning: false,
    note: 'hot-reconfigurable reverse proxy adds UDP load balancing for the programmable edge; corporate steward with production skin in the game',
  },
  {
    name: 'apalis', url: 'https://github.com/apalis-dev/apalis', category: 'infra/background-jobs', quadrant: 'dev',
    ring: 'Trial', maintenance: 'apalis-dev; tagged changelog and package checked Nov 2, 2026', latest: 'v1.0.0 stable (Oct 12, 2026)',
    mentions: 'Rust & AI Weekly #4 (2026-07-13); Rust & AI Weekly #19 (2026-11-02)', returning: true,
    note: 'Trial retained for one backend and worker lifecycle. Breaking migration changes; test restart, shutdown and repeated external effects. Changelog Task generic summaries conflict; check exact API. MIT OR Apache-2.0; tagged MIT file checked. No worker executed here.',
  },
  {
    name: 'GuardianDB', url: 'https://www.willsearch.com.br/blog/2026/07/04/meet-guardiandbs-new-postgresql-compatibility-layer/', category: 'data/p2p', quadrant: 'data',
    ring: 'Assess', maintenance: 'actively developed', latest: 'Guardian Sentinel TUI (Jul 2026)',
    mentions: 'Rust & AI Weekly #2 (2026-06-22); Rust & AI Weekly #3 (2026-07-08); Rust & AI Weekly #4 (2026-07-13); Rust & AI Weekly #5 (2026-07-20)', returning: true,
    note: 'P2P/local-first database on Iroh; after the PostgreSQL wire layer it now ships Guardian Sentinel, a terminal UI for operating nodes; fourth mention, verdict holds at Assess',
  },
  {
    name: 'bullmq-official', url: 'https://bullmq.io/news/260712/rust-release/', category: 'infra/background-jobs', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (Taskforce.sh Inc., SOC 2 certified; Manuel Astudillo)', latest: 'v1.1.0 (Jul 15, 2026; three releases in first week)',
    adopters: 'interop with Node/Python/PHP/Elixir BullMQ deployments out of the box',
    mentions: 'Rust & AI Weekly #5 (2026-07-20)', returning: false,
    note: 'official Rust BullMQ runs the exact same battle-tested Lua scripts as the Node reference; benchmarks match or beat Node from day one; the Redis seat next to apalis at the Postgres table',
  },
  {
    name: 'Grok Build', url: 'https://github.com/xai-org/grok-build', category: 'agentic/coding-agent', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'maintained by xAI; repo synced from monorepo, no external contributions', latest: 'open-sourced Jul 15, 2026 (Apache 2.0)',
    adopters: 'xAI grok CLI users; community fork (gork-build) strips vendor telemetry',
    mentions: 'Rust & AI Weekly #5 (2026-07-20)', returning: false,
    note: '~845k lines of production Rust coding-agent harness + TUI, ACP support; open source but closed governance, so read it more than you fork it',
  },
  {
    name: 'Topcoat', url: 'https://github.com/tokio-rs/topcoat', category: 'dev-tools/web-framework', quadrant: 'dev',
    ring: 'Assess', maintenance: 'actively developed (tokio-rs org)', latest: 'announced Jul 2026, early-stage',
    adopters: 'none yet; Tokio stewardship from day one',
    mentions: 'Rust & AI Weekly #5 (2026-07-20)', returning: false,
    note: 'batteries-included full-stack: async server components query the DB directly, $() expressions type-check as Rust and transpile to JS, no wasm bundle; the strongest steward a week-old framework could ask for',
  },
  {
    name: 'cochlea', url: 'https://github.com/richer-richard/cochlea', category: 'agentic/audio', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'very active, solo maintainer (0.1 to 0.3 in three weeks)', latest: 'v0.3.0 (Jul 22, 2026)',
    adopters: 'none yet; cochlea probe works on any WAV/FLAC as the adoption wedge',
    mentions: 'Rust & AI Weekly #5 (2026-07-20); Rust & AI Weekly #6 (2026-08-03)', returning: true,
    note: 'headless deterministic audio engine for AI agents; 0.3.0 adds melody read-back, MFCC timbre features, a master limiter, and MIDI import; verdict holds at Assess',
  },
  {
    name: 'Turso Database', url: 'https://github.com/tursodatabase/turso', category: 'data/database', quadrant: 'data',
    ring: 'Assess', maintenance: 'very actively maintained (Turso; 260+ contributors; DST + fuzzing + formal methods)', latest: 'SQLite rewrite out of beta; Postgres-in-Rust announced (Jul 2026)',
    adopters: 'Turso Cloud',
    mentions: 'Rust & AI Weekly #5 (2026-07-20)', returning: false,
    note: 'positioning as the LLVM of databases: one Rust core, pluggable SQL frontends compiled to VDBE bytecode; SQLite frontend is real today, the Postgres one is an ambition with a pgmicro proof of concept',
  },
  {
    name: 'syn', url: 'https://github.com/dtolnay/syn', category: 'dev-tools/proc-macros', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'actively maintained (David Tolnay; 2.x line still receiving parallel releases)', latest: 'v3.0.3 (Jul 2026; 3.0.0 landed Jul 18)',
    adopters: 'underneath serde_derive, thiserror, async-trait, and most derive macros in the ecosystem',
    mentions: 'Rust & AI Weekly #6 (2026-08-03)', returning: false,
    note: 'first major in three years; ten new non-exhaustive *Modifiers structs reserve room for in-flight language RFCs so future syntax lands without another major; budget the migration, and watch for duplicate syn majors bloating your dependency tree',
  },
  {
    name: 'SeaORM', url: 'https://github.com/SeaQL/sea-orm', category: 'data/orm', quadrant: 'data',
    ring: 'Trial', maintenance: 'actively maintained (SeaQL, Chris Tsang; 278 contributors)', latest: 'v2.0.0 (Jul 20, 2026; after 43 release candidates)',
    stars: '~9.8k', downloads: '~22M', adopters: 'wide production use; Seaography GraphQL layer on top',
    mentions: 'Rust & AI Weekly #6 (2026-08-03)', returning: false,
    note: 'largest release in project history: dense entity format, entity-first schema sync, nested ActiveModel, typed COLUMN constants, sync API, Arrow/Parquet; the 1.0 API still works, so migration is incremental',
  },
  {
    name: 'crimson-crab', url: 'https://github.com/singhpratech/crimson-crab', category: 'agentic/client', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'brand new, solo maintainer (singhpratech), fast cadence', latest: 'v0.2.x (Jul 2026; typed schemars schemas landed in 0.2.0)',
    adopters: 'none named; ships an rmcp-based MCP server template',
    mentions: 'Rust & AI Weekly #6 (2026-08-03)', returning: false,
    note: 'Claude-only Rust SDK: panic-free by compile-time lint gate, forward-compatible wire enums, tokio-free public API, wasm32 support; deliberately deep where rig and genai are broad',
  },
  {
    name: 'flodl', url: 'https://flodl.dev', category: 'inference/training', quadrant: 'inference',
    ring: 'Assess', maintenance: 'actively developed, solo (self-described human direction, AI implementation)', latest: 'AMD GPU support announced (Aug 2026; 0.7.0 line)',
    adopters: 'none named',
    mentions: 'Rust & AI Weekly #6 (2026-08-03); Rust & AI Weekly #8 (2026-08-17)', returning: true,
    note: 'verdict holds at Assess: distributed training across mismatched GPUs (DDP, DiLoCo), and AMD support turns the heterogeneity thesis from mixed-NVIDIA into genuinely mixed-vendor; still solo, still pre-1.0, and the measurement honesty remains the reason to read it',
  },
  {
    name: 'webrtc', url: 'https://github.com/webrtc-rs/webrtc', category: 'networking/webrtc', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (webrtc-rs org; Sans-I/O rtc core underneath)', latest: 'v0.20.2 (Aug 11, 2026; 0.20.0 landed Jul 31)',
    adopters: 'appr.tc built on it; v0.17.x line now bug-fix-only',
    mentions: 'Rust & AI Weekly #7 (2026-08-11)', returning: false,
    note: 'first stable of the Sans-I/O, runtime-agnostic rewrite: one handler trait replaces callback hell, pluggable Runtime trait (Tokio/smol/bring-your-own per connection), data channels beat Pion on aggregate throughput and per-byte CPU; vindicates str0m’s sans-I/O design; migration from 0.17.x is a real port, so schedule it',
  },
  {
    name: 'FalkorDB (Rust engine)', url: 'https://github.com/FalkorDB/falkordb-rs-next-gen', category: 'data/graph', quadrant: 'data',
    ring: 'Assess', maintenance: 'actively developed (FalkorDB; Dvir Dukhan and Avi Avni; humans reviewed every change, agents did bounded work)', latest: 'preview engine at C-parity (post Aug 3, 2026)',
    adopters: 'FalkorDB users (GraphRAG/knowledge graphs); Rust engine is a preview, not the default',
    mentions: 'Rust & AI Weekly #7 (2026-08-11)', returning: false,
    note: '80k lines of Rust, 357 PRs, validated against 1,585 TCK scenarios and 1,322 flow tests before perf work was allowed to matter; GraphBLAS sparse-matrix graph DB for GraphRAG',
  },
  {
    name: 'amtr', url: 'https://github.com/arian-shamaei/anthropometer', category: 'dev-tools/observability', quadrant: 'dev',
    ring: 'Assess', maintenance: 'brand new, solo maintainer (Arian Shamaei)', latest: 'v0.1.5 (Jul 30, 2026)',
    adopters: 'none yet',
    mentions: 'Rust & AI Weekly #7 (2026-08-11)', returning: false,
    note: 'btop-style live monitor for what is actually in a Claude Code session context window: context map, cache economics, subagents; ships a forensic autopsy of its own vibe-coded construction (152h41m, 1,235 turns, ~$1,046, ~98% cache hit rate)',
  },
  {
    name: 'okf-rs', url: 'https://github.com/jyjeanne/okf-rs', category: 'agentic/code-knowledge', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'one human maintainer (Jeremy JEANNE) directing coding agents; zero external contributors; MIT/Apache-2.0', latest: 'v0.4.0 (Aug 7, 2026; four releases in ten days, then quiet)',
    adopters: 'none; no independent technical reception; 71★',
    mentions: 'Rust & AI Weekly #7 (2026-08-11)', returning: false,
    note: 'tree-sitter codebase to deterministic, git-diffable Markdown call-graph bundle (Open Knowledge Format) served over MCP; the Markdown-as-artifact bet is a real distinction from the SQLite/vector-index norm, but this is not a new category (CodeGraph 66k★, tokensave is its Rust port, OKF is Google’s format) and he ships his own gap analysis saying so; headline ~400x is a self-labelled rule-of-thumb, while the measured win is collapsing 13 graph_* tools into one graph(relation=) after finding schema registration can cost more than it saves; not on crates.io and both workspace names are taken there',
  },
  {
    name: 'BitFun', url: 'https://github.com/GCWing/BitFun', category: 'agentic/desktop', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'actively developed (GCWing)', latest: 'v0.2.17 (Aug 2026)',
    adopters: 'none named',
    mentions: 'Rust & AI Weekly #7 (2026-08-11)', returning: false,
    note: 'desktop agent suite on a Rust runtime with a Tauri shell: Code Agent, Cowork Agent, Computer Use; resident cross-turn index claims ~36x average search speedup on Chromium-scale trees, and 98.67% cache hit on SWE-Bench-Pro; all figures self-reported',
  },
  {
    name: 'fearless_simd', url: 'https://github.com/linebender/fearless_simd', category: 'inference/simd', quadrant: 'inference',
    ring: 'Trial', maintenance: 'actively maintained (Linebender; Shnatsel driving releases, LaurenzV cutting them); ~458★; security policy promises backports for the latest release per MSRV for at least three years after that Rust version shipped', latest: 'v1.0.0 (Sep 21, 2026); macros 0.1.0 same day; rc.2 Sep 19, rc.1 Sep 13; MSRV 1.89',
    adopters: 'a dozen-plus direct dependents on crates.io; 1000+ repos directly or transitively',
    mentions: 'Rust & AI Weekly #8 (2026-08-17); Rust & AI Weekly #13 (2026-09-21); Rust & AI Weekly #15 (2026-10-05)', returning: true,
    note: 'Verified Sep 22 for #13: final 1.0 shipped Sep 21 after two breaking RCs. August 0.7 post conditionally targeted early September with no further breaks planned; it did not say API frozen. rc.1 renamed N to LEN and the as_array family and moved abs to SimdBase; rc.2 moved witness() to ExtractToken::token(). Fixed-order floating reductions agree for a given vector type and lane count except NaN bit patterns; precise fused arithmetic, documented semver-stable storage, and optional #[simd] macros also landed. MIT OR Apache-2.0. Latest release per MSRV receives security backports for at least three years after that Rust version shipped. Trial holds; test 0.7-to-1.0 migration. Earlier #8: safe SIMD tokens, 64-bit integer coverage and explicit SSE2 level in 0.7; every operation reachable through traits',
  },
  {
    name: 'OXVG', url: 'https://github.com/noahbald/oxvg', category: 'dev-tools/svg', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (Noah Bald; Devon Govett of Parcel contributing)', latest: 'v0.0.7 (Aug 9, 2026)',
    stars: '~604★', adopters: 'Parcel uses it as its default SVG optimisation path',
    mentions: 'Rust & AI Weekly #8 (2026-08-17)', returning: false,
    note: 'Rust SVG toolchain positioned as a drop-in SVGO replacement (with an svgo-config converter), now growing an SVGR-compatible JSX transformer in 0.0.7; usable from CLI, Node NAPI, wasm, or Rust; Trial for the optimiser Parcel already ships, Assess for the week-old JSX path',
  },
  {
    name: 'grit-datatype', url: 'https://singhpratech.github.io/grit-datatype/', category: 'inference/quantization', quadrant: 'inference',
    ring: 'Assess', maintenance: 'new, solo maintainer (singhpratech, also crimson-crab/ferrovec)', latest: 'GRIT 1.1 (Aug 2026)',
    adopters: 'none named',
    mentions: 'Rust & AI Weekly #8 (2026-08-17)', returning: false,
    note: 'zero-dependency descriptor type for quantized tensors (MXFP4/GPTQ/AWQ-style): a 64-byte POD header plus an O(1) bounds check, so a mismatched scale plane or zero-point convention fails loudly instead of producing plausible garbage; author self-suggested it for Crate of the Week, and adoption depends on runtimes agreeing to carry the descriptor',
  },
  {
    name: 'vairedb', url: 'https://github.com/matteobovetti/vairedb', category: 'data/analytics', quadrant: 'data',
    ring: 'Assess', maintenance: 'brand new, solo (Matteo Bovetti)', latest: 'v0.1.0 (Aug 2026)',
    adopters: 'none',
    mentions: 'Rust & AI Weekly #8 (2026-08-17)', returning: false,
    note: 'cloud-native distributed analytical database at its first tagged release; noted for the record rather than recommended, and it enters a category where DataFusion and Databend already have years of production mileage',
  },
  {
    name: 'kobe', url: 'https://github.com/kunobi-ninja/kobe', category: 'dev-tools/kubernetes', quadrant: 'dev',
    ring: 'Assess', maintenance: 'very actively maintained (Kunobi; same stable as kache)', latest: 'v0.39.0 (Aug 12, 2026)',
    adopters: 'none named',
    mentions: 'Rust & AI Weekly #7 (2026-08-11); Rust & AI Weekly #8 (2026-08-17)', returning: true,
    note: 'Rust operator that keeps pools of pre-warmed ephemeral Kubernetes clusters and hands them out as TTL-enforced leases; 0.39 hardens the lease lifecycle, which is exactly the part that bites when a lease expires mid-test',
  },
  {
    name: 'syd', url: 'https://gitlab.exherbo.org/sydbox/sydbox', category: 'agentic/sandboxing', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'actively developed, solo but long-running (Ali Polatel; 195+ releases; OpenSSF best-practices badge)', latest: 'v3.59.0 (Sep 1, 2026)',
    downloads: '~495k/month', adopters: 'packaged for Alpine, Arch, Exherbo and Gentoo; syd-oci variant runs under Docker/Podman/CRI-O',
    mentions: 'Rust & AI Weekly #9 (2026-08-24); Rust & AI Weekly #11 (2026-09-07)', returning: true,
    note: 'application kernel in Rust: implements a subset of the Linux kernel interface in user space and executes syscalls on behalf of the sandboxed process, so it does not carry the TOCTTOU hole that trapping sandboxes do. Runs as an unprivileged user with no SETUID and no eBPF, over Seccomp-BPF/Notify plus Landlock (ABI up to 7) and optional namespaces. Ioctl sandboxing is documented as the way to contain AI/ML workloads while still allowing PTY, DRM and KVM, which makes it the most direct answer available to "what confines the coding agent I let run shell commands". GPL-3.0, so it is a tool you run, not a library you link; Linux >= 5.19 only',
  },
  {
    name: 'OxiSH', url: 'https://github.com/djc/oxish', category: 'security/ssh', quadrant: 'dev',
    ring: 'Assess', maintenance: 'new public release after 20 months of private work (Dirkjan Ochtman; Trifecta Tech Foundation contributed, funded by the Sovereign Tech Agency)', latest: 'announced Aug 13, 2026',
    adopters: 'none; author is about to start dogfooding on his own server',
    mentions: 'Rust & AI Weekly #9 (2026-08-24)', returning: false,
    note: 'memory-safe SSH server with a sans-I/O protocol core and a pluggable crypto backend (graviola by default, aws-lc-rs for portability and FIPS mode). Deliberately tiny algorithm set: hybrid post-quantum mlkem768x25519-sha256 key exchange, Ed25519 and ecdsa-sha2-nistp256 keys, AES-128-GCM, SHA-256. Author maintains rustls, Quinn and Hickory DNS, reviewed historic OpenSSH CVEs while designing, and says plainly it is not production-ready: no forwarding, no scp/sftp, no password auth, no Windows, no external audit funded yet',
  },
  {
    name: 'tokio_with_wasm', url: 'https://github.com/cunarist/tokio-with-wasm', category: 'dev-tools/wasm', quadrant: 'dev',
    ring: 'Assess', maintenance: 'actively maintained, small team (Dong-Hyun "Danny" Kim / Cunarist; also Rinf)', latest: 'v0.9.0 (2026)',
    downloads: '~1.6M all-time', adopters: 'Rinf (Rust-in-Flutter) is the reference consumer',
    mentions: 'Rust & AI Weekly #9 (2026-08-24)', returning: false,
    note: 'This Week in Rust 665 Crate of the Week, self-suggested: drop-in tokio modules for wasm32 browser targets, where threads, time, file IO and network IO are all restricted. Lets one codebase target native and browser, which is the plumbing you need to run the same Rust agent or inference glue server-side and client-side. It is a compatibility shim over web APIs, not real tokio, so the semantics differ where the browser makes them differ',
  },
  {
    name: 'cargo-pgo', url: 'https://github.com/Kobzol/cargo-pgo', category: 'dev-tools/build', quadrant: 'dev',
    ring: 'Trial', maintenance: 'maintained, solo (Jakub Beránek / Kobzol, who also runs rustc perf triage)', latest: 'v0.2.9',
    adopters: 'used across the Rust performance community; rustc itself is PGO-built',
    mentions: 'Rust & AI Weekly #9 (2026-08-24)', returning: false,
    note: 'rust-alternative-to Go\'s built-in PGO (go build -pgo): a cargo subcommand that wires up instrumentation, profile merging and BOLT so profile-guided optimisation is three commands instead of a research project. Surfaced by pairing Daniel Lemire\'s Go PGO measurements with this week\'s rustc stabilisation of -Zprofile-sample-use. The honest gap is that Go ships PGO in the toolchain and Rust does not: this is a third-party subcommand, BOLT is Linux-only, and the whole thing is worthless without a representative workload to profile',
  },
  {
    name: 'cargo-acl (Cackle)', url: 'https://github.com/cackle-rs/cackle', category: 'security/supply-chain', quadrant: 'dev',
    ring: 'Trial', maintenance: 'maintained but slow-cadence, effectively solo (David Lattimore, who also writes the wild linker); 9 releases, 634 commits', latest: 'v0.9.1 (May 7, 2026)',
    stars: '~274★', adopters: 'none named publicly; ships a GitHub Action (cackle-action)',
    mentions: 'Rust & AI Weekly #10 (2026-08-31); Rust & AI Weekly #12 (2026-09-14)', returning: true,
    note: 'Second mention at #12 as the Rust seat opposite Go\'s gomodjail 2.0 (Akihiro Suda): both answer "which of my dependencies may touch the network or the filesystem" at build time by static analysis, and gomodjail 2.0 got there by demoting its 1.x runtime seccomp mode to legacy, so Go converged on Cackle\'s shape; verdict holds at Trial. Code ACL checker: analyses every crate in the dependency tree for which API categories it actually reaches (net, fs, process, unsafe) and fails the build when a data-processing crate starts touching sockets. With bubblewrap installed it runs build scripts, tests and rustc itself inside a sandbox, and each build script gets its own sandbox config, which is the exact control the arrayref/proc-macro1 attack of 2026-08-20 defeated (a build script that downloaded and ran a remote payload). Linux only. The README is unusually honest that a determined attacker can circumvent detection and that this supplements rather than replaces review. Exit cost is zero (a CI job and a cackle.toml), entry cost is the config pass over your tree',
  },
  {
    name: 'cargo-vet', url: 'https://mozilla.github.io/cargo-vet/', category: 'security/supply-chain', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (Mozilla); 9 official audit registries including Mozilla, Google and the Bytecode Alliance', latest: 'in continuous use; ecosystem measured Aug 12, 2026 by Light Squares',
    adopters: '408 public repos incl. Firefox, Chromium, Tauri, Wasmtime; 326 of them import at least one audit feed',
    mentions: 'Rust & AI Weekly #10 (2026-08-31)', returning: false,
    note: 'enforces that every active dependency is audited or explicitly exempted, so it can stop malicious code entering the build rather than reacting to a CVE later. Light Squares measured the real cost in 2026: adoption up 101% this year, but the median project carries 131 exemptions, the median fully-vetted project faces 8.7k changed lines of review per week (50k at p90), the median lag from a crates.io release to its first registry audit is 29 days, and 40% of adopted RustSec fix versions never got audited at all. Trial rather than Adopt precisely because of that burden: the safe-to-run gate in CI before any build step is the high-value slice, and full vetting is an FTE conversation',
  },
  {
    name: 'swift-topomap', url: 'https://github.com/swiftlogicsystems/swifttopology', category: 'dev-tools/observability', quadrant: 'dev',
    ring: 'Assess', maintenance: 'brand new, single vendor (SwiftLogic Systems; Ankur Rathore self-suggested it); 44 commits, first open-source release', latest: 'v0.2.3-beta (Aug 2026)',
    stars: '0★ at time of writing', adopters: 'none; validated by the vendor on Intel Xeon bare metal',
    mentions: 'Rust & AI Weekly #10 (2026-08-31)', returning: false,
    note: 'This Week in Rust 666 Crate of the Week: a ratatui TUI that maps NUMA nodes, L3 cache boundaries and cores from a native sysfs parser (no libhwloc) and overlays live IPC and cache-miss counters via eBPF CO-RE, so you can tell a core that is computing from a core that is stalled on memory. Relevant to anyone whose inference server or tokenizer reads as 100% CPU without getting faster. Caveats: Linux and eBPF only, beta, zero external adopters, the documented install is curl-to-sudo of a release binary, and the credits state the architecture and kernel eBPF C were developed via AI pair programming with Gemini, which is a disclosure worth having and also a reason to read the kernel-adjacent code before running it as root',
  },
  {
    // Display name abbreviated for the radar legend; published crate name is r3bl-rust-analyzer-mcp-server.
    name: 'r3bl-ra-mcp-server', url: 'https://crates.io/crates/r3bl-rust-analyzer-mcp-server', category: 'agentic/mcp', quadrant: 'agentic',
    ring: 'Assess', maintenance: 'actively maintained inside r3bl-open-core (Nazmul Idris)', latest: 'published on crates.io; design write-up dated Aug 22, 2026',
    adopters: 'the author, driving Antigravity, Claude Code and Cursor against rust-analyzer',
    mentions: 'Rust & AI Weekly #10 (2026-08-31)', returning: false,
    note: 'MCP server that bridges coding agents to a rust-analyzer LSP subprocess, so an agent asks the type system where a symbol is used instead of grepping. Notable less for the bridge than for the argument attached to it: Idris deliberately left Tokio out in favour of a synchronous three-thread pipeline over stdio, on the grounds that a 1:1 local pipe gets no benefit from a work-stealing multi-threaded runtime and pays for it in accidental complexity. Assess: useful today, single maintainer, and the interesting artefact is the reasoning rather than the code',
  },
  {
    name: 'comrak', url: 'https://github.com/kivikakk/comrak', category: 'data/markdown', quadrant: 'data',
    ring: 'Adopt', maintenance: 'actively maintained and partly funded (Asherah Connor / kivikakk; in scope of her paid work since Sep 2025)', latest: 'v0.54.x line (exact release date unverified this run)',
    stars: '~1.7k★', adopters: 'wide; backs commonmarker (Ruby), MDEx (Elixir) and Python bindings, 148 crates depend on it',
    mentions: 'Rust & AI Weekly #10 (2026-08-31)', returning: false,
    note: 'rust-alternative-to Goldmark 2.0 (Go), whose headline feature this week was position info on every AST node. Comrak is the Rust CommonMark/GFM parser that already reports sourcepos, builds a real mutable AST, and passes 652/652 CommonMark and 670/670 GFM tests. The AI-adjacent reason to care: RAG chunking that carries byte offsets lets you cite the exact source span rather than a whole document. It models cmark-gfm closely, which makes it predictable and slower than pulldown-cmark (the no-AST parser rustdoc uses); pick comrak when you need to walk or rewrite the tree, pulldown-cmark when you need throughput',
  },
  {
    name: 'wasmi', url: 'https://github.com/wasmi-labs/wasmi', category: 'agentic/wasm-runtime', quadrant: 'agentic',
    ring: 'Trial', maintenance: 'very actively developed but single-maintainer, and the funding ends in October 2026 (Robin Freyler / robbepop; Stellar Development Foundation sponsored full-time work from Oct 2024)', latest: 'v2.0.0 (Sep 1, 2026)',
    adopters: 'Stellar Soroban, Ripple, Typst plugins, Zellij plugins, Josh, Firefly Zero',
    mentions: 'Rust & AI Weekly #11 (2026-09-07)', returning: false,
    note: 'Portable Wasm interpreter with no JIT, so it runs where W^X and mmap-exec are forbidden, and it meters fuel, which is the only way to put a hard bound on code you did not write. 2.0 is ~2.2x faster than 1.0 on the wasmi-benchmarks geomean (Apple M2 Pro) and now matches Wasm3 and Stitch, the fastest portable interpreters, while keeping module-related rather than instance-related bytecode so every instance of a module shares one IR. Four dispatch modes (direct-threaded, indirect-threaded, switch-loop, call-loop) behind an auto-dispatch feature; accumulator registers replace stack-slot decoding; lock-free append-only CodeMap so a call is zero look-ups. The most quotable finding is a deoptimization: Rust 1.92 enabled the DestinationPropagation MIR pass by default, which collapsed two dispatch paths into one csel and one branch site, wrecking branch prediction. Undoing that lifted CoreMark from ~2800 to over 4200, a ~50% win from the single most important "optimization" in the release, and the same pass had cost Stitch ~30%. Adoption cost is a real 1.0-to-2.0 migration (guide published); exit cost is low because the input is standard Wasm. Trial rather than Adopt purely on stewardship: Freyler is looking for sponsorship or a role that leaves room for Wasmi',
  },
  {
    name: 'Kani', url: 'https://github.com/model-checking/kani', category: 'dev-tools/verification', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (AWS applied-science team; Rahul Kumar, Felipe Monteiro, Michael Tautschnig)', latest: 'v0.63.0 (2026)',
    adopters: 'Firecracker and s2n-quic run proof harnesses on every change; the Rust std verification contest runs 16,748 harnesses in CI',
    mentions: 'Rust & AI Weekly #11 (2026-09-07)', returning: false,
    note: 'Bit-precise model checker for Rust with function contracts, loop contracts, quantifiers and stubbing. The reason it lands now is Autoharness, which generates proof harnesses at MIR level with no source changes: it enumerated the standard library and produced 16,748 harnesses (4,645 for unsafe functions, 1,126 for safe abstractions wrapping unsafe), of which 11,970 verified, against 725 hand-written Kani harnesses in the preceding fifteen months. The Rust Foundation write-up is unusually careful about weighting that number: only 989 functions are verified against full pre/postcondition contracts, and some verified unsafe functions passed only on unconstrained bit-valid inputs, which is triage signal rather than proof. The honest ceiling is generics, where Autoharness skips 9,600 functions because Rust monomorphizes at compile time, and concurrency, where the atomics and Arc challenges are still unsolved. Fifteen months of the campaign found zero previously unknown memory-safety bugs but did surface an incorrect SIMD shift result, missing unsafe annotations, wrong SAFETY comments and a panic-behaviour doc error',
  },
  {
    name: 'buf_read_splitter', url: 'https://crates.io/crates/buf_read_splitter', category: 'data/streams', quadrant: 'data',
    ring: 'Assess', maintenance: 'single author, small surface, reached 1.0.0 and says so (flo); MIT', latest: 'v1.0.0 (self-suggested Aug 28, 2026; exact publish date unverified this run)',
    adopters: 'none named',
    mentions: 'Rust & AI Weekly #11 (2026-09-07)', returning: false,
    note: 'This Week in Rust 667 Crate of the Week, self-suggested: wraps a reader and splits it into sub-streams on a byte pattern, so each segment is itself a Read you consume to EOF before calling next(). The design detail worth stealing is Options::set_limit_read, a per-segment byte cap so a stream with no separator in it cannot quietly eat your heap: a bound enforced by default rather than by whoever remembers. Useful where you are framing a byte stream you do not control, which in this newsletter means SSE frames off an LLM endpoint or separator-delimited document chunking before embedding. Assess: tiny, one author, no named adopters, and the author is candid that the algorithm was harder than expected, which is usually where the remaining bugs live',
  },
  {
    name: 'rustls', url: 'https://github.com/rustls/rustls', category: 'security/tls', quadrant: 'dev',
    ring: 'Adopt', maintenance: 'actively maintained and funded (Joe Birr-Pixton full-time via ISRG Prossimo; co-maintainers Dirkjan Ochtman and Daniel McCarney); Cure53 audit 2020; OpenSSF best-practices badge', latest: 'v0.23.44 (Sep 7, 2026); 0.24.0-dev.1 published Jul 23, 1.0 to follow 0.24',
    stars: '~7.6k★', adopters: 'Quinn, Hickory DNS, Linkerd (Buoyant), reqwest/hyper stacks; rustls-openssl-compat for C consumers',
    mentions: 'Rust & AI Weekly #12 (2026-09-14)', returning: false,
    note: 'Ten years old this month (first commit May 2, 2016; 0.1.0 Aug 27, 2016). Entered the radar on the anniversary post because the stewardship story is the lesson: the 0.23 line has shipped 43 non-breaking releases since Feb 29, 2024 while adding FIPS-certified crypto, certificate compression, Encrypted ClientHello and post-quantum key exchange. The next breaking release, 0.24, moves buffering outside the library (a TlsInputBuffer trait, plaintext decrypted in place and returned as a borrow), adds session types for the handshake so async, blocking and completion-based callers share one API, splits post-handshake send and receive into two Send objects so full-duplex workloads can double throughput, and moves crypto providers into separate crates (rustls-aws-lc-rs, rustls-ring) so feature-unification panics go away. Adopt for the 0.23 line today; budget the 0.24 migration as a real port and expect 1.0 after it bakes',
  },
  {
    name: 'tokio_rcu', url: 'https://github.com/roeeshoshani/tokio_rcu', category: 'infra/concurrency', quadrant: 'dev',
    ring: 'Assess', maintenance: 'brand new, solo (Roee Shoshani); 226 commits; MIT', latest: 'v0.2.1 (Sep 17, 2026); 0.2.0 Sep 15',
    stars: '38★', adopters: 'none',
    mentions: 'Rust & AI Weekly #12 (2026-09-14); Rust & AI Weekly #13 (2026-09-21)', returning: true,
    note: 'Verified Sep 22 for #13: 0.2.0 Sep 15 and 0.2.1 Sep 17. rcu_block_on and enable_rcu already existed in 0.1.3; rename was rcu_ptr::RcuPtr to rcu_box::RcuBox. Removed thread-local live-guard reader bookkeeping; synchronize_rcu gained include_calling_thread. PR 6 renamed existing Divan benchmark functions and reran them, without new workloads in that diff. 0.2.1 tightened RcuBox Sync to T: Send + Sync, fixed blocking-task stalls and added branch hints. Current i7-12700 read-only means: RcuBox 2.166-3.496 ms, arc-swap 23.87-132.9 ms across 1/8/16/32/64 tasks; author claims reads 9-40x faster and writes 2x slower, not independently rerun. The previous ~3x read/~3x write figures reported in #12 described the old README, not an error. Still needs tokio_unstable and on_after_task_poll, Linux or Windows, one runtime per process. Assess unchanged; benchmark multiple now source-verified, performance not independently validated',
  },
  {
    name: 'oracledb', url: 'https://github.com/oracle/rust-oracledb', category: 'data/database-driver', quadrant: 'data',
    ring: 'Assess', maintenance: 'brand new under Oracle Corporation stewardship (Anthony Tuininga, python-oracledb author); 9 commits in the public repo; three betas in four weeks; took over the crate name from Muhammed Durakovic\'s community thin driver (his 0.5 to 0.9.1 are yanked; it continues as oraclemcp-driver-cx)', latest: 'v26.0.0-beta.3 (Sep 8, 2026); beta.1 mid-Aug',
    stars: '7★', adopters: 'none yet; Oracle-maintained',
    mentions: 'Rust & AI Weekly #12 (2026-09-14)', returning: false,
    note: 'rust-alternative-to Go\'s go-oracledb, which Go Weekly 617 flagged as Oracle\'s first official pure-Go driver; the same week Oracle published beta.3 of the Rust one, and almost nobody noticed. Pure Rust thin driver speaking TNS directly, no Instant Client or OCI, Rust 1.89+, Oracle 12 through 26ai, with compressed fetch, statement caching, DRCP, VECTOR and JSON types, and an optional Arrow feature that returns query results as RecordBatches. Assess: an official vendor driver at beta.3 with a single-digit commit count is a stewardship signal and a maturity warning in the same sentence; the community driver it replaces is the fallback if the vendor loses interest. Watch for the sync-only API growing an async story',
  },
  {
    name: 'dial9', url: 'https://github.com/dial9-rs/dial9', category: 'dev-tools/observability', quadrant: 'dev',
    ring: 'Trial', maintenance: 'actively maintained (Russell Cohen / rcoh, Jess Izen / jlizen, Carl Lerche / carllerche are crate owners; 18 named 0.5 contributors incl. David Tolnay); Apache-2.0; 534 commits', latest: 'v0.5.1 (Sep 17, 2026); 0.5.0 Aug 26; renamed from dial9-tokio-telemetry (~750k downloads under the old name)',
    stars: '~507★', adopters: 'AWS services (early adopters named in the Tokio blog post); Ditto runs the CPU profiler on production Android behind a feature flag',
    mentions: 'Rust & AI Weekly #13 (2026-09-21)', returning: false,
    note: 'Verified Sep 22: flight recorder for Tokio and Rust applications, storing polls, parks, wakes, scheduling delay, allocations, CPU profiles, spans and socket telemetry. Typically under 5% overhead is the project\'s March introduction claim, not independently validated for 0.5 or a user workload. 0.5 made Tokio an optional Source, added trigger-mode ring buffers, native spans and multi-trace analysis; tokio_unstable optional with narrower task coverage. 0.5.1 adds trace system metadata, FreeBSD telemetry and viewer points of interest, fixes task dumps/rotation/liveset reallocations, deprecates RecorderSourceExt methods and marks sealing extension traits breaking. Principles post Sep 13 (updated Sep 15) credits Alice Ryhl and Saghm Rossi; published mini-Redis p99 2.548 to 0.320 ms. Trial: early AWS use; measure workload overhead and read migration guide; full task visibility requires tokio_unstable',
  },
  {
    name: 'zenjpeg', url: 'https://github.com/imazen/zenjpeg', category: 'data/image-codec', quadrant: 'data',
    ring: 'Assess', maintenance: 'actively developed, effectively solo but funded (Lilith River / Imazen, full-time on image-processing ecosystem since 2011; 2,599 commits; README reports 930+ tests); AGPL-3.0 or commercial ($1 startup licence under $1M revenue AND fewer than five employees; sliding-scale subscription)', latest: 'v0.8.4 (Jun 1, 2026); 14 GitHub releases; formerly published as jpegli-rs',
    stars: '~15★', adopters: 'Imazen\'s own Imageflow pipeline; none named externally',
    mentions: 'Rust & AI Weekly #13 (2026-09-21)', returning: false,
    note: 'This Week in Rust 669 Crate of the Week, suggested by Kornel. Pure Rust JPEG encoder and decoder that began as a port of Google\'s jpegli and after six rewrites diverged: #![forbid(unsafe_code)] with safe SIMD via archmage tokens, streaming single-pass encode and decode with bounded memory and DoS limits, parallel decode, adaptive and trellis quantization, XYB, UltraHDR gain maps and JPEG-to-JPEG recompression. Author-published numbers (Ryzen 9 7950X), not independently rerun: baseline decode 0.94x libjpeg-turbo, progressive 1.35x faster, parallel decode of a 4096px image 0.13x the C time; encode wins 81% of a 337-photo corpus against mozjpeg at matched size. AI disclosure: developed with Claude. Assess for one reason above all: AGPL-3.0 or pay, which is a legal conversation before it is a technical one, and the decoder API is still marked prerelease; zune-jpeg and image remain the permissively licensed defaults',
  },
  {
    name: 'html2text', url: 'https://github.com/jugglerchris/rust-html2text', category: 'data/text-extraction', quadrant: 'data',
    ring: 'Trial', maintenance: 'maintained, one primary maintainer (Chris Emerson / jugglerchris), with other contributors; first release Dec 21, 2016; MIT; ~245★', latest: 'v0.17.1 (Apr 19, 2026)',
    downloads: '~6.1M all-time (crates.io); ~521k/month (lib.rs), checked Sep 22', adopters: 'historical lib.rs trending claim unverified this run; absent from Sep 22 live list',
    mentions: 'Rust & AI Weekly #13 (2026-09-21)', returning: false,
    note: 'rust-alternative-to Go\'s k3a/html2text 1.5, which Go Weekly 618 listed as a zero-dependency HTML-to-plain-text converter. The Rust crate does the harder version of the job: a real layout pass over html5ever\'s DOM that renders tables, lists, links and wrapping to a target width, with rich and coloured output modes. That matters for RAG ingestion, where the text you embed should preserve table structure rather than flatten it. Trial rather than Adopt: one primary maintainer since 2016 is a stewardship risk however steady the cadence, and 0.x versioning still moves the API',
  },
  {
    "name": "Jiff",
    "url": "https://github.com/BurntSushi/jiff",
    "category": "data/datetime",
    "quadrant": "data",
    "ring": "Trial",
    "maintenance": "Andrew Gallant; major release and patch history reviewed November 23, 2026",
    "latest": "1.0.2 (November 21, 2026); Rust 1.85",
    "adopters": "Maintainer names Cargo, uv and Jujutsu; no fresh independent deployment survey",
    "mentions": "Rust & AI Weekly #21 (2026-11-23)",
    "returning": false,
    "note": "Trial for datetime migration. Zoned becomes ZonedDateTime; timestamp subtraction changes and SystemTime conversions become fallible. Test persisted records and transition policy. Unlicense OR MIT; MIT terms reviewed."
  },
  {
    "name": "TIRx Rust",
    "url": "https://github.com/apache/tvm-tirx",
    "category": "inference/compiler-analysis",
    "quadrant": "inference",
    "ring": "Assess",
    "maintenance": "Apache source and November 16 architecture article reviewed November 23, 2026",
    "latest": "Source 8856236965d5b35cf7f6f3d3e72e71a3f1cedf60; no stable package-version claim",
    "adopters": "Project cites TIRx Harness; no independent production deployment verified",
    "mentions": "Rust & AI Weekly #21 (2026-11-23)",
    "returning": false,
    "note": "Assess read-only IR traversal and unfamiliar-node validation. Generated layouts checked from compiled library per project documentation; acceptance checks proposed, not run. Apache-2.0 root licence checked."
  },
  {
    name: 'Roto',
    url: 'https://codeberg.org/NLnetLabs/roto',
    category: 'dev/embedded-language',
    quadrant: 'dev',
    ring: 'Trial',
    maintenance: 'NLnet Labs; November 23 release with credited contributors',
    latest: '0.14.0 (2026-11-23); Rust 1.96',
    adopters: 'Project identifies Rotonda; no independent deployment survey',
    mentions: 'Rust & AI Weekly #22 (2026-11-30)',
    returning: false,
    note: 'Trial a narrow host interface; List contains/index by-value migration; untrusted scripts require process isolation and limits.',
  },
  {
    name: 'iOverlay',
    url: 'https://github.com/iShape-Rust/iOverlay',
    category: 'data/geometry',
    quadrant: 'data',
    ring: 'Trial',
    maintenance: 'Release-specific changelog and published test corpus inspected',
    latest: '9.2.1 (2026-11-27); Rust 1.88',
    adopters: 'Maintainer identifies geo as consumer',
    mentions: 'Rust & AI Weekly #22 (2026-11-30)',
    returning: false,
    note: 'Test touching holes, thin geometry, scale and coordinate bounds; no performance comparison reproduced.',
  },
  {
    name: 'ntpd-rs / Statime',
    url: 'https://github.com/trifectatechfoundation/statime',
    category: 'dev/time-synchronisation',
    quadrant: 'dev',
    ring: 'Assess',
    maintenance: 'Trifecta Tech published November 17 migration outline',
    latest: 'ntpd 1.9.0 stable; 2.0.0-alpha.20261113 prerelease; Statime 2.0 plan',
    adopters: 'Lets Encrypt 2024 deployment of ntpd-rs; not validation of planned 2.0',
    mentions: 'Rust & AI Weekly #22 (2026-11-30)',
    returning: false,
    note: 'Assess migration of binaries, systemd units and metrics; December 2.0 announcement is a plan, not a shipped stable claim.',
  },
]
