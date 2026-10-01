# ANIMATION SPEC · py-functions — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-functions-scene.tsx` (349 L),
`py-functions-labels.ts` (67 L), `py-functions-scene-texts.ts` (20 L),
`src/content/python/py-functions.ts`, quiz receipt
`src/content/quizzes/python-a.ts` (py-functions-q1…q5).

## Concept
def builds a named machine without running it; a call opens a fresh stack
frame, return ends execution and ships the result ribbon out the slot;
defaults fill missing arguments; scope walls keep local names local; the
docstring documents (scene header :3-10).

## Learning goal
Distinguish defining from calling, predict what happens to lines after
return, fill a default argument, and name what lives in global vs local
scope (labels s1-s5Hint).

## Misconception prevented
"def runs the body" — the "def ≠ run" badge (scene:103); "return is a
print" — the dead line under return is dimmed and struck (scene:181-190);
"assignments inside a function leak" — two scope boxes separated by a dashed
wall (scene:252-282). (SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 10+12+12+13+11 s, content py-functions.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | define (10 s) | Machine glyph (nameplate greet, funnel, slot, static gear with hydration-quantized trig, scene:45-56) pops (delay 0.3); def code line (delay 0.6); "def ≠ run" chip (scene:78-110) | machine exists idle — nothing flows |
| 1 | call (12 s) | call line `greet("سارة")` (delay 0.25); machine (delay 0.5); argument chip travels INTO the funnel (delay 0.9, dur 1.0, easeIn, scene:140-142); fresh frame box scales in at delay 1.7 with `name = "سارة"` (scene:144-154) | argument enters before the frame exists — the frame is opened BY the call |
| 2 | return (12 s) | code `return greeting` + dead line `print("لن يعمل")` dimming to 0.5 with red strike (delay 1.3, scene:181-190); machine; result ribbon "أهلًا سارة" exits slot (delay 1.5, scene:197-204); returnEnds / linesAfter chips (207-208) | the dimming of the dead line is timed to land with the ribbon — one causes the other |
| 3 | default-scope (13 s) | def `tea(count, cups = 3)` + call `tea(2)  # cups = 3` (scene:223-250); global box (tea ✓ · count ✗, count = 2) vs local box (count = 2 · cups = 3) behind a dashed wall (scene:253-282) | code first, then the two memory worlds it produces |
| 4 | docstring (11 s) | code block: def greet, docstring row glows green 0→0.14 (delay 0.8, dur 1.4, scene:308), body `msg = "أهلًا" + name` / `return msg`; help(greet) panel echoes the docstring (delay 1.5, scene:336-344) | glow precedes the help() readout — documenting then consuming the doc |

## Facts & numbers shown
- greet(name), "سارة", "أهلًا سارة", "أهلًا" — texts X1,T2,X3,X5,X7 (:4-16); narration content:66-75; quiz py-functions-q*.
- Dead line `print("لن يعمل")` — texts X4 (:10); scene:186-188.
- Default cups = 3, call tea(2), scope values count=2/cups=3 — scene:226-249,261-278.
- Docstring "تحيّة قصيرة للضيف" — texts X6,X8 (:14,18).
- All teaching constructs; no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. DUPLICATED HINT: s1Hint rendered at both y=100 (scene:81-83) and y=452 (scene:106-108) — same string twice on one stage (same pattern as py-loops step 4).
2. Latin prose literals in .tsx: "def ≠ run" (scene:103), "one purpose, one line, human words" (scene:313) — the second is PROSE, not code, and is invisible to the Arabic-only rules; extract to labels.
3. Argument chip settles centered at x=290 (scene:140-142) while the funnel mouth spans ≈296-310 (machine w=340 at x=480, scene:42) — the chip overlaps the funnel but its center stops left of the mouth; nudge +15 px for a clean "into the funnel" read.
4. Whitespace artifacts: X3/X4/X5/X6/X8 carry trailing "\n … " slices (texts:8-18).
5. Gear trig quantization comment (scene:47-49) documents an SSR-hydration fix worth keeping, but the gear itself never rotates in the guided scene — dead decoration until a call-cycle step actually spins it.
6. Duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic).
