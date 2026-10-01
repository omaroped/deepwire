# ANIMATION SPEC · rb-transparency — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-transparency-scene.tsx` (355 L),
`rb-transparency-labels.ts` (86 L), `src/content/robotics/rb-transparency.ts`,
`src/content/seeds.ts:158-162`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-transparency block).
SME sheet `docs/sme-review/rb-transparency.md` (seeded, unannotated).
NOTE: pre-rebuild scene (P01 rebuilt AG01-05 only).

## Concept
Distributed-systems transparency (access, location) lets one stretched system look local — but the middleware's marshal/cross/unmarshal backstage has limits: latency and disconnection break the local-looking promise (scene header rb-transparency-scene.tsx:3-10).

## Learning goal
After watching, the learner can define access transparency (identical call shapes, scene:93-150) and location transparency (addresses fade → logical names remain, scene:153-205), trace the backstage path marshal→bytes→unmarshal (210-293), and state why the abstraction leaks (link lights green→amber→red, TimeoutError, scene:296-353).

## Misconception prevented
"Transparency makes the network disappear" — the final step is staged as the anti-honeymoon: "the limits of the promise… delay, then disconnection" (labels:53,79; content narration 95,132). (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 10+11+12+12+11 s, content rb-transparency.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | scatter (10 s) | 3 machine cards (robot/lab/cloud) each with node + ADDRESS chip 10.0.0.2 / 10.0.0.5 / 203.0.113.9 (48-88); dashed network cloud + 2 SMIL message dots (60-68) | machines stagger 0.25 s; network drawn after so addresses read as network-reachable |
| 1 | access (11 s) | two IDENTICAL call panels `get("/reading")` both returning 42 (95-137); disk glyph under local, distant server + dashed channel under remote; "=" medallion pops at 1.0 s (140-144) | the equality is asserted only after both sides render — same-shape is the claim |
| 2 | location (12 s) | address chips fade one-by-one 0.9+0.35i (165-169); veil line at 1.6 s (176-179); logical names /lidar /planner /db appear below at 2.0 s; `read("/lidar")` program box at 2.4 s | ordered collapse: addresses → veil → names → program; the program uses only names — the payoff |
| 3 | backstage (12 s) | caller → marshal box (`0x7B 0x22 …`) → 14 bytes crossing → unmarshal box (`{value: 42}`) → far node; one-shot shimmer (251); curtain edge + hint (286-291) | left-to-right pipeline in delay order 0.25→1.8; comment records the falsified "settle-safe" belief (251) |
| 4 | limits (11 s) | link strip lights: green fades 0.9 s, amber keyframed up 0.9-2.5 s, red at 2.4 s (312-314); `read("/lidar")` spinner pulses ×2 then Cross + "TimeoutError" at 2.6 s (336-345); warning Note at 3.0 s | light progression → spinner → failure: the timeout CAUSES the verdict; finite `repeat: 2` keeps quiescence |

## Facts & numbers shown (labels file:line → receipt)
- IP addresses 10.0.0.2 / 10.0.0.5 / 203.0.113.9 — scene:84 (HARD-CODED in component; 203.0.113.x is RFC 5737 documentation space, 10/8 private — technically sound demo values, no receipt needed but off-contract).
- "returns 42", `{value: 42}`, `0x7B 0x22 …` — scene:108,262,236 — illustrative demo values hard-coded in component; no claim.
- "TimeoutError" — scene:342; generic exception name, no receipt needed.
- ROS 2 DDS discovery, gRPC 2015 — content rb-transparency.ts:57-58 only, not staged UNVERIFIED (needs course constants).
- No measured numbers (ms, RTT) anywhere — the latency claim stays qualitative (labels:54,80) ✓ consistent.

## Viewer controls
No bespoke handlers; no `stepT` use. Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases — pre-rebuild scene)
1. PROSE LITERALS in component: "returns 42" (scene:108), "link" (309), `read("/lidar")` (200,332), addresses (84), `0x7B 0x22 …` (236), `{value: 42}` (262), "TimeoutError" (342) — the scene carries ~7 hard-coded strings; the labels contract covers almost none of them. Move data + prose into labels.
2. SMIL LAW VIOLATION: 2 `animateMotion` indefinite dots (scene:63,66) — same class as rb-distributed/rb-scaling; convert in rebuild.
3. DUPLICATE TEXT: s5Hint rendered twice (top hint 301-303 and again inside the warning Note, 350) — same violation as rb-scaling step 5.
4. DEAD LABEL: `brokenPromise` (labels:28,56,82) defined in contract + both locales, never rendered.
5. Step-3 total choreography runs 2.4 s of delays before the program box — fine at 1× speed but the longest delay chain in the track; consider stepT-driving the address fade in the rebuild.
6. Comment archaeology: the inline falsification note at scene:251 ("the old 'settle-safe' belief is falsified: settle was geometry-blind") is useful history — promote it into docs/animation-laws.md instead of a code comment.
