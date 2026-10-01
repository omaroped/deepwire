# ANIMATION SPEC · dr-build-to-fly — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-build-to-fly-scene.tsx` (292 L),
`dr-build-to-fly-labels.ts` (87 L), `src/content/drones/dr-build-to-fly.ts`,
quiz receipt `src/content/quizzes/drones-b.ts` (dr-build-to-fly-q1…q5: 14,
140). NO `-scene-texts.ts`.

## Concept
The capstone: how frames get made (3D print / foam / wood+fiberglass),
where designs come from (GrabCAD ≈14M), the complete air+ground architecture
wired and wireless, ending in the takeoff moment where all five systems run
together (scene header :4-9).

## Learning goal
Choose a build method per mission/budget, start from a library design
instead of scratch, draw the full power/control/comms architecture, and read
the takeoff checklist as "all systems live" (labels printTitle…takeoffHint).

## Misconception prevented
"you must design from scratch" — GrabCAD first (libraryLine2); "the aircraft
is one system" — 5/5 readout + five-system hint (:275,:276-278).

## States & causal sequence (5 steps; narration 12+13+12+14+13 s, content dr-build-to-fly.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | printing (12 s) | printer frame + gantry; nozzle SMIL translate −60↔60 (4s) (:71-74); 4 printed layers SMIL opacity pulses (:76-80); material chips ABS/PLA/LW-PLA (:83-85) | the nozzle shuttles forever; layers only breathe opacity (never accumulate) |
| 1 | foam-wood (13 s) | foam block with laser-cut path SMIL dashoffset (:100-104); lamination stack + carbon rod line (:110-121) | cutting suggested by marching dashes; wood side static |
| 2 | library (12 s) | 3 design cards (quad/wing/VTOL) staggered in (:134-171); "GrabCAD · ~14M" chip (:172) | the shelf; no search/counter animation |
| 3 | architecture (14 s) | air boundary box (:187-190); Battery "LiPo 4S" → PDB → 4× ESC chips + motor discs (:193-208); PM dash tap (:197-198); FC "Pixhawk" box + signal dash (:211-219); RC Rx + TM AIR chips (:222-227); ground band: RC Tx, GCS, TM GND, antennas (:230-244); dashed radio/telemetry links (:238,:244); wiring legend Note (:247) | the full diagram; 4× Wire flow + static dashes carry "alive" |
| 4 | takeoff (13 s) | GroundLine (:260,:283-292); QuadTop rises −(14+60t) via framer with stepT (:256-264, DR_EASE 1.4s); 4× FlowDot SMIL command/telemetry streams (:266-271); RC/GCS chips; "PWR · 14.8V" chip (:274); Readout "5 / 5" (:275) | the ONE stepT beat: lift-off; telemetry alt = round(stepT·40) m (:43) |

## Facts & numbers shown
- GrabCAD ≈ 14M designs — chip :172; receipts content :15,:31 + labels libraryLine1 + quiz (14) ✓.
- ABS / PLA / LW-PLA — chips :83-85; receipts content :14,:32 + keyTerms ✓.
- LiPo 4S → 14.8 V — label :193 + seriesVoltageLabel(4) telemetry/chip (:42,:274) ✓ course-constants:16.
- ALT 0→40 m — telemetry :43 (staged mechanics, no receipt — takeoff altitude rhetorical).
- "5 / 5" systems — :275; echoes dr-anatomy's five systems ✓ (course compass).
- Wood+fiberglass strongest / fuel engines — labels + content :14,:33 (prose, not staged numerically).

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; stepT drives telemetry altitude + takeoff rise.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :71 `<animateTransform translate -60 -70;60 -70;… dur=4s>` — the 3D printer nozzle (step 0's payload). Replacement: framer x loop, or a stepT-integrated shuttle.
   - :78 `<animate opacity …>` ×4 — printed layer glow (step 0). Replacement: framer, or better, a stepT-driven layer reveal so layers actually ACCUMULATE (fixes gap 2 too).
   - :103 `<animate stroke-dashoffset 0;-44 dur=3s>` — foam laser path. Replacement: framer strokeDashoffset.
   - FlowDot ×4 (step 4) + Wire flow ×4 (step 3) — SMIL animateMotion/dashoffset.
2. NARRATION LIE (step 1): "يبني الجناح طبقة فوق طبقة" (content:68) — the four layers sit at fixed positions from t=0 and only pulse opacity; nothing is built up.
3. NARRATION LIE (step 4): "وكاميرا FPV تبث فيديوها إلى مستقبِل أرضي خاص بها" (content:89, EN :126) — the FPV camera + its receiver appear in NEITHER the architecture step NOR the takeoff step (chips: Battery/PDB/PM/ESC×4/FC/RC Rx/TM AIR/RC Tx/GCS/TM GND only). The narration's FPV stream is unstaged.
4. NARRATION overclaim (step 3): "عداد المكتبة يعرض… وبحث واحد عن UAV يخرج صفوف" + "فتظهر رسوماته وأبعاده" (content:82) — static cards; no counter, no search, no dimensions.
5. Latin/EN literals in .tsx: "ABS"/"PLA"/"LW-PLA" (:83-85 — materials, receipted), "GrabCAD · ~14M" (:172), "LiPo 4S"/"PDB"/"PM"/"ESC1-4"/"Pixhawk"/"RC Rx"/"TM AIR"/"RC Tx"/"TM GND" (:193-241), "RC"/"GCS"/"PWR · 14.8V" (:268-274), "5 / 5" (:275).
6. Reduced-motion: takeoff rise + altitude are stepT (freeze-honest); nozzle/lasers/flows ungated.
