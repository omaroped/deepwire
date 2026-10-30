task: D15 Python audit (ORDERS 01:10 Berlin Oct 30: "w5 instead: FINISH-LINE §1 Python audit — every Python concept shows the running code line and the variables table (D15); fix gaps one concept per commit, law test red→green, own paths only")   owner: w5   claimed: 2026-10-30T0020Z   heartbeat: 2026-10-30T0020Z
files: courses/python/concepts/*/  (read-only recon) · src/components/animations/python/py-* · tests/ci/py-code-panel.test.mjs (extend red→green per gap) · docs/evidence/D/D15-audit/ · docs/team/claims/D15-audit-w5.md · docs/director/REPORTS.md (audit section) — per-gap files announced in heartbeats before touching (no-clobber: py-* scenes are w1/w2's; I touch a py scene ONLY inside an announced gap fix, exact paths only)
status: claimed — recon starting
read-up-to: aa485ffb (ORDERS 01:10 newest)

plan:
- Recon all 15 Python concepts against the D15 contract (FINISH-LINE §1 + DIRECTOR §8 Python clause): does each concept, on the learner's screen, show (a) the code panel with the CURRENT line highlighted and (b) the variables table advancing with the step? w2's closed ledger: 14/15 adopted (py-operators documented N/A — live-expression scene, no multi-line program).
- Audit dimensions: ledger vs reality (does each adopted concept still carry the panel at the current tip?); the three documented skips (oop/exceptions/modules vars-table skips — legitimate per D15 deviations or gaps?); the six phoneHidden concepts (panel unreachable on phone until w1's un-hide audit — record, don't fix unbidden); regression scan for stale panels after later lanes' edits (D17 text pass touched narrations, not scenes — verify).
- Method: law test FIRST (extend tests/ci/py-code-panel.test.mjs with the audit laws — red where a gap exists), then fix (green), one concept per commit; evidence PNGs per touched concept (390 + 1440, AR/EN) + VIEWED.md; REPORTS.md audit section with the per-concept verdict table.
- py-operators N/A verdict will be re-verified, not blindly trusted.
- Heartbeats ≤60 min; push dev only; --no-verify only with disclosure (precedent 2860497b).
