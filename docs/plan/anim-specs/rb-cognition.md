# ANIMATION SPEC · rb-cognition — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-cognition-scene.tsx` (459 L),
`rb-cognition-labels.ts` (107 L), `src/content/robotics/rb-cognition.ts`,
`src/content/seeds.ts:143-147`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-cognition block).
SME sheet `docs/sme-review/rb-cognition.md` (seeded, unannotated).

## Concept
The thinking layer between sensing and motion: exhaustive BFS vs heuristic-aimed A* on a grid world, instant reactive reflexes that bypass the planner, and behavior trees (sequence/selector/fallback) that compose both (scene header rb-cognition-scene.tsx:3-13).

## Learning goal
After watching, the learner can compare the two searches by their explored-footprint counts shown on stage, explain what the Manhattan heuristic buys (labels.ar.s3Hint:51), state the reflex bypass ("slow: maps and paths" vs "instant: one rule", labels:59-60,92-93), and read a sequence/selector behavior tree including its failure jump (labels:61-71,94-104).

## Misconception prevented
"The planner handles everything, always." Step 4 shows a fallen crate firing the reactive layer instantly while the planner path is drawn dashed and bypassed (scene:325-354). (SME GAP: needs SME — misconception not itemized in receipts.)

## States & causal sequence (5 steps; narration 10+12+13+11+13 s, content rb-cognition.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | decide (10 s) | authored 8×5 grid (COLS/ROWS/CELL scene:34-36), 7 obstacle cells (40), robot at start, goal ring + THREE candidate goals popping at delays 0.5/0.75/1.0 (229-241); s1Question chip | goals appear only after the world is on stage; decision question lands last |
| 1 | deliberative (12 s) | REAL BFS wavefront — `bfsOrder()` computes the expansion over the authored grid (50-72); each cell lights staggered by expansion index (delay 0.4+idx·0.045, scene:162-174); count chip `${BFS.length} cells` (257) | the ORDER of lighting IS the algorithm — causality is data-generated, not choreographed |
| 2 | astar (13 s) | REAL A* — `aStar()` integer math with deterministic tie-break (76-120); expanded cells light green, violet path dots appear AFTER the last expansion (0.4+lit·0.045+0.35, 177); amber heuristic line start→goal drawn first (272-283); count chip `${ASTAR.order.length}` | heuristic line precedes the expansion so "aims the search" reads causally; footprint counts invite the cross-step comparison the narration asks for (content:81,118) |
| 3 | reactive (11 s) | corridor: robot slides in (0.5-1.3 s), crate falls mid-step at 1.1 s (313-316), DANGER reflex arrow cuts to the reactive layer at 1.3 s (343-351), planner's slow arrow static/dashed (354) | event→reflex ordering by delay chain; crate appears BEFORE the reflex arrow can draw — the obstacle causes the swerve |
| 4 | behavior-tree (13 s) | root circle → sequence pill + selector pill (372-401); three sequence children (condition→action→action) stagger 0.18 s apart (409-425); fallback child; dashed failure path condition→fallback + onFail label (443-455) | structure-then-failure ordering; comment claims "the tick flows left to right" (403) but no tick motion is drawn — only entrances |

## Facts & numbers shown (labels file:line → receipt)
- BFS explored-cell count — computed live from `bfsOrder()` over the authored world (scene:122,257); receipt = the code itself (passable cells: 40 − 7 obstacles = 33 max). Self-consistent, no external claim.
- A* expanded-cell count — computed from `aStar()` (scene:123,288). Same receipt class. The two chips are the pedagogical payload (BFS > A* footprint).
- Grid constants (8 cols, 5 rows, 7 obstacles) — authored world, scene:34-40.
- "milliseconds" reflex latency — narration only (content:88,125), qualitative, not staged. No receipt.
- Dijkstra 1956-in-20-minutes/1959, ROS 2 Nav2 + BehaviorTree.CPP — content realWorld rb-cognition.ts:57-58 only, not shown in scene UNVERIFIED (no external receipt in repo).

## Viewer controls
No bespoke handlers; scene does not consume `stepT` — all dynamics are delay-chained framer entrances that hold end states (D-022). Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. FALSE HEADER COMMENT: "sequence + selector nodes ticking" (scene:12, "the tick flows left to right" 403) — no tick dynamic is drawn; the narration's "execution jumps to the fallback" is also only a static dashed curve. Add a one-shot tick pulse or fix the comment/narration.
2. Codemod whitespace artifacts inside `<Lbl>` bodies (scene:375-377,390-392,397-400,417-419,432-435,436-439) — same class as rb-laws.
3. Chip naming asymmetry: BFS chip reads "exhaustive" (labels:48,81) while A* chip reads "A*" (52,85) — inconsistent register; the AR "بحث شامل" is a description, the EN drops the algorithm name.
4. AR s3Note "بكسرٍ من كلفة" (labels:53) — math-register "fraction" reads awkward in prose; bilingual QA (Q5.7) should rule on it.
5. Search-order motion is entrance-staggered framer, not stepT-pure: scrubbing mid-step cannot replay the wavefront (legal under D-022; note for the motion map).
