# VIEWED — py-dicts 390 phone frames, literal (ORDERS 19:40)

> **ORDERS 20:58 disclosure (item 1): vars cell absent at 390.** The 20
> frames below were shot on a mobile composition that carries NO
> `data-dw-vars` variables table anywhere — the dict state lived only in
> the code lane (MCode) and the drawer cells. FINISH-LINE line 20 counts
> phones too. This record describes those accepted frames; the vars-cell
> rebuild and its re-shot frames are recorded in
> `viewed-py-dicts-390-vars.md` (same directory).

> The owed 390 phone frames: AR+EN × every step 1..5 × entry+rest = 20
> frames, `docs/evidence/D/D15/py-dicts/py-dicts-s{1..5}-{ar,en}-390-{entry,rest}-after.png`.
> Every quote below is read from the PIXELS (the full frames plus the 4×/2×
> crops listed at the end) — not from the DOM.

## How the frames were taken (and why)

- The unfocused phone stage card is a fixed ~338 px `overflow-hidden`
  window: the 390×680 mobile composition paints only its top ≈296 u there
  (title, hint, code lane, drawers 1–2) and everything below is CLIPPED —
  the same occlusion class the 18:00 rejection named. So each shot rides
  the page's OWN phone affordance: the TerminalFrame fullscreen focus
  toggle («ملء الشاشة» / "Fullscreen", Omar P0), which letterboxes the
  stage `fixed inset-0` with 100% containment and zero clipping. The
  toggle click is asserted (`aria-pressed` flips to true) before every
  shot; the shooter then asserts the guided svg (amb-anim excluded) AND
  its first `g[data-dw-code]` dict lane fully inside the viewport, and
  FAILS the shot otherwise. Rects per frame: `crops/rects-390.json`.
- `?step=N` 1-based; entry pins the step start; rest = duration-mapped
  segmented seek to stepT≈0.99 with the N/5 transport counter verified
  after the click (the focused frame hides the player bar, so the counter
  evidence is the pre-focus seek check, per frame, all 10 rest seeks
  landed on their N/5).
- entry vs rest draw IDENTICALLY on s1/s2/s3/s5 (the step's one-shot
  animations converge inside the settle window — only s4, the stepT-driven
  step, differs: entry = empty dashed slots, rest = filled + stamps).
- The focused frame's own chrome is part of the pixels: titlebar
  (traffic dots, URL pill, Guided/Loop, toggle), floating prev/next
  arrows over the stage's left/right edges, and the 100% zoom pill
  bottom-right.

## The caption↔frame check (every frame opened)

The step captions are the content record's step titles/narrations
(`src/content/python/py-dicts.ts`); the frames carry them as the hint
line (top of stage) and the note card (bottom). Per frame:

- **s1 AR (entry+rest)** — caption «درج بكل ملصق» (hint «درج بكل ملصق:
  لفكرة عشوائية عناوين علبها — لا موقع رقمي»). Code lane (4× crop):
  `user = {"الاسم": "سارة", …}` — key-first. Highlighted pair: the FIRST
  drawer hot (accent tint + green edge) — plate «الاسم», value «"سارة"»
  (body 2× crop); drawers «المدينة»/"الرياض" و«العمر»/27 below; green
  check top-right. Note card «أزواج: قيمة» / «المفتاح ← القيمة» (card 2×
  crop). Highlight matches the code line's first pair ✓.
- **s1 EN (entry+rest)** — caption "A label on every drawer". Code lane
  (4×): `user = {"name": "سارة", …}` — ENGLISH key, Arabic value kept.
  Highlighted pair: drawer `name` hot → «"سارة"»; `city`/"الرياض",
  `age`/27; card "key:value pairs" / "key → value" ✓.
- **s2 AR (entry+rest)** — caption «القفزة المباشرة». Code lane (4×):
  `user["المدينة"]`. Highlighted key/value: the list cell «"المدينة"»
  carries the amber scanner ring + green check (cells «"الاسم"»
  «"الهاتف"» «"العمر"» «"المدينة"», "4 scans" beneath — body 2× crop;
  the 1× read of cell 2 as «القيمة» was a resolution artifact, the 2×
  crop reads «"الهاتف"»), and the dict drawer «المدينة» is hot →
  «"الرياض"» with the green jump path. Note card «قفزة مباشرة» +
  `user["المدينة"]` + «قفزة التجزئة» ✓.
- **s2 EN (entry+rest)** — caption "The direct jump". Code lane (4×):
  `user["city"]`. Cells "name"/"phone"/"age"/"city", ring+check on
  "city"; drawer `city` hot → «"الرياض"»; card "the direct jump" +
  "the hash jump" ✓.
- **s3 AR (entry+rest)** — caption «جلب بلا انهيار». Code lane (4×):
  `user.get("الهاتف", "—")`. Highlighted key/value: the MISSING drawer
  «الهاتف» (red plate, danger-dashed) with the red ✗ beside it, and the
  green fallback chip «"—"» + check in the pocket row; pocket «get آمن»;
  chips «غير موجود → بديل» / «بلا انهيار»; card «بلا انهيار» + the same
  code line ✓.
- **s3 EN (entry+rest)** — caption "Fetching without crashing". Code
  lane (4×): `user.get("phone", "—")`. Missing drawer `phone` (red,
  dashed) + red ✗; green "—" chip + check; "safe get" pocket; "missing
  → fallback" / "no crash" chips; card "no crash" ✓.
- **s4 AR entry** — caption «الأزواج بترتيب الإدراج». Code lane (4× crop
  of rest, same two lines): `user = {"الاسم": …,` / `"المدينة": …,
  "العمر": … }`. Step start: THREE EMPTY dashed slots, no drawers, no
  stamps, print rows dim (stepT=0) ✓.
- **s4 AR rest** — same caption. Highlighted state: drawers
  «الاسم»/"سارة" «المدينة»/"الرياض" «العمر»/27 with amber queue stamps
  1,2,3 in insertion order, and print(user) rows highlighted in the SAME
  order: «"الاسم": "سارة"» / «"المدينة": "الرياض"» / «"العمر": 27» +
  green check; card «ترتيب الإدراج محفوظ» + `print(user)` +
  «"الاسم" → "المدينة" → "العمر"» ✓.
- **s4 EN entry** — caption "Pairs in insertion order". Code lane:
  `user = {"name": …,` / `"city": …, "age": … }` (ENGLISH keys, 4×
  crop). Empty dashed slots, dim print rows ✓.
- **s4 EN rest** — drawers `name`/"سارة" (1), `city`/"الرياض" (2),
  `age`/27 (3); print rows `"name": "سارة"` / `"city": "الرياض"` /
  `"age": 27` highlighted in the same order; card "insertion order
  preserved" + `"name" → "city" → "age"` ✓.
- **s5 AR (entry+rest)** — caption «قاموس يولد في سطر». Code lane (4×):
  `squares = {n: n**2 for n in (1, 2, 3)}` (pure LTR, no bidi
  distortion). Highlighted state: drawers 1→1, 2→4, 3→9 (violet number
  plates), chip «فهم بالقاموس», card «فهم بالقاموس» + the code line +
  `{ 1: 1,  2: 4,  3: 9 }` — matches the narration's ناتج ✓.
- **s5 EN (entry+rest)** — caption "A dictionary born in one line". Same
  code line (4×), drawers 1/1 2/4 3/9, chip "dict comprehension", card
  + `{ 1: 1,  2: 4,  3: 9 }` ✓.

**Failed frames: NONE — 20/20 opened, every highlighted key/value
matches its step's caption and code line.**

## Crops opened for this record (13)

All under `docs/evidence/D/D15/py-dicts/crops/`:

1. `py-dicts-s1-ar-390-rest-after-code-4x.png` — `user = {"الاسم": "سارة", …}`
2. `py-dicts-s1-ar-390-rest-after-body-2x.png` — the three AR drawers + hot first pair
3. `py-dicts-s1-ar-390-rest-after-card-2x.png` — «أزواج: قيمة» / «المفتاح ← القيمة»
4. `py-dicts-s1-en-390-rest-after-code-4x.png` — `user = {"name": "سارة", …}`
5. `py-dicts-s2-ar-390-rest-after-code-4x.png` — `user["المدينة"]`
6. `py-dicts-s2-ar-390-rest-after-body-2x.png` — list cells + ring on «"المدينة"», hot drawer «المدينة»→«"الرياض"»
7. `py-dicts-s2-en-390-rest-after-code-4x.png` — `user["city"]`
8. `py-dicts-s3-ar-390-rest-after-code-4x.png` — `user.get("الهاتف", "—")`
9. `py-dicts-s3-en-390-rest-after-code-4x.png` — `user.get("phone", "—")`
10. `py-dicts-s4-ar-390-rest-after-code-4x.png` — the two AR rebuild lines
11. `py-dicts-s4-en-390-rest-after-code-4x.png` — the two EN rebuild lines
12. `py-dicts-s5-ar-390-rest-after-code-4x.png` — `squares = {n: n**2 for n in (1, 2, 3)}`
13. `py-dicts-s5-en-390-rest-after-code-4x.png` — the same line, EN frame

(The remaining 47 crops — the entry-frame twins and the s3-en/s5 bands
not quoted above — ship unopened beside them; every frame itself was
opened. Measured rects: `crops/rects-390.json`; the accepted 1440
`crops/rects.json` is untouched.)
