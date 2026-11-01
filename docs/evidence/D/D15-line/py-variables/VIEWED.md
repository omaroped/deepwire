# D15-line — py-variables VIEWED (w1i)

The census oracle for this concept: s1 line `x = 5` + table x=5 (fresh) ·
s2 `x = 5 · name = "DeepWire"` + x=5 (fresh), name="DeepWire" · s3
`x = 7` + x=7 (fresh) · s4 `a = 100 · b = a` + a=100, b=100 (fresh) ·
s5 `print(x + y)` + x=3, y=100. Census run twice on this tip: born RED
20/20 rows (before/rows-red.json — every 390 state, line + vars, AR and
EN alike; desktop was already green from w2's adoption) → GREEN 0 after
the fix (`PY_CODE_LINE_ONLY=py-variables`, 0 rows on the final build,
exit 0). The phone-only round rides w7c's FL52 redraw canvas (390×230,
0c39204f): desktop files untouched (git diff empty on
py-variables-scene.tsx; the 1440 after-frames show the accepted desktop
treatment byte-stable).

## Frames opened personally (12, one line each — read against the step's caption)

### before (the born-RED 390 states; the failing-state shots the census itself took)

- before/py-variables-s1-ar-390 — the tag+slot box draws itself with 5
  counting in (the old 390×680 canvas); NO code panel, NO bar, NO
  variables table anywhere.
- before/py-variables-s3-en-390 — "Reassignment doesn't add or modify"
  with the fake MCode band «x = 5 → x = 7», no bar, no table.
- before/py-variables-s5-ar-390 — the sandbox (boxes + steppers + live
  x+y readout); no panel, no table.

### after (the fix on w7c's 230 u canvas; all 10 read)

- after/py-variables-s1-ar-390 — panel `x = 5` with the violet bar ON
  it, top-left; «المتغيرات» beside it: x 5 with the green fresh edge;
  the tag+slot box (x / 5) compressed under the panel; the whole
  composition fits the frame, DWG plate whole at the bottom.
- after/py-variables-s1-en-390 — same in EN: bar on `x = 5`, variables
  x 5 (fresh), hint "A variable: a box with a name, holding a value".
- after/py-variables-s2-ar-390 — FULL-width panel row
  `x = 5 · name = "DeepWire"` with the bar ON it; the FULL-width
  landing table below: x 5 (fresh edge) and name "DeepWire" — the two
  NamedBoxes retired into the table (disclosed: the values fly from
  the code line INTO the rows; the fresh edges mark the landings; the
  flash overlays fade at the settled state, exactly as authored).
- after/py-variables-s2-en-390 — same in EN: bar on the combined row,
  variables x 5 / name "DeepWire", hint "The = sign assigns value to
  name…".
- after/py-variables-s3-ar-390 — panel `x = 7` with the bar ON it;
  table x 7 (fresh); the box keeps its sink-and-swap story (old 5 gone
  at settle, 7 stamped, green check under the slot).
- after/py-variables-s3-en-390 — same in EN: bar on `x = 7`, variables
  x 7 (fresh).
- after/py-variables-s4-ar-390 — panel `a = 100 · b = a` with the bar
  ON it; table a 100, b 100 (fresh edge on b); the tag→object arrows
  (a violet, b cyan) land on the amber 100 card, the alias verdict
  check under the card.
- after/py-variables-s4-en-390 — same in EN: bar on the aliasing row,
  variables a/b, hint "In Python, names are tags stuck on objects…".
- after/py-variables-s5-ar-390 — the sandbox program panel: rows
  `x = 3` / `y = 100` / `print(x + y)` with the bar ON the print line;
  the LIVE «المتغيرات» table beside it (x 3, y 100 — these rows update
  as the steppers turn); the four r=24 steppers (−, +, −5, +5) with the
  live «x+y 103» between the pairs. The s5 boxes retired into the live
  table (disclosed — the readout IS the variables table now).
- after/py-variables-s5-en-390 — same in EN: bar on `print(x + y)`,
  variables x 3 / y 100, steppers + "x+y 103" whole.

### desktop spot checks (1440 — the untouched surface)

- after/py-variables-s2-ar-1440 — the accepted desktop composition:
  the combined row panel (bar on `x = 5 · name = "DeepWire"`), the two
  boxes with their landing checks, variables x/name — byte-stable.
- after/py-variables-s5-en-1440 — the desktop sandbox: boxes with
  side steppers, the 3-line program panel (bar on `print(x + y)`),
  Live output x + y → 103, variables x/y — byte-stable.

## Machine backing for the frames not opened by hand

- before/: all 20 states' row-level truth = before/rows-red.json (the
  census's own judgment, 20 × line + vars rows).
- after/: the census exit 0 at 0 rows across 1×2×2×5 states on the
  final build; MD5SUMS.txt covers all 30 committed PNGs.
