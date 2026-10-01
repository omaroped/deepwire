# ANIMATION SPEC · py-conditions — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-conditions-scene.tsx` (365 L),
`py-conditions-labels.ts` (61 L), `py-conditions-scene-texts.ts` (21 L),
`src/content/python/py-conditions.ts`, quiz receipt
`src/content/quizzes/python-a.ts` (py-conditions-q1…q5).

## Concept
`if` asks one question whose verdict routes execution: two branches no third,
a waterfall chain checked top-down, nesting via indentation, and the ternary
compresses it to one line (scene header :3-10).

## Learning goal
Trace score>=90 with score=95 through fork → if/else → elif chain → nested
block → ternary, and predict which grade cell fills (labels s1-s5Hint;
narration content:66-96).

## Misconception prevented
"Both branches can run" / "elif re-checks from the top is optional" — the
chain stages explicit fail/pass/skip badges in order (scene:185-209), and the
leap-over-else dashed arrow makes skipping visible (scene:147-151).
(SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 10+11+12+12+12 s, content py-conditions.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | fork (10 s) | condition box `score >= 90` (delay 0.25); lamp circle glows green 0.25→1 and settles (delay 0.8, dur 1.1, times [0,0.45,1], scene:84-87); score=95 card (delay 0.55); green solid TRUE path vs grey dashed FALSE path (delay 0.7); Check/Cross chips (delays 1.1/1.4) | verdict lamp settles BEFORE the chosen path solidifies; both outcome chips shown but only one path is solid |
| 1 | if-else (11 s) | 4 CodeLines (if/grade="ممتاز"/else/grade="جيد"), if-lines highlighted active; green arrow INTO if block (delay 0.8), red dashed leap OVER else landing on a skipped-verdict chip; grade memory cell fills "ممتاز" (delay 1.6, scene:123-172) | execution arrow first, memory cell last — state changes after the route is taken |
| 2 | elif-chain (12 s) | waterfall rows if 90→✗, elif 80→✓ active, elif 70→skip, else→skip (stagger 0.25+i·0.2); dashed red pathLength arrow draws 190,190→190,262 (delay 0.9, scene:212-221); grade cell "B" (delay 1.9, scene:229-231) | the falling arrow covers exactly the fail gap; the pass row highlights as it lands |
| 3 | nesting (12 s) | indentation ruler lanes 1/2 (delay 0.25); 5 nested CodeLines (delay 0.5); depth bracket at x≈394-402 (delay 1.0); badge cell "نجم" (delay 1.7, scene:239-291) | ruler before code so depth is legible; bracket explains WHY the inner line is where it is |
| 4 | ternary (12 s) | one-liner `label = "ناجح" if score >= 60 else "راسب"` (delay 0.25); anatomy callout chips (delay 0.8); pivot scale beam rotates [0,−9,−9] deg, delay 1.6, dur 1.1 (scene:332-343) with 95-node sinking left; label cell "ناجح" (delay 2.5, scene:353-362) | beam tilt is the ONLY continuous motion in the scene; verdict cell waits for the beam to settle |

## Facts & numbers shown
- Thresholds 90/80/70 + score 95, 60 — scene:80,111,186-188,311,336; receipt narration content:66-96; quiz py-conditions-q*.
- Grades "ممتاز", "جيد", "B", "نجم", "لا شيء", "ناجح", "راسب" — texts X1-X5,T6-T9 (:4-20); narration content:72-75,84-87,92-95.
- elif rows fail/pass/skip states are staged facts — scene:186-189 (state field).
- All values are teaching constructs; no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. DEAD DATA: StepChain's `res` field ("A"/"B"/"C"/"F", scene:186-189) is never rendered — the grade cell hardcodes "B" as a motion.text (scene:230); wire res or delete.
2. Whitespace artifacts: X1/X2/X5 carry trailing "\n          " (texts:4,6,12) — Q5.4 codemod slices; harmless in SVG but sloppy source.
3. Ternary beam: a −9° tilt with a 13px-radius score node reads as motion but the 60-threshold never appears on stage — the scale visual implies weighting, not a boolean test; consider staging the 60.
4. Latin literals (code-class, currently allowed): "score", "grade", "badge", "label" cell captions (scene:109-111,164,282,355-357).
5. Step 1: the leap-over path labels the landing chip with L.skipped (scene:149-151) AND the verdict chip row repeats "else · skipped" (scene:157) — double assertion of the same fact on one stage.
6. Duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic).
