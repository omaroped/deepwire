# CI — DeepWire عربي gate graph

> The on-call reads a TABLE, not YAML. Everything below is wired in
> `.github/workflows/ci.yml` (workflow `CI`) + `title-lint.yml`.
> Durations are reference figures from the 2026-09-21 local verification
> runs on the real build (shared runners run ~2× slower than the
> reference machine — the leashes in ci.yml already account for that).

## The one graph

```
build ─┬→ contracts (matrix ×4: networking·robotics·python·drones)
       ├→ scanners        ├→ audit (shards ×4) ─→ audit-merge
       ├→ labs            ├→ offline
       ├→ bundle-budget   └→ summary (always — reports on the rest)
```

**ONE build in the graph** (S127). Every downstream job downloads
`build-standalone` and boots it on `:3100` — nobody rebuilds.

## The cache policy (S143) — governed by THE ONE CACHE LAW (S158)

> **Caches speed builds and dependencies; evidence regenerates every run, always.**
> Evidence-from-cache is how false greens are manufactured. This law is
> absolute: no cache key may ever cover an audit report, a contract
> verdict, a golden frame, a census, or any other proof artifact. The
> pinned image COPYes the vendored runtimes (Pyodide, Monaco) — a runner
> downloads nothing mid-job, forever.

Mechanical governance: every cache step is checked by
`scripts/cache-policy-lint.mjs` (in gates:fast via
`scripts/workflow-lint.sh`) and every job logs its hit-rate to the
run summary — degradation becomes VISIBLE instead of mysterious.
Prune: `hygiene.yml` evicts stale caches WEEKLY (stronger than the
quarterly prune the plan asked for).

| key prefix | path | scope | lifetime policy | why |
|---|---|---|---|---|
| `bun-{runner.os}-{bun.lock hash}` | `~/.bun/install/cache` | every job that installs | lockfile-hash: bump = invalidate | install seconds, not minutes |
| `pw-{runner.os}-{bun.lock hash}` | `~/.cache/ms-playwright` | jobs driving a browser | lockfile-hash | the one heavyweight (~150 MB) |
| `nextbuild-{runner.os}-{sha}` (restore-keys: sha prefix) | `.next/cache` | build job ONLY | per-SHA primary key — short-lived BY CONSTRUCTION; LRU evicts at 7 days idle | incremental rebuild feed; a fresh commit never directly reuses a stale entry |
| pyodide runtime | — | — | NO cache — it ships IN-REPO (S131) and rides the artifact | a cache entry for something already versioned in the repo is a second source of truth |

Hit-rate line format: `cache hit-rate: bun=<HIT\|MISS\|none> pw=… nb=…` —
`none` means the job has no such cache. A cache step without an id, an
ungoverned key prefix, a browser install without a `pw-` restore, a job
with caches but no hit-rate step, or a second `nextbuild-` consumer is a
cache-policy-lint violation, not a review note.

## The table

| job | gate (what it proves) | reference duration | leash | what a FAILURE means | runbook |
|---|---|---|---|---|---|
| `build` | lint + typecheck + the ONE build; emits the module matrix DERIVED from the canonical registry | 4–6 min | — | compile-class regression; SWC codegen suspect if scanners passed | [build](runbooks/build.md) |
| `scanners` | trio: lazy-registry sync · SMIL choreography law · SWC orphan tempvars (built chunks) | < 1 min | 5 min | a REAL production-crash-class finding — never a retry | [scanners](runbooks/scanners.md) |
| `contracts (×4)` | 517 teaching clauses probed against the live DOM, AR+EN, per module | ~5 min/leg | 20 min | an animation stopped TEACHING something — clause carries measured evidence | [contracts](runbooks/contracts.md) |
| `audit (×4)` | deterministic scene audit, ¼ catalog per shard (bounds, text-overlap, page-errors, AR+EN, workers=2, sha256-assigned slices) | 7–17 min/leg | 60 min/leg | a label moved >2px, texts overlap, or a page error — never ships | [audit](runbooks/audit.md) |
| `audit-merge` | a silently skipped shard is IMPOSSIBLE: all 4 shard reports present, Σ states = manifest-derived expectation, disjoint concept ownership, 0 violations → the merged "all states proven" verdict | < 1 min | 10 min | a shard is missing, under-ran, or reported violations — the full-catalog proof is REFUSED | [audit](runbooks/audit.md) |
| `labs` | 184 lab states with REAL Pyodide execution (runtime ships in-repo) | ~6 min (measured 2026-09-21: 360.9s) | 30 min | a lab broke its state machine or Pyodide execution | [labs](runbooks/labs.md) |
| `offline` | PWA: SW caches shell, platform boots network-cut; python lab executes real CPython offline | ~3 min | 15 min | the offline promise broke (SW precache vs routes) | [offline](runbooks/offline.md) |
| `bundle-budget` | initial-route JS: warn >190 KB, fail >200 KB, reported as a DELTA vs `docs/perf/bundle-baseline.json` (baseline 189.61 KB, 2026-09-21) | ~2 min | 10 min | an unexplained chunk grew — dependency leak until proven otherwise | [bundle-budget](runbooks/bundle-budget.md) |
| `summary` | the gates-bot: ONE idempotent PR comment, red first, runbook triage inlined; never required | < 1 min | 5 min | cannot fail the pipeline (it exists to report on failures) | — |

`title-lint / title` — Conventional-Commit + step-id PR titles (S035), 72 chars.

## Laws the graph encodes

- **Red means FAILED. Cancelled means "— skipped".** Never conflated (S133).
- **fail-fast: false** on the contracts matrix — one flaky module cannot mask
  the rest (S128).
- **Concurrency is asymmetric on purpose** — PRs cancel superseded runs;
  `main` ALWAYS runs to completion (it feeds S138 timings + S129 baseline) (S130).
- **No `[skip-gates]` token exists.** Every path to merge passes the gates (S133).
- **Triggers**: every push/PR · nightly 02:17 UTC (off the hour on purpose) ·
  `workflow_dispatch` for pre-release full runs (S135).
- **Costs are watched**: durations land in `docs/ops/ci-timings.csv`
  (`scripts/ci-timings.mjs`); an audit run > 40 min alerts (states grow
  ≈144 per concept) (S138); weekly cache hygiene in `hygiene.yml` (S140).


## The constitution (S161)

**A RED NIGHTLY ON MAIN = DEPLOY FREEZE until the tracking issue closes.**
CI truth outranks release enthusiasm — always. The nightly responder
(S152) owns the diary: every nightly result auto-comments on the tracking
issue, green closes it, red opens it with the runbook's first three lines.
A deploy made under an open red-nightly issue is a PROCEDURAL INCIDENT
even if the release itself succeeds.

## Reproduce locally

`bash scripts/ci-local.sh [job]` — `static`, `build`, `scanners`,
`contracts MODULE`, `budget`, `smoke`, or no-arg for static+build (S139).
The local runs exercise the SAME commands the jobs run; "works locally"
and "works in CI" are the same sentence.
