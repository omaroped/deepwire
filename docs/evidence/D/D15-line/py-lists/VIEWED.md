# D15-line — py-lists VIEWED (w1i)

The census oracle for this concept: s1 line `fruits = ["تمر", "قهوة",
"هيل"]` + table fruits=[…] · s2 `b = fruits[-1]` + a="تمر", b="هيل" ·
s3 `last = fruits.pop()` + fruits=[…], last="سكر" · s4
`part = fruits[1:3]` + part=['قهوة', 'هيل'] · s5
`squares = [n**2 for n in (1, 2, 3)]` + squares=[1, 4, 9].

## How the RED→GREEN was run (§2 shards, one call each, synchronous)

- RED: pre-fix tree checked out (cde7dc29), fresh `bun run build`,
  then `PY_CODE_CENSUS_ONLY=py-lists bun tests/ci/py-code-census.test.mjs`
  → **16 RED states — byte-identical to the frozen birth catalog**
  (vars ×5 ×2 locales, active ×1 ×2, code ×1 ×2, bind ×1 ×2; the run
  prints each row; rows.json in census-shard-red/). The active rows
  name their site exactly: «2 rows, no highlight bar» on s2 — the old
  card echo island (a 2-row `g[data-dw-code]` with no bar), which the
  round retires. The bind rows: s3's caption names append/pop/len and
  the stage showed no code at all. Desktop states were seek-missed in
  the shard (counter 1/5 — diagnostics, never reds; the frozen catalog
  has no 1440 keys for py-lists: desktop was born green).
- GREEN: fix restored (wip 0655e132 + ea187c2c/64a98de5 + this round's
  re-layout), fresh build, same shard command → **0 rows, PASS**
  (census-shard-green/rows.json = `[]`), then the exact-oracle law
  `PY_CODE_LINE_ONLY=py-lists bun tests/ci/py-code-line.test.mjs` →
  **0 red rows, PASS, exit 0** (bar-covered lines + exact vars rows +
  caption fragments at BOTH viewports, both locales, all 5 steps).
- The shard filter is a dev convenience added to py-code-census.test.mjs
  this round (mirrors py-code-line's documented PY_CODE_LINE_ONLY): CI
  never sets it — the wired gate still sweeps every concept.

## Disclosures (read from the pixels, not from the code)

- **The phone at-rest window is ~278 u of the 680 u canvas.** The
  390 frames show the stage card closing at ≈ page y 440 (svg at
  ≈0.918 scale): scene y ≳ 280 is below the fold AT REST — true of the
  ACCEPTED before-frames too (the old MCard at 446..636 never showed).
  The re-layout spends that window on the CONTRACT content: every step
  now shows its panel (bar on the running line) AND its variables
  table inside the window; the shelf art that drops below the fold on
  s3 (top edge peeks) is the price, disclosed — the before frame showed
  the shelf's top 32 u, the after shows the table there instead.
- **The vars value cells render as the RTL mirror of the code order**
  (e.g. fruits row reads `["هيل", "قهوة", "تمر"]` left-to-right; the
  part row `['هيل', 'قهوة']`): byte-identical isolate pattern to the
  ACCEPTED desktop tables (py-lists-scene.tsx s1/s4 — one LRI around
  the list; the s4 per-item LRI form renders the same mirror) — the
  desktop 1440 after-frames in THIS round's evidence show the identical
  pixels, so the phone table is desktop-parity, not a new treatment.
  The machine truth (textContent, isolates stripped) is code order and
  is what the law checks; the shelf cells (تمر/قهوة/هيل left-to-right)
  carry the unambiguous visual order.
- s2's query chips + their captions and the two result pops retire —
  the panel rows a/b and the fresh table rows carry them (the census's
  own active row proved the old 2-row card echo was a defect site).
- s5's sweep glow retires with its MCode band — the bar on the
  comprehension line carries the running state now (a mod-python rect
  inside the panel would read as a second bar candidate).
- s3's leader path retires — the full-width table occupies the lane it
  crossed; the dock + hot cell + len swaps keep the append/pop story.

## Frames opened personally (16 — read against the step's caption)

### before (the born-RED states from the RED shard; 4 read in full)

- before/py-lists-s1-ar-390 — the fake MCode band «fruits = […]» + the
  shelf تمر/قهوة/هيل; NO bar, NO variables table anywhere.
- before/py-lists-s2-ar-390 — the two query chips fruits[0]/fruits[-1]
  with their jump captions + the shelf; no panel, no bar, no table.
- before/py-lists-s3-en-390 — the append chip («سكر")append) + leader +
  shelf + len 4; NO code island at all (the s3 code/bind rows) and no
  table (the vars row).
- before/py-lists-s4-ar-390 — the band «part = fruits[1:3]» + Check +
  ghost copies هيل/قهوة with the 0/1 badges; the window/shelf top edge
  at the fold; no table (the vars row).

### after (the fix; all 10 × 390 read + 2 × 1440 spot checks)

- after/py-lists-s1-ar-390 — panel `fruits = ["تمر", "قهوة", "هيل"]`
  with the bar ON it (CodeTspan islands keep each Arabic literal LTR);
  «المتغيرات» table under it: fruits = ["هيل", "قهوة", "تمر"] (the
  RTL-mirror cell, disclosed above); the shelf تمر/قهوة/هيل whole
  inside the window; hint «رف يرقم من الصفر…».
- after/py-lists-s1-en-390 — same in EN: bar on the fruits line,
  table fruits = [„هيل", …] mirror, shelf whole, hint "a shelf numbered
  from zero…".
- after/py-lists-s2-ar-390 — panel 2 rows `a = fruits[0]` / `b =
  fruits[-1]` with the bar ON THE B ROW; «المتغيرات» beside it: a
  "تمر", b "هيل" with the green fresh edge on b; badges 0/1/2 above the
  shelf تمر/قهوة/هيل — the shelf FULLY visible inside the window.
- after/py-lists-s2-en-390 — same in EN: bar on `b = fruits[-1]`,
  variables a "تمر" / b "هيل" (fresh), shelf whole, hint "direct and
  negative addressing…".
- after/py-lists-s3-ar-390 — panel 2 rows `fruits.append("سكر")` /
  `last = fruits.pop()` with the bar ON THE POP ROW; table: fruits =
  [mirror] + last "سكر" (fresh edge); «len 3» lands bottom-left (the
  settled pop state); the shelf top edge peeks at the fold (disclosed).
- after/py-lists-s3-en-390 — same in EN: bar on `last = fruits.pop()`,
  variables fruits + last "سكر" (fresh), len 3 visible.
- after/py-lists-s4-ar-390 — panel `part = fruits[1:3]` with the bar ON
  it + the green Check; table under it: part = ['هيل', 'قهوة'] (mirror,
  fresh edge at u≥0.82); the ghost copies هيل/قهوة with the green 0/1
  newborn badges INSIDE the window; «مستثنى» X at the right gate.
- after/py-lists-s4-en-390 — same in EN: bar on the slice line, table
  part = ['هيل', 'قهوة'] (fresh), ghosts + excluded X in the window.
- after/py-lists-s5-ar-390 — panel `squares = [n**2 for n in (1, 2,
  3)]` with the bar ON it (the sweep glow retired); table: squares
  [1, 4, 9] (fresh edge); the conveyor art rides the fold as accepted.
- after/py-lists-s5-en-390 — same in EN: bar on the comprehension line,
  variables squares [1, 4, 9] (fresh).
- after/py-lists-s1-ar-1440 — desktop UNTOUCHED and green: the shared
  panel with the bar + line number, the shelf with 0/1/2 + the
  zero-bracket, «الترقيم من الصفر», len(fruits) → 3 note, «المتغيرات»
  table (the same mirror cell the phone now shows — desktop parity).
- after/py-lists-s4-ar-1440 — desktop s4 unchanged: window on cells
  1–2, gates 1·ضمن / 3·خارج, part table (the same mirror), the fresh
  edge landing with the copies.
