# VIEWED — py-dicts 390 phone frames WITH the §8 vars cell (ORDERS 20:58)

> Order 20:58 item 3: "Build the phone vars cell, then frames." The 20
> frames of 19:40 were re-shot on the rebuilt composition — same names,
> `docs/evidence/D/D15/py-dicts/py-dicts-s{1..5}-{ar,en}-390-{entry,rest}-after.png`.
> Every quote below is read from the PIXELS (the frames plus the 4×/2×
> crops listed at the end) — not from the DOM.

## What was built (disclosed)

- The fake `MCode` bands retire; every step now runs the SHARED
  `PyCodePanel` (highlight bar on the running line) + the SHARED
  `PyVarsTable` (rowH 22, size 16, title 16) — the accepted py-tuples
  mobile idiom, never a shrink: every drawer/stamp/print/caption truth
  survives, re-stacked below the cell.
- Vars cell position: y 150..212 on s1/s2/s3/s5, y 174..280 on s4 (2-line
  panel above it) — INSIDE the unfocused stage card's first view (the
  overflow window clips the composition below ≈296 u).
- s4's grown value rides CONTINUATION ROWS (one variable `user`, the
  dict across up to 3 rows: `{ "الاسم": "سارة",` / `"المدينة": …,` /
  `"العمر": 27}`) — the full 3-pair value cannot fit one 358 u row at
  size 16. The mobile print card moved into the note card (real rows,
  highlighted in insertion order — the desktop print-card truth); the
  note card's old `«"الاسم" → "المدينة" → "العمر"»` summary line is
  replaced by those real rows (more truth, not less).
- **Law born RED → GREEN**: `tests/ci/py-dicts-phone-vars.test.mjs` —
  the vars cell visible in the FIRST VIEW (zero interaction, unfocused
  card window) at 390 AND 360, AR+EN, every step 1..5. Birth on the
  pre-build tree: **20/20 FAILURES** (`census/law-phone-vars-red.txt`);
  after the build: **20/20 PASS** (`census/law-phone-vars-after.txt`,
  cell rects quoted per row). Wired into test:ci as a pure append after
  `rb-kinematics-s4-hint-air`.
- My own cell-order law (`py-dicts-cell-order`) caught the continuation
  rows at birth of this build (a brace-less fragment row cannot carry
  the `{`-first rule) — amended, disclosed in its header: the `{`-first
  rule still binds every brace-carrying cell, PLUS a new group-level
  rule (the topmost fragment must be the brace-carrier). Still PASS
  (14 vars tables now, was 10).

## The caption↔frame check (all 20 frames opened)

- **s1 AR (entry+rest)** — caption «درج بكل ملصق». Code lane: `user =
  {"الاسم": "سارة", …}`. Vars cell (vars-4× crop): title «المتغيرات»,
  row `user` → `{ "الاسم": "سارة" }` — brace leftmost, key-first,
  matching the code line. Hot first drawer «الاسم»/"سارة"; card
  «أزواج: قيمة» / «المفتاح ← القيمة» ✓.
- **s1 EN (entry+rest)** — caption "A label on every drawer". Code
  `user = {"name": "سارة", …}`; vars "variables": `user` →
  `{"name": "سارة"}` (English key, Arabic value kept); drawers
  name/city/age ✓.
- **s2 AR (entry+rest)** — caption «القفزة المباشرة». Code
  `city = user["المدينة"]`; vars: `city` → «"الرياض"» with the green
  fresh edge (vars-4× crop); ring+check on list cell «"المدينة"»
  (4 scans); hot drawer «المدينة» → «"الرياض"» ✓.
- **s2 EN (entry+rest)** — caption "The direct jump". Code
  `city = user["city"]`; vars `city` → «"الرياض"»; cells
  name/phone/age/city, ring on "city" ✓.
- **s3 AR (entry+rest)** — caption «جلب بلا انهيار». Code
  `phone = user.get("الهاتف", "—")`; vars: `phone` → «"—"» fresh
  (vars-4× crop); missing drawer «الهاتف» red-dashed + ✗; fallback chip
  «"—"» + check; «get آمن» pocket; card «بلا انهيار» ✓.
- **s3 EN (entry+rest)** — caption "Fetching without crashing". Code
  `phone = user.get("phone", "—")`; vars `phone` → «"—"»; missing
  drawer `phone`; "safe get" pocket ✓.
- **s4 AR entry** — caption «ترتيب الإدراج محفوظ». Code lines
  `user = {"الاسم": …,` / `"المدينة": …, "العمر": … }`; vars table
  EMPTY shell (title only — the desktop idiom at stepT=0); three empty
  dashed slots; print rows dim ✓.
- **s4 AR rest** — same caption; vars GROWN across continuation rows
  (vars-4× crop): `user` → `{ "الاسم": "سارة",` / `"المدينة":
  "الرياض",` / `"العمر": 27}`; drawers with amber stamps 1,2,3
  (body-2× crop shows the table + the stamp queue together); print
  rows highlighted in the SAME order + green check ✓.
- **s4 EN entry** — caption "Pairs in insertion order". Code
  `user = {"name": …,` / `"city": …, "age": … }`; empty vars shell;
  dashed slots; dim rows ✓.
- **s4 EN rest** — vars: `user` → `{"name": "سارة",` / `"city":
  "الرياض",` / `"age": 27}`; stamps 1,2,3; print rows
  `"name": "سارة"` / `"city": "الرياض"` / `"age": 27` highlighted ✓.
  DISCLOSED: the amber stamp 3 sits partially behind the floating
  next-arrow chrome (the 19:40-disclosed focused-mode arrows over the
  stage edges) — the stamp's circle and digit remain readable.
- **s5 AR (entry+rest)** — caption «قاموس يولد في سطر». Code
  `squares = {n: n**2 for n in (1, 2, 3)}`; vars: `squares` →
  `{1: 1, 2: 4, 3: 9}` fresh; drawers 1/1 2/4 3/9; chip «فهم
  بالقاموس» ✓.
- **s5 EN (entry+rest)** — caption "A dictionary born in one line".
  Same code; vars "variables": `squares` → `{1: 1, 2: 4, 3: 9}`
  (vars-4× crop, green value); card `{ 1: 1,  2: 4,  3: 9 }` ✓.

**Failed frames: NONE — 20/20 opened, every highlighted key/value AND
the vars cell match the step's caption and code line.** entry==rest
pixels on s1/s2/s3/s5 (one-shots converge in settle); s4 differs
(empty shell → grown rows; the shooter measured the cell 340×38 at
entry vs 340×101 at rest — `crops/rects-390.json`).

## Crops opened for this record (7)

All under `docs/evidence/D/D15/py-dicts/crops/`:

1. `py-dicts-s1-ar-390-rest-after-vars-4x.png` — «المتغيرات» / `user` → `{ "الاسم": "سارة" }`
2. `py-dicts-s1-en-390-rest-after-vars-4x.png` — "variables" / `user` → `{"name": "سارة"}`
3. `py-dicts-s2-ar-390-rest-after-vars-4x.png` — «المتغيرات» / `city` → «"الرياض"» + fresh edge
4. `py-dicts-s3-ar-390-rest-after-vars-4x.png` — «المتغيرات» / `phone` → «"—"» + fresh edge
5. `py-dicts-s4-ar-390-rest-after-vars-4x.png` — `user` → the grown 3-row dict
6. `py-dicts-s5-en-390-rest-after-vars-4x.png` — "variables" / `squares` → `{1: 1, 2: 4, 3: 9}`
7. `py-dicts-s4-ar-390-rest-after-body-2x.png` — the table + drawers with stamps 1,2,3

(80 crops ship beside the frames — code-4x/vars-4x/body-2x/card-2x per
frame; every frame itself was opened. Measured rects incl. the vars
cell: `crops/rects-390.json`; the accepted 1440 `crops/rects.json`
untouched. The 19:40 record `viewed-py-dicts-390-frames.md` stands as
the history of the vars-cell-absent state it discloses.)

## AMENDMENT — ORDERS 23:24 item 4: the EN s4 arrow no longer sits over stamp 3

> The report: "the EN s4 arrow sits over stamp 3." Confirmed on the
> accepted rest frame: the player's right nav chevron (›, player
> chrome, vertically centred, w 44 px) painted over the amber stamp 3.

**Measured on the live page:** the chevron's left edge sits at viewBox
x 331 @390 / **325.9 @360** (the binding width); stamp 3 — an amber
circle r 15 at cx 330 — reached x 345, an ~8 px overlap at 390 and
worse at 360.

**Fix (py-dicts-scene-mobile-parts.tsx, StepOrder lane only):** the
drawer/slot lane narrows 240 → 200 u (x 75 kept) and the stamps move
cx 330 → 300 — stamp right edge 315 now clears the chevron by
10.9 u (9.5 px @360 / 15 px @390) and the drawer edge by 10 u
(8.7 px @360), both locales (the svg does not mirror; the AR right
chevron is prev at the same x). The flying key chips still land on the
row (fy y+15 unchanged); the vars cell (y 174..280) and the hint lane
are untouched.

**Laws re-run GREEN after the fix:** py-dicts-cell-order (14 vars
tables), py-dicts-phone-vars (20/20), py-dicts-scene-phone. No law
pinned the drawer width or stamp x.

**Re-shot frames (d15-py-390-reopen-shots, py-dicts s4 @390 slice,
vars cell asserted in every focused frame — vars@19/31,269 340x38
entry / 340x101 rest):** s4 AR+EN entry+rest, all 4 opened: stamps
1/2/3 aligned at the new x, stamp 3 WHOLE with visible air to the
chevron in EN rest (the flagged frame) and AR rest alike; drawers,
chips, print rows, note card intact.

**Failed frames: NONE — 4/4 opened.**
