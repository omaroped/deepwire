# VIEWED — FL23 loop-one-clock · rb-kinematics round 1 (docs/evidence/D/D14/one-clock/rb-kinematics-r1/)

Task: rb-kinematics, the LAST off-clock loop (ORDERS 21:19: w5c takes w5's lane, FL23 first).
Before frames shot on a standalone build of the pre-fix file (tip cb1b025a with
rb-kinematics-loop.tsx at HEAD^ = GlowNode dur={8}); after frames on a standalone build of
the fix commit. Harness: scripts/fl23-loop-frames.mjs against the standalone server on
127.0.0.1:3100, terms + pause-OFF seeded, one frame per cell of {ar, en} × {1440, 390} in
`?mode=loop` = 4 + 4 frames, each with its manifest line (stage box, SMIL site count, the
LoopPanel desc — the caption the frame is read against):
before/fl23-rb-kinematics-before-frames.json + MD5SUMS.txt (4 lines), after/…after-frames.json
+ MD5SUMS.txt (4 lines). SMIL site parity: 30 before = 30 after per cell. Stage box parity:
1078×606 @1440 and 340×191 @390 in both runs.

The law's own row (law-red-before.txt, in rb-kinematics-loop.tsx):
:273 GlowNode dur={8} — the TCP tip glow rode a private 8 s clock beside the law-locked
DUR = 24 (the 24 s cycle is three 8 s beats on ONE clock, so the pulse pace must be a
FRACTION of DUR, not a second clock).

The fix (ONE site, same circles, same values, same rhythm — only the clock changes): the
glow is restated as inline circles on dur={`${DUR}s`} with keyTimes PULSE_3_KT
("0;.16667;.33333;.5;.66667;.83333;1") — 3 pulses per period, one per 8 s beat, each pulse a
keyTimes fraction of DUR = 24; the values are EXACTLY what GlowNode renders for r=4: core r
"4;5.8;4" ×3, core opacity "1;.45;1" ×3, halo r "8;12.8;8" ×3 (static halo circle r 9.6,
stroke width 1, base opacity .25), halo opacity ".35;0;.35" ×3. Pulse seams are
value-continuous; keyTimes strictly monotonic, first 0, last 1. The law-D pulse-pair check
passes (3 r rises ↔ 3 opacity dips, no duplicated seam). No other site touched; the loop's
own header comment ("three 8 s beats on ONE clock") now true for the glow too.

Opened by eye at 100 %: all 8 frames.
- before/en-1440 — cream stage in the player chrome ("Robotics | DOF & Forward Kinematics",
  URL deepwire://robotics/rb-kinematics/loop, Guided/●Loop toggle). Dotted outer ring on a
  dotted grid; arm: base pivot ① at bottom with the cyan q1 arc, dark link 1 up to elbow ②,
  tan link 2 to wrist ③, short thin link 3, gripper V at the tip; tip INSIDE a cyan glow dot
  sitting ON the ring top-left; long cyan dashed trail behind the tip along the ring; cyan
  caption "the shoulder alone — the tip sweeps the whole ring"; amber "DOF 3" chip top-right
  (Latin 3); "workspace" grey label top-left; desc bar: "A three-joint arm moves one joint at
  a time — the shoulder sweeps the workspace, then the elbow folds, then the wrist turns —…".
- after/en-1440 — the SAME composition: same chrome, same ring, same arm mid-shoulder-beat,
  tip on the ring inside the cyan glow dot + faint halo ring, same trail, same caption, same
  "DOF 3" chip, same desc. The tip sits a hair further along the sweep than the before frame
  (the two runs sampled the clock seconds apart); every drawn element and count matches.
- before/ar-1440 / after/ar-1440 — mirrored chrome: «الروبوتات» chip, title «درجات الحرية
  والحركة الأمامية», caption «بأف الكتف وحده — والطرف يمسح النطاق كُلَّه», «نطاق الوصول»
  label, desc RTL below. The arm mid-sweep with the tip glow ON the ring in both; the before
  frame caught the sweep later (tip higher on the ring) than the after frame — phase, not
  layout. The "DOF 3" chip is LATIN in AR too (pre-existing D17 debt, the Director's 18:50
  nit — NOT this commit's).
- before/en-390 / after/en-390 — 390-wide mobile: stage 340×191 with the same arm + caption,
  100 % zoom chip below, "● live ∞" card, desc 4 lines: "A three-joint arm moves one joint at
  a time — the shoulder sweeps the workspace, then the elbow folds, then the wrist turns —
  the moving joint's arc grows as it sweeps". Identical before/after within frame phase.
- before/ar-390 / after/ar-390 — mirrored mobile: «حالة متحركة» active, «نطاق الوصول», the
  same arm + «بأف الكتف وحده…», «مباشر ∞» card, desc 3 lines RTL. Identical before/after
  within frame phase.

Digits/chips as drawn: badges ①②③ Latin in BOTH locales; "DOF 3" Latin in both (D17 debt);
"100 %" / "live ∞" Latin in EN, «مباشر ∞» in AR; no Arabic-Indic digits anywhere in these
loop frames — nothing in this fix touches digit rendering.

Verdict the pixels support: the ONE-clock conversion is invisible by design — same glow,
same beat, same everything except that the pulse now rides DUR = 24 as keyTimes fractions
(the law's form) instead of a second 8 s clock. FL23 row count: 1 → 0 (law-after.txt:
45 concepts, 0 off-clock, 0 red rows). Law stays UNWIRED — the final 45 of 45 wiring is w6c's
per the ORDERS 17:25 split.
