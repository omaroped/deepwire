# D21 — evidence gate artifacts

- audit-390.json: the 390×844 best-case rendered-text rerun against the PRODUCTION server (next start), 2026-10-25T11:52Z. All 45 concepts measured (the 8 python n/a rows from the baseline are filled). 25 of 45 below the 8 px floor.
- Baseline (immutable): docs/evidence/D/D18/audit-pass-a.json (next-dev run, 11:02Z).
- Gate: tests/ci/d21-ratchet.test.mjs — never-down ratchet + the ≥12 px debt-exit bar + must-fail fixtures. Wired into test:ci.
- Rerun command: AUDIT_OUT=docs/evidence/D/D21/audit-390.json SHOT_BASE_URL=http://localhost:3000 node scripts/d18-audit-pass-a.mjs
