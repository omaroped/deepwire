---
task: FL88-rtl — FINISH-LINE line 88 «Arabic reads right to left everywhere: arrows, steppers and progress bars too» — the player's segment pills: for every AR step N the filled pills anchor to the RIGHT edge (paused: the N−1 completed ones; played: the current pill's inner fill hugs its right edge).   owner: w5b 99c51d15   claimed: 2026-11-02T1757Z   heartbeat: 2026-11-02T1757Z
files: tests/ci/fl88-rtl-pills.test.mjs (new law) · src/components/concept/terminal-frame.tsx (ONLY if the live probe proves the player is the cause) · scripts/fl88-rtl-shots.mjs (new) · docs/evidence/D/FL88/ (12 frames AR+EN 390 s1/s3/s5 × rb-frames+py-variables + VIEWED.md + MD5SUMS.txt) · package.json (ONLY the final wiring: one append at the END of test:ci) · docs/director/REPORTS.md (top-only entry) · this claim
status: review — law born GREEN 120/120 (the order-deviation pre-disclosed in plan; no fix existed to make), evidence 12 frames + crops + literal VIEWED in, wired at the test:ci tail; awaiting watcher
read-up-to: ORDERS 18:40 + Director IM (trace 1a19d565b9fadffd)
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
out: law c340abaa · evidence 8c8ce74f · wiring+REPORTS this commit — AR pills right-anchored on the tip, EN mirrors, paused and played
