# VIEWED — FL23 loop-one-clock · rb-ros round 1 (docs/evidence/D/D14/one-clock/rb-ros-r1/)

Task: rb-ros's 6 off-clock rows (ORDERS 15:00: "fix one concept per commit, rb-ros first").
Before frames shot on tree 579066bb; after frames on the same tree + the single fix commit
(this commit, `src/components/animations/ambient/robotics/rb-ros-loop.tsx` only).
Harness: scripts/fl23-loop-frames.mjs against the dev server on 127.0.0.1:3100, terms +
pause OFF seeded, one frame per cell of {ar, en} × {1440, 390} in `?mode=loop` = 4 + 4 frames,
each with its manifest line (stage box, SMIL site count, the LoopPanel desc — the caption the
frame is read against): fl23-rb-ros-before-frames.json / fl23-rb-ros-after-frames.json,
MD5SUMS.txt (4 lines each). SMIL site parity: 27 before = 27 after per cell.

The law's own rows (law-red-before-rb-ros-fix.txt, all in rb-ros-loop.tsx):
:46/:47 Wire2 dur={6} · :65/:69 FlowDot dur={6} · :77 animateTransform dur="12s" · :82 GlowNode dur={3}.

The fix (ONE class: six sites rode their own clocks; all ride the one 12 s DUR now,
sub-rhythms restated as period fractions, no visual re-draw):
- Wire2 ×2 → dur={DUR}. The pipe-dash crawl now rides the period (one 32 px crawl per 12 s,
  half the old speed — DISCLOSED: the only visible-in-motion change; both pipes stay the same
  speed as each other, the transport is middleware, the pinned teaching is the convoys).
- FlowDot convoys → local LapConvoy: animateMotion keyPoints="0;1;0;1"
  keyTimes="0;0.5;0.5001;1" calcMode="linear" — each dot does 2 full laps per period (the
  6 s lap preserved), begin lags keep the pinned spacing (DUR/(laps·count) = 1.0 s image,
  1.5 s cmd — the 30 Hz : 20 Hz = 2:3 display ratio and the 30× slow-mo contract unchanged),
  and the same per-lap 0.48 s in / 0.6 s out opacity fades mask the seam. keyTimes strictly
  monotonic per the repo's sanitize rule (no duplicates; the seam is 0.0001 of the period).
- Wheel animateTransform → dur={`${DUR}s`} with to="1440" unchanged (4 revs per period,
  120°/s — pixel-identical to the old dur="12s" literal).
- GlowNode dur={3} → inline hub circles: 4 pulses per period (one per 3 s — the exact old
  rhythm) as 9-value keyTimes fractions of DUR; pulse seams are value-continuous
  (r 4.5→6.525 core, 9→14.4 halo ring, opacity 1↔.45 / .35↔0 — GlowNode's own values).

Opened by eye at 100 %: all 4 after frames (before frames kept for the diff):
- rb-ros-loop-ar-390.png — /camera → /planner → /driver chips, the cyan image convoy dots
  mid-lap on the high wire, the violet cmd convoy on the low wire, the amber wheel with its
  glowing hub under /driver, chips «/image · ٣٠ هرتز» «/cmd_vel · ٢٠ هرتز»; stage caption
  «نقاط الرسائل لا تتوقف» and the desc panel «سلكان بين ثلاث عقد…» both match the pixels.
  Composition is pixel-equal to the before frame — the fix re-times, it does not re-draw.
- rb-ros-loop-ar-1440.png — same scene at desktop: 6 image dots + 4 cmd dots visible
  mid-convoy, wheel spokes rotated off home (the rotation is live), hub glow lit; chips and
  caption match the desc panel (RTL clean, code tokens /camera /planner /cmd_vel LTR).
- rb-ros-loop-en-1440.png — "/image · 30 Hz" over the cyan convoy, "/cmd_vel · 20 Hz" under
  the violet convoy, "the message dots never stop" on the stage; desc panel "Two wires between
  three nodes: the image runs from the camera to the planner, speed commands run from it to
  the driver and the robot moves — the message dots never stop" — matches.
- rb-ros-loop-en-390.png — same at phone width, no clipping, wheel whole under /driver;
  caption and desc match.

Law state after: `bun tests/ci/loop-one-clock.test.mjs` — "✓ rb-ros: one period (12) covers
9 clock site(s) across 2 file(s) — one clock" (law-after-rb-ros-green.txt). The law stays
UNWIRED in test:ci: 9 rows remain across the other 6 loops (rb-see-think-act, rb-frames,
rb-kinematics, rb-vision, rb-ai, rb-safety) — wired only once green, per the standing
discipline. No threshold touched; the law file itself untouched. w5's rb-ros.test.mjs still
EXIT 0 (72 green incl. the EN no-Arabic-digits loop-text laws); lint 0 errors; tsc clean.
