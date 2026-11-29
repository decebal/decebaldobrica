# Portfolio production build reproduction

Use the [vercel-build-repro skill](skills/vercel-build-repro/SKILL.md) for failed portfolio deployments, including installation, compilation and Vercel packaging. Its folder is also installed under `~/.codex/skills/` on this machine.

The repository declares Bun 1.3.9 and tracks text `bun.lock`. From the repository root:

```sh
gtimeout -k 15 120 bun install --frozen-lockfile
```

Pass: exit 0 and unchanged lockfile. Build the portfolio app:

```sh
gtimeout -k 15 300 bun run --cwd apps/web build
```

Pass: exit 0 and static generation includes the affected article. Root `bun run build` builds all Turbo packages and is a different experiment.

With verified local Vercel project settings, also run:

```sh
gtimeout -k 15 300 vercel build --prod
```

Pass: exit 0, Build Output API version 3, expected prerendered article and static images, generated functions. This builds locally without deployment. Label synthetic settings as fixtures; their success does not establish the hosted environment's configuration.

The `Portfolio production build` workflow runs frozen installation and production compilation on Linux with Node 22 and the declared Bun version. Read its actual result before marking the PR ready. No branch-protection enforcement is claimed.

See the [investigation](../reports/2026-11-23-portfolio-build.md) for measured results and remaining limits.
