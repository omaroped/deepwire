# D15-line — py-types VIEWED (w1i)

The census oracle for this concept: s1 line `s = "مرحبا"` + table n=5,
s="مرحبا" (fresh) · s2 `d = len(str(x))` + x=16, d=2 (fresh) · s3
`r = 0.1 + 0.2` + r=0.30000000000000004 (fresh) · s4 `s[0] = "z"` +
s="مرحبا" (no fresh — the write is rejected) · s5 `x = 5 … x = "خمسة"` +
x="خمسة" (fresh). Census run twice on this tip: born RED 20/20 rows
(before/rows-red.json — every 390 state, line + vars, AR and EN alike;
desktop was already green from w2's adoption) → GREEN 0 after the fix
(`PY_CODE_LINE_ONLY=py-types`, 0 rows on the final build, exit 0). The
phone-only round: desktop files untouched (git diff empty on
py-types-scene.tsx; the 1440 after-frames show the accepted desktop
treatment byte-stable).

## Frames opened personally (12, one line each — read against the step's caption)

### before (the born-RED 390 states; the failing-state shots the census itself took)

- before/py-types-s1-ar-390 — the two name tags n/s over the value cards
  5 / "مرحبا"; NO code panel, NO highlight bar, NO variables table
  anywhere on the stage.
- before/py-types-s3-en-390 — "the 64-bit decimal" hint, the two amber
  dots mid-roll and the sum card; no bar, no table.
- before/py-types-s5-ar-390 — the fake MCode band «x = 5 … x = "خمسة»
  with no bar, the x tag and the swapping value cards; no table.

### after (the fix; 390 = the phone-only round's surface — all 10 read)

- after/py-types-s1-ar-390 — panel rows `n = 5` / `s = "مرحبا"` with the
  violet bar ON the s row, top-left; «المتغيرات» beside it: n 5, s
  "مرحبا" with the green fresh edge; the n/s tags peek under the panel
  at the crop (their cards/badges continue below — disclosed debt,
  never a shrink); caption «الشارة جزء من القيمة نفسها…» above.
- after/py-types-s1-en-390 — same in EN: bar on `s = "مرحبا"`,
  variables n 5 / s "مرحبا" (fresh), hint "the badge belongs to the
  value itself — never to the name".
- after/py-types-s2-ar-390 — panel `x = x * 2` / `d = len(str(x))` with
  the bar ON the d row; table x 16, d 2 (fresh); the «بلا سقف» chip and
  the six pads with the five ×2 beats and the flying chip resting in the
  dashed last pad; the digit-count readouts ride below the crop
  (disclosed).
- after/py-types-s2-en-390 — same in EN: bar on `d = len(str(x))`,
  variables x 16 / d 2 (fresh), "no ceiling" chip whole above the pads.
- after/py-types-s3-ar-390 — one-row panel `r = 0.1 + 0.2` with the bar
  ON it; the FULL-width «المتغيرات» table below it carries the whole
  19-digit truth r 0.30000000000000004 with the fresh edge (the value
  outruns a 128 u side table — the table is full-width for this step,
  still inside the at-rest crop); dots/sum card continue below
  (disclosed).
- after/py-types-s3-en-390 — same in EN: bar on `r = 0.1 + 0.2`,
  variables r 0.30000000000000004 whole, hint "the 64-bit decimal…".
- after/py-types-s4-ar-390 — panel `s[0] = "z"` with the bar ON it;
  table s "مرحبا" WITHOUT the fresh edge (the rejected write changes
  nothing); the sealed strip with the seal, «مرحبا» and the red Cross
  under the panel; the U+ ruler runs at the crop edge (its labels ride
  below — disclosed).
- after/py-types-s4-en-390 — same in EN: bar on `s[0] = "z"`, variables
  s "مرحبا", hint "the sealed Unicode text…".
- after/py-types-s5-ar-390 — panel row `x = 5 … x = "خمسة"` with the
  bar ON it (both assignments share the one name); table x "خمسة"
  (fresh); «الاسم يتحول» and the fixed x tag under the panel.
- after/py-types-s5-en-390 — same in EN: bar on
  `x = 5 … x = "خمسة"`, variables x "خمسة", hint "the name flips; the
  value declares…".

### desktop spot checks (1440 — the untouched surface)

- after/py-types-s1-en-1440 — the accepted desktop composition: name
  tags, value cards 5 / "مرحبا", int/str badges, the 2-row panel (bar
  on the s row) and variables n/s — byte-stable layout.
- after/py-types-s4-ar-1440 — sealed strip + ruler U+0645..U+0627, the
  rejected write panel (bar on `s[0] = "z"`, «TypeError!» stamped),
  variables s "مرحبا" — desktop untouched.

## Machine backing for the frames not opened by hand

- before/: all 20 states' row-level truth = before/rows-red.json (the
  census's own judgment, 20 × line + vars rows).
- after/: the census exit 0 at 0 rows across 1×2×2×5 states on the
  final build; MD5SUMS.txt covers all 30 committed PNGs.
