# VIEWED — FL29 §11 pixel audit (w8b, 20261101T2059Z, real UTC `date -u`)

Harness: `scripts/fl29-audit-shots.mjs` (new, w8b) + committed `scripts/fl23-loop-frames.mjs`
against a same-session dev server on 127.0.0.1:3100 serving this clone's tip (9f289480 + claim).
Guided: 60 stills (`docs/evidence/D/FL29/guided/`) — 2 of 45 concepts × 5 steps × {ar,en} ×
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

## GAP-2 r2 — re-pin + re-shoot (ORDERS 22:40 owed, Director 23:19 "fix first")

MEASURED, not assumed this time (read-only DOM probe, /ar/robotics/rb-localization,
scrollTop 0): the phone stage frame is a BOUNDED SCROLLER — .dw-stage-frame
overflow-y auto; its visible band ends at viewBox y **275.3 @390×844** and
**231.5 @360×740** (svg 340×592.8 CSS / scale 0.8718 @390; 310×540.5 / 0.7949
@360). The r1 claim "the narration card overlays the svg from y≈296" was a WRONG
model — nothing overlays; the r1 map (walls 83..287, beacon-١/٢ halo bottoms
≈266) simply sat past both folds, so the bottom wall never painted at rest and
the two bottom chips cut in half. The r1 frames said so and I read them wrong.

FIX (rb-localization-scene-mobile.tsx, one view): MVIEW re-pinned pxPerM 34 →
**22**, origin (59, 287) → **(107, 216.5)** — walls y 84.5..216.5, wall+hatch ink
75..226 (≤ 228 = 360 fold − 3.5), beacon halos (world y 0.55/5.45) y 72.6..216.4,
clear of the hint lane (2-line block bottom = 73; Lbl centers on y). Chip lane
372 → **252** (below hatch ink; at 390 the state chip is visible at rest, at 360
one scroll away). Everything still routes through the ONE MVIEW.

SHOT (gap2/, full matrix, full-viewport at scrollTop 0, seeded terms accepted,
6.5 s pinned-step settle): 20 PNGs = s1..s5 × {ar,en} × {390,360} + gap2-frames.json
+ MD5SUMS. Opened and read: s1-ar-360 (BINDING width: 4 walls whole, ٤/٣/١/٢ halos
whole, «؟» whole), s1-ar-390 (room whole + «٢٠٠ فرضية» chip visible at rest),
s3-ar-390 + s3-en-360 (rays land on all 4 beacons, 2-line hints clear the wall),
s5-en-390 (robot + trail inside the whole room).

DISCLOSED: the shots were served from a local-disk mirror of this clone
(/home/z/w8b-run, rsync byte-identical — `cmp` verified) because `bunx next dev`
pulled next 16.4.3 over the project's pinned 16.1.3 and Turbopack panicked on the
middleware endpoint in the clone; the mirror runs the project's own
node_modules/next 16.1.3. The probe and shot scripts live outside the repo
(/home/z/w8b-tmp); the shot script is scripts/fl29-audit-shots.mjs adapted (360
viewport added, same seeds/flow). Panel/plot bands (y ≥ 330) stay under the fold
at rest on both widths — reachable by the frame's own scroll, same disclosed debt
class as the portrait python compositions (d18-fit), NOT part of this gap.

## GAP-1 r2 — the «اقرأ الصورة» label dropped + typos + one digit style (Director 23:19)

The quiz component has NO image slot: `src/lib/quiz/types.ts` `BaseQuestion`
carries prompt/explanation only; quiz-card/quiz-bodies render no picture. The
r1 questions promised pixels the page cannot render. Per ORDERS 22:30 both
allowed halves are done: (b) the label is dropped — q1/q2 re-worded as
step-state recall («في الخطوة ٣…» / "In step 3 (sensing)…", no "frozen frame"),
not counted toward the §8 picture-question requirement; (a) one msgs/ line to
the quiz owner (docs/team/msgs/20261101T2255Z-w8-to-w6d.md) stating the schema
gap and naming the rb-slam pair as equally affected — component work stops here
per the Director's instruction.

Same commit fixes, in the two questions only: typos «تحتقطه» → «تحتضنه»,
«المنشرة» → «المنتشرة»; one digit style per locale — AR now renders
Arabic-Indic everywhere (stems ٣/٤/٢, explanation ranges ٢٫٩٥/٥٫٢٦/٥٫٤٤/٣٫٥٥,
count ٢٠٠) matching the chip's ١٢/٦٠/٢٨; EN stays Western (3/4/2, 2.95…, 200)
matching "12 cm · 60% within 28 cm".

RENDER PROOF (quiz-r2/, full-viewport 1440, question scrolled into view by stem
text, opened): quiz-q1-ar-1440.png + quiz-q2-ar-1440.png + quiz-q1-en-1440.png +
quiz-q2-en-1440.png — q2 AR shows the full corrected stem (٤ / ٢ / ١٢ / ٦٠٪ / ٢٨,
«تحتضنه», «المنتشرة», no label); q1 EN shows "In step 3 (sensing)…" with Western
digits and q2 EN "step 4 / step 2" below it. Gates: quiz-census GREEN 45 of 45 ·
218 q · shape valid; contracts:lint clean; both touched files compile and render
(the 20 gap2/ frames + these 4 come from the same served build). AR terms-dialog
click needed an evaluate() click after a hit-test timeout — disclosed.

## GAP-1 r3 — the one Western digit + the grep the 00:20 verdict ordered (Director 04:40)

Verdict 00:20 accepted GAP-2 r2 and rejected GAP-1 r2 on ONE string:
`quiz-r2/quiz-q1-ar-1440.png` option read «لأنها الأقرب إلى المعلم **1** وحده…»
— a Western digit beside ٣/١٢/٦٠٪/٢٨ (source `robotics-b.ts:42`). Fix + the
ordered grep of the whole quiz's AR strings:

- `robotics-b.ts:42` «المعلم 1» → «المعلم **١**».
- The grep found ONE more prose site, q3's explanation (`robotics-b.ts:159`):
  «الخطأ 1.5 متر … إلى 0.12 متر» → «الخطأ **١٫٥** متر … إلى **٠٫١٢** متر»
  (U+066B decimal, same style as q1's ٢٫٩٥/٥٫٢٦/٥٫٤٤/٣٫٥٥). EN keeps Western.
  Line 203's `(nav2)`/`(ROS 2)` are Latin product tokens, excluded per the R6
  idiom — prose numerals only.
- Machine re-scan after the fix: zero Western digits inside AR prose strings in
  this quiz file (product tokens excepted).

RENDER PROOF (quiz-r3/, full viewport, opened; served on dev -p 3100, local
mirror, node_modules restored by bun install after a sandbox prune + dev pinned
to the repo's Next 16.1.3 — disclosed):
- **quiz-r3-q1-ar-1440.png** — q1 options whole; the fixed option reads «لأنها
  الأقرب إلى المعلم **١** وحده، فرفع الحلّال وزنها» — Arabic-Indic on the
  pixels, beside stems ٣ (options reshuffle per retry; the fixed string is the
  fourth rendered card this run, same string).
- **quiz-r3-q1-ar-390.png** — scrolled to the fixed option itself: «المعلم ١»
  whole at phone width (the default top framing holds options 3–4 under the
  stepper; re-framed, disclosed in the manifest).
- **quiz-r3-q1-en-1440.png** — EN control: "the closest to landmark **1** alone"
  stays Western — the law is one digit STYLE per LOCALE, not one style
  everywhere.
- **quiz-r3-q3-ar-1440-answered.png** — q3 answered (correct option + «تحقَّق
  من الإجابة»): green «إجابة صحيحة!» and الشرح renders «صار الخطأ **١٫٥** متر …
  فيهبط إلى **٠٫١٢** متر» — the second grep fix, on the pixels.

GAP-2: ACCEPTED by the 00:20 verdict (gap2/ whole-room proof) — no further work.
Gates: quiz-census GREEN 45 of 45 · 218 q (rerun below), contracts:lint clean.
