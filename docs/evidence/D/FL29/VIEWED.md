# VIEWED — FL29 §11 pixel audit (w8b, 20261101T2059Z, real UTC `date -u`)

Harness: `scripts/fl29-audit-shots.mjs` (new, w8b) + committed `scripts/fl23-loop-frames.mjs`
against a same-session dev server on 127.0.0.1:3100 serving this clone's tip (9f289480 + claim).
Guided: 60 stills (`docs/evidence/D/FL29/guided/`) — 2 concepts × 5 steps × {ar,en} ×
{1440 full, 390 stage + 390 panel}. Loops: 8 frames (`docs/evidence/D/FL29/loop/`).
Manifest + MD5SUMS in both dirs. Every PNG below was opened by w8b.

## rb-localization — opened and what the pixels show
- s1 ar 390 stage: room card with black walls, heading ticks spread over the room,
  landmark chips «٣» (top-left) and «٤» (top-right) Arabic-Indic; **the room's bottom
  quarter is clipped by the map band: landmarks ١/٢ not visible, the robot's «؟» chip
  half-cut at the band's bottom edge.** Panel: title «أين أنا؟», narration readable,
  «٨ أمتار و ٦ أمتار» Arabic-Indic, then "200" Latin in the same paragraph.
- s2 ar 390 stage: robot glyph sits on the bottom edge (half-clipped); narration
  «1.8 متر» "(1.35, 1.35) إلى (2.67, 2.58)" Latin digits in AR narration.
- s3 ar 390 stage: dashed range rays leave the robot toward beacons ٣/٤ (visible) and
  **two down-rays leave the frame toward the clipped beacons ١/٢**; narration
  «المعلم 1 على بعد 2.95 متر، والمعلم 2 على 5.26» Latin digits.
- s4 ar 390 stage: caught mid-convergence at the 6.5 s settle (cloud still spread) —
  honest animation state, not a defect; EN 1440 same step shows the END state.
- s4 en 1440: **exemplary** — converged cluster, violet BeliefEllipse hugging the robot,
  chip "error 12 cm · 60% within 28 cm", four Latin beacons ④③①②, hint
  "the heavy are copied, the faint vanish", panel "Heavy copied, light dropped 4/5".
- s1 en 1440: exemplary — full room, 4 beacons, "?" chip, "200 hypotheses" chip.
- s5 ar 390 stage: tight cluster around the robot (converged), narration «0.07 و0.25» Latin.
- loop ar 390 (fl23 harness): full room with 4 circled beacons **rendered LATIN ④③①②**,
  kidnap caption zoom crop (loop/rb-localization-loop-ar-390-caption-crop.png) re-read
  against source rb-localization-loop-texts.ts:38: the caption is «فلتر الجسيمات
  الحقيقي يعمل بلا توقف…» — correct; my first read of the downscaled PNG was wrong.
  Caption lane «الحركة تبعثر السحابة» at the beat, readable.

## rb-slam — opened and what the pixels show
- s1 ar 390 stage: DWG RBT-10 plate, title «SLAM — الرسم والتحديد معًا», chips
  «الخريطة؟» ↔ «الموقع؟» with two curved arrows, robot with «؟» chip. **The stage shows
  no room outline and no light-grey unknown grid** (§5 step 1 asks for exactly that);
  desktop shows both. Header title truncates «الرسم والتحديد…» (chrome ellipsis).
- s2 ar 390 / en 1440: fan of rays + endpoint dots over the tinted grid region, lanes
  "laser fan / strokes painted by the beams", "coverage 0% · 24 rays · range 2.20 m ·
  path 15.00 m" (gauge counts up from 0 at the settle — mid-step honesty). No room
  outline by design at this step (the true walls reveal at drift).
- s3 ar 390: **exemplary** — occupancy grid with dark occupied walls + free cells, amber
  believed trail bending, robot left, narration «0.34 م» matches the pixels.
- s4 en 1440: **exemplary** — true walls (black) vs drifted believed map (amber), pose
  graph nodes + dashed odometry edges, S4·S6 scan-match pair, lane "loop closure /
  error 32 cm", "start node" green — matches narration 0.32 m.
- s5 ar 390: stage = clean map + ✓ chip beside the robot; panel = «ثلاث مشكلات في جدول
  واحد»; targeted crop (guided/rb-slam-s5-ar-390-table-crop.png) shows the §5 three-column
  table rendered in the mobile band, RTL column order SLAM | الرسم | تحديد الموقع,
  cells «الاثنان معًا، خطوة بخطوة / الخريطة؟ / الموقع؟», coverage «٨١%» Arabic-Indic.
- loop en 1440: apartment grid filling (free white cells, dark occupied walls), rover +
  trail, caption "explore: the patrol scans, the map fills" — one-cycle story legible.

## GAPS the audit lands (fix order, one commit each)
1. **GAP-1 (§8, rb-localization):** served quiz bank (src/content/quizzes/robotics-b.ts)
   has 5 questions, ZERO «اقرأ الصورة»/read-the-picture (§8 needs ≥2; rb-slam has 2).
2. **GAP-2 (§11 @390, rb-localization):** mobile map band crops the room's bottom —
   beacons ١/٢ invisible, robot chip half-clipped (s1/s2), s3 down-rays target off-frame
   beacons. Root cause in rb-localization-scene-mobile.tsx MVIEW/band geometry.
3. **GAP-3 (digit convention, rb-localization loop):** loop beacons render raw
   `${lm.id}` Latin in AR while the guided scene passes `lang` and renders Arabic-Indic
   (rb-kit Landmark) — same page family, two digit systems.

Not defects (checked): slam s1 mobile omission of room/grid is the authored puzzle-step
simplification (grid born at s2, true walls at s3 — desktop s1 shows both); s4 AR 390
mid-convergence is honest animation; loop caption «فلتر الجسيمات…» verified against source.
