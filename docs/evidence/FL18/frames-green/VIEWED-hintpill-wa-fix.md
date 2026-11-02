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
