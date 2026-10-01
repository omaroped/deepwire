# ANIMATION SPEC · rb-origins — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-origins-scene.tsx` (435 L),
`rb-origins-labels.ts` (115 L), `src/content/robotics/rb-origins.ts`,
`src/content/seeds.ts:98-102`. Quiz receipt: NONE — robotics-a.ts has no rb-origins block (gap for the quiz phase).
SME sheet `docs/sme-review/rb-origins.md` (seeded, unannotated).

## Concept
A robot is any machine that fuses three capabilities — sensing, thinking, acting — a test the word "robot" (a 1920 literary coinage) predates by four decades (scene header comment rb-origins-scene.tsx:3-8; labels.ar.definitionHint:59).

## Learning goal
After watching, the learner can apply the three-part sense/think/act test to classify machines (washing machine ✗, elevator ✗, industrial arm ✓, robot vacuum ✓ — scene:259-264, labels:65-72) and recount the word→machine timeline 1920→1942→1950→1956→1961 (scene:111,116-121; content steps "word"/"fiction" rb-origins.ts:62-97).

## Misconception prevented
"A robot is a human-shaped / automatic machine." The scene's who-counts step (scene:250-317) explicitly denies robotness to two automatic machines (washer, elevator: "moves but neither senses… nor decides" labels:66,68) and grants it to a non-humanoid vacuum (labels:71-72). Content states it as the "serving vs threatening machine" tension (rb-origins.ts:13,39). (Historical framing GAP: needs SME — no receipt in repo states the misconception verbatim.)

## States & causal sequence (5 steps, player-driven; total narration 57 s, content rb-origins.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | word (10 s) | "ROBOTA" stamped center (scene:71-80), underline sweep center-out (82-94), origin note (99) | one-shot staggered entrances, EASE 0.4 s, BEAT 0.12 s (33-37); static thereafter |
| 1 | fiction (11 s) | decade axis 110→850 with 4 event nodes x={190,390,590,790} (107-121); traveled progress + marker ride stepT (115,142,162-165); node fills accent exactly when marker reaches it: `reached = t >= th-0.004` (144-145) | stepT is the cause: scrubbing back empties nodes; packet-travel timeline per header comment 10-16 |
| 2 | definition (12 s) | robot glyph (Device, scene:242) draws LAST; 3 pillar cards (sense/think/act, 190/480/770) report measured heights, row equalized to max (195-201); connector fan from robot base y=184 to card tops (227-241); definition note laid out after measured band (201,244) | grow-aware layout: note y is a function of reported heights (geometry contract comment 170-177) |
| 3 | counts (12 s) | 2×2 grid: left column "not robots" (washer, elevator), right "robots" (arm, vacuum) with Check/Cross marks (279-312) | entrance-only; green/grey stroke encodes the verdict (297-298) |
| 4 | reality (12 s) | left panel R.U.R. 1920, right panel Unimate arm; 41-year chip + arrow between (383-395); arm angle = pure function of stepT via ARM_CYCLE pose table, smoothstep (336-355) | stepT drives the survey sweep — scrub = scrub (header 15-17); bearings drawn above link so pivots read fixed (423-425) |

## Facts & numbers shown (labels file:line → receipt)
- 1920 R.U.R./Čapek — labels:47,49,74; receipt content rb-origins.ts:13,67,104.
- 1942 Asimov Three Laws — labels:50; receipt rb-origins.ts:14,74.
- 1950 sci-fi androids — labels:51; receipt rb-origins.ts:74 (soft milestone; fine as narrative).
- 1956 Dartmouth "AI" — labels:52; receipt rb-origins.ts:74,111.
- "41 years" 1920→1961 — labels:73; receipt rb-origins.ts:95,132; arithmetic 1961−1920=41 ✓ self-consistent.
- 1961 Unimate at GM — labels:75; receipt rb-origins.ts:14,27,95.
- "over a hundred languages" — content rb-origins.ts:30 only (not shown in scene; no independent receipt in repo) UNVERIFIED.
- "robotics coined 1941, 15 years before the AI conference" — content rb-origins.ts:31,57 (scene does not show it; internally consistent with 1956) UNVERIFIED (no external receipt in repo).

## Viewer controls
No bespoke interactivity (no onClick/onPointer handlers in scene). Universal player only: prev/next step, segmented per-step progress bar with click-to-seek `onSeekFraction`, speed control, global pause; keyboard ←/→/Home/End (concept-overlay.tsx:119-150, terminal-frame.tsx:190-224; usePlayer.ts rAF loop). Pause forces framer `reducedMotion="always"` (pause-control.tsx:90).

## Quality gaps (feed sweep phases)
1. CONTENT BUG: Arabic `pillarSenseText` "مفاوضات" ("negotiations") mistranslates EN "encoders" (rb-origins-labels.ts:54); same error repeated in content keyTerm "Sense" (rb-origins.ts:24). Needs SME wording.
2. Hard-coded stage strings bypassing labels tree: "ROBOTA" (scene:78), "R.U.R." (373), "1920" (377), AXIS_YEARS (111). Locale-neutral by design but the sweep should rule them in/out explicitly.
3. Dead re-export: scene:24 re-exports `RB_ORIGINS_SCENE_LABELS` while registry imports from the labels file directly (registry.tsx:112-113) — duplicate path.
4. Reduced-motion: stepT-driven geometry (timeline marker scene:115, arm sweep 344-355) is not gated by prefers-reduced-motion — MotionConfig only freezes framer entrances; violates "reduced-motion static frames for everything" intent (ULTIMATE-VERSION.md:41).
5. Swing-range arc r=62 (scene:404-411) vs link length 60 + gripper to x=79 (415-420): annotation arc neither matches link nor covers gripper tip — cosmetic geometry smell.
