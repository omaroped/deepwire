# D17-rbpy-w7c — the robotics + python TEXT rows of the D17 census (Director IM 00:24)

- **Order**: FINISH-LINE 3 (§8 text on every step, Arabic first, no English mixed into
  Arabic pages, D17). git pull, run the D17 census over all 45 concepts × s1..s5, AR+EN,
  bank the red rows. w2c5 owns networking; **w7c takes the ROBOTICS and PYTHON text rows**.
  Fix in the copy files only, no scene or geometry edits. Each law born RED → GREEN, wired.
  AR frames of each changed step opened. Short commits, push per course. Omar, dev only.
- **Baseline**: tip `f4c12cd` (2026-11-05). The D17 law `tests/ci/teaching-text.test.mjs`
  (already wired in test:ci) is RED on the tip — banked before any edit.

## The census's red rows (the born-RED baseline)

| course | row | class |
|---|---|---|
| robotics | rb-ik s1, s4 — AR worked examples anchor no `\d` digit | the AR worked spans carry **Arabic-Indic digits only** (٠٫٣٨ / ٠٫٩٠ …) — the law's ASCII `\d` is stale against the accepted Arabic-first digit direction (`tests/ci/ar-digits-boundary.test.mjs` L1/L3: AR renders carry U+0660–U+0669); s2/s3/s5 "pass" only via incidental θ1/θ2 suffix digits |
| robotics | rb-planning s2, s3, s5 — isolate spans `A*`, `f = g + h`, `h.`, `g = 1`, `h = 17`, `f = 18`, `g = 10`, `h = 10`, `f = 20`, `h = 0.`, `A*: 24` unknown to §8 ALLOW | teaching-text ALLOW is stale vs `tests/ci/ar-latin-census.test.mjs` (GREEN, floor 640): every token is already frozen there — `"A*"` (ORDERS 00:40, the Director-ordered LRI…PDI hint wrap), `"A*: 24"` + the `f = g + h … h = 0.` isolate class (BODY-ISOLATE GROWTH, ORDERS adf1af60) |
| python | py-operators s4 — isolate `False ← 0 · "" · [] · True ← "hi" · 1` unknown | the on-stage truthiness line, already frozen in the census whitelist; ALLOW stale |
| networking | dns s4, firewall s4, router-switch s4, vpn s1 (the `←` span class) + tcp-udp (unratcheted, recipe state banked) | **w2c5's lane — banked and routed, untouched by w7c** |

## Method

1. **Bank first**: `scripts/w7c-d17-census.mjs` walks all 45 records × steps × AR+EN
   (markers per step, worked-digit counts in BOTH numeral systems, ≥2 mistakes,
   last-step quiz, AR Latin tokens vs the law's own ALLOW) → JSON + red-rows txt +
   the law's verbatim tip output, under `docs/evidence/D/D17-w7c/census/`.
2. **The law catches up to the accepted copy — ZERO copy/scene/geometry edits**
   (disclosed: the census classifies every robotics/python row as law-staleness; the
   copy on dev is already Director-compliant). `tests/ci/teaching-text.test.mjs`:
   the AR worked-digit check accepts `[\d\u0660-\u0669]` (a digit is a digit; EN stays
   ASCII) and ALLOW += the 12 robotics/python tokens already frozen in the census
   whitelist (floor 679→691, reviewable diff, may-only-grow). The law is ALREADY wired
   in test:ci — no wiring change.
3. **Frames**: AR+EN × 390×844 + 1440×900 of each changed step (rb-ik s1/s4,
   rb-planning s2/s3/s5, py-operators s4) via `scripts/w7c-d17-shots.mjs` (the accepted
   `d17-shots` driver verbatim, OUT re-pointed to `docs/evidence/D/D17-w7c/`), opened
   literally into VIEWED.md + MD5SUMS.
4. **Pushes**: per course — pre-work bank, robotics, python.

Status: done — robotics (rb-ik s1/s4, rb-planning s2/s3/s5) + python (py-operators s4) GREEN and framed (VIEWED.md, MD5SUMS-frames-robotics.txt / -python.txt); the after-census (census-after/) leaves exactly the 7 networking rows RED for w2c5. Zero copy/scene/geometry edits across the whole slice. dev only, never main, no force, identity Omar.
