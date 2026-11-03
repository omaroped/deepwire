---
task: FL88-rtl — FINISH-LINE line 88 «Arabic reads right to left everywhere: arrows, steppers and progress bars too» — the player's segment pills: for every AR step N the filled pills anchor to the RIGHT edge (paused: the N−1 completed ones; played: the current pill's inner fill hugs its right edge).   owner: w5b 99c51d15   claimed: 2026-11-02T1757Z   heartbeat: 2026-11-03T0120Z
files: tests/ci/fl88-rtl-pills.test.mjs (new law) · src/components/concept/terminal-frame.tsx (ONLY if the live probe proves the player is the cause) · scripts/fl88-rtl-shots.mjs (new) · docs/evidence/D/FL88/ (12 frames AR+EN 390 s1/s3/s5 × rb-frames+py-variables + VIEWED.md + MD5SUMS.txt) · package.json (ONLY the final wiring: one append at the END of test:ci) · docs/director/REPORTS.md (top-only entry) · this claim
status: review — PHASE 3 done (Director 00:20: line 88 needs one concept from every OTHER track): networking/ip-address transport-row pixel proof, 12 frames AR+EN × 1440/390/360 deep-linked ?step=3 (6 full + 6 union-box zooms) + transport-probe.json measured in-session → literal VIEWED REV 3 → MD5SUMS append-only 75 lines closed by the shipped 12 (tail -12: 12 OK) → REPORTS top entry ASKS for the tick (not self-ticked); ZERO source files this phase (chrome fix stays 536a28c3), no scene files; awaiting watcher on line 88
read-up-to: ORDERS 00:20 (7a52a280 ACCEPTED) + Director IM 00:20
plan: >
  Director 18:40 cites rb-frames-s3-ar-390 @3/5: "the two LEFTMOST pills
  are filled". Measured on the SHIPPED pixels before any code change:
  BOTH evidence versions of that file (ed39119a r3 and 18dd7720 r4) draw
  the two FILLED pills at the two RIGHTMOST positions (9x crops: left 3
  pills empty beige, right 2 pills accent orange; paused stepT=0 so
  N−1=2), and the Director's own correct example d20-s4-pyv-s5-ar-390
  draws the same right-anchoring (4 filled at 5/5 paused). The side the
  order demands is what these frames already draw. The law is therefore
  written first and MEASURED LIVE on the tip (dev -p 3200, playwright,
  the served page, not the evidence PNGs): paused rows (at ?step=N the
  N−1 completed pills are exactly the RIGHTMOST filled, AR) + played
  rows (the player's own Play, pause mid-step, the current pill's fill
  hugs the pill's RIGHT edge) + EN mirror rows (left-anchored). If any
  row FAILS on the tip the law is BORN RED exactly there, the cause
  (player vs shooter) is found and fixed, GREEN, and the failing surface
  is re-shot. If every row passes at birth the law ships as a born-GREEN
  ratchet pin (the rtl-progress-stepper L77 precedent, watcher-accepted
  at 06:58) and the birth log + 9x crops are the pushback record — no
  red→green is claimed that the pixels do not show. Shots either way:
  AR+EN 390 s1/s3/s5 × rb-frames + py-variables (12 frames), literal
  VIEWED read against the pixels, MD5SUMS appended. Final commit: wire
  at the test:ci tail (append-only, byte-checked) + REPORTS entry.
out: phase1 pills c340abaa+8c8ce74f+aaa1cf73 (ACCEPTED ORDERS 20:58) · phase2 arrows+steppers: law+RED 2c72e69a · fix+GREEN+wiring 536a28c3 · evidence+REPORTS 7a52a280 (ACCEPTED ORDERS 00:20) — AR run right-to-left (ArrowLeft advances) on all 45 concepts at 1440/390/360, EN mirrors · phase3 transport-row proof for the remaining track (networking/ip-address): scripts/fl88-transport-shots.mjs + 12 fl88tr-* frames + transport-probe.json + VIEWED REV 3 + MD5SUMS tail + REPORTS ask-the-tick this commit — AR fills right-to-left (edgeGapRtl 0), prev RIGHT of next, both icons mirrored, at 1440/390/360; EN the exact mirror
