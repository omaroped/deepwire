# ANIMATION SPEC · dr-types — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-types-scene.tsx` (286 L),
`dr-types-labels.ts` (128 L), `src/content/drones/dr-types.ts`, quiz receipt
`src/content/quizzes/drones-a.ts` (dr-types-q1…q5). NO `-scene-texts.ts`
(all 17 drone scenes lack one — see P03 finding).

## Concept
A drone is an aircraft with no pilot aboard; the airframe choice is a
three-family decision — multirotor (vertical thrust + hover), fixed-wing
(wing lift + endurance), VTOL (rotor phase → wing phase) — and every
mission picks its family (scene header :4-9).

## Learning goal
Define UAV, name the three families, explain where each gets its lift
(rotors vs wing), and match photo/spray/delivery/survey missions to
multirotor/multirotor/VTOL/fixed-wing (labels famPhoto…famScan :65-68).

## Misconception prevented
"multirotors are efficient cruisers" — props work nonstop just to stay up
(content :15); "VTOL is a third shape of motor" — it is two phases in one
airframe (step 4 crossfade). (SME GAP: quiz q-set does not itemize either.)

## States & causal sequence (5 steps; narration 11+12+12+12+11 s, content dr-types.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | definition (11 s) | multirotor silhouette with masts/rotor discs/gimbal/skids (scene:86-103); pilot icon + Cross at (700,284) — "no pilot aboard" (:105-112); RC glyph + static dashed link wire (:115-116); telemetry PLT 0 / UAV (:43-45) | the definition is composed statically; only the kit QuadTop in later steps moves |
| 1 | multirotor (12 s) | QuadTop arm=72 at (480,292) (:131); two thrust arrows dy=−54 (:133-134); hover chip (:135). Rotors spin via kit Rotor SMIL (kit.tsx:233-240, dur 2.8−0.55·1.6=1.92 s) | vertical-thrust arrows + spinning rotors assert "lifts from its spot" |
| 2 | fixed-wing (12 s) | PlaneSide (kit, incl. SMIL propeller kit.tsx:398, 0.5 s) at scale 1.15 (:152); 4× FlowDot SMIL animateMotion airstreams — upper dur 3.4 (cyan, trail), lower dur 5.2 (gray) (:154-157, ambient/shared.tsx:265+); lift arrow dy=−84 (:159); endurance chip (:160) | faster-over / slower-under dots + lift vector = wing-lift argument |
| 3 | vtol (12 s) | stepT-driven crossfade: rotor group opacity 1−sm(t,0.45,0.72), wing group opacity sm(t,0.28,0.62) (:169-173); fuselage static (:181-187); rotors Rotor×2 + thrust arrows (:192-195); wing + inline SMIL propeller (:201-207) + forward arrow (:208) | cause→effect is stepT-true: rotor phase dies as wing phase is born |
| 4 | uses (11 s) | 4 mission stations staggered 0.09·i (:230-235): camera, sprayer (+3 droplets), parcel, monitor with SMIL radar sweep (:270-273); family captions under each (:276-279) | gallery assertion — no motion beyond stagger + radar |

## Facts & numbers shown
- 4 (rotors), telemetry "QUAD"/"WING"/"VTOL"/"HYB"/"UAV" — scene:43-64 (identifiers).
- "45m+" endurance telemetry (scene:54) — **UNVERIFIED**: no receipt in content record, labels, or quiz (dr-types quiz numbers are only 1/0/2/3/4/5).
- 4/6/8 motor counts — labels multi2Line1 :31 + content :15 (receipt: prose).
- Missions → families mapping — labels famPhoto…famScan :65-68 (teaching claim).
- MQ-9 V-tail, GrabCAD ≈14M designs — content realWorld :32-33 (NOT staged in this scene; staged in dr-build-to-fly).

## Viewer controls
Universal player only — usePlayer (src/hooks/usePlayer.ts:30-60: play/pause/
toggle/next/prev/restart/seekStep/seekFraction/setSpeed/cycleSpeed, rAF loop,
0.1 s min-step clamp), Space toggle + RTL-aware ArrowLeft/Right in
concept-overlay.tsx:119-135, PlayerBar buttons + segmented seek in
terminal-frame.tsx. Bespoke: none. stepT drives ONLY step 3.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION (guided scene must be stepT/framer-driven). Inventory:
   - :204 `<animateTransform type="rotate" values="0;360" dur="0.5s" repeatCount="indefinite">` — the VTOL wing-mode propeller. Replacement: framer `motion.g animate={{rotate:360}} transition={{repeat:Infinity, ease:"linear"}}` (same pattern as kit PlaneSide elevon :391) or a stepT-integrated angle.
   - :271 `<animateTransform rotate values="0 740 262;360 740 262" dur="3s">` — the survey station's radar sweep. Replacement: framer infinite rotate on the blade line group.
   - Kit-sourced SMIL riding this scene: QuadTop→Rotor (kit.tsx:233-240) in steps 1+3; PlaneSide propeller (kit.tsx:398) in step 2. A P03 BUILD fix belongs in kit.tsx (framer-driven Rotor.spin) — it would clear 10+ scenes at once.
   - FlowDot ×4 (step 2) are pure SMIL `animateMotion` (ambient/shared.tsx:295+) used INSIDE a guided scene; replacement = framer motion.g offset-path or a stepT-parameterized position.
2. NARRATION LIE (step 2): "أربعة ثم ستة ثم ثمانية محركات نرى عددها يتبدل بينما يبقى القانون واحدًا… تثبت فوق النقطة الحمراء" (content:75) — the scene shows ONE static 4-rotor QuadTop; no 4→6→8 morph, no red point staged.
3. NARRATION LIE (step 3): "تنطلق من مضمار أمامي… لاحظوا عدّاد زمن الطيران وهو يطول بوضوح" (content:82) — plane is static (no runway, no forward travel) and NO flight-time counter exists on stage (only telemetry "45m+" + a chip).
4. NARRATION overclaim (step 4): "تميل وتنتقل" — the fuselage never tilts; phases crossfade in place.
5. Latin/EN literals in .tsx: telemetry values "0"/"UAV"/"4"/"QUAD"/"WING"/"45m+"/"HYB"/"VTOL"/"3"/"4" (scene:43-64), "FPV" none here but "uses-station-*" classes fine — main offenders are the telemetry tokens.
6. Reduced-motion: stepT crossfade degrades gracefully (frozen t), but rotor/prop SMIL spins and FlowDot streamlines ignore prefers-reduced-motion (systemic; MotionConfig gates framer entrances only).
