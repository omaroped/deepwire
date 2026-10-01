# ANIMATION SPEC · py-operators — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-operators-scene.tsx` (330 L),
`py-operators-labels.ts` (55 L), `src/content/python/py-operators.ts`,
quiz receipt `src/content/quizzes/python-a.ts:132-220` (py-operators-q1…q5).
**FINDING — no `py-operators-scene-texts.ts` exists** (the only one of the 14
scenes missing it): the Q5.4 split (prose → labels, code/data → scene-texts)
was never applied here because every staged string is pure-ASCII code
(`"7 + 2"`, `"3 < 5"`, `"True"`, `"0 · \"\" · [] → False"`), so the
Arabic-only AST rules (no-arabic-literals / no-inline-bilingual) had nothing
to flag and the data literals live INLINE in the .tsx (scene:73-76,111-114,
134-137,158-171,179-183,203-206,238,257-320). Consequence: this scene keeps
bilingual-code hygiene debt invisible to lint — a zero-prose-literals rule
with a data-dw-code exemption would have caught the `Note` line
"0 · \"\" · [] → False" (scene:238) as prose-adjacent data.

## Concept
Operators are machines that consume values and emit one result; the four
families (arithmetic, floor/remainder, power/comparison, logic) plus
parentheses which override precedence (scene header :3-10).

## Learning goal
Predict 7//2 vs 7/2, read 2**10=1024, evaluate and/or/not gates, and resolve
2+3*4 vs (2+3)*4 via evaluation trees (labels s1-s5Hint :25-30,46).

## Misconception prevented
(1) "Division behaves like school division" — / always yields float (amber
3.5 tile + float chip, scene:76,90); (2) "single = tests equality" —
narration: "علامتين للمساواة، وعلامة واحدة تعني الإسناد" (content:84-85);
(3) "left-to-right evaluation" — the two trees stage 14 vs 20 (scene:253-320).

## States & causal sequence (5 steps; narration 11+12+12+12+12 s, content py-operators.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | arith (11 s) | four ExprTiles 7+2=9, 7−2=5, 7*2=14, 7/2=3.5, stagger 0.25+i·0.18 (scene:72-96); float chip pops last (delay 1.1) | division's special badge lands only after all four results exist |
| 1 | floor-mod (12 s) | ExprTiles 7//2=3 / 7%2=1 slide from both sides (delays 0.25/0.45); plate board (delay 0.8): 3 plates × 2 apples stagger 1.0+p·0.2, remainder apple at delay 1.7 with dashed ring (scene:101-143) | equations first, then the physical 3+1 proof; remainder arrives last |
| 2 | power-compare (12 s) | power ladder panel: 2**10=1024 tile, rungs 2·4·8·16 stagger 0.6+i·0.2, "×2 ×2 ×2 … ×2" caption; comparison panel: 3<5 True, 3>5 False, 3==3 True, 3!=3 False, stagger 0.8+i·0.18 (scene:148-196) | two independent machines appear side-by-side — no causal chain between them |
| 3 | logic (12 s) | three gate glyphs (and/or/not) with input chips True/False and output chips, stagger 0.25+i·0.25; truthiness Note "0 · \"\" · [] → False" (scene:200-241) | inputs feed the glyph, output chip sits at the wire end — gate metaphor is literal |
| 4 | precedence (12 s) | left tree 2+3*4→14: evaluation chips "3*4=12" then "2+12=14" (delay 1.0), verdict 14; right tree (2+3)*4→20 with dashed parentheses bubble (delay 1.0), chips "2+3=5","5*4=20" (delay 1.3), verdict 20 (scene:245-320) | both trees settle statically; the parentheses bubble is the only differentiator |

## Facts & numbers shown
- 7+2=9, 7−2=5, 7*2=14, 7/2=3.5 — scene:73-76; receipt narration content:66-69; quiz py-operators-q* (python-a.ts:132-220).
- 7//2=3, 7%2=1 — scene:111,114,141; narration content:72-75.
- 2**10=1024 — scene:158; narration content:78-81.
- Comparisons True/False quartet — scene:179-183; narration content:80-81.
- Gate rows True∧False→False, True∨False→True, ¬True→False — scene:203-206; narration content:86-89.
- 14 vs 20 — scene:284,319; narration content:92-95.
- All arithmetic is self-evidently true Python; no external receipt exists or is needed.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. NARRATION OVERCLAIM: "مصباح الزوجية: n % 2 يساوي 0 يضيء أخضر مع الأعداد الزوجية" (content:74) — NO parity lamp exists anywhere in StepFloor; also "أربع خانات تتحرك" (:66) — tiles only fade/slide in. False-claims class.
2. DEAD LABELS: trueChip/falseChip defined in py-operators-labels.ts:32-33,48-49 and never referenced by the scene (grep exit 1) — the chips hardcode "True"/"False" inline (scene:179-183,227-233).
3. Inline data literals (see header): "and · or · not" / "True · False" / "0 · \"\" · [] → False" Note (scene:238) sits outside any data-dw-code block; extract or exempt explicitly.
4. Step 4 `not` gate renders an empty second input wire slot (b: "" → no chip, scene:205,228-230) — the unary gate drawn as a binary gate is a small lie; consider a single input stub.
5. Duplicated INTRO/VISIBLE/EASE (scene:18-20); no reduced-motion static frames (systemic).
6. Apple plates: 3 plates × 2 = 6 green apples + 1 amber remainder — the 7th apple count is only implied; a "7" tally would close the loop.
