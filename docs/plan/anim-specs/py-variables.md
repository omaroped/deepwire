# ANIMATION SPEC · py-variables — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-variables-scene.tsx` (263 L),
`py-variables-scene-texts.ts` (52 L — doubles as the labels file; **no separate
`py-variables-labels.ts` exists**, re-export shim at scene:10),
`src/content/python/py-variables.ts`, seed `seeds.ts:176-180`.
**No quiz receipt**: `python-a.ts` starts at `py-types-q1` (:15), `python-b.ts`
has no py-questions — the only Python concept with zero quiz coverage.

## Concept
A variable is a named box holding one value; Python nuance: names are tags
BIND to objects — reassignment replaces, it never modifies (scene header
py-variables-scene.tsx:3-7; labels bindHint texts:32,46).

## Learning goal
After watching, the learner can write `x = 5`, predict what reassignment does
to the old value, explain why `b = a` copies nothing, and use the live console
to verify state (labels:26-48; content py-variables.ts:12-15).

## Misconception prevented
Three, staged explicitly: (1) `=` is mathematical equality — countered by
"علامة = أمر تنفيذ لا معادلة" (labels:27,41; content:14); (2) reassignment
adds/modifies — old value visibly sinks away (scene:140-156); (3) variables
are permanent boxes — the bind step shows two name tags on ONE object
(scene:194-208; content:15).

## States & causal sequence (5 steps; narration 10+10+11+12+12 s, content py-variables.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | box (10 s) | NamedBox x=5 at (480,250) scales in (delay 0.25), Note "name on the tag" (delay 0.7), hint (scene:75-89) | box first, then the naming note — value precedes vocabulary |
| 1 | assign (10 s) | code row `x = 5 · name = "DeepWire"` fades (delay 0.15), two boxes drop in staggered (delays 0.5/0.75) (scene:93-121) | code line lands BEFORE the boxes it produces |
| 2 | reassign (11 s) | code `x = 5 → x = 7`; box shows 7; old `5` detaches, drifts down-left, fades 1.7 s (delay 0.9, times [0,0.22,0.6,1], scene:142-156); amber Note (delay 0.5) | the ghost 5 starts only after the box already shows 7 — replacement first, then the old value "goes" |
| 3 | bind (12 s) | code `a = 100 · b = a`; object 100 pops (delay 0.4); two tags a/b + bezier pointers fade in last (delay 0.8, scene:169-214) | object before tags: the thing exists, names are stuck on afterward |
| 4 | try (12 s) | INTERACTIVE: boxes x/y (useState 3/100), four stepper buttons (−/+/−5/+5) mutate state onClick (scene:218-243), console `x + y → {val+other}` recomputes live (245-256) | only reactive step — causality is user-driven, console syncs same frame |

## Facts & numbers shown
- "DeepWire" string value — scene:106,114. Brand token, no fact receipt needed.
- Pedagogical values 5, 7, 100, defaults 3/100 — scene:79,136,176,219-220. No receipt (teaching numerals, not claims).
- snake_case / `import this` / reference counting — content py-variables.ts:29-32,55-58 (realWorld prose only; never staged on the 960×540 stage).
- Zero staged numbers trace to a quiz (concept has NO quiz — see header). Everything on stage is code-pedagogy, so this is acceptable, but recorded here for the facts-ledger sweep.

## Viewer controls
Universal player: play/pause/restart, prev/next, segmented click-to-seek,
speed 0.5–2× (usePlayer.ts:127-199; PlayerBar terminal-frame.tsx:177-266),
RTL-aware ←/→/Home/End (concept-overlay.tsx:95-139), global pause halts
auto-advance (concept-overlay.tsx:73-77). PLUS bespoke: StepTry's four stepper
buttons are scene-local onClick targets (scene:232-242) — outside the player.

## Quality gaps (feed sweep phases)
1. NO QUIZ receipt at all (python-a.ts:15 starts at py-types) — the only Python concept without one; fact-ledger cannot close.
2. Labels file misnamed: scene-texts.ts carries the labels contract (texts:21-50) while every sibling has `py-*-labels.ts`; registry imports the re-export (scene:10). Convention drift, not a bug.
3. StepTry steppers are bare `<g onClick>` (scene:232-242): no role="button", no tabIndex, no keyboard path — invisible to keyboard/screen-reader users.
4. Stepper state is component-local useState (scene:219-220): values reset to 3/100 when the learner leaves and returns to step 5 — state-loss inconsistency vs "live output" promise.
5. Codemod whitespace artifacts inside `<Lbl>` JSX bodies (scene:58-59,65-66,107-108…); duplicated INTRO/VISIBLE/EASE consts (scene:16-18) await Q6.1.
6. Reduced-motion: framer entrances are MotionConfig-gated but nothing here is stepT-driven — lowest-risk scene; still no static-frame variant (ULTIMATE-VERSION ANIMATION law).
