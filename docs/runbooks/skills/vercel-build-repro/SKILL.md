---
name: vercel-build-repro
description: Reproduce failed Next.js Vercel builds locally, distinguish install, compilation and function-packaging failures, and verify a scoped fix. Use for failed portfolio deployments or when development rendering passes but publication fails.
---

# Reproduce a Vercel build

Diagnose the failing phase before changing application code. A development route returning 200 does not establish that a production build or Vercel function packaging succeeds.

## Establish the failing input

- Read the failed deployment's SHA, target, project and scope from its actual deployment record or GitHub status. Compare a nearby successful SHA.
- Use the installed `vercel --help` and subcommand help. Older CLIs may lack flags shown in newer skills; CLI 48.4.1 lacks `project inspect --non-interactive`.
- Verify project identity before project-aware commands. An authenticated CLI can belong to a different account from the browser. A missing deployment in that account does not establish that deployment was deleted.
- Prefer `vercel inspect <deployment> --logs` for build logs. Capture package-manager version, install/build commands, root directory, Node version and first fatal error. Avoid printing environment values or credentials.
- If access is missing, continue independent local work. State which hosted settings are unknown. Preserve existing approval restrictions rather than trying another account or browser route to evade them.

## Reproduce in an isolated checkout

Use the failed SHA in a clean worktree. Preserve the user's dirty checkout. Follow current Git, compiler-concurrency and deadline rules.

1. Compare `packageManager`, the tracked lockfile format and the installed package-manager version. Install using the declared version and frozen lockfile. Test installation separately from compilation.
2. Run the app's actual production build from its configured root. In this repository the portfolio root is `apps/web`; `bun run build` there runs `next build`. Root `bun run build` runs all Turbo packages and is a different experiment.
3. Capture stdout and stderr separately if shell policy rejects `2>&1`. Retain the process exit code. A timeout does not establish a source defect.
4. If Next succeeds, run local `vercel build --prod` with verified downloaded project settings when available. Inspect `.vercel/output/config.json`, static output and generated functions; do not stop at compilation success.
5. A local settings fixture may test packaging without linking or deploying. Label it explicitly as a fixture, keep it ignored, and record every assumed setting. Never describe fixture output as reproduction of the hosted environment. Do not download production secrets merely to render public editorial routes.

For bounded commands use `gtimeout -k 15 300` on this Mac or `timeout -k 15 300` on Linux. Keep one deadline for each operation. Keep child processes owned and reap them.

## Distinguish causes

- Text `bun.lock` and Bun 1.1.0 are incompatible for frozen installation. Bun 1.1.0 may ignore that text lockfile, resolve a new graph and create `bun.lockb`. Compare resolved versions, not just exit status.
- A custom Vercel install command can change package-manager selection. Check current official package-manager documentation and hosted logs before attributing a remote failure to it.
- A fresh installation can resolve a different Next patch from a stale local `node_modules`. Record exact versions in both runs.
- Parse/render failures, missing environment variables, bundling errors, native bindings, memory limits and packaging limits require different fixes. Reduce the first fatal error; warnings alone do not establish failure.
- If local compilation and packaging both pass, say so. Fix independently reproduced defects, but do not claim the hosted incident is solved without a successful hosted build of the fix or matching fatal logs.

## Verify and retain evidence

Repeat the failing command after the smallest fix. Start the production server and request the affected article, both images, RSS and sitemap where relevant. Verify artifact content and status, then stop and reap the server.

Store a concise indexed report under `docs/` with before SHA, exact commands, exit codes, version matrix, relevant log excerpts and limits. Add a production-build CI check when missing. Distinguish advisory CI from branch protection.

Use one live branch and one PR for the fix and its build coverage. Publication, deployment, newsletter sends and social posts still follow their existing authorisation boundaries.
