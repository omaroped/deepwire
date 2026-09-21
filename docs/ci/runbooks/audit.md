# Runbook — audit

A violation row carries route, lang, and the >2px label shift or overlap pair — screenshot it first.

Reproduce the single route: `AUDIT_BASE_URL=http://localhost:3100 node tests/audit/run-audit.mjs --concepts=<id>`.

Check the drift-rate ledger (docs/perf/drift-rate.md) — unexplained drift is a P1 per the flake policy.


Owner: platform owner · Expected duration: full catalog ≈ 27 min reference / 60 min shard leash · Escalation: unexplained drift or a 2nd red = P1 (flake law, docs/testing.md).
