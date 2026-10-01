# ANIMATION SPEC · py-modules — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-modules-scene.tsx` (362 L),
`py-modules-labels.ts` (64 L), `py-modules-scene-texts.ts` (11 L),
`src/content/python/py-modules.ts`, quiz receipt
`src/content/quizzes/python-b.ts` (py-modules-q1…q5).

## Concept
A file becomes a module the moment you import it: `import math` fetches the
whole crate behind a namespace; `from … import … as` pulls one aliased name;
the __main__ guard separates running from being imported; packages gather
modules behind __init__.py (scene header :3-10).

## Learning goal
Choose between import/from-import, predict `math.sqrt(9) → 3.0`, explain
what the __name__ guard does in each scenario, and read `import shop.cart`
as a package path (labels s1-s5Hint).

## Misconception prevented
"import runs everything in the file" — the guard step stages both scenarios
side by side: __name__ = "__main__" runs, = "mytools" skips (scene:278-298);
"the alias changes the function" — the same sqrt slot glows amber while only
its NAME travels (scene:200-218). (SME GAP: not itemized in a quiz
distractor.)

## States & causal sequence (5 steps; narration 10+10+11+12+11 s, content py-modules.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | file (10 s) | document glyph (dog-eared, ruled lines, delay 0.3) → arrow labeled `import` (delay 0.8) → module crate with greet()/helper() rows (delay 1.1, scene:47-97) | the arrow's caption names the transformation it performs |
| 1 | import (10 s) | code `import math`; crate math with pi/sqrt()/floor()/sin() rows stagger 0.9+i·0.16; namespaced panel `math.pi`, `math.sqrt(9) → 3.0` + Check (delay 1.6); Note "one name: math / everything inside" (scene:102-163) | crate lands before the access panel proves namespacing |
| 2 | from (11 s) | `from math import sqrt as جذر` (data-dw-code, scene:179-189); crate with sqrt slot dimmed to 0.3 (delay 1.2); amber extraction arrow (delay 1.0); direct-name panel sqrt → جذر + caption `جذر(9) → 3.0` (delay 1.4, scene:168-241) | the slot dims exactly as the arrow flies — one name leaves, the crate stays |
| 3 | guard (12 s) | guarded file `if __name__ == "__main__": run_tests()` with green tint on the body (delay 0.9); two scenario boxes: direct run (Check) vs imported "block skipped ✓" (scene:246-299) | tint marks the guarded body, then both futures are shown |
| 4 | package (11 s) | folder tab labeled; __init__.py marker strip (delay 0.8); cart.py/prices.py rows (delay 1.1+i·0.2), __pycache__/ dimmed; import path `shop.cart` + Check (delay 1.7, scene:305-360) | marker first (what makes it a package), then members, then the dotted path |

## Facts & numbers shown
- math members pi/sqrt()/floor()/sin() — scene:127-135; narration content:66-77; quiz py-modules-q*.
- math.sqrt(9) → 3.0 — scene:150-157, texts X3 "جذر(9) → 3.0" (:8); mathematically true.
- __name__ values "__main__" / "mytools" — scene:260,283,292.
- Package members cart.py, prices.py, __pycache__/ — scene:331-343.
- Alias جذر is a legal Python 3 Unicode identifier (the whole point of `as`) — no repo receipt states Unicode-identifier legality; **UNVERIFIED as a claim** if the narration asserts it.
- All teaching constructs; no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. Latin literals: "import" arrow caption (scene:69), Note "one name: math / everything inside" (161), "block skipped ✓" (296) — the Note lines are prose-class.
2. Whitespace hack: the const is `" __pycache__/"` with a LEADING space that `m.nm.trim()` silently strips (scene:334,339) — the workaround hides the bug in the data.
3. Step 1 sin() is listed in the crate but never used downstream (no math.sin example staged) — harmless, but a 4th member invites "where is sin used?".
4. Step 2: the extraction arrow (delay 1.0) fires BEFORE the sqrt slot dims (delay 1.2, scene:215-218) — cause visible after effect; swap the delays.
5. Duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic); no quiz receipt was read for the جذر alias — verify python-b py-modules-q* covers aliases.
