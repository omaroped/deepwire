# ANIMATION SPEC · dr-four-forces — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-four-forces-scene.tsx` (212 L),
`dr-four-forces-labels.ts` (74 L), `src/content/drones/dr-four-forces.ts`,
quiz receipt `src/content/quizzes/drones-a.ts` (dr-four-forces-q1…q5). NO
`-scene-texts.ts`.

## Concept
The wing section in the airstream: lift is born from the pressure split
(fast-over / slow-under), drag fights thrust in cruise, weight grows with
payload, and the V-tail's elevons trade deflection for climb — with MQ-9 as
the witness (scene header :4-8).

## Learning goal
Name the four forces and their directions, attribute lift to the pressure
difference, state "thrust = drag in cruise", and explain the elevon rule
(elevon down → nose up) (labels balanceCruise :24, elevonRule :36).

## Misconception prevented
"lift comes from the propeller pushing up" — liftLine2 "قوة ربّانية لا
تستهلك طاقة المحرك" (:18); "payload only slows you" — heavier payload raises
required lift (weightLine2 :30). Content overview :17 carries 4 kg vs 10 kg.

## States & causal sequence (5 steps; narration 11+13+12+12+12 s, content dr-four-forces.ts:64-99)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | airflow (11 s) | WingSection w=240 + chord label (:72); 3 dashed streamlines + 3× FlowDot SMIL animateMotion dur 4/4.5/5 (:73-78); measured Box hint (:81-83) | air splits into two streams; upper lane pre-figured faster |
| 1 | pressure (13 s) | upper 4× FlowDot dur 3 cyan / lower 3× dur 5.4 gray (:102-109); low/high pressure labels (:112-117); lift ForceArrow length 30+62t via stepT (:95,:120-122, shaftClass lift-vector) | stepT-true: lift vector GROWS with the beat; dots' speed asymmetry is the mechanism |
| 2 | drag-thrust (12 s) | PlaneSide elevon=0 (:134); thrust arrow 110+26t (:136); dashed drag arrow −(90+22t) (:138); "الدفع = السحب" caption (:144-146) | both vectors grow with t; equality caption asserts cruise balance |
| 3 | weight (12 s) | weight vector dy=72 fixed (:168); lift vector dy=−72 fixed (:170); payload chips "حمولة 4 كغ / 10 كغ" in a measured Column (:156-174) | static balance composition; the 4/10 kg story is text-only |
| 4 | vtail (12 s) | PlaneSide elevon=−0.8 scale 1.3 (:196); 2× FlowDot over the deflected elevon (:198-200); climb arrow dy=−72 (:202); V-tail + MQ-9 measured badges (:186-205) | elevon geometry + reaction arrow = the rule; MQ-9 is a badge, not a photo |

## Facts & numbers shown
- 4 kg / 10 kg payloads — labels :26-27; receipt content :17 + narration :90.
- "2:1"? NOT here (that's propulsion-choice). THRUST_WEIGHT_MIN not staged.
- Telemetry "12 m/s"/"16 m/s", lift "0/0.6/2.0 kg" (scene:49-50) — **UNVERIFIED**: no receipt anywhere (quiz has none; content prose has no airspeed).
- MQ-9 Reaper V-tail — labels mq9Chip :32; receipt content :17,:32.
- Wing chord label — labels :8 (terminology).

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; stepT used in steps 1-2.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION (scene-local): 9× FlowDot `animateMotion` (steps 0/1/4, ambient/shared.tsx:295+) — the pressure mechanism (fast vs slow) is carried entirely by untouchable SMIL dots. Replacement: framer offset-path or stepT-parameterized positions with two speeds.
2. Kit-sourced SMIL: PlaneSide propeller (kit.tsx:398) in steps 2-3-4. Wire `flow`: none. No other scene-local SMIL ✓.
3. NARRATION LIE (step 2 pressure): "وتحته تبطؤ وتتلون بالأحمر (ضغط أعلى)" (content:76) — lower dots are GRAY (ink-3), never red; only the amber label says "higher pressure". Color claim false on stage.
4. NARRATION LIE (step 4 weight): "4 كغ فيقصر سهم الوزن… ثم 10 كيلوغرامات فيتطاول" (content:90) — the weight arrow is FIXED dy=72 (scene:168); no boxes load; no arrow change. Chips carry the numbers only.
5. NARRATION LIE (step 5): "صورة MQ-9 Reaper الحقيقية تومض في الزاوية" (content:97) — a text badge, no photo, no flash (scene:186-205).
6. NARRATION overclaim (step 3): "تتقدم [الطائرة]… يتضخّم مؤشر السرعة" (content:83) — plane static; telemetry speed is a static string.
7. Latin/EN literals in .tsx: telemetry "12 m/s"/"16 m/s"/"2.0 kg"… (:49-50), "MQ-9 Reaper" via labels, "1kHz" none here.
8. Reduced-motion: stepT vectors freeze honestly; FlowDot streams + kit prop spin ignore prefers-reduced-motion.
