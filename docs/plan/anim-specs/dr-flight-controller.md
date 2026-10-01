# ANIMATION SPEC · dr-flight-controller — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-flight-controller-scene.tsx`
(353 L), `dr-flight-controller-labels.ts` (81 L),
`src/content/drones/dr-flight-controller.ts`, quiz receipt
`src/content/quizzes/drones-b.ts` (dr-flight-controller-q1…q5: 150, 200, 50,
80, 500, 600). NO `-scene-texts.ts`.

## Concept
The drone's brain: an Arduino-like MCU board with factory firmware, four
duties lighting in turn, the motion crew (gyro rings + accelerometer)
streaming in, the position crew (baro/mag/GPS/optional airspeed) below, and
the two form factors + brand shelf (scene header :4-11).

## Learning goal
Name the four FC duties, attribute each sensor to its job (gyro→rotation
rate, accel→motion, baro→altitude, mag→heading, GPS→position), and use the
brand/price shelf (labels brainTitle…choiceHint).

## Misconception prevented
"FC is a blank Arduino" — built-in sensors + factory firmware (brainLine1-2);
"more axes = better" — everything reads the same three axes (X·Y·Z :218).

## States & causal sequence (5 steps; narration 12+11+12+12+13 s, content dr-flight-controller.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | brain (12 s) | FC board + header pins (:71-78); 2 dashed sensor rings SMIL dashoffset (:80-85); MCU "≈ Arduino" (:87-93); breathing halo SMIL opacity (:94-96); 3 firmware/sensor/processor layer cards staggered (:100-109) | stack anatomy; rings/halo are ambient garnish |
| 1 | functions (11 s) | FC core; 4 duty chips with SMIL highlight opacity 0→0.42→0 begin i·1.1s dur 4.4s (:146-148); numbered 1-4 | duties light IN TURN ✓ (matches narration "تضيء تباعًا") — but on a free-running loop |
| 2 | motion (12 s) | gyro = 3 concentric rings SMIL rotate (7/5/3.4 s, alternating dirs) (:169-181) + "GYRO" chip; accelerometer box + 3 arrows (:186-197) + "ACCEL"; both stream into FC via Wire flow + 4× FlowDot SMIL (:207-212); FC "1kHz" (:204-206); X·Y·Z (:217-219) | sensor→FC causality drawn as flows; "1kHz" is the update-speed claim |
| 3 | position (12 s) | FC on top; baro column SMIL y/height breathing (:241-244); compass needle SMIL rotate −18→14 (:259-263); GPS satellite + pulsing pin SMIL r (:280-282); airspeed chip faded 0.45 (:291-300) | four sensors, one optional — visual weight encodes optionality ✓ |
| 4 | models (13 s) | square vs rectangular boards with mounting holes (:313-340); brand chips "Pixhawk · 150–200$" / "BetaFlight" / "DJI NAZA" (:343-345) | form-factor comparison + shelf, static |

## Facts & numbers shown
- Pixhawk 150–200$ — chip :343; receipt content :16,:31 + quiz (150, 200) ✓.
- Brand order Pixhawk → BetaFlight → DJI NAZA — :344-345; receipt content :16,:32.
- "1kHz" FC update rate — scene:205; receipt-by-prose only ("يرد آلاف المرات في الثانية", content :20) — the exact 1000 Hz is a concretization, **partially UNVERIFIED**.
- "3" axes / "3D" GPS / "OK" — telemetry :47-49 (identifiers).
- "≈ Arduino" — scene:92; receipt content :14 + realWorld :33 (Arduino 2005).
- Quiz numbers 50/80/500/600 — belong to distractor options, not staged here.

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; scene never reads stepT.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION — the module's densest guided scene (9 scene-local elements + kit). Inventory:
   - :81 + :84 `<animate stroke-dashoffset 0;-40 / 0;40 dur=6s/5s>` — sensor rings (step 0). Replacement: framer strokeDashoffset.
   - :95 `<animate opacity 0.35;0;0.35 dur=3.6s>` — MCU halo. Replacement: framer.
   - :147 `<animate opacity 0;0.42;0 begin=i·1.1 dur=4.4>` ×4 — the four-duties sequence (step 1's teaching payload). Replacement: framer staggered highlight loop keyed to step entry.
   - :175 `<animateTransform rotate from/to dir·360 dur=7/5/3.4>` ×3 — gyro rings (step 2). Replacement: framer rotate Infinity.
   - :242-243 `<animate y 330;318;…>` + `<animate height 37;49;…>` ×2 — baro column. Replacement: framer animate on rect y/height.
   - :260 `<animateTransform rotate -18;14;-18 dur=6s>` — compass needle. Replacement: framer.
   - :281 `<animate r 5;7;5 dur=2.6s>` — GPS pin. Replacement: framer scale.
   - FlowDot ×4 + Wire flow ×2 (step 2). Kit imports: none besides DR_* consts — but FlowDot/Wire are ambient/shared SMIL.
2. NARRATION LIE (step 3): "الطائرة المرسومة تميل يمينًا ويسارًا" (content:82) — NO aircraft is drawn in StepMotion at all (gyro + accel + FC only).
3. NARRATION overclaim (step 3): "نبض الجيروسكوب يتبع معدل الدوران" — rings spin at fixed speeds, tracking nothing.
4. NARRATION overclaim (step 1): "أيقونات… تضيء تباعًا" ✓ matches; but the loop restarts mid-step — a learner entering at t=3 s sees duty 3 lit first (sequence is not stepT-anchored).
5. Latin/EN literals in .tsx: "FC" ×4 (:69,:136,:202,:235), "MCU"/"≈ Arduino" (:89-92), "GYRO"/"ACCEL" (:182,:197), "1kHz" (:205), "X · Y · Z" (:218), "BARO"/"MAG"/"GPS"/"N"/"ASPD"/"AIR" (:247-295), "Pixhawk · 150–200$"/"BetaFlight"/"DJI NAZA" (:343-345).
6. Reduced-motion: the entire teaching motion is SMIL — ungated + invisible to stepT freeze audits; strongest reduced-motion offender in the module.
