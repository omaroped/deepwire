# ANIMATION SPEC · py-exceptions — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-exceptions-scene.tsx` (**401 L —
breaks the 400-line law by 1**, confirmed), `py-exceptions-labels.ts` (64 L),
`py-exceptions-scene-texts.ts` (10 L), `src/content/python/py-exceptions.ts`,
quiz receipt `src/content/quizzes/python-b.ts` (py-exceptions-q1…q5).

## Concept
An uncaught exception halts everything (traceback); try/except is the net
that catches a specific type; else runs on success, finally always runs;
raise broadcasts YOUR error up the call chain (scene header :3-10).

## Learning goal
Read a traceback, order the try/except/else/finally paths, name the four
common exception types with their triggers, and write a deliberate raise
(labels s1-s5Hint).

## Misconception prevented
"except catches anything" — step 3 stages four SPECIFIC types, each with its
trigger and clause (scene:190-227); "finally is optional cleanup" — the
finally rail sits under all three blocks with always-arrows (scene:290-303).
(SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 11+11+12+12+12 s, content py-exceptions.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | crash (11 s) | program timeline: green line draws to 42% (delay 0.6, dur 1.2) — stops at the boom marker `int("")` (delay 1.8); dead remainder dashed grey; steps start/load/save()/done at 0.4 opacity; traceback card (delay 2.2) "ValueError: invalid literal for int()" + "Program stopped — no net to catch it" (scene:48-103) | the line's death and the unvisited steps tell the same story twice — deliberately |
| 1 | catch (11 s) | try/except code (`n = int("")` / `except ValueError: n = 0`); acrobat scene: Err ball falls y 0→96 (delay 1.0, dur 1.1, easeIn), net flexes +6px (translate keyTimes 0.38-0.52) and pulses (delay 1.9), recovered `n = 0` panel (delay 2.4, scene:108-186) | ball lands (≈0.4 of fall window) before the net flex peaks (0.44) — contact then give |
| 2 | types (12 s) | four rows: ValueError/int(""), KeyError/user["x"], IndexError/lst[99], FileNotFoundError/open("x") with colored plates and `except <Name>…` clauses, stagger 0.25+i·0.22 (scene:190-227) | independent catalog rows — no chain |
| 3 | else-finally (12 s) | structure diagram: try box → success arrow → else (delay 1.2); error arrow → except (delay 1.6); finally rail under everything (delay 2.0) with always-arrows (scene:232-307) | success path first, error path second, always-path last — mirrors runtime order |
| 4 | raise (12 s) | def set_age(age): if age < 0: raise ValueError("عمر مستحيل") with danger tint (delay 1.2); call set_age(-5) (delay 0.7); red beam draws (delay 1.5); 3 broadcast rings pulse (delay 2.3+i·0.18); received ValueError card (delay 2.8, scene:312-399) | raise fires at the source, rings propagate, the caller's card is the LAST thing — broadcast semantics staged literally |

## Facts & numbers shown
- `int("")` raises ValueError; timeline steps start/load/save()/done — scene:68-73,91; narration content:66-71; quiz py-exceptions-q*.
- The four types + triggers — scene:191-196; narration content:74-83.
- set_age(-5) → ValueError("عمر مستحيل") — scene:330-357, texts X1/X2 (:4-6).
- "n = 0" recovery — scene:130,176.
- All Python-semantics truths (verifiable in any interpreter); no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. MISLEADING CODE RENDER: the clause column renders `except {name.split("Error")[0]}…` (scene:219) → "except Value…", "except Key…", "except Index…", "except File…" — none of these is valid Python; learners will copy pseudo-syntax. Render the full `except ValueError:` or the ellipsis form `…`.
2. DEAD RENDER: path with `opacity={0}` (scene:301) — an invisible always-arrow; either animate it in or delete.
3. FILE SIZE: 401 L > 400-law (by a single line — cheapest possible fix in the codebase).
4. Latin literals: timeline labels start/load/save()/done (scene:69-73), "Err" (145), "success ✓"/"error ✗" (258,276), "runs when no error"/"handles the error"/"always runs — close(), cleanup" (266,284,296 — PROSE in .tsx), "set_age(-5)" (355).
5. Step 0 says the crash is `int("")` while the timeline's boom marker label is `int("")` too — consistent, but the green line stops at 42% while the boom marker sits at x=480 (50% of 150→790 span) — the drawn line ends short of its own explosion point (scene:59,61-64).
6. Duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic).
