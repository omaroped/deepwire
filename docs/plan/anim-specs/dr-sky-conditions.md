# ANIMATION SPEC · dr-sky-conditions — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-sky-conditions-scene.tsx` (277 L),
`dr-sky-conditions-labels.ts` (132 L), `src/content/drones/dr-sky-conditions.ts`,
quiz receipt `src/content/quizzes/drones-a.ts` (dr-sky-conditions-q1…q5). NO
`-scene-texts.ts`.

## Concept
The sky is a material, not a backdrop: density sets the force budget, heat
moves density, weather kills visibility, crosswind bends the track until
thrust corrects it, and the design answer is wing angle + materials + ANSYS
simulation (scene header :4-9).

## Learning goal
Read the chain heat → density → lift/thrust, explain why thin air weakens
lift, state the visibility/resistance cost of rain-fog-snow, and name the
design levers (AoA, PLA/carbon/ABS, ANSYS ≈80%) (labels densTitle…chipAnsys).

## Misconception prevented
"weather is cosmetic" — visibility 0.3 km and resistance ▲ are hard gauges
(step 3); "you design for one sky" — dozens of virtual skies before the first
real takeoff (content :17). Quiz: drones-b? no — drones-a sky q-set carries 80.

## States & causal sequence (5 steps; narration 12+11+12+12+13 s, content dr-sky-conditions.ts:64-99)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | density (12 s) | TWO static columns: 20-dot packed grid vs 7 thin dots (:78-101); two identical wings; lift arrows dy −80 vs −34 (:105-106); chips dense/thin | contrast composition — the narrated *animation* (molecules spreading, arrows shrinking) is not staged |
| 1 | temperature (11 s) | thermometer column h=22+96t with 30°/35° ticks, temp label round(20+18t)°C (:119-145); 12 particles drifting x+=t·…, y+=t·… (:121-124,:149-151); chain chips heat→density→lift with static arrows (:153-159) | stepT-true: heat rises, particles spread, chain reads left-to-right |
| 2 | weather (12 s) | 12 static rain streaks (:172-184), 6 static snow dots (:186-188), PlaneSide 0.8 (:190), two fog rects (:192-193); Readouts "0.3km" + "▲" (:198-199) | weather icons composed; nothing falls, nothing sinks/climbs |
| 3 | wind (12 s) | 3 wind arrows dx=55+55t (:211,:219-221); bent track path to target (:224-230); correction arrow dx=50+85t dy −(20+36t) (:232) | S087 monotonic law: wind ↑ ⇒ correction ↑, both in stepT ✓ |
| 4 | design (13 s) | wing rotates −5°→7° via framer (:243,:251-253); 4× FlowDot airstream (:255-258); lift arrow −(55+45t) (:260); AoA label round(6+8t)° (:262-264); PLA/carbon/ABS + "ANSYS ≈80%" chips (:269-272) | angle→lift is stepT-coupled; material "cycling" is narration-only |

## Facts & numbers shown
- ANSYS accuracy ≈80% — telemetry "≈80%" (:60) + chipAnsys (labels :68); receipt content :17,:32 + quiz (80 in drones-a sky nums) ✓.
- Telemetry 20→38 °C, density 1.20→1.10, wind 4/9/14 m/s, visibility 0.3 km (scene:35-60) — **UNVERIFIED**: plausible but no receipt in content/quiz (drones-a sky nums are 1/0/2/3/4/5/80 only).
- Thermometer ticks 30°/35°, AoA 6°→14°, rotation −5°→7° (scene:137-141,:243-244) — staged mechanics, no external claims.
- PLA / carbon fiber / ABS — content :17,:33 receipt ✓.

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; stepT in steps 1/3/4.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION (scene-local): 4× FlowDot animateMotion in step 4 (:255-258, ambient/shared.tsx:265+). Replacement: framer offset-path dots. Kit AntennaGlyph: none here. Otherwise this scene is SMIL-clean ✓.
2. NARRATION LIE (step 1): "تزدحم الجزيئات، ثم تتباعد تباعًا مع تناقص مؤشر الكثافة… سهمي الرفع والدفع يقصران" (content:69) — columns are two static snapshots (no spreading animation, no density dial, no thrust arrow at all — only lift is staged, and it never shrinks).
3. NARRATION LIE (step 3): "الشاشة تمطر الآن: قطرات تتكاثف على هيكل الطائرة… مؤشر الرؤية يهبط نحو الصفر بينما يصعد مؤشر المقاومة" (content:83) — rain is static streaks (nothing moves/gathers), visibility/resistance readouts are frozen strings.
4. NARRATION LIE (step 5): "نموذج جناح يتغيّر شكله… ومادة الهيكل تبدّل ألوانها" (content:97) — the wing only rotates (shape constant); material chips are three static pills (no cycling).
5. Latin/EN literals in .tsx: telemetry "20°C"/"1.20"/"4 m/s"/"0.3km"/"≈80%" (:35-60), thermometer "30°"/"35°" (:137-141), "▲" resistance glyph (:199).
6. Reduced-motion: stepT couplings freeze honestly (best-in-module); FlowDots are the only ungated motion.
