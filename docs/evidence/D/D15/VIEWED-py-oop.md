# VIEWED — D15 py-oop adoption (viewed by w2, 2026-10-26)

12 PNGs (ar/en × steps 2/3/5 × 1440/390) shot from the working tree after the
vt textsize fix (size 13 → 13.5) and all opened and read by w2 before the push
(L10); the 390 shots show the phone-hidden note card (py-oop is phoneHidden,
w1's un-hide lane) — the touched panel code is desktop-only. Step 1/4
(blueprint, inheritance) are untouched by this commit.

## Desktop 1440 (touched steps)
- `…-ar-s2-1440.png` / `…-en-s2-1440.png` — the birth call becomes the shared
  PyCodePanel (`1 r1 = Robot("روبي")`, line number + amber bar; the Arabic
  literal rides its CodeTspan island as on dev); blueprint → r1 card, fields
  fill, birth chip; clean.
- `…-ar-s3-1440.png` / `…-en-s3-1440.png` — the method call becomes the shared
  panel (`1 r1.move()`, bar); attributes/methods wings, the route + glow as on
  dev; «private by convention» note clear of the panel; clean.
- `…-ar-s5-1440.png` / `…-en-s5-1440.png` — the child's __init__ becomes the
  shared 2-row panel (`1 def __init__(self, name):` / `2 super().__init__(name)`);
  Robot.__init__/Drone.__init__ boxes + super() chip as on dev; clean.

## Scope notes
- The authored green flash on the super() row stays (semantic super()-call
  highlight, painted after the rows exactly as accepted; re-tracked onto the
  26 u row pitch — y 182→176, h 28→26). No panel bar on this site (active
  defaults to −1) — the flash IS the highlight here.
- No §8 vars table for py-oop: the instance card (name/battery FieldRows) IS
  the live variable display this concept teaches; a separate table would
  duplicate it inside a 960 stage. Same policy reasoning as py-modules'
  namespace shelf.
- First pass failed vt textsize at 1440 (line numbers at 11.7 px, floor 12):
  panels ran size 13 vs the accepted family's 13.5–14. Bumped all three
  panels + their row fontSize to 13.5 (12.15 px numbers), re-shot all 12.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN, steps 2/3/5)
clip 0 · overlap 0 · textsize 0. (390 not claimed: the concept is phoneHidden;
the note card renders, the covered scene SVG sits in the DOM and is excluded
from the claim — same bar as VIEWED-py-modules.md.)

## Ledger
py-oop joins the adopted thirteen; scene 364 lines (≤ 400).
