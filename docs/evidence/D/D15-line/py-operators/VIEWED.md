# D15-line — py-operators VIEWED (w1i)

The census oracle for this concept: s1 line `r = a / b` + table a=7, b=2,
r=3.5 (fresh) · s2 `m = 7 % 2` + q=3, m=1 (fresh) · s3 `ok = 7 >= 7` +
x=1024, ok=True (fresh) · s4 `n = not p` + p/q/a/o/n · s5
`b = (2 + 3) * 4` + a=14, b=20 (fresh). Census run twice on this tip:
born RED 20/20 rows (before/rows-red.json, the birth catalog's exact
count) → GREEN 0 after the fix (`PY_CODE_LINE_ONLY=py-operators`,
exit 0). The phone-only round: desktop files untouched (git diff empty
on py-operators-scene.tsx; the 1440 after-frames show the accepted
desktop D15 treatment byte-stable).

## Frames opened personally (13, one line each — read against the step's caption)

### before (the born-RED 390 states; the failing-state shots the census itself took)

- before/py-operators-s1-ar-390 — four arithmetic tiles compute (9/5/14
  visible, / row below the at-rest crop); NO code panel, NO highlight
  bar, NO variables table anywhere on the stage.
- before/py-operators-s1-en-390 — same in EN ("the arithmetic family"):
  tiles only, no bar, no table.
- before/py-operators-s3-ar-390 — the fake MCode band «2 ** 10 = 1024»
  with no bar, ladder rungs 1024→16 and the climber; no table.
- before/py-operators-s5-en-390 — the two evaluation trees (titles
  "2 + 3 * 4" / "(2 + 3) * 4", bubble on the parenthesized +); no bar,
  no table.

### after (the fix; 390 = the phone-only round's surface)

- after/py-operators-s1-ar-390 — one-row panel `r = a / b` with the
  violet bar ON it, top-left; «المتغيرات» table beside it: a 7, b 2,
  r 3.5 with the green fresh edge on r; the compressed tiles 7+2=9,
  7−2=5, 7∗2=14 under the panel; the / tile rides below the at-rest
  crop (its result 3.5 lives in the table) — disclosed debt, never a
  shrink.
- after/py-operators-s2-ar-390 — panel rows `q = 7 // 2` / `m = 7 % 2`
  with the bar on m; table q 3, m 1 (fresh); the empty tray with «7» at
  its edge, six green dots seated on the three plates and the lone
  amber dot inside the dashed remainder lane — the whole drop story
  visible at rest.
- after/py-operators-s3-ar-390 — panel `x = 2 ** 10` / `ok = 7 >= 7`
  with the bar on ok; table x 1024, ok True (fresh); ladder 1024→8 with
  the climber resting, gate row «7 == 7 → [==] True ✓» fully readable
  after the expr/chip overlap fix (expr end moved 268 → 252).
- after/py-operators-s4-en-390 — panel p, q = True, False / a = p and q
  / o = p or q / n = not p with the bar on n; variables table p True,
  q False, a False, o True, n False (fresh); compact gate rows
  [True][False][and]→[False] beneath; truthy prose rides the lower
  card (below the crop, disclosed).
- after/py-operators-s5-ar-390 — panel `a = 2 + 3 * 4` / `b = (2 + 3) * 4`
  with the bar on b; table a 14, b 20 (fresh edge on b) — both rows
  whole after the tree-card overlap fix (trees moved to y 206); the
  tree cards' titles and roots peek at the crop, their bodies continue
  below (disclosed debt).
- after/py-operators-s3-ar-390 (round 2, this push) — re-read after the
  rebuild: expr «7 == 7» whole before the op chip; bar still on
  `ok = 7 >= 7`; table unchanged.
- after/py-operators-s5-ar-390 (round 2, this push) — re-read after the
  rebuild: «المتغيرات» shows a 14 AND b 20 with the fresh edge; no card
  covers the table.

### desktop spot checks (1440 — the untouched surface)

- after/py-operators-s1-en-1440 — the accepted desktop composition:
  four tiles, the 3-line program panel (bar on r = a / b), variables
  a/b/r=3.5, float badge on the division tile — byte-stable layout.
- after/py-operators-s4-ar-1440 — gates and/or/not with the truth dots,
  panel (bar on n = not p), «المتغيرات» 5 rows with n fresh, truthy
  note under the card — desktop untouched.

## Machine backing for the frames not opened by hand

- before/: all 20 states' row-level truth = before/rows-red.json (the
  census's own judgment, 20 × line + vars rows).
- after/: the census exit 0 at 0 rows across 1×2×2×5 states on the
  final build; MD5SUMS.txt covers all 30 committed PNGs.
