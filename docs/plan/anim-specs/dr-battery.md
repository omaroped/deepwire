# ANIMATION SPEC · dr-battery — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-battery-scene.tsx` (344 L),
`dr-battery-labels.ts` (148 L), `src/content/drones/dr-battery.ts` (+ S303
motionIdeas :142+), quiz receipt `src/content/quizzes/drones-b.ts`
(dr-battery-q1…q5: 6, 22.2, 3.7 appear). NO `-scene-texts.ts`.

## Concept
The battery decision as four factors (mAh · C · S · weight), the
capacity↔weight loop, the C-rate trade with no absolute best, a LIVE S
selector (3S/4S/6S → 11.1/14.8/22.2 V at 3.7 V/cell), and the two
chemistries with brand chips (scene header :4-9).

## Learning goal
Pick a pack by balancing capacity, C, S and weight; compute pack voltage
from cell count; name LiPo vs LiIon trade-offs (labels factorsTitle…chipTurnigy).

## Misconception prevented
"higher C is always better" — chipNoBest "لا أفضل مطلقًا" (:45) + the two
runway stations; "voltage is a property of the battery, not the count" — the
interactive S ladder (step 4).

## States & causal sequence (5 steps; narration 10+11+12+12+11 s, content dr-battery.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | factors (10 s) | BatteryGlyph 6S (:89); 4 factor cards with ranges "2500–22000" / "25–200" / "2–6" / "g" (:78-102) | static decision list — narration's "lights as the pointer touches it" is not staged |
| 1 | capacity-weight (11 s) | capacity ruler 2500→22000 with tick labels (:122-131); marker Chip y=380−220t, value round(2500+19500t) via stepT (:112-136); weight column height t·230 (:140-146); lift arrow (:148-154) | stepT-true loop: capacity ↑ ⇒ weight ↑ ⇒ lift demanded ↑ ✓ |
| 2 | c-rate (12 s) | C runway 25→200, 8 ticks (:178-186); computed law "25C × 10Ah = 250 A" via WORKED_C_RATING/maxDischargeA (:190-193); static 25C/200C chips; static time bar (:198-202); speed wheel SMIL rotate 1080°/1.6s (:204-212); "no absolute best" chip (:217) | the trade is asserted by two static stations + a spinning wheel; NO traveling pointer |
| 3 | voltage-s (12 s) | INTERACTIVE: 3 ModeButtons (3S/4S/6S, :272-274) → cells state (:34); N cell rects each labeled 3.7 (:243-251); S→V ladder "3S = 11.1 V / 4S = 14.8 / 6S = 22.2" via seriesVoltageLabel (:255-266); equation `${cells} × 3.7 = ${V}` (:267-270); Readout + pack (:275-280) | user drives cells; every displayed voltage derives from course-constants ✓ |
| 4 | types-brands (11 s) | LiPo / LiIon cards (:295-328); brand chips Tattu 22000mAh·6S / CNHL / Leopard / Turnigy (:329-337); kit Rotor dur 2.2 (:339) | chemistry trade + shelf; rotor spin is decorative |

## Facts & numbers shown
- 3.7 V/cell; 3S/4S/6S = 11.1/14.8/22.2 V — scene:31,:246-270 via CELL_VOLTAGE_V/seriesVoltageLabel/SERIES_VOLTAGES (course-constants:13-27) ✓ + quiz (3.7, 22.2).
- Capacity range 2500–22000 mAh — cards :79 + narration :75; receipt: course prose + Tattu chip; quiz battery nums carry 6/22.2/3.7 only.
- C range 25–200 — card :80; 25C×10Ah=250A receipted by WORKED_C_RATING/WORKED_PACK_AH (course-constants:65-66) ✓.
- "Tattu 22000mAh·6S" — labels :75; receipt content :31 (types) + battery types2Line1.
- Speed wheel 1080°/1.6 s, weight column 0→230 px — staged mechanics.

## Viewer controls
Universal player + BESPOKE interactive: S ModeButtons ×3 (kit.tsx:759-805)
wired to useState cells (scene:34). Keyboard-operable, aria-pressed.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :207 `<animateTransform rotate values="0;1080" dur=1.6s>` — the high-C speed wheel (step 2, teaching payload "higher C ⇒ faster spin"). Replacement: framer rotate Infinity (or stepT-integrated angle); better, tie angular speed to the narrated pointer position.
   - Kit Rotor ×1 (:339, kit.tsx:233-240 SMIL).
   - Dead/miswired marker: :339 passes `data-motion-map="brand-rotor:chemistry-choice"` to kit Rotor — Rotor's props do NOT include it and it is never forwarded to the DOM (typecheck passes but the marker is inert); the S303/gate-motion-map claim for this mover can never be observed. Either forward `…props` in kit Rotor or drop the attribute.
2. NARRATION LIE (step 1): "يضيء كل عامل حين يلمسه المؤشر" (content:68) — four static cards, no pointer, no lighting beat.
3. NARRATION LIE (step 3): "المؤشر يتحرك على مدرج C من 25 إلى 200" (content:82) — no pointer travels the runway; "تتسارع عجلة السرعة" — the wheel spins at a CONSTANT 675°/s regardless of any value.
4. NARRATION overclaim (step 5): "تتداخل أسماء العلامات، وتتصدرها Tattu" (content:96) — chips are a static row; Tattu is mid-row, not "leading".
5. Latin/EN literals in .tsx: telemetry "mAh"/"C"/"6"/"22000"/"25–200"/"10000" (:36-62), card values (:79-82), "mAh" axis label (:132-134), "C" (:187-189), "LiPo"/"LiIon"/"Lithium Polymer/Ion" (:299-327), pack label `${cells}S · ${V}V` (:280).
6. Reduced-motion: stepT marker freezes honestly; interactive S lab is state-driven (safe); wheel+rotor spins ungated.
