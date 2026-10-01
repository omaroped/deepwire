# ANIMATION SPEC · rb-service — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-service-scene.tsx` (463 L),
`rb-service-labels.ts` (97 L), `src/content/robotics/rb-service.ts`,
`src/content/seeds.ts:118-122`, quiz receipt `src/content/quizzes/robotics-a.ts` (rb-service block).
SME sheet `docs/sme-review/rb-service.md` (seeded, unannotated).

## Concept
Service robots work where people live — the defining split is fenced/controlled (factory) vs open/surprising (street, home, OR) — and the service curve now outclimbs the industrial one (scene header rb-service-scene.tsx:3-13).

## Learning goal
After watching, the learner can state the controlled-vs-open split (labels:42-46,70-74), name the flagship examples per domain (Roomba/iRobot 40M+, Starship + Snoonu in Doha, da Vinci FDA 2000), and explain teleoperation in the OR (surgeon console → teleop link → millimeter arms, scene:282-372).

## Misconception prevented
"Robots belong in factories" / "service robots are toys". The VS medallion and the rising service-vs-industrial curve (step 5) are the counters. (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 11+12+12+13+12 s, content rb-service.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | split (11 s) | left factory zone: 7 fence bars + fenced arm (57-84); right street zone: dashed border, road, cart + walking pedestrian (86-115); "VS" medallion pops at 0.9 s (117-124) | zones stagger in (0.25/0.5 s), verdict medallion last |
| 1 | home (12 s) | living room: sofa + round table; zigzag path draws 2.4 s (148-157); Roomba arrives at the sofa edge at 2.6 s with amber touch sparks (159-167) + bumper label; sales counter card with static "+40 مليون / 40M+" readout via textDir-aware motion.text (174-196) | path first, robot arrives when the path reaches the sofa — the bumper touch causes the spark marks; counter enters at 1.4 s |
| 2 | street (12 s) | sidewalk: 4 buildings, curb, Starship cart slides in (230-238), pedestrian ahead (240-247), dashed avoidance arc (253), doorstep delivery box (255-256); Snoonu Doha alley mini-map with route (263-275) | cart → pedestrian → arc ordering: the obstacle motivates the dodge; delivery box present but UNLABELED (dead label, below) |
| 3 | OR (13 s) | surgeon console with stereoscope + handles + seated surgeon (289-316), teleop dashed link draws (319-328), patient table + 3 arching arms with millimeter incision dots (333-364), FDA 2000 chip + procedures line (367-370) | console → link → table: the teleop link is drawn AFTER both endpoints exist |
| 4 | curve (12 s) | 2018-2023 chart: green service path (steeper) vs grey dashed industrial path, dot markers, legend chips (392-415); 5 domain icons multiply below (418-455) | service curve draws first (0.7 s), industrial second (1.0 s) — comparison lands in order; icons stagger 0.14 s |

## Facts & numbers shown (labels file:line → receipt)
- "40M+" / "+40 مليون" home robots sold — labels:49,77; receipt rb-service.ts:14,30,40,74 (iRobot since 2002) ✓ repo-receipted (external receipt still absent).
- "FDA 2000" — labels:61,89; receipt rb-service.ts:15,41,52 ✓.
- "10M+ procedures in 60+ countries" — labels:62,90; receipt rb-service.ts:32,58 ✓ ("ten million procedures since 2000… more than sixty countries").
- Starship / Snoonu in Doha — labels:52-53,80-81; receipt rb-service.ts:14,40,118 ✓ (named entities).
- 2018-2023 curve sample points (yService/yIndust arrays, scene:379-382) — hand-plotted decorative values, NO y-axis numbers; receipt = narration's qualitative claim only (95,132). Acceptable as symbolic, but flag: no data source in repo.
- Zigzag/bumper behavior — receipt narration (74,111) ✓ behavioral, not numeric.

## Viewer controls
No bespoke handlers; no `stepT` use. Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224). Step-1 is the closest to scrub-driven (path drawing) but it is a fixed framer tween, not stepT-pure.

## Quality gaps (feed sweep phases)
1. PROSE LITERALS in component: "VS" (scene:121), "teleop" (330) — bypass the labels contract (Latin-script, so the Arabic-only AST rule is blind to them).
2. DEAD LABEL: `delivery` defined (labels:23,55,83) but never rendered — the doorstep box (scene:255-256) has no caption. Render it or delete.
3. NARRATION OVERCLAIMS (soft): step 2 "counter CLIMBING toward forty million" (content:74) — the counter fades in, never climbs; step 3 "slows at a crossing" (118) — cart animation does not slow. Rebuild or soften.
4. Step-5 chart has no y-axis or values — "rises faster" is rhetorical; if the sweep keeps it symbolic, add a "no scale — symbolic" comment in the motion map to prevent future data claims.
5. Codemod whitespace artifacts inside `<Lbl>` bodies (120-123).
6. RTL correctness note: homeCounterVal is the only text rendered through textDir/unicodeBidi isolation (192) — the bilingual QA pass should check the other numeric readouts (40M+ renders inside Arabic prose correctly) for the same isolation.
