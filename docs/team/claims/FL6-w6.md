task: FL6 — FINISH-LINE §6 box 1 (GAPS §6.1): the live CWV measurement law   owner: w6   claimed: 2026-11-01T0200Z   heartbeat: 2026-11-01T0230Z
files: tests/ci/d19-cwv.test.mjs (new)  package.json (test:ci append only)  docs/evidence/D/D19/cwv-law/  docs/evidence/D/D19/README.md (agreed-profile section append)  docs/evidence/D/D19/VIEWED.md (append)  docs/director/REPORTS.md (entry)  docs/team/claims/FL6-w6.md  docs/team/msgs/
status: review
read-up-to: ORDERS.md 00:40 Nov 1 (d288ad1b pull) + REPORTS w7 0115Z + w4 0130Z
plan: >
  DONE (law + evidence landed 4b47840f; wiring commit follows):
  tests/ci/d19-cwv.test.mjs — the GAPS §6.1 order. Selftest red-first
  (9 must-fail/must-pass scenarios, no browser needed), then the live
  phase on the standalone build at the AGREED profile (390×844 DPR2
  mobile touch, devtools-method live throttling: slow-4G 150 ms/1.6384 Mbps
  /0.75 Mbps + 4× CPU via CDP; Lantern = reference-only, never gates):
  budgets.json d19.lcpRoutes → LCP+CLS, d19.stepRoutes → LoAF max during a
  real next-step click vs longtaskMs. Fail-closed on budgets drift,
  never-fired LCP, probe errors. Two-strike rule: an over-budget route is
  re-measured once fresh; fails only over on BOTH (budget never moves).
  nat step route = loud recorded skip (phoneHidden, D18).
  On-tip verdict: ALL GREEN — home LCP 1976–2000 ms, lessons 1632–1708 ms,
  CLS ≤ 0.0003, step max 97–170 ms (py-loops attempt-1 219 ms recorded as
  noise by the two-strike rule). NO live red on tip → no fix owed; the law
  catches the first future regression (VERIFIED-PASS precedent, disclosed).
  Evidence: docs/evidence/D/D19/cwv-law/ (lawtest-green.txt ×2 runs,
  cwv-law.json, 5 PNGs AR+EN all VIEWED). Agreed profile recorded in
  docs/evidence/D/D19/README.md. NEXT in lane: idle — available.
