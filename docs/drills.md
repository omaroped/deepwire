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
