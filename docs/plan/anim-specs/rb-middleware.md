# ANIMATION SPEC · rb-middleware — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-middleware-scene.tsx` (347 L),
`rb-middleware-labels.ts` (95 L), `src/content/robotics/rb-middleware.ts`,
`src/content/seeds.ts:148-152`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-middleware block).
SME sheet `docs/sme-review/rb-middleware.md` (seeded, unannotated).

## Concept
ROS middleware replaces point-to-point wiring chaos with one fabric: named topics carrying typed messages (pub→topic→sub), synchronous one-request/one-reply services, and painless node swapping (scene header rb-middleware-scene.tsx:3-13).

## Learning goal
After watching, the learner can explain the N²-wiring problem (four families "speaking four languages", labels:38,67), the topic contract (named channel + typed message, labels:47,76), the service vs topic distinction (synchronous single reply vs continuous stream, labels:54,83), and why a real-lidar→simulator swap leaves subscribers unaffected (labels:59,88).

## Misconception prevented
"Middleware is just another library the robot runs" / "nodes talk to each other directly". The scene's step 1 X-out verdict on the direct wires (scene:88-93) and step 5's unaffected-subscribers payoff (324-343) counter both. (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 10+11+12+11+12 s, content rb-middleware.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | problem (10 s) | 4 nodes (sensors/perception/planning/control at NODES scene:32-37), 6 point-to-point wires (4 straight + 2 bezier, 79-86), red X medallion over the mesh (89-93), "four different languages" caption | wires first, verdict LAST (delay 1.1) — chaos exists before it is judged |
| 1 | bus (11 s) | ROS fabric band scales in from center (119-125), each node drops ONE plug line onto it (128-134), "no more direct wires" caption | band before plugs; the fabric causes the wires' disappearance (contrast with step 0) |
| 2 | topics (12 s) | three topic channels /lidar /map /cmd_vel at y=200/320/440 (147-151); publisher box + dashed arrow above each bus; subscriber box below; ONE typed-message chip slides once along each bus and holds (192-198) | channels stagger 0.3 s apart; message chip departs at 1.0+0.3i — after pub/sub exist on that channel |
| 3 | services (11 s) | nav node (with waiting clock face) → request chip travels the line (232-238) with /get_nearest_dock caption → server node with dock glyph slides in → reply chip returns on a dashed return path (245-255) + Check | strict request(0.8s)→server(1.2s)→reply(1.8s) ordering; the clock face encodes "the caller waits" (221-224) |
| 4 | swap (12 s) | /lidar bus; real-lidar card slides OUT (up, dims to 0.28) at 0.7 s (297-306); simulator card slides IN at 1.3 s (309-318); both share the same plug point; two subscriber cards + Checks, "everyone else unaffected" | hot-swap is sequenced out→in→reconnect (plug dot at 1.9 s, 322); subscribers enter at 0.5 s BEFORE the swap so their non-reaction is legible |

## Facts & numbers shown (labels file:line → receipt)
- /lidar, /map, /cmd_vel — labels:48-50,77-79; receipt = ROS topic naming convention + narration (content:81,118). Standard names, no numeric claim.
- Message types LaserScan / OccupancyGrid / Twist — hard-coded in scene:195 (NOT in labels tree); receipt = ROS message taxonomy. Correct pairings (lidar→LaserScan, map→OccupancyGrid, cmd_vel→Twist).
- /get_nearest_dock (scene:240) — invented illustrative service name, hard-coded in component; no receipt; fine as demo but unreceipted.
- "four families / four languages" — labels:38,43,67,72; rhetorical, matches the 4 staged nodes.
- "ten programs mean dozens of tangled links" — narration only (content:67,104); the scene draws 6 wires for 4 nodes (complete graph K4) — the claim is about 10 nodes, not staged. Mild overclaim risk; SME should confirm.
- ROS 2007 Switchyard / Willow Garage / PR2 / ROS 2 on DDS — content rb-middleware.ts:57-58 only, not staged UNVERIFIED (no external receipt).

## Viewer controls
No bespoke handlers; no `stepT` use — all dynamics are delay-chained one-shot framer tweens holding end states (D-022, header lines 8-9 "state-synced message chips" is about ordering, not scrub-ability). Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. DEAD LABEL: `typedMessage` defined in the contract and both locales (labels:22,53,82) but never rendered by the scene — dead weight in the i18n surface; either render it on the message chips or delete.
2. ROS data hard-coded in component: message types (scene:195), /get_nearest_dock (240), dock label (272) — locale-neutral but should live in the labels contract like the rest of the scene's content.
3. Dead prop: `NodeBox({ t })` (scene:39) receives `t` and never renders it; NODES `t` is used only as a React key.
4. Narration "messages stream as glowing dots" (content:81,118) vs scene: one chip slides once per channel, no dots, no streaming — partial overclaim (the streaming lives in the ambient loop, rb-middleware.ts:137-140).
5. Codemod whitespace artifacts inside `<Lbl>` bodies (scene:44-46,167-169,180-183,234-237,251-254,299-302,311-314,329-332).
6. Step-2 fabric band + step-0 X medallion use plain `motion.g` scale/opacity — fine under reduced-motion gating; no systemic stepT issue in this file.
