# ANIMATION SPEC · dr-control-modes — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-control-modes-scene.tsx` (290 L),
`dr-control-modes-labels.ts` (107 L), `src/content/drones/dr-control-modes.ts`,
quiz receipt `src/content/quizzes/drones-b.ts` (dr-control-modes-q1…q5: 100,
40, 10 km receipts live here). NO `-scene-texts.ts`.

## Concept
Three ways to command one aircraft — RC sticks (instant), GCS plan over
telemetry (far missions), pre-written code on a companion board
(independent) — closed by a latency/flexibility/range comparison table with
FC as the one translator (scene header :4-10).

## Learning goal
Pick the right mode per mission, state each mode's latency/flex/range
trade-off, and trace every mode into the same FC (labels srcTitle…cmpHint).

## Misconception prevented
"autonomous means the GCS flies it in real time" — plan up / readings down,
latency "seconds" (cellAutoLat); "programmed = autonomous" — no outside link
at all (noLinkTag, progLine2).

## States & causal sequence (5 steps; narration 10+10+12+12+13 s, content dr-control-modes.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | sources (10 s) | QuadTop (590,270) (:74); 3 source chips rc/gcs/code stacked (:77-79); 3 converging wires with static arrowheads (:82-87) | many-to-one topology; static |
| 1 | manual (10 s) | RcGlyph sticks driven by stepT swing (sin/cos of t·2π, :97-100,:104); 3 instant arrows (:107-112); QuadTop speeds + tilt follow the same swing (:100,:116); "زمن استجابة ≈0" chip (:113) | stick→tilt is stepT-synchronous — the instant-response claim IS the geometry ✓ |
| 2 | auto (12 s) | laptop "plan" (:131-134); 2 antennas; plan/readings wires with Wire flow + 4× FlowDot SMIL (:139-144); QuadTop 0.62 on a 3-waypoint route with SMIL dash flow (:151-154); waypoint chips 1-3 (:155-166) | route + telemetry ambience; quad does NOT ride the route (static position, dashes flow) |
| 3 | programmed (12 s) | code card with 5 pseudo-code lines + SMIL cursor bars begin i·0.7s (:183-192); code → COMPANION → FC chips with flow (:195-198); QuadTop 0.7 inside a dashed SMIL loop circle (:202-205); outside link SMIL opacity 0.45→0.08→0.45 (:208-212) | "step-by-step" execution via staggered cursors ✓; the vanishing link never fully vanishes |
| 4 | compare (13 s) | table 360×180, 3 rows staggered in (:231-282): latency/flexibility/range cells; mode icons; "المترجم… واحد: FC" hint (:284-286) | the trade-off table; static after entrance |

## Facts & numbers shown
- Mission range ≈100 km; telemetry devices 40 km; restricted ≈10 km — content realWorld :31-32 + quiz (100, 40, 10); "عشرات كم" rangeTag (:31,:48 labels) consistent with narration.
- Latency ≈0 / seconds / scheduled — labels latencyTag :26, cells :43-51 (qualitative; ≈0 rhetorical, **UNVERIFIED** as a number).
- Pseudo-code "MISSION v2 / wp = [1, 2, 3] / for w in wp: / goto(w) / return HOME" — scene:176 (teaching artifact, not a claim).
- Telemetry RC "1" / GCS "1" / MODE MAN/AUTO/PROG/ALL (:51-53) — identifiers.

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; stepT used in step 1.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :153 `<animate stroke-dashoffset 0;-52 dur=3s>` — waypoint route marching ants (step 2). Replacement: framer strokeDashoffset.
   - :189 `<animate opacity 0;1;0 begin=i·0.7 dur=3.5>` ×5 — code-line cursors (step 3's "step by step" beat). Replacement: framer staggered opacity keyed to step entry.
   - :204 `<animate stroke-dashoffset 0;-72 dur=5s>` — scripted loop circle. Replacement: framer.
   - :209 `<animate opacity 0.45;0.08;0.45 dur=5s>` — the "no outside link" fade (step 3's payload). Replacement: stepT-driven opacity so the link actually VANISHES at a beat and stays gone (see gap 3).
   - FlowDot ×8 + Wire flow ×5 (steps 2-3). Kit AntennaGlyph ×2 (kit.tsx:710 SMIL).
2. NARRATION LIE (step 5): "وفرع الذكاء الاصطناعي يتفرع من سهم المبرمج" (content:96, EN :133) — NO AI branch is staged; the step is a 3-row table. Content overview :16 teaches AI-as-extension; the scene omits it entirely.
3. NARRATION LIE (step 4): "لاحظوا خط الاتصال يختفي والطائرة تكمل الرحلة" (content:89) — the link oscillates 0.45→0.08→0.45 forever; it never disappears and the "route completion" is a static dashed circle, not a flown path.
4. NARRATION overclaim (step 3): "الحاسوب الأرضي يرسم مسارًا على الخريطة" — no map is staged (chips + route only, on plain stage).
5. Latin/EN literals in .tsx: "GCS" chips (:201,:259 equivalent in radio-link; here :196 "COMPANION", :198 "FC"), code lines (:176), telemetry tokens via labels; "RC/GCS/CODE" icons are labels.
6. Reduced-motion: step-1 stick swing freezes to a pose (fine); SMIL loops ungated.
