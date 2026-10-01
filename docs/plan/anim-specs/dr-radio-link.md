# ANIMATION SPEC · dr-radio-link — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-radio-link-scene.tsx` (306 L),
`dr-radio-link-labels.ts` (91 L), `src/content/drones/dr-radio-link.ts`, quiz
receipt `src/content/quizzes/drones-b.ts` (dr-radio-link-q1…q5). NO
`-scene-texts.ts`.

## Concept
The RF bridge is the most common air-ground link: 2.4/5.8 GHz waves whose
count-per-second is the frequency, directional antennas trade spread for
reach, interference shatters the channel, and one channel carries commands
up + readings down with FPV on its own side link (scene header :4-11).

## Learning goal
Read 2.4/5.8 GHz as cycles-per-second, explain directional vs omni
antennas, name the range law (signal strength × antenna quality), and
separate the down-readings / up-commands / FPV-video lanes (labels rfTitle…fpvTag).

## Misconception prevented
"a directional antenna is just a stronger antenna" — the cone-vs-circle
contrast (step 3); "FPV rides the same channel" — separate side link into
its own receiver (step 5, :287-301). Quiz receipt: drones-b dr-radio-link
(2.4/5.8, 40 km, 10 km appear in the q-set numbers).

## States & causal sequence (5 steps; narration 11+12+12+11+13 s, content dr-radio-link.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | rf (11 s) | QuadTop (740,170) + AntennaGlyph flip "AIR" (:60-61); Device laptop + "GND" antenna (:64-65); up/down wires with Wire-flow SMIL + 4× FlowDot SMIL animateMotion (:68-73); cmd/data chips; Wi-Fi arcs static at opacity 0.45 (:78-82) | both directions at once is the claim; alternatives are literally faded |
| 1 | freq (12 s) | static 2.4/5.8 GHz chips (:99-100); a 6-cycle sine path with SMIL dash shimmer (:93-105); cycle dial hand SMIL 1 rev/s (:112-122); "GHz = 10⁹ Hz" (:123-125); TM badge at 5.8 (:128-131) | the DIAL is the cycles/second argument — the wave itself only shimmers |
| 2 | antenna (12 s) | cone paths from the yagi (:147-153) vs omni circle with SMIL r-pulse (:157-159); QuadTop x=700+120·t — stepT recession (:165); signal bar width 240−160·t — stepT (:173); antenna-quality bar SMIL width 200→280→200 (:178-180); range chip (:181) | distance ↑ ⇒ signal ↓ is stepT-true (S097); the "quality→range" coupling is a free-running loop, not coupled to the gauges |
| 3 | interference (11 s) | two waves flow into a burst point (Wire flow ×2, :205-206); TX 1/TX 2/intruder chips; staticRays ×8 SMIL opacity (:234-243); Cross; noise zigzag SMIL opacity over "RSSI · -92dB" card (:221-227); quad motorSpeeds 0.45 (:200) | collision is composed; the RSSI number sits under flicker = degraded readings |
| 4 | two-way (13 s) | down/up wires + 4× FlowDot animateMotion (:263-282); 5 data chips (speed/pressure/GPS/battery/altitude) pulsing staggered SMIL (:266-276); 2 cmd chips + FPV CAM→receiver lane with pulsing play triangle (:288-301) | 5 readings / 2 commands / 1 video lane; FPV visibly separate |

## Facts & numbers shown
- 2.4 / 5.8 GHz — scene:99-100 + content :31 + LINK_FREQS_GHZ (course-constants:62) + quiz.
- "GHz = 10⁹ Hz" — scene:124 (definitional).
- 40 km declared / ≈10 km restricted — content :32 + quiz (NOT staged; range is a chip, numbers live in narration).
- RSSI · -92dB (scene:226) and telemetry "-60dB" (scene:40) — **UNVERIFIED** (invented HUD values; no receipt).
- Telemetry CH "2" (scene:39) — **UNVERIFIED** (channel count never taught).
- 5 readings / 2 commands — narration :96 lists speed/pressure/position/battery/altitude (5 ✓ staged :252) but also lists PLAN (الخطة) among commands — only speed+altitude staged (:283-284).

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys concept-overlay.tsx:119-135; PlayerBar terminal-frame.tsx). Bespoke: none. stepT drives ONLY step 2.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION — 8 scene-local SMIL elements + FlowDot ×8 + Wire-flow ×6 + kit AntennaGlyph ripples ×2 (kit.tsx:710). Inventory:
   - :104 `<animate stroke-dashoffset 0;-32 dur=1.2s>` — the "travelling" 2.4 GHz sine. Replacement: stepT-driven dashoffset or framer strokeDashoffset loop.
   - :118 `<animateTransform rotate 0;360 dur=1s>` — the cycle dial ("one rev per second" is the teaching payload; must survive the law). Replacement: framer rotate Infinity, or derive angle from stepT so freeze audits see it.
   - :158 `<animate r 40;62;40 dur=4s>` — omni circle breathing. Replacement: framer scale pulse.
   - :179 `<animate width 200;280;200 dur=5.5s>` — the antenna-quality gauge. Replacement: stepT-driven width tied to the same t as the signal bar (restores the claimed coupling).
   - :223 + :239 `<animate opacity>` — static noise + 8 interference rays. Replacement: framer opacity loops.
   - :269 `<animate opacity begin=i*0.55 dur=2.8>` ×5 — telemetry chips' cascade. Replacement: framer staggered animate.
   - :299 `<animate opacity dur=2s>` — FPV play triangle. Replacement: framer.
2. NARRATION/SCENE CONFLICT (step 5): narration commands list "السرعة والارتفاع والخطة" (3 items, content:96) vs 2 command chips staged (scene:283-284) — plan command missing.
3. NARRATION overclaim (step 2): "المؤشران… معًا تمدان شريط المدى أو تقلصانه" (content:82) — the two gauges are independent (one stepT, one SMIL); no range bar is jointly driven.
4. NARRATION overclaim (step 1): "تتضاءل… إلى جسور ثانوية" — Wi-Fi arcs are static at 0.45, never shrink.
5. Latin/EN literals in .tsx: "AIR"/"GND" (:61,65), "2.4GHz"/"5.8GHz" chips (:99-100), "GHz = 10⁹ Hz" (:124), "TM" (:130), "GCS" (:201,259), "TX 1"/"TX 2" (:207-208), "RSSI · -92dB" (:226), "GPS" (:252), "CAM" (:293).
6. Reduced-motion: stepT recession + signal bar freeze fine; the 20+ SMIL loops ignore prefers-reduced-motion (systemic).
