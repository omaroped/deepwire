# ANIMATION SPEC · dr-esc-pwm — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-esc-pwm-scene.tsx` (235 L),
`dr-esc-pwm-labels.ts` (68 L), `src/content/drones/dr-esc-pwm.ts`, quiz
receipt `src/content/quizzes/drones-a.ts` (dr-esc-pwm-q1…q5). NO
`-scene-texts.ts`.

## Concept
The ESC sits between battery and motor (2 wires in, 3 phases out, 1 signal
line from the FC) and PWM is the message: the pulse's width — not the
battery — sets the motor's speed, with a live duty slider lab (scene
header :4-9).

## Learning goal
Wire the ESC correctly, explain duty cycle (ON fraction inside a fixed
period), and predict speed from pulse width; drive a real duty→RPM
interaction (labels wiresTitle…sliderHint).

## Misconception prevented
"more speed = more battery force" — speed follows the ratio, not the force
(content :15 "السرعة تتبع النسبة لا القوة"); "you can drive a brushless
motor directly" (content :14). Quiz receipts: drones-a esc-pwm q-set (90/180
servo numbers live here).

## States & causal sequence (5 steps; narration 12+12+13+12+12 s, content dr-esc-pwm.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | wires (12 s) | BatteryGlyph 3S "11.1V · 3S" (:66); ESC box (:68-74); MotorGlyph "BLDC" (:76); 1 battery wire + 1 phase wire flowing (Wire flow :78,:81) while 1 battery + 2 phase wires are static; FC box + dashed signal wire (:85-90); labels twoIn/threeOut | topology map: everything passes through the ESC |
| 1 | role (12 s) | big ESC body + SMIL-pulsing energy core (:108-112); 7× FlowDot SMIL animateMotion — 3 in (dur 2.4) / 4 out (dur 1.8) (:117-124); MotorGlyph spinning (:126); S091 computed ESC band `escBandA(70)` = "80–100 A" (:127-130) | in>out cadence implies regulation; the sizing law is computed, not typed |
| 2 | pulse (13 s) | PwmTrace 5 cycles duty 0.5 (:147, kit.tsx:514-524 static geometry); T-ON bracket (:149-153); period bracket (:154-158); pwm chip | a single static duty train — see gap 3 |
| 3 | speed (12 s) | two static trains duty 0.25 / 0.75 (:174,:182); Rotor dur 4.4 vs 1.2 (kit SMIL) (:178,:186); slow/fast labels | comparison staged; the narrated *transition* is not |
| 4 | lab (12 s) | SliderRail duty 0.1→0.9 step 0.05 (:219-229, keyboard+click per kit.tsx:879-912); PwmTrace duty vs ghost activeDuty 0.5 (:212); Rotor dur 0.4+(1−duty)·2.4 (:213); MotorGlyph (:214); 3 Readouts (DUTY %, RPM, THR) (:215-217); RPM = round(duty × rpmNoLoad(520, 11.1)) = duty×5772 (:36-39) | the ONE stepT-free interactive: slider → trace + spin + readouts in the same frame |

## Facts & numbers shown
- 3.7 V/сell, 11.1 V (3S) — scene:66 via seriesVoltageLabel; course-constants:13-27 (S076 receipts).
- KV 520 × 11.1 V = 5772 RPM ceiling — scene:36-39 via rpmNoLoad/MOTOR_KV/SERIES_VOLTAGES (course-constants:54-59) ✓.
- ESC band 80–100 A — scene:129 via escBandA(ESC_MOTOR_REF_A=70) (course-constants:45-51) ✓.
- DUTY 50% default / RPM 2886 at rest (0.5×5772) — scene:47-48 ✓ internal.
- Slider range 10%–90% step 5% — scene:224-226 (staged mechanics).
- Servo 90–180° — content :16,:28 + quiz — **NOT staged anywhere in the scene** (see gap 2).
- Pixhawk 150–200$, FlySky 6 channels — content realWorld :31,:33 (not staged here).

## Viewer controls
Universal player (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar) +
BESPOKE interactive: duty SliderRail (role=slider, aria-valuenow, Arrow/
PageUp/Down keys, click-to-set — kit.tsx:879-912) wired to useState duty
(scene:35) driving trace/rotor/readouts/telemetry.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :110-111 `<animate r 20;30;20>` + `<animate opacity 0.9;0.4;0.9>` dur 2.6s — the ESC energy-core pulse (step 1). Replacement: framer scale/opacity loop, or a stepT-driven pulse.
   - FlowDot ×7 (step 1, :117-124) — SMIL animateMotion (ambient/shared.tsx:265+). Replacement: framer offset-path dots or stepT-parameterized travel.
   - Wire flow ×2 (step 0) — SMIL stroke-dashoffset inside shared Wire (shared.tsx:558; platform primitive decision needed).
   - Kit Rotor ×3 (:178,:186,:213) + MotorGlyph spinning ×2 (:126,:214) — kit.tsx:233/630 SMIL spins. One framer-driven kit fix clears all five.
2. NARRATION LIE (step 5): "وبجانب المختبر سيرفو صغير يميل بذراعه بين 90 و180 درجة بالنبضات نفسها" (content:96, EN :133) — NO servo exists in StepLab (scene:199-235); ServoGlyph is only used in dr-propulsion-choice. The servo is also taught in overview+keyTerms. Stage ServoGlyph(angle=duty) or cut the claim.
3. NARRATION LIE (step 3): "ثم تتوسع النبضات تدريجيًا فيتسارع الدوران أمام أعينكم" (content:89) — nothing expands; two fixed side-by-side trains are compared. Also step 2: "لاحظوا كيف يتبدل عرض الجزء المضيء دورةً بعد دورة" (content:82) — the staged train is duty 0.5 in EVERY cycle (constant width).
4. NARRATION overclaim (step 2): "يدخل… من سلكي البطارية" — FlowDots run on ONE centerline, not the two drawn battery wires (only one of which flows).
5. Latin/EN literals in .tsx: "ESC" (:70,:114), "FC" (:87), "BLDC" (:76), "3-phase" is a label ✓, telemetry "50%"/RPM values (:47-48), kit "BLDC" label (:76).
6. Dead/miswired markers: none here; reduced-motion — slider lab is state-driven (safe when frozen), but pulses/dots/spins ignore prefers-reduced-motion.
