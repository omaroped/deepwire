# ANIMATION SPEC · dr-gcs — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-gcs-scene.tsx` (345 L),
`dr-gcs-labels.ts` (87 L), `src/content/drones/dr-gcs.ts`, quiz receipt
`src/content/quizzes/drones-b.ts` (dr-gcs-q1…q5). NO `-scene-texts.ts`.

## Concept
The ground control station: the desk trio (computer + USB ground telemetry +
airborne twin), the mission-planner screen (attitude / ground+vertical speed
/ battery / scrolling map), route planning with no-fly zone + RTL, the three
open-source families, and manual RC as the safety valve (scene header :4-10).

## Learning goal
Assemble the GCS from its three parts, read the interface's five live
elements, plan a route with no-fly + RTL, and name the three software
families (labels deskTitle…safetyLine2).

## Misconception prevented
"GCS replaces the transmitter" — manual RC stays the emergency path
(safetyTitle); "the route is fixed at takeoff" — editable mid-flight
(content :15; RTL + waypoint buttons staged step 3).

## States & causal sequence (5 steps; narration 11+13+13+12+12 s, content dr-gcs.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | components (11 s) | QuadTop spin=false (:93); AntennaGlyph flip "air unit" (:95); laptop with interface glyph (:97-104); USB ground unit + tag (:107-115); radio link path SMIL dashoffset (:117-119); 1× SMIL animateMotion circle riding the link (:121-123) | the desk trio + the twin; a data dot rides ground←air |
| 1 | readings (13 s) | mission-planner screen (:141-143); attitude ball: horizon group SMIL rotate −10→12 (6s) inside clip (:146-163), fixed aircraft symbol; "14 m/s"/"+1.2 m/s" static readouts (:168-179); battery bar STATIC 64/100 with S098 comment (:184-186); map strip SMIL translate 0→−80→0 (7s) under a fixed drone icon (:188-204) | attitude + map move; speeds/battery frozen (S098 removed the recharge lie) |
| 2 | planning (13 s) | map card + terrain (:224-228); 5 waypoints; route path SMIL stroke-dasharray draw→hold→erase 6s (D-010, :230-233); no-fly circle SMIL opacity (:241-246); RTL return line SMIL dashoffset (:257-259); RTL/+waypoint ModeButtons (:262-263) | route draws itself around the forbidden circle; RTL line flows home |
| 3 | software (12 s) | one measured panel, 3 stacked rows: Mission Planner/ArduPilot, QGroundControl/PX4, BetaFlight/multirotors + "open source" stamps (:276-301) | the shelf as rows; static |
| 4 | manual (12 s) | bright RcGlyph + QuadTop 0.85/0.6 mix (:320-322); strong RC link SMIL dashoffset (:324-326); dimmed station panel 0.55 (:329-336); gcs/rc link chips (:327,:336) | safety-valve composition; RC link visibly alive, station watchful |

## Facts & numbers shown
- Mission Planner → ArduPilot; QGroundControl → PX4; BetaFlight — scene:276-280; receipts content :16,:31 + labels familyApm/Px4 + quiz.
- USB hookup order — content :16,:33 + usbTag.
- Telemetry "14 m/s"/"18"/"12"/"+1.2"/"0.0"/"64%"/"41%"/"28%"/"100%" (:44-70) — **UNVERIFIED**: invented HUD values; internally the battery decreases 100→64→41→28 across steps (nice consistency, no receipt).
- RTL / no-fly / waypoint — labels + content :15 + quiz (RTL appears in dr-gcs q-set via "4"? — concept receipts exist in keyTerms :25).

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none (ModeButtons rendered active/inactive but without onSelect —
decorative buttons, kit.tsx:782 renders role=button ONLY when onSelect is
passed; here they are inert visuals).

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :118 `<animate stroke-dashoffset 24;0 dur=1.6s>` — telemetry link dashes (step 0).
   - :122 `<animateMotion dur=3.2s path="M 420 208 C …">` — a data dot riding the air-ground link (step 0). Replacement: framer offset-path or stepT travel.
   - :153 `<animateTransform rotate -10 370 252;12 …;… dur=6s>` — attitude indicator horizon (step 1's "pitch/roll tilt" claim). Replacement: framer rotate loop, or stepT-locked bank angle.
   - :194 `<animateTransform translate 0 0;-80 0;0 0 dur=7s>` — scrolling map strip. Replacement: framer x loop.
   - :232 `<animate stroke-dasharray 0 760;760 0;… dur=6s>` — route draw/hold/erase (step 2's payload, D-010). Replacement: framer pathLength animation with hold keyframes.
   - :244 `<animate opacity 1;0.45;1 dur=2.8s>` — no-fly circle. Replacement: framer.
   - :258 `<animate stroke-dashoffset 28;0 dur=1.8s>` — RTL line flow. Replacement: framer.
   - :325 `<animate stroke-dashoffset 26;0 dur=1.4s>` — RC link flow (step 4). Replacement: framer.
2. NARRATION LIE (step 2): "سرعة الأرض والسرعة العمودية تتغيران رقمًا رقمًا" (content:75) — both speed readouts are STATIC strings (:171-179); only attitude and map move.
3. NARRATION LIE (step 3): "نضيف نقاط المسار نقطة نقطة" + "نسحب إحدى النقاط فتتغير الخطة في الحال" (content:82) — all 5 waypoints render from t=0 (none added one-by-one, none draggable); the RTL/+waypoint buttons are INERT (no onSelect passed, so kit renders them without role/keyboard).
4. NARRATION overclaim (step 5): "تخفت شاشة الحاسوب لحظة ويسطع الريموت" (content:96) — the station is statically dimmed at 0.55; no dim/brighten beat.
5. Latin/EN literals in .tsx: "MISSION PLANNER" (:143), "14 m/s"/"+1.2 m/s" (:172,:178), "RTL"/"+ نقطة" buttons via labels (:262-263 — RTL is a label), "Mission Planner"/"QGroundControl"/"BetaFlight" (:277-279), telemetry values (:44-70).
6. Reduced-motion: attitude roll + map scroll + route draw all SMIL-ungated; stepT-free scene.
