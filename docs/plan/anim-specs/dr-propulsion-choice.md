# ANIMATION SPEC · dr-propulsion-choice — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-propulsion-choice-scene.tsx`
(315 L), `dr-propulsion-choice-labels.ts` (142 L),
`src/content/drones/dr-propulsion-choice.ts`, quiz receipt
`src/content/quizzes/drones-a.ts` (dr-propulsion-choice-q1…q5: 500, 1500,
2000, 2, 70, 14, 80, 100, 60, 90, 180). NO `-scene-texts.ts`.

## Concept
Engineering the propulsion stack from the weight budget (frame 500 g +
battery ≈1500 g ≈ 2 kg) through the 2:1 thrust rule (4 kg, hover at 50%),
the KV-vs-prop balance, the 14/15/16" prop law (thrust up, amps up), to the
ESC margin (70 A → 80–100 A) and the servo's PWM 90–180° (scene header :4-11).

## Learning goal
Budget weight first, apply thrust = 2× weight, balance KV against prop size,
read the prop/amps trade, and size the ESC with margin while matching S
(labels budgetTitle…chipPwm).

## Misconception prevented
"pick the biggest prop/KV you can" — every thrust gain bills amps + torque
(propsLine1-2); "ESC rating = motor rating" — the 80–100 A headroom over a
70 A motor (escLine1-2; course-constants escBandA).

## States & causal sequence (5 steps; narration 12+13+13+13+13 s, content dr-propulsion-choice.ts:64-99)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | budget (12 s) | scale beam + post + 2 pans (:94-109); frame block 500 g chip left, battery block 1500 g chip right (:110-115); total readout "≈ 2 kg" (:117-120) | static weigh-in; narration's "المؤشر يقرأ 500… تكتمل الكفة" has no moving needle |
| 1 | rule (13 s) | weight block "2 kg" (:141-149); thrust gauge ticks 0/2/4 + needle resting at 4 (S090 classed, :151-170); QuadTop at motorSpeeds 0.5 (:172); computed "4 × 1 kg" per-motor law (:173-176); "2:1" chip (:178) | hover triangle; hover-at-half IS the 0.5 throttle arcs ✓ |
| 2 | kv (13 s) | two build cards: low KV + big prop (Rotor r=24 dur 3.2) / high KV + small prop (Rotor r=13 dur 0.8) (:200-218) + chips + side captions | the trade as two spinning contrast rows |
| 3 | props (13 s) | three props r 22/28/34, chips 14"/15"/16" (:234-256); thrust arrows 30/40/50 and amps arrows 18/25/32 grow together (:249-254) | the law as three static gradient columns; no motion |
| 4 | esc-servo (13 s) | datasheet card "Datasheet · 520KV" + motor row "70A · 14\"" + glowing "ESC 80–100A" row (:279-295); "6S" chip + 6S pack + "S · motor · ESC" (:297-303); ServoGlyph angle 0.7 static + dashed 90–180° sweep arc + "PWM 90–180°" chip (:305-310) | margin + S-match + servo, all composed; servo arm does NOT sweep |

## Facts & numbers shown
- 500 g + 1500 g ≈ 2 kg — chips/labels :26-27,:96-97; receipts content :15 + quiz (500, 1500, 2000) ✓.
- 2:1 rule; 2 kg → 4 kg thrust; hover 50% — :142-178; receipts THRUST_WEIGHT_MIN=2 (course-constants:43) + content :16 + quiz (2) ✓; "4 × 1 kg" derived ✓.
- 70 A → 80–100 A ESC — labels chipMotor/chipEscRange :72-73; receipts content :17,:33 + escBandA (course-constants:45-51) + quiz (70, 80, 100) ✓.
- 14"/15"/16" props; 14" @ 70 A — :62-64,:287; receipts content :17 + quiz (14) ✓ (15/16 from the same line).
- Servo 90–180° — labels chipPwm :74; receipts content :17 + quiz (90, 180) ✓.
- KV: telemetry "500" (:59) — receipted by content ("نحو 500KV", :16,:34) — but **conflicts with the module's other scenes** (brushless + build-to-fly stage 520KV per MOTOR_KV course-constant); cross-concept inconsistency, SME item.
- Quiz 60/5 — distractor numbers, not staged.

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; no stepT use. **Scene-local SMIL: none** (only kit Rotor/MotorGlyph spins) — second cleanest scene after dr-flight-time.

## Quality gaps (feed P03 BUILD)
1. SMIL: only kit-sourced — Rotor ×5 (:203,:213 + 3 in step 3, kit.tsx:233-240) + MotorGlyph ×2 + ServoGlyph's framer arm (kit.tsx:986 ✓ framer). The kit spin fix clears everything.
2. NARRATION LIE (step 1): "المؤشر يقف عند الضعف" + "فوق المقياس تتحوّم الطائرة" (content:76) — the thrust needle is a STATIC line at 4 (:165); no motion, and the quad sits BESIDE the gauge, not above it.
3. NARRATION LIE (step 3): "لترسم مجموع الرفع… وبجانب الرف تتبادل عجلة الموازنة… لاحظوا الكفة تميل مع كل اختيار" (content:83) — no balance wheel, no tipping pan staged; the step is two static cards.
4. NARRATION LIE (step 5): "سيرفو يميل ذراعه بين 90 و180 درجة" (content:97) — ServoGlyph angle is the static 0.7 (:306); the "sweep arc" is dashed static geometry.
5. NARRATION overclaim (step 1): "يقرأ المؤشر 500 غرام، ثم توضع البطارية فتكتمل الكفة" — pans/beam never tilt; blocks fade in only via entrance.
6. Latin/EN literals in .tsx: telemetry "≈2 kg"/"4"/"2 kg"/"4 kg"/"50%"/"500"/"14\""/"14–16\""/"70 A"/"80–100"/"90–180°" (:48-71), "2 kg"/"kg" scale labels (:144,:163), "4 × 1 kg" (:175), "Datasheet · 520KV" (:282), "14\"" (:287), "6S" (:298), "S · motor · ESC" (:301).
7. Reduced-motion: nothing moves but kit spins; freeze-safe.
