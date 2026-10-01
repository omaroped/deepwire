# ANIMATION SPEC · rb-architectures — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-architectures-scene.tsx` (395 L),
`rb-architectures-labels.ts` (106 L), `src/content/robotics/rb-architectures.ts`,
`src/content/seeds.ts:168-172`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-architectures block).
SME sheet `docs/sme-review/rb-architectures.md` (seeded, unannotated).

## Concept
Robot software architectures answer "where does the mind live?" with three classic styles — NOS (independent OSes, clear boundaries), DOS (one logical OS across machines, migrating processes), client–server (robot serves a service board), plus Brooks-style subsumption layers inside one robot (scene header rb-architectures-scene.tsx:4-9).

## Learning goal
After watching, the learner can contrast NOS vs DOS on the transparency/independence axis ("full independence, little transparency" vs "deepest transparency, dearest construction" — content rb-architectures.ts:111,118; labels.ar:51,57), read a robot as a server of named services (read_sensor/move_joint/capture, scene:266-270), and explain suppression ordering in a 3-layer subsumption stack (scene:332-393; labels:96-103).

## Misconception prevented
DOS/NOS confuse: the scene pins each style to one visual invariant — NOS = three bordered OS boxes + border-tick channels (scene:174-193); DOS = one opaque band crossing dashed machine outlines + a process chip that migrates (219-255). (SME GAP: needs SME — no receipt names a learner misconception; inferred from the contrast framing.)

## States & causal sequence (5 steps; narration 10+12+12+11+13 s, content rb-architectures.ts:61-136)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | question (10 s) | three "places" (robot body / lab computer / control room) at x=190/480/770 y=320, glyphs + network dashes + pulsing "?" over each (96-158) | staggered entrances 0.22 s; "?" one-shot pulse → holds at 0.35 (D-022, scene:129-144); whereMind chip last |
| 1 | nos (12 s) | same three places, each with a bounded OS box "OS-1..3"; amber dashed channels across the two gaps with border ticks; two courier dots travel once and HOLD at the far border (161-205) | couriers depart 1.15 s / 1.45 s, duration 0.7 — "messages arrive, boundaries hold" (comment 194-195); end state is the causal claim |
| 2 | dos (12 s) | dashed machine outlines + one opaque green OS band (scaleX 0.3→1 from center); process chip migrates A→B→C via keyframes x:[0,290,290,580] times:[0,.42,.6,1] (208-255) | migration is a one-shot framer tween (delay 1.5 s, 2.4 s), holds in C — NOT stepT-driven; "processes swim" label under the path |
| 3 | client-server (11 s) | robot server card with service board (3 named services), client laptop card, handshake medallion on the wire + Check (262-327) | services slide in 0.22 s apart; handshake pops at 1.5 s after the wire draws (1.2 s) — request/response ordering preserved |
| 4 | subsumption (13 s) | stacked layers avoid(y=400) / wander(320) / explore(240); suppression arrows box-edge→box-edge from layer above into below; subsumption chip on the riser; robot feeding the bottom layer (332-393) | arrows draw pathLength 0→1 after both layer cards exist (delay 0.7+i·0.25); arrowheads land at 1.2/1.45 s; mechanism tag last (1.7 s) |

## Facts & numbers shown
- No numerals rendered. Locale-neutral tokens only: "OS-1/2/3" (constructed `OS-${i+1}`, scene:177), "NOS"/"DOS" chips (labels:49,53,81,85), code identifiers read_sensor()/move_joint()/capture() (scene:267-269).
- NOS/DOS terminology — receipt content rb-architectures.ts:72,79,109,116 + quiz robotics-b. No external standards receipt in repo.
- "dozens of times a minute" (client-server cadence) — narration only (content:88,125); not shown in scene; qualitative, no receipt UNVERIFIED (soft).
- Subsumption attribution (Brooks 1986) — NOT claimed anywhere in repo; scene shows no attribution, so no violation.

## Viewer controls
No bespoke handlers; scene does not even consume `stepT` (props destructure scene:77). Universal player only: prev/next, segmented click-to-seek progress, speed, pause, keyboard, deep-link (concept-overlay.tsx:119-150, terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. OVERCLAIM RISK (SME protocol Q4): subsumption narration says "watch now: the upper mission seizes… then releases and the bottom wakes instantly" (content:95,132) but the guided step draws only static suppression arrows — no suppression-then-release dynamic exists in this scene (the trade cycle lives in the ambient loop, rb-architectures.ts:137-140). Either soften narration or add a one-shot suppress/release pulse.
2. Hard-coded data in component: service names read_sensor()/move_joint()/capture() (scene:266-270) — locale-neutral but the board's content should sit in the labels tree like everything else (labels tree has serviceBoard but not the services).
3. Dead field: `label: ""` in the PLACES const (scene:40-44) — never read; labels arrive via the placeLabels prop.
4. DOS migration is time-locked framer keyframes (scene:241-244), not stepT-pure — rest-pose deterministic (audit-safe) but scrubbing mid-step cannot replay it; acceptable under D-022, worth a motion-map note.
5. Two caption/hint helpers (StepHeader, BottomCaption) are scene-local (48-75) — same pattern likely duplicated in sibling scenes; hoist candidate for the layout/* pass.
