# ANIMATION SPEC · rb-questions — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-questions-scene.tsx` (394 L),
`rb-questions-labels.ts` (92 L), `src/content/robotics/rb-questions.ts`,
`src/content/seeds.ts:123-127`, quiz receipt `src/content/quizzes/robotics-a.ts` (rb-questions block).
SME sheet `docs/sme-review/rb-questions.md` (seeded, unannotated).

## Concept
Every autonomous robot endlessly answers three interlocked questions — where am I? what surrounds me? what should I do? — the same loop from a Waymo car in Phoenix to Perseverance on Mars (scene header rb-questions-scene.tsx:3-16).

## Learning goal
After watching, the learner can name the three questions in order (q1/q2/q3 chips, labels:38/43/48,66/71/76), tie each to its artifact (swinging pose estimate / self-drawing lidar map / glowing candidate path), and explain why they form a closed cycle rather than stations (labels:52,80; interlocked arrows step 4).

## Misconception prevented
"The three questions are answered once at startup." Step 4's circulating arrows + "not stations passed once" (labels:52,80) and the swinging estimate (never settles on truth) counter it. (SME GAP: needs SME.)

## States & causal sequence (5 steps; narration 11+12+12+12+12 s, content rb-questions.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | first (11 s) | building map card with corridor walls + 4 green doors (78-92); pose estimate dot+halo swinging `600+sin(stepT·4π)·26` around the faint true point (69, 93-99); physical robot + "?" below (103-113) | the swing is stepT-pure (scrub-safe) and never resolves — uncertainty is the claim; question chip first, map second, robot third |
| 1 | second (12 s) | deterministic wall/box point sets (121-132) stagger in as "lidar pulses" (delay 0.5+i·0.022 walls, 0.9+i·0.03 box); 4 scan beams flash once (170-186); box chip + walls chip | points assemble only after the beams have flashed — pulses cause the map; box (amber) distinguished from walls (green) |
| 2 | third (12 s) | goal appears first (delay 0.7), THEN candidate Bézier path draws pathLength 0→1 (229-237, 1.8 s), waypoints pop along it (239-245), avoid chip on the box | goal-before-path ordering encodes planning causality; waypoints timed 1.4+0.4i land as the path passes them |
| 3 | loop (12 s) | three strand panels (position/map/plan) + three dashed circulation arrows with arrowheads (267-307), "one rope, three strands" chip | panels stagger, arrows draw after (0.4 s), arrowheads last (0.9 s) — the cycle is asserted only after all strands exist |
| 4 | reality (12 s) | Waymo intersection panel (car + spinning-dome glyph + traffic light) and Perseverance Mars panel (6 wheels, mast cam, tracks, red ground), latency chip, shared-questions caption (316-393) | both panels before the caption; no motion — the "spin" lives in the wording |

## Facts & numbers shown (labels file:line → receipt)
- "±2 cm" lidar accuracy + "360°" — scene:194 (HARD-CODED `lines={["360°","±2 cm"]}`), not in the labels contract. No receipt in repo UNVERIFIED — needs sourcing (and moving to labels).
- "~20-minute round-trip signal" (labels:61,89) — CONFLICTS with its own receipt: content rb-questions.ts:57 says "up to about twenty minutes each way". Round-trip vs one-way discrepancy — fix label or receipt.
- "the same questions spin tens of times every second" (labels:60,88) — qualitative, matches narration (95,132), no receipt (rhetorical).
- Waymo/Phoenix, Perseverance/Jezero — labels:58-59,86-87; receipt content:57,95,132 (named entities only; no numbers).
- Urban Challenge 2007, CMU Boss, 88 km, $2M — content:58 only, not staged UNVERIFIED.

## Viewer controls
No bespoke handlers. Step 1 is stepT-pure (swing); steps 2-4 are delay-chained framer entrances holding end states. Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. FACT CONFLICT: label "round-trip ~20 minutes" vs receipt "up to ~20 minutes each way" (labels:61,89 vs rb-questions.ts:57) — one of them is wrong; SME adjudicates.
2. PROSE LITERALS in component: `["360°", "±2 cm"]` Note lines (scene:194) — numbers with units must live in the labels contract like every other visible string.
3. Step 3 narration promises "arrive at the door" (content:81,118) but the staged goal is a corner dot — no door exists in the plan panel; align copy or draw the door.
4. Step 4 arrows are dashed grey with manual arrowhead polygons (302-307) — static; "circulating" is claimed by the caption/loop copy but nothing circulates in the guided step (the ambient loop carries it, rb-questions.ts:138-139).
5. Waymo lidar dome comment says "spinning" (336) but the dome is static — drop the comment or animate one-shot.
6. Codemod whitespace artifact inside the "?" Lbl (scene:110-112) and strand labels (295-298).
