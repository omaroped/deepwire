# ANIMATION SPEC · dr-flight-time — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-flight-time-scene.tsx` (207 L),
`dr-flight-time-labels.ts` (88 L), `src/content/drones/dr-flight-time.ts`,
quiz receipt `src/content/quizzes/drones-b.ts` (dr-flight-time-q1…q5: 60,
1000, 2, 10000, 21, 28.5, 48, 14, 10). NO `-scene-texts.ts`.
**The module's SMIL-clean benchmark scene: zero scene-local SMIL, zero
FlowDot, everything state/stepT/computed.**

## Concept
The course's one endurance law — minutes = 60 × Ah ÷ A — worked on the
10000 mAh / 21 A example, halved by the safety factor, and closed by a live
two-slider calculator (scene header :4-8).

## Learning goal
Apply the law with unit conversion (mAh→Ah), split the draw (motors +
avionics), apply the ÷2 safety factor, and reason the capacity-weight loop
(labels lawTitle…labLine2).

## Misconception prevented
"buy more mAh and fly double" — labLine1 "السعة ترفع الزمن والوزن معًا" (:43);
"the theoretical number is the promise" — safetyLine2 (:25).

## States & causal sequence (5 steps; narration 10+12+11+10+13 s, content dr-flight-time.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | law (10 s) | law card "min = 60 × Ah ÷ A" (:60-67) + "60 × (mAh ÷ 1000) ÷ A" chip (:68) | the formula alone; numerator/denominator story is in the notes |
| 1 | example (12 s) | BatteryGlyph "10000 mAh · 6S" (:80); Readouts 10 Ah / 21 A (:81-82); S092 order chain "60 × 10 = 600" → "600 ÷ 21 ≈ 28.6" → "≈ 28.6 min" (:83-90) — both derived numbers computed via enduranceMinutes(10,21) | substitution order is top-to-bottom (S092); every number computed, none typed |
| 2 | safety (11 s) | "28.6 min ÷ 2 → 14.3 min" chips (:104-108); guaranteed-half bar 240/480 (:110-117) | the halving is visualized as the half-filled bar ✓ |
| 3 | amps (10 s) | two cards "≈ 15 A" motors + "≈ 6 A" avionics, sum chip "21 A" (:126-155) | the denominator decomposed; static composition |
| 4 | lab (13 s) | INTERACTIVE: capacity SliderRail 2500–20000 step 500 (:184) + current 6–40 step 1 (:191); Readouts raw/safe via enduranceMinutes + ENDURANCE_SAFETY_FACTOR (:195-196); BatteryGlyph cells=round(mah/3400) (:199) | sliders → law → both minutes update live; battery glyph follows capacity |

## Facts & numbers shown
- Law 60 × Ah ÷ A — scene:66; receipt course-constants enduranceMinutes:30-32 (S076/S092).
- 10000 mAh, 21 A, 15 A, 6 A — scene:80-82,:135,:143,:150; receipts content :15-16,:31 + narration + quiz ✓.
- Raw 28.6 min = 60×10÷21 — scene:88 computed; content/quiz/labels say **28.5** (نحو 28.5 / "about 28.5") — rounding conflict, see gap 3.
- Safe 14.3 min = ÷2 (ENDURANCE_SAFETY_FACTOR course-constants:35) — scene:108; narration says "14" (:82). Same truncation-vs-round family.
- Slider ranges 2500–20000 / 6–40 — scene:184,:191; **conflict with narration** (see gap 2).
- cells = round(mah/3400) — scene:199; heuristic **UNVERIFIED** (3400 mAh/cell not a course constant).
- MQ-9 27 h, Tattu 3.6 kg — content realWorld :32-33 (receipted, NOT staged).

## Viewer controls
Universal player + BESPOKE interactive: two SliderRails (role=slider,
keyboard+click, kit.tsx:879-912) wired to mah/amps state (:30-31).

## Quality gaps (feed P03 BUILD)
1. SMIL: none, scene-local or kit (no Rotor/FlowDot/Wire-flow used) ✓ — module-best. Keep as the reference pattern for the P03 rebuild.
2. NARRATION LIE (step 5): "اسحبوا مقبض السعة بين 4000 و22000، وأمسكوا مقبض الأمبير بين 10 و40" (content:96, EN :133) — staged sliders are **2500–20000** and **6–40** (scene:184,:191). Both narrated ranges wrong on stage.
3. NARRATION/SCENE ROUNDING CONFLICT (steps 1-2): narration + labels + quiz say 28.5 / 14; the scene computes and displays 28.6 / 14.3 (toFixed(1) of 28.571/14.286 — scene:88,:104-108; labels exampleLine2 :19 "نحو 28 دقيقة ونصف"). One of the two renderings must be canonical; SME + content owner decide (content owns 28.5; scene derives 28.6).
4. Latin/EN literals in .tsx: "min = 60 × Ah ÷ A" (:66), "60 × (mAh ÷ 1000) ÷ A" (:68), "10000 mAh · 6S" (:80), "10 Ah"/"21 A" (:81-82), "60 × 10 = 600"/"600 ÷ 21 ≈" (:85-88), "÷ 2" (:106), "≈ 15 A"/"≈ 6 A"/"21 A" (:135,:143,:150), "3400" heuristic.
5. Dead weight: none found; layout Note w=480 in step 3 is wide but measured.
6. Reduced-motion: nothing animates except entrance fades — degrades perfectly. The only gap is that the lab is invisible in static frames (acceptable).
