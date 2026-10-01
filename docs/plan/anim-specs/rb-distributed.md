# ANIMATION SPEC · rb-distributed — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-distributed-scene.tsx` (395 L),
`rb-distributed-labels.ts` (86 L), `src/content/robotics/rb-distributed.ts`,
`src/content/seeds.ts:153-157`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-distributed block).
SME sheet `docs/sme-review/rb-distributed.md` (seeded, unannotated).
NOTE: not yet rebuilt in the P01 sweep (AG01-05 only) — this spec documents the pre-rebuild state.

## Concept
When a task outgrows one robot: fragile channels, the single-point-of-failure star, the leaderless boids swarm (3 local rules, neighbors only), and leader election by consensus (scene header rb-distributed-scene.tsx:3-11).

## Learning goal
After watching, the learner can argue the centralized-vs-leaderless tradeoff (star "excellent decisions, easy management" vs its death freezing all — labels:69,74 vs 75-79), name the three boid rules (cohesion/separation/alignment labels:76-78,50-52), and describe leader election as votes traveling until one value settles (labels:80,54).

## Misconception prevented
"More robots = just add robots" and "a central server is strictly better". Step 1 shows one robot losing to the clock; step 3 crowns and kills the hub. (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 11+12+11+13+12 s, content rb-distributed.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | many (11 s) | search field with 16 deterministic glittering targets (63-68), 3 checked, ONE robot + trail (85-93), static timer card "00:00 / time up" (97-109) | targets pulse once → hold at 0.35 (D-022 comment 80); timer never counts — it is a verdict prop, not a clock |
| 1 | network (12 s) | 3 robots, 3 links; message dots ride links (SMIL animateMotion 136-148); doomed R2→R3 link fades to 0.25 and STAYS dead (131); the doomed message vanishes mid-path via keyPoints/keyTimes (145-146); break X at 1.2 s (159-165) | break is declared once (framer fade) but the messages are free-running SMIL — not player-clock |
| 2 | centralized (11 s) | hub + 5-bot star, links stagger in (191-193), green task dots flow hub→bots (SMIL 209-219), collapse at 1.6 s: Cross + "the server fell!" + "everyone frozen · single point of failure" (229-237) | the bots do NOT visibly freeze — links stay lit and dots keep flowing after the Cross lands |
| 3 | swarm (13 s) | static flock of 7 with neighbor links (246-254, 301-310), heading arrows (311-318), three rule cards with glyphs (255-296) | NO flock motion — the scene is a labeled diagram; the "collective shape weaving itself" is promised by narration but not staged |
| 4 | consensus (12 s) | 5 bots with vote bubbles A/B/C that fade out 1.4-1.9 s (367-377), violet vote tokens ride links toward (480,190) (SMIL 344-356), winner crowned at 2.6 s (382-387) | votes travel + bubbles fade + crown = causal chain, but timing is wall-clock (SMIL/framer delays), not stepT |

## Facts & numbers shown (labels file:line → receipt)
- "00:00" + "time up" — scene:103, labels:38,64; staged illustration of impossibility, no numeric claim.
- Vote tokens A/B/C — scene:331-335; locale-neutral demo values, no claim.
- No other numbers staged. Receipt-only content, not shown, no external receipt: 1,024 Kilobots (2014 Harvard), DARPA SubT 2019-2021 (rb-distributed.ts:57-58) — UNVERIFIED (needs course constants).
- Boids attribution (Reynolds 1986) — not claimed anywhere; scene shows no attribution (no violation).

## Viewer controls
No bespoke handlers; `stepT` is NOT consumed — the scene has no player-clock coupling at all. Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases — HIGH PRIORITY, pre-rebuild scene)
1. SMIL LAW VIOLATION (animation laws B.2 + P01 "no SMIL" + D-022 quiescence): 10 `animateMotion` movers with `repeatCount="indefinite"` (scene:137,140,145,211,214,217,346,349,352,355) — geometry animation via SMIL in a GUIDED scene, never settles, invisible to the stepT-freeze audit. Same pattern exists in rb-transparency-scene.tsx:63,66 and rb-scaling-scene.tsx:87,90 (2+2 more). The P01 rebuild must convert these to framer one-shots or stepT-pure flows.
2. NARRATION OVERCLAIM ×3 (SME protocol Q4): (a) step 1 "new robots stream in and the field divides itself" (content:67,104) — nothing streams or divides in the scene; (b) step 1 "near the concrete wall" — no wall drawn; (c) step 4 "watch the collective shape weaving itself" (content:88,125) — flock is static. Rebuild should add these dynamics or the narration must soften.
3. PROSE LITERAL in component: "timer" (scene:100) and "00:00" (103) bypass the labels contract (English prose in .tsx — slips past the Arabic-only AST rule; violates the zero-prose-literals law).
4. DEAD CODE: `MiniRobot dead` prop implemented (30-40) but never passed — the step-3 "everyone frozen" moment was clearly meant to use it (bots should dim when the hub dies); dead label `tasksFlow` (labels:45,71) never rendered.
5. Static timer reads "00:00 / time up" while narration says the task "needs days" — the prop contradicts the story it supports; count it up or re-caption.
6. Deterministic target scatter duplicates the `qj()` pattern inline (63-68) instead of sharing the localization/perception helper — consolidate during rebuild.
