# Testing policy — flake law (S137)

> This file is POLICY, not prose. The gates are deterministic; this document
> defines the ONLY permitted exceptions and the bookkeeping that keeps them
> honest.

## The one retry law

**Retry ONLY infrastructure failures. Never retry a result.**

| failure class | retry? | why |
|---|---|---|
| browser fails to LAUNCH (Playwright executable, runner OOM at launch) | ✅ once | the result was never produced |
| runner lost mid-run (disk, network, preemption) | ✅ once | ditto |
| artifact upload/download transient (5xx) | ✅ once | ditto |
| audit violation, label shift, overlap | ❌ NEVER | the measurement IS the result — rerunning until green is how regressions ship |
| contracts clause failure | ❌ NEVER | the clause failed against MEASURED DOM state |
| visual/golden drift | ❌ NEVER | drift is data (see docs/perf/drift-rate.md) |
| quiz/census/count mismatch | ❌ NEVER | arithmetic has no mood |

A "flaky audit" does not exist. A non-deterministic gate is a **P1 bug** —
file it, reproduce it at workers=2, and fix the gate, not the run.

## Determinism anchors (already encoded, kept honest)

- **The workers=2 standing claim (S140):** the scene audit pins
  `--workers=2` — the proven memory-stable configuration, chosen after the
  default 4-Chromium-worker pool OOM'd 7 GB shared runners. At 2 workers
  there has been **no cross-worker flakiness, ever** — this sentence IS the
  claim. A single run that contradicts it (same SHA, same input, different
  verdict across workers) is a **P1 bug** and stops releases until explained.
- The deterministic audit freezes animations (`pauseAnimations` +
  `setCurrentTime`), waits for fonts + settle — same input, same verdict.
- Generated files (manifest, search index, STATUS) are byte-deterministic;
  the freshness gate fails on drift in the SAME commit (D-011 law).
- ci-timings and gate summaries render byte-identically from identical inputs
  (asserted in tests/gate-summary.test.mjs).

## Quarantine

A QUARANTINED test is excluded from the required set for a FIXED, dated window
— never indefinitely.

- Maximum quarantine: **14 days**. An expired quarantine entry FAILS the
  weekly review (it is either fixed or the platform has a standing P1).
- Quarantine applies to TESTS, never to gates as a whole. The audit gate
  cannot be quarantined; a specific malformed concept's contract clause can
  be, with the defect named.
- Every quarantine lives in `docs/ops/flaky.csv` with `expires=YYYY-MM-DD`.

## The ledger: docs/ops/flaky.csv

Every failure + every retry is APPENDED (append-only, like all ledgers):

```csv
date,run_id,job,check,classification,action,retried_ok,expires,note
```

- `classification`: `infra` (retryable) or `result` (never retried) or
  `quarantine`.
- A `result`-class row is a defect report by definition — its `note` points at
  the opened issue/finding id (D-registry).
- **Weekly summary** (the nightly run closest to Sunday, or the human in the
  weekly review): count rows by class, expire stale quarantines, and print the
  drift-rate ritual (`scripts/drift-rate.mjs`, docs/perf/drift-rate.md).

## What this policy forbids, in one line each

- Re-running a red gate until it turns green.
- "It passed the second time" as a merge argument.
- Indefinite quarantine ("skip for now").
- Editing a threshold (190/200 KB, 40-min audit alert) outside a main-branch
  commit with a rationale.
