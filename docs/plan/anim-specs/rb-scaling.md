# ANIMATION SPEC · rb-scaling — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-scaling-scene.tsx` (353 L),
`rb-scaling-labels.ts` (74 L), `src/content/robotics/rb-scaling.ts`,
`src/content/seeds.ts:163-167`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-scaling block).
SME sheet `docs/sme-review/rb-scaling.md` (seeded, unannotated).
NOTE: pre-rebuild scene (P01 rebuilt AG01-05 only); hand-migrated labels in Q5.3.

## Concept
Scaling a robot fleet breaks naive systems three ways — discovery chatter (N(N−1)), raw-data bandwidth, one coordinator's queue — each with its engineering fix (scene header rb-scaling-scene.tsx:3-11).

## Learning goal
After watching, the learner can compute why pairwise traffic grows quadratically (staged N=10→90, 50→2450, 200→39800 with the N(N−1) formula, scene:112-116,169), name the three bottlenecks (labels:61,64,68), and restate the fixes: discovery server, compression/throttling, hierarchical brokers.

## Misconception prevented
"What works for one robot scales by adding robots." The quadratic meter is the counter-argument. (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 10+12+12+11+13 s, content rb-scaling.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | one (10 s) | serene card: 1 robot + node A/node B computer + 2 SMIL message dots looping (86-91), "1 robot"/"two nodes" labels, footer "msgs/sec: 12" (101-103) | static bliss; the looping dots are the ONLY motion |
| 1 | growth (12 s) | left: 12×7 grid = 84 robot dots filling staggered by index (126-137), chip "robots: 84"; right: quadratic meter, 3 stage rows (N=10/50/200) with bars animating to widths 18/52/128 px and value labels 90/2,450/39,800 (147-167), formula caption "quadratic growth · N(N−1)" (168-170) | rows stagger 0.35 s apart — the meter climbs after the swarm exists; values are exact N(N−1) arithmetic (self-receipted) |
| 2 | discovery (12 s) | 8×5 grid of robots, each firing 8 amber hello rays (192-208), "discovery storm" chip + "hello calls · 84 × 83" footer (213-216) | rays stagger by row index then HOLD at 0.12 (one-shot, times [0,.4,1]); 84×83 = the same N(N−1) math restated |
| 3 | bandwidth (11 s) | raw columns 1.2/1.6/2.0 MB (246-254) → choke pipe (259-265) → compressed columns 28/36/44 KB (273-281) | left→pipe→right reveal order: raw, then the choke, then compressed — the pipe sits between as the cause of the fix |
| 4 | coordinator (13 s) | coordinator box + clock glyph (299-312), 14 request lines converge (336-341), 6 queue blocks slide in staggered (amber→danger, 316-329), wait badges "queue grows: 3.2s / 9.8s" (344-347), bottleneck Note | queue forms AFTER the requests; badges land last (2.2 s) as the consequence |

## Facts & numbers shown (labels file:line → receipt)
- N(N−1) meter: 90 / 2,450 / 39,800 — scene:113-115,164; self-consistent arithmetic (10·9, 50·49, 200·199 ✓), staged as msgs/sec (label:37,59) — UNIT SLOP: N(N−1) is a pairwise-channel count, not a rate; SME should rename or justify.
- "84" robots — scene:138; receipt = the staged grid itself (gridDots(12,7) = 84, scene:126) ✓.
- "84 × 83" hello calls — scene:215; consistent with 84 staged ✓ (no external receipt; internal consistency only).
- "msgs/sec: 12" — scene:102, HARD-CODED prose+number in component; no receipt; demo value.
- "1.2/1.6/2.0 MB" raw vs "28/36/44 KB" compressed — scene:250,277; hard-coded demo numbers, NO receipt UNVERIFIED (compression ratio ≈ 40× is illustrative).
- "3.2s / 9.8s" queue waits — scene:345-346; hard-coded demo numbers, no receipt UNVERIFIED.
- Amazon 750,000 mobile robots; ROS 2 discovery server — content rb-scaling.ts:57-58 only, not staged UNVERIFIED (needs course constants).

## Viewer controls
No bespoke handlers; no `stepT` use. Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases — HIGH PRIORITY, pre-rebuild scene)
1. PROSE LITERALS in component: "msgs/sec: 12" (scene:102), "node A" (77), "node B" (82) — English prose bypassing the labels contract (Arabic-only AST rule can't see them; zero-prose-literals law still does).
2. SMIL LAW VIOLATION: 2 `animateMotion` indefinite loops (scene:87,90) — same class as rb-distributed; convert in rebuild.
3. NARRATION OVERCLAIMS: step 1 "watch the message counter and the BANDWIDTH GAUGE" (content:67,104) — no gauge staged; step 3 "The fix stands before you: a discovery server in the center" (81,118) — no server drawn; step 5 "we open the layer of local brokers" (95,132) — no broker layer drawn; step 4 "columns drop by half, then three-quarters" (88,125) — columns are side-by-side, nothing drops. Rebuild must stage the fixes or soften copy.
4. DUPLICATE TEXT: step 5 renders s5Hint twice — top hint (294-296) and again inside the Note (349); violates the no-repeated-hint rule documented in rb-perception's labels header.
5. Meter bar widths (18/52/128 px) are not proportional to 90/2450/39800 — decorative scale; fine if intentional, but state it in a comment or the motion map.
6. `queueGrows` label reused as a template prefix for the wait badges (345-346) — reads "the queue grows: 3.2s"; needs its own label key.
