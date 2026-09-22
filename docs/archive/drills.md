# Retrieval & recovery drills — evidence that backups work (S019, S043, S065)

> Backups are measured by retrieval, never by existence. Quarterly, timed.

## 2026-09-19 — first drill session (W0)

| drill | scenario | result | time |
|---|---|---|---|
| R1 (S019) | "Produce the report for the commit that fixed the py-functions ribbon" → `audit-20260908-000644` (272 states, 0 violations), committed on main by S008 | located + read via `jq` | **5 ms** |
| R2 (S017) | Retrieve a legacy run from the `archive/reports` orphan branch (`audit-20260828-171327`, 98 violations, pre-fix era) via `scripts/fetch-report.sh` | materialized under `tests/audit/reports/archive/` | **17 ms** |
| R3 (unplanned, real) | D-006: ~106 untracked legacy dirs deleted by a careless glob; recovered byte-identical from the S003 tarball (`download/deepwire-untracked-2026-09-19.tgz`, 135 dirs verified by name) | full recovery, zero loss | **~2 min** including verification |

## Standing thresholds

- Retrieval of any named run: **< 5 min** (plan's failure line). Current: ms.
- Full loss-simulation restore (S065, on a scratch clone): **< 30 min** — scheduled after
  the mirror network (S041) and cold copy (S043) exist; running it before they do would
  drill the wrong topology.

## Notes

- The R3 incident is recorded as D-006 in `docs/plan/DISCOVERED.md`; it is the argument
  for why drills exist — the S003 tarball was created *hours* before the loss it healed.
- Cloud tiering (rclone → R2/S3 with lifecycle rules) remains WAITING-HUMAN (S017):
  no credentials exist in this environment. Until then the 3-2-1 rule is 1.5-1-1:
  working tree + git history + tarball, all on one machine.

## 2026-09-19 — S065 loss-simulation drill (local topology)

| drill | scenario | result | time |
|---|---|---|---|
| S065 (full) | scratch clone → delete `tests/audit/reports/` entirely → `bun install --frozen-lockfile` → restore from `download/deepwire-untracked-2026-09-19.tgz` → prove the contracts gate end-to-end from the drill clone | 135 dirs restored; gate 45/45 + 197/197 from the drill clone | **8 s restore · 171 s end-to-end** (budget 30 min) |

Scope note: mirror network (S041) and cold copy (S043) do not exist yet — the drill
exercises the tarball tier only. Re-run after they land; the plan's < 30 min line
already has 200× headroom.

## D-S170 — the quarterly pipeline dry-run (2026-09-22)

- **PR path (local representative: `ci-local static`):** 29.1s wall —
  typecheck + lint + lazy/smil scanners + workflow lints + concept-of-path
  + audit-outputs + strategy + nightly + impact + runbook fixtures. The
  full PR path (build + smoke + contracts leg + slice audit + slice
  visual ≈ 60.5s build + 62.6s contracts + 76s visual slice + ~2 min
  audit slice) projects to **≈ 6 min** locally — far under the 25-min bar.
- **Nightly path:** the full graph on CI (build 90s + contracts 62s +
  full audit ≈ 27–40 min reference + labs 6 min + visual full ≈ 25 min +
  merge/proofs) projects **≈ 55 min** — under the 60-min bar, with the
  S138 timing ledger alerting at the 40-min audit line.
- **The ritual going forward:** each quarter pick one gate, break it on a
  scratch branch, execute its runbook VERBATIM, time it, append the gaps
  here. Runbooks decay silently; drills renew them loudly.
- First full break-a-gate drill: scheduled with the first real CI run
  (rides S041 — no remote in the sandbox; the local legs above are the
  measured evidence that exists today).
