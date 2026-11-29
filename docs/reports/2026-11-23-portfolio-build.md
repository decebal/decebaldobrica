# Portfolio production build investigation

Updated November 29, 2026. The verified defect is a package-manager mismatch: `package.json` declared Bun 1.1.0 while the repository tracks a text `bun.lock`. Bun 1.1.0 rejects frozen installation. The fix pins tested Bun 1.3.9, removes the redundant Vercel install override and adds a Linux production-build check.

This fixes the reproduced installation contract. It does not establish the actual cause of the inaccessible hosted build failure.

## Evidence and regression boundary

The tested base is `63c5c90e4e9c358da8c05f1c655f58b5c5a8cb70`. GitHub reported production deployment `dpl_D2JzdL9htGNmfqdjj965P7kviwqo` failed. Earlier commit `50c972a` also failed; `271f8e1` succeeded. Commit `50c972a` introduced text `bun.lock` without updating the declared `bun@1.1.0`.

Reproduction used an isolated worktree, macOS arm64, Node 26.0.0, Bun 1.3.9, Next 15.5.29 and Vercel CLI 48.4.1. The Vercel adapter independently selected Bun 1.4.3 for its installation step. The user's dirty primary checkout was preserved.

| Check | Observed result |
| --- | --- |
| Bun 1.1.0 frozen install, lifecycle scripts disabled | Exit 1: `lockfile had changes, but lockfile is frozen` |
| Bun 1.3.9 frozen install | Exit 0; tracked lockfile unchanged |
| Portfolio `next build` | Exit 0; all 248 pages generated, including issue #21 |
| Local Vercel packaging | Exit 0 in 28 seconds; Build Output API v3 and generated article verified |
| Built-app HTTP smoke checks | Article, both images, RSS and sitemap returned 200 |
| Skill validator | Passed |

The [Vercel package-manager documentation](https://vercel.com/docs/package-managers) explains that overriding the install command can select an older available package manager. Removing the custom `bun install` command restores automatic lockfile-based detection. The Bun version actually used by the failed hosted deployment remains unknown.

Recorded evidence: [old Bun failure](assets/portfolio-build/bun110-frozen.txt), [Next build](assets/portfolio-build/next-build.txt), [Next stderr](assets/portfolio-build/next-stderr.txt), [Vercel build](assets/portfolio-build/vercel-build.txt), [Vercel stderr](assets/portfolio-build/vercel-stderr.txt), and [production HTTP results](assets/portfolio-build/http.json).

## Reproduce the checks

From the repository root:

```sh
gtimeout -k 15 120 bun install --frozen-lockfile
```

Pass: exit 0 and no tracked lockfile change. Then:

```sh
gtimeout -k 15 300 bun run --cwd apps/web build
```

Pass: exit 0 and the generated route list contains `/blog/2026-11-23-rust-ai-weekly-21`.

Local Vercel packaging uses `vercel build --prod`. This investigation used an ignored synthetic project-settings fixture: framework `nextjs`, root `apps/web`, Node target `22.x`, and local-only project/organisation IDs. No hosted project was created or linked. No production environment variables were downloaded. The fixture tests packaging under those assumptions; it is not a retrieved copy of hosted settings.

See [reproduction runbook and installed skill](../runbooks/vercel-build-reproduction.md).

## Coverage and limits

`Portfolio production build` installs the frozen graph with Bun derived from `package.json`, then runs the app's actual production build on Linux and Node 22. Every command and the job have bounded deadlines. Read its PR result separately from these local macOS results. No branch-protection enforcement is claimed.

The original Next build settings skip TypeScript validation and linting; this change does not claim to enable them. Existing nonfatal AI SDK dynamic-import, native-bigint fallback and edge-runtime warnings remain visible in build logs. Calendar warnings reflect absent local credentials; production integrations were not exercised.

Both local Next compilation and Vercel packaging passed during the November 23 investigation before the toolchain correction. No application-code compile failure was reproduced. Hosted dashboard access is unavailable, and the CLI account cannot access the old project. Matching hosted failure logs and hosted validation of the fix remain unverified. No deployment, newsletter send or social post is part of this PR.
