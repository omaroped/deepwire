task: FL2 — FINISH-LINE §2 motion: step changes never jump-cuts (6-frame strip per course, DIRECTOR.md §7)   owner: w6   claimed: 2026-10-30T1250Z   heartbeat: 2026-10-30T1335Z
files: scripts/fl2-motion-recon.mjs (new)  tests/ci/motion-jumpcut.test.mjs (new)  src/components/animations/step-crossfade.tsx (new)  src/components/animations/shared.tsx (barrel export line)  src/components/concept/concept-overlay.tsx (wrap both guided.Scene call sites)  src/app/globals.css (dw-step-* classes + paused/reduce instant-complete exceptions — the accepted D21 pattern)  package.json (test:ci append only)  docs/evidence/D/FL2/  docs/director/REPORTS.md (entry)  docs/team/claims/FL2-w6.md  docs/team/msgs/
status: review
read-up-to: 20261030T1100Z-w0-to-director.md
plan: >
  DONE (red→green→wired): recon (fl2-motion-recon.mjs, CDP screencast,
  changed-cell + similarity metrics — both superseded, see README) proved
  every course cuts on the leave side; the law tests/ci/motion-jumpcut.test.mjs
  enforces the §7 T2 leave/enter CONTRACT per rAF samples (leave layer
  ≤150 ms, right tag, height ±15 %, opacity ≥0.6 → monotone → emptied
  ≤260 ms; enter ≤0.5→≥0.85 ≤320 ms; PAUSED + REDUCE instant; selftest
  4/4) — RED 8/8 pre-fix, GREEN 8/8 post-fix, wired append-only at the
  test:ci chain end. The fix: StepCrossfade (clone ghost 200 ms leave +
  250 ms enter, snapshot refreshed per commit/height/settle) around both
  guided.Scene call sites. Evidence docs/evidence/D/FL2/ (README, VIEWED,
  3 green strips, red/ pre-fix strips, lawtest red/green, recon.json);
  REPORTS entry filed. perf-budget + CWV PASS post-fix.
