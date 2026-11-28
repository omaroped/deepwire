# VIEWED — D15-line round 10: py-dicts census closure (the s4 wrapped-statement + wrapped-value reading)

The 4 frozen-oracle red rows were s4 @390 (ar+en): the extractor read only the bar's
physical row 1 and only the table's first band, while the accepted composition (484b497d,
Director 00:58) draws ONE logical statement across 2 panel rows and ONE value across 3
table bands. Fix = a structural declaration (PyCodePanel `contFrom` → `data-dw-cont`) +
an extractor that joins continuations; the oracle strings are UNCHANGED and the join must
equal them exactly. No pixel changed anywhere (attribute only).

## before (census-taken, banked from /tmp at run time)

- `before/d15line-py-dicts-s4-ar-390.png` — opened. The 4-row red state: panel bar on
  `user = {"الاسم": …,` (row 1) with row 2 `"المدينة": …, "العمر": … }` unbarred; the
  table reads user + `{"الاسم": "سارة",` / `"المدينة": "الرياض",` / `"العمر": 27}` on 3
  bands (the third at the table's bottom edge). The pixels are RIGHT; the extractor's
  single-row/band reading was what failed.
- `before/d15line-py-dicts-s4-en-390.png` — opened. Same state, EN keys mirror
  (`{"name": …,` / `"city": …, "age": … }`).

## after (re-shot on the fixed tree, the d15-py-390-reopen shooter slice, vars asserted per frame)

- `after/py-dicts-s4-ar-390-entry-after.png` — opened. Step start: bar on `user = {"الاسم": …,`,
  row 2 `"المدينة": …, "العمر": … }` beside it; the variables card EMPTY (the assignment has
  not landed — correct n/a state at stepT=0 for the pair landing); the three dashed drawers
  await; the print card shows the 3 pairs dimmed. Counter 4/5 (asserted by the shooter).
- `after/py-dicts-s4-ar-390-rest-after.png` — opened. Settled: the same 2-row wrapped
  statement with the bar on row 1; the table reads user + `{"الاسم": "سارة",` /
  `"المدينة": "الرياض",` / `"العمر": 27}` (3 bands, ONE name); drawers الاسم/المدينة/العمر
  with amber stamps 1/2/3 at the new cx 300 (chevron air kept); the print card's 3 rows lit
  in insertion order with the ✓. The joined logical line = `user = {"الاسم": …, "المدينة": …,
  "العمر": … }` — the oracle string, character for character.
- `after/py-dicts-s4-en-390-entry-after.png` — opened. EN mirror at step start: bar on
  `user = {"name": …,`, row 2 `"city": …, "age": … }`, empty variables card, dashed drawers.
- `after/py-dicts-s4-en-390-rest-after.png` — opened. EN settled: table user +
  `{"name": "سارة",` / `"city": "الرياض",` / `"age": 27}` (EN keys, AR values — the accepted
  18:00 contract), drawers name/city/age, stamps 1/2/3, ✓ on the print card.
- `after/py-dicts-s4-ar-390-rest-after-vars-4x.png` — opened at 4×. The AR value cell:
  key-first code order held by the LTR isolate ({"الاسم": "سارة", → "المدينة": "الرياض", →
  "العمر": 27}), quotes around keys AND string values, 27 bare — the oracle's exact joined
  value, now machine-read from these 3 bands.
- `after/py-dicts-s4-en-390-rest-after-vars-4x.png` — opened at 4×. The EN value cell:
  {"name": "سارة", / "city": "الرياض", / "age": 27} — same reading, EN keys.

## census runs (the arbiter)

- `census-shard-red/rows.json` — the 4 red rows exactly (s4 ar/en @390 × line/vars), on the
  pre-fix tree. 2 before PNGs above are the census's own shots of those rows.
- `census-shard-green/law-green-py-dicts.txt` — PY_CODE_LINE_ONLY=py-dicts on the fixed
  tree: **0 red rows across zero concepts (of 1 × 2 × 2 × 5 states), PASS, exit 0.**
- Regression shards (same session, observed exits): PY_CODE_LINE_ONLY=py-tuples,py-lists,py-sets
  → 20 rows, ALL py-sets (its 20 frozen pre-round birth rows — the MCode no-panel class,
  round 11 pending); py-tuples and py-lists contributed **0 rows** — their landed rounds
  hold, no reading drift from the extractor refinement.
- Structural ratchet PY_CODE_CENSUS_ONLY=py-dicts before AND after: the same 2 s5 states
  (ar/en @390 "2 rows, no highlight bar" — the frozen catalog's older probe misses the s5
  bar that the oracle's extractor finds); both ratchet checks PASS (no new sites, counts
  only shrank). Not chased here; disclosed.

## rects-390.json merge proof (the same session's first item)

The shooter slice run (DW_CONCEPT=py-dicts DW_STEPS=4 DW_W=390) left
`docs/evidence/D/D15/py-dicts/crops/rects-390.json` at **20 keys** (was wiped to 4 by
e878f6b9's identical slice) — the merge-protect write verified live.
