# ANIMATION SPEC · dr-power-grid — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-power-grid-scene.tsx` (343 L),
`dr-power-grid-labels.ts` (87 L), `src/content/drones/dr-power-grid.ts`,
quiz receipt `src/content/quizzes/drones-b.ts` (dr-power-grid-q1…q5: 10, 50,
10000, 25, 250, 40, 2500). NO `-scene-texts.ts`.

## Concept
The miniature power grid: battery line → PDB → four ESCs + electronics, the
PM tap feeding and sensing for the FC, the iMax charger with the 10–50%
storage band, care rules stretching life to 1–1.5 years, and the two-axis
compatibility check (shared S + 10Ah×25C=250A ≥ 40A) (scene header :4-11).

## Learning goal
Trace the PDB/PM split, use the charger's storage mode, apply the care
rules, and run both compatibility checks before flight (labels pdbTitle…okTag).

## Misconception prevented
"any charger plug works" — storage band 10–50% (chgLine2); "matching
connectors means matching specs" — shared-S bars + C math (step 5).

## States & causal sequence (5 steps; narration 11+10+11+12+12 s, content dr-power-grid.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | pdb (11 s) | BatteryGlyph 6S (:66-69); main line Wire flow + 2× FlowDot (:71-73); PDB box (:76-82); FC + RC RX branch chips (:85-88); 4 ESC branches each Wire flow + FlowDot + chip ESC1-4 (:91-100) | distribution tree; every branch pulses the same way |
| 1 | pm (10 s) | BatteryGlyph **cells=4 "LiPo · 4S"** (:117-120); PM chip (:127); line PM→FC with flow + dots (:129-131); V-sensing dashed arc (:143-144); "PM · V" readout showing seriesVoltageLabel(6) = **22.2V** (:147-157, D-017 comment) | the tap-and-sense story; see gap 2 — the drawn pack and the readout disagree |
| 2 | charger (11 s) | iMax body + 2 channel bars SMIL width 124;44;124 (:177-181); charge/storage arrows (:186-196); pack at level 0.4 (:199); storage bar with 10–50% band + marker at 40% (:202-216) | storage story static apart from the bar shimmer; marker sits inside the band ✓ |
| 3 | care (12 s) | 3 rule cards staggered 0.12+0.16i (:237-267): full-storage ✗, empty ✗, periodic-check ✓; static lifespan readout "1–1.5 سنة" (:270-279) | rules appear in order; the narrated "advancing lifespan counter" is a static card |
| 4 | compat (12 s) | 3 S-range bars (battery 3S→6S, ESC 4S→6S, motor 4S→6S) with SMIL-pulsing shared dot r 7;9;7 (:296-321); shared-S connector wires; C panel "10Ah × 25C = 250A ≥ 40A ✓" (:325-338) | both axes resolved; math from WORKED_PACK_AH×WORKED_C_RATING constants ✓ |

## Facts & numbers shown
- 10Ah × 25C = 250 A ≥ 40 A — scene:330-334; receipts WORKED_PACK_AH/WORKED_C_RATING (course-constants:65-66) + content :32 + quiz (25, 250, 40, 10000) ✓.
- Storage band 10–50% — bar geometry barW·0.1→0.5 (:203-209) + labels chgLine2; receipt content :15,:26 + quiz (10, 50) ✓.
- Lifespan 1–1.5 yr — labels lifeValue :37,:77; receipt content :15,:33.
- PM readout 22.2 V (6S nominal) — scene:155 via seriesVoltageLabel(6) ✓ per D-017 — but staged next to a drawn 4S pack (gap 2).
- Telemetry "6S"/"25A"/"12.6V" (:44-48) — **12.6V is internally impossible for 6S** (3S-full voltage; 6S nominal is 22.2 V) — UNVERIFIED + contradictory; "25A" unreceipted.
- Battery S-range start "3S" (:290) — staged detail, no receipt (content says ESC 4S–6S only).

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; no stepT use.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :179 `<animate width 124;44;124 dur=4+i>` ×2 — iMax channel bars (step 2). Replacement: framer scaleX loop.
   - :315 `<animate r 7;9;7 dur=2.8s>` ×3 — the shared-S compatibility dot (step 5, the payoff marker). Replacement: framer scale pulse.
   - FlowDot ×10 + Wire flow ×6 (steps 0-1, ambient/shared.tsx:265+, shared.tsx:558). Replacement: framer offset-path/stepT dash.
2. VISUAL-INTERNAL CONTRADICTION (step 1): PM readout prints **22.2 V** (6S, D-017 fix) while the drawn pack is **cells=4 "LiPo · 4S"** (scene:117-119) — the D-017 repair made the number lawful but left the pack glyph at 4S; either draw 6 cells or print 14.8 V. The telemetry strip's "12.6V" makes it three inconsistent voltages in one concept.
3. NARRATION LIE (step 4): "عدّاد العمر يتحرك إلى الأمام مع كل بند مستوفى ويقف عند سنة إلى سنة ونصف" (content:89) — lifespan is a static card; no counter advances.
4. NARRATION overclaim (step 2): "المؤشر يتحرك نحو نطاق التخزين" (content:82) — the storage marker is static at 40%; only channel bars shimmer.
5. Latin/EN literals in .tsx: "LiPo · 6S"/"LiPo · 4S" (:68,:119), "PDB" (:78), "FC"/"RC RX" (:86,:88), "ESC1-4" (:97), "PM" (:127), "PM · V"/"22.2V" (:151-155), "iMax B6" (:183; "B6" unreceipted), "0%"/"100%" (:212-215), "3S"/"4S"/"6S" (:290-312), "10Ah × 25C = 250A"/"≥ 40A" (:330-333).
6. Reduced-motion: all flows/pulses ungated; cards' framer entrances fine.
