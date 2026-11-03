# VIEWED — rb-planning s5-ar «و A*» stray-space fix + the hint∩pill law re-run (rev 2)

Director ORDERS 23:26 item 2 — the stray space in the AR s5 hint is fixed:
the conjunction «و» is a prefix clitic and now attaches to its word.

The fix (2 lines, 1:1): `src/components/animations/robotics/rb-planning-scene-labels.ts`
`ar` branch `s5Hint` «الخط المستقيم يصطدم بالجدار — و A* التفّ حوله» →
«الخط المستقيم يصطدم بالجدار — وA* التفّ حوله» (U+0648 و directly followed
by `A*`, byte-verified: `د 0x20 و A *` — the space AFTER the em-dash stays,
the space between و and A* is gone), and the same string in
`tests/ci/rb-planning-hint-pill.test.mjs` PAGES.ar.hints[5] (the law matches
the stage text exactly — fail-closed). EN untouched. Content mirrors carry
no copy of the scene hint (courses yaml / src content records verified —
the string lives only in the labels tree and the law).

Proof on the fixed tree (fresh standalone build, src newer → rebuilt):

- `tests/ci/rb-planning-hint-pill.test.mjs` — **EXIT 0**, selftest 3/3,
  **0 rows s1–s5 × ar+en @1440**; the born-RED catalog stays frozen at its
  4 keys with 0 current rows (shrink-only policy holds — the 7139da40
  retirement note notwithstanding, the frozen map ships untouched here;
  shrink-only is the contract, retirement is cosmetic).
- The law driver also gains the house consent SEED (same +4-line pattern the
  ray-labels law ships) — its 10 frames are now bar-free too.
- `tests/ci/ar-latin-census.test.mjs` (w6d's labels census): rb-planning
  rows **0 before the fix, 0 after, and 0 on the final pulled tree**
  (a31d2e13 landed w6d's own 69-row fix mid-flight and the census is GREEN
  overall now) — the merged «وA*» token adds no census row at any point.
- eslint 0 errors on the touched src file.

Evidence: the 10 re-run frames replace
`frames-green/fl18-rb-planning-hintpill-s{1..5}-{ar,en}-1440.png`
(`MD5SUMS-hintpill-wa-fix.txt`, 10 lines) + the re-run catalog
`docs/evidence/FL18/law-after-rb-planning-hint-pill-ar-en.txt` (0 rows).
Every frame opened and read literally:

- **s5-ar** — the ordered read: the step hint at the top-right lane reads
  «الخط المستقيم يصطدم بالجدار — وA* التفّ حوله» with «و» directly attached
  to «A*» (zoomed crop verified: no gap between the wāw and the Latin A),
  em-dash spacing intact, the string whole at its right-anchored edge, the
  pan/zoom pill clear left of it — the 1-space-shorter string moved the
  left edge right, air only grew.
- **s5-en** — «the straight line slams into wall B — A* went around» whole,
  «the » present right of the pill (the 7139da40 state, undisturbed).
- **s1/s2/s3/s4 ar+en** — each hint whole at the same right edge with clear
  pill air («الخريطة معروفة كاملة — لماذا نمشي مستقيمًا؟», «the map is fully
  known — why not walk straight?», «الحدّ الأمامي يغمر الشبكة: f = g + h
  يختار», «the frontier floods the grid — f = g + h picks next», «البنفسجي
  هو جواب A*: أقل عدد خطوات يصل الهدف», «violet is A*'s answer: fewest steps
  to the goal», «الروبوت يجري على مسار A* خطوة خطوة», «the robot drives the
  A* path, one cell at a time»); verdict chips (الجشع: فشل / greedy: failed,
  A*: ٢٤ خطوة / A*: 24 steps), titles «تخطيط المسار»/«Path Planning», DWG
  RBT-11 · PLANNING captions, teaching panels — all undisturbed.
- NO terms bar on any of the 10 (the seed) — the old rev-1 band is gone
  here as well.

Per the Director: the rb-planning EN «the » clip check is taken as DONE
(the 7139da40 law proof stands; nothing further owed on it).

---

## VIEWED rev 3 — the و⁦A*⁩ LRI…PDI isolate fix + the born-RED و-isolate law row + the triple-width re-shoot (Director ORDERS 00:40)

2c87db6f was PARTIAL: the merged «وA*» stopped the stray space but the
bidi algorithm still flipped the operand — the trailing * is a neutral
between L (A) and R (التفّ), the UBA resolves it to the paragraph (RTL)
level, and the served 1440 frame rendered «*A». The fix wraps the
operand: «وA*» → «و⁦A*⁩» (U+2066 LRI before the A, U+2069 PDI after the
* — zero pixels), wherever an LTR token follows Arabic in that hint
(exactly one site: the s5-ar hint's A*).

The fix (2 lines, 1:1, byte-verified `0x648 0x2066 0x41 0x2a 0x2069`):

- `src/components/animations/robotics/rb-planning-scene-labels.ts`
  ar `s5Hint`: «الخط المستقيم يصطدم بالجدار — و⁦A*⁩ التفّ حوله»
  (the space AFTER the em-dash stays; the clitic attachment from
  2c87db6f stays; NOTE the closer is U+2069 PDI, not U+2068 FSI —
  the first cut used FSI and was corrected to the ordered LRI…PDI
  contract before any GREEN run).
- `tests/ci/rb-planning-hint-pill.test.mjs` PAGES.ar.hints[5] — the
  byte-identical string (the law matches the stage text exactly,
  fail-closed). EN untouched. Content mirrors carry no copy of the
  scene hint.

### The new law row (born RED, then GREEN)

`tests/ci/rb-planning-hint-pill.test.mjs` gains the **و-isolate row**:
`wawLtrSites()` walks each authored AR hint tracking isolate depth
(LRI/FSI push, PDI pops) and flags every و (+ optional spaces — the
old stray-space form counts too) that opens an LTR run
`[A-Za-z0-9]` + word-ish tail outside every isolate. The scan is
STATIC and env-independent — it gates the law verdict and the exit
code even when the browser phase is env-skipped (the probe above
already pins stage text == authored string, so a labels-tree drift
cannot hide behind the law's copy). Its own shrink-only birth
ratchet, FROZEN at the pre-fix tree:

- `rb-planning:ar:s5:bidi-waw-ltr-unisolated:waw@30+token=A*` (1)

**Birth run on the pre-fix tree (2c87db6f + the 0987fa3a pull, fresh
standalone build):** EXIT 1 — the row fires exactly once
(`waw@30+token=A*`), selftest 3/3, hint∩pill 0 rows, both ratchets
hold; catalog archived `docs/evidence/FL18/law-red-waw-iso-ar.txt`.

**GREEN run on the fixed tree (fresh standalone rebuild):** EXIT 0 —
selftest 3/3, hint∩pill ratchet 4 keys / 0 rows, و-isolate ratchet
1 key / 0 rows, **0 hint∩pill rows AND 0 و-isolate rows**; catalog
`docs/evidence/FL18/law-after-rb-planning-hint-pill-ar-en.txt`
(replaced, 0 rows of both classes).

### The frames (3, every one opened and read literally)

`frames-green/fl18-rb-planning-hintpill-s5-ar-{1440,390,360}.png`
(shooter `scripts/fl18-hintpill-wa-iso-shots.mjs`, consent seeded
pre-paint, fonts ready, settle 2400; report
`hintpill-wa-iso-frames-report.json` + `MD5SUMS-hintpill-wa-iso.txt`,
3 lines, 0 failed cells):

- **s5-ar @1440** — the hint at its right-anchored lane reads
  «الخط المستقيم يصطدم بالجدار — و⁦A*⁩ التفّ حوله» and the operand
  now reads **A\*** left-to-right: glyph-cluster measurement on the
  frame puts the A at x 1002–1011 and the raised * at x 1012–1017 —
  the star sits RIGHT of the A, adjacent to the و (x 1018–1024). The
  2c87db6f flip («*A») is gone. Em-dash spacing intact, the string
  whole at its right edge, the pan/zoom pill clear left of it. The
  served DOM carries the isolates (the shooter matched the stage
  text against the authored isolated string exactly — hint box
  (940,210) 278×21).
- **s5-ar @390 and @360** — the mobile composition serves the s5
  step (MStepGreedy map: A bottom-left, B top-right, walls, the
  violet A* path; narration card «الجشع يصطدم بالجدار» 5/5; player
  bar 5/5). **The per-step hint lane is DESKTOP-ONLY** — the mobile
  composition drops the top hint lane by authoring (the scene
  header discloses it), so the isolate has no phone surface in this
  concept; the 390/360 frames document the served s5 state: no
  terms bar (the pre-paint seed), no bidi breakage introduced by
  the data change (the isolates are invisible by spec), stepper 5/5.
  The old rev-2 disclosure stands: the 360 header title truncates
  («تخطيط الم...» — the pre-existing top-bar class, not this lane).

### Adjacent classes disclosed, NOT ordered this pass (one class per commit)

The same UBA flip (an LTR token with a trailing neutral in an RTL
context, un-isolated) still lives on three surfaces that are NOT
this hint — read literally off the frames at 4–10× zoom:

- the **nav2 note** («في الواقع», s5 desktop panel): «…يشغّل *A أو…» —
  the star renders LEFT of the A (LTR read «*A»);
- the **verdict chip** «A*: ٢٤ خطوة»: renders [خطوة ٢٤ :*A] — the
  star LEFT of the A inside the «:*» cluster;
- the **narration** (content lane, courses mirror): «بينما A* قرأت»
  renders [*A] at 390/360/1440 — while the quoted readout
  «A*: 24 خطوة» in the same narration renders star-RIGHT-of-A (the
  bracket-pair rule resolves that instance). The content mirror
  carries the bare `A*` (no isolates) — byte-checked.

All three fix by the same recipe this commit proves on the hint
(wrap ⁦A*⁩ — LRI…PDI); they are separate lanes (labels chip/note,
courses content) and stay untouched here.

### Supersession

`fl18-rb-planning-hintpill-s5-ar-1440.png` REPLACES the rev-2 frame
of the same name (the rev-2 hash line in `MD5SUMS-hintpill-wa-fix.txt`
is the historical rev-2 record; the current hash of the replaced
frame lives in `MD5SUMS-hintpill-wa-iso.txt`). The other nine rev-2
1440 frames remain the evidence for their strings, which this commit
does not touch; the fresh law-after catalog re-measures all ten
cells at 0 rows.
