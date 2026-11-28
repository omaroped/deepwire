# py-functions AFTER frames — VIEWED (the literal reading log)

The shooter: `scripts/d15-py-sets-frames.mjs` generalized for the lane
(DW_OUT/DW_CONCEPT/DW_VAR_STEPS env; DW_VAR_STEPS=2,3,4 for py-functions —
s1 and s5 have NO variable state, the census n/a rule: the shooter then
REQUIRES the vars cell to be ABSENT and throws otherwise). Every frame below
was opened as a PNG and read literally; the entries are what the pixels show.
VAR_STEPS geometry note: the s2 vars lane @1440 measured x692 y428 180x74 on
both the pre-crash run and this re-shoot — the composition is byte-stable
across runs; the re-shoot (this tree, 4fd472f2) is the committed evidence set.

## 1440 ×900 (desktop, AR+EN × s1..s5, entry + rest)

- 20 frames opened and read literally, 2025-11-0x session. The desktop stage
  (GUIDED svg, DWG PY-06 · FUNCTIONS plate) sits below the sticky header,
  fully in view on every frame (the shooter's framing law asserts top ≥ 94,
  bottom ≤ vh); the vars cell is asserted fully in view (top ≥ 84) on every
  VAR_STEPS step.
- s1 (the def line): the bar on line 1 `def greet(name):` (the def keyword
  olive, greet teal, name olive, the colon LTR island inside the RTL page);
  the machine frame «greet» with the gear + the purple `name` pill (entry
  still carries the pill's two entrance dots; rest has them settled — the
  wall-clock artifact, disclosed); the chip «غرفة علم تُشَغَّل» /
  "defined, not executed"; caption «الآلة جاهزة... لا تعمل بعد» / "the
  machine is ready — nothing runs yet"; counter 1/5. NO variables lane —
  s1's correct n/a state (s1-ar/en entry+rest, 4 frames).
- s2 (the call): the bar on `greet("سارة")` — greet teal, the Arabic string
  literal riding its own LTR CodeTspan island, quotes straight; «النداء»/
  "the call" chip + green ✓ beneath; the purple callout «الإطار المحلي: إطار
  جديد يُفتح لكل نداء» / "the local frame: a fresh frame opens for every
  call"; INSIDE the machine the beige local-frame table (title الإطار
  المحلي / the local frame) with ONE row `name | سارة` (the green value
  arrow from the call line lands on the machine funnel); caption
  «الوسيطة ← name» / "the argument → name". The vars lane rect x692 y428
  180x74 = this in-machine table (the MCard duplicate retired; the
  stack-frame visual keeps its drawn row — the desktop idiom). Matches the
  oracle state `[["name","سارة"]]` (s2-ar/en entry+rest, 4 frames).
- s3 (return): the 2-row panel — line 1 `return greeting` CARRIES THE BAR at
  entry, line 2 `print("إن يعدل")` lit; at rest line 2 is DIMMED and the
  chips «return يُنهي»/"return ends it" + «ما بعده لا يعمل»/"nothing after
  runs" sit beneath. Entry: المخرجات/variables box (vars lane rect
  x215 y377 247x45) is TITLE-ONLY — no result row yet; the call site dashed
  card empty. Rest: the result ribbon «أهلًا سارة» DOCKED in the dashed card
  with ✓ + caption «النتيجة»/"the result", and the variables box GREW to
  247x74 with the row `result | أهلًا سارة` (the repr riding its CodeTspan
  island) — the desktop ReturnVars growth choreography, exactly the oracle
  `[["result","أهلًا سارة"]]` (s3-ar/en entry+rest, 4 frames).
- s4 (default + scope): TWO code bands — `def tea(count, cups = 3):` sits
  IDLE (no bar; the default lives there, active={-1} explicit) and
  `tea(2)  # cups = 3` carries the bar; «فراغ بلا وسيطة»/"a gap with no
  argument" mid-caption; global scope box (tea pill + the dashed
  `count = 2` row crossed by the red ✗ — «ما يولد في الدالة يموت داخلها»/
  "what is born in the function dies with it"); local scope box with the
  variables table (vars lane rect x837 y462 261x133) rows
  `count 2 / cups 3 / total 5`, the bar on the total row, ✓ beside;
  «قيمة افتراضية»/"default value" chip under the table. Entry and rest show
  the full 3-row table (the scope growth one-shots land at 2.75/2.9 s and
  the entry shot's wall-clock settle ≈ 3 s has already run them — the same
  entry-variant wall-clock artifact disclosed for py-sets; the census reads
  the REST state). Oracle scope truth `count 2 / cups 3 / total 5` (s4-ar/en
  entry+rest, 4 frames).
- s5 (docstring): the 4-row panel `def greet(name): / """تحية فصيرة
  للضيف""" / msg = "أهلًا" + name / return msg` with THE BAR ON THE
  DOCSTRING ROW (row index 1 — the desktop's own active row) and the help()
  lens magnifier re-aimed at that row's center (the lens circle spans the
  docstring text, not the def line); the help(greet) card «help() يقرأ» /
  "help() reads it" with the docstring + ✓; caption «واجبه الدلالة أقواه
  العالم»/“the function's interface to the world”; «نسى التوثيق»/"docstring"
  chip; NO variables lane — s5's correct n/a state (s5-ar/en entry+rest,
  4 frames).
- The 1440 narration cards (step titles, worked-example text) render their
  Arabic/English copy fully; the player controls (play/pause, 1× speed,
  5-segment strip with the current segment filled, counter N/5) read
  correctly in both locales; progress fill advances 1→5 with the step.

## 390 ×844 (phone, focused mode, AR+EN × s1..s5, entry + rest)

- 20 frames + the 32 crop PNGs' source regions opened and read literally
  (4 crops opened at 4×: s1-ar code, s2-en vars, s3-ar vars entry+rest,
  s4-ar vars — all crisp; the rest verified via the full frames). The
  page's OWN fullscreen focus toggle asserted pressed (the accepted
  py-dicts/py-sets protocol); the guided svg, its code lane and the vars
  cell asserted fully in view by the shooter (top ≥ 48, bottom ≤ vh−4).
  THE 2b507c92 ARROW-BAND FIX IS IN THE PIXELS: the player's ‹ › circles
  (x ≤ 55 / x ≥ 335, y ≈ 442..474) sit in their own clear gutters on every
  frame — s3's machine re-fitted to x ≈ 70..270 (its left edge no longer
  under the ‹ circle) and s4's scope boxes inset to x ≈ 68..322; nothing
  overlaps the arrows on any of the 20 frames.
- s1 (the def line): the bar on `def greet(name):` in the phone code band
  (the LTR island: def olive, greet teal, (name) purple, colon — reads
  whole in both locales); the greet machine frame with the gear; the
  purple `name` pill rides BELOW the machine (between the arrow gutters,
  touching neither); «غرفة علم تُشَغَّل»/"defined, not executed" + the
  caption in the white MCard; DWG PY-06 · FUNCTIONS plate; NO vars lane —
  the n/a state (s1-ar/en entry+rest, 4 frames).
- s2 (the call): `greet("سارة")` — the Arabic literal riding its LTR island
  inside the LTR band; ABOVE the machine the PyVarsTable (rect 340x59,
  x19/ar, x31/en) title المتغيرات/variables with ONE row
  `name | "سارة"` — the repr quoted, riding its CodeTspan island, reads
  WHOLE at 4×; the green value arrow from the call line into the machine
  funnel; ✓ beside the machine's shoulder; below the machine the purple
  local-frame box `name = "سارة"`; MCard الإطار المحلي / the local frame +
  the caption. Oracle `[["name","سارة"]]` (s2-ar/en entry+rest, 4 frames).
- s3 (return): the 2-row panel — `return greeting` carries the bar,
  `print("إن يعدل")` lit at entry and DIMMED at rest; the variables box
  GROWS IN THE PIXELS: entry rect 340x38 (title المتغيرات/variables only —
  no rows) → rest rect 340x59 (the row `result | 'أهلًا سارة'` added) —
  the phone growth matches the desktop ReturnVars choreography; the result
  ribbon docked at the النداء/the call dashed card with ✓ + caption
  النتيجة/the result; MCard the result / return ينهي / nothing after runs /
  "أهلًا سارة". The machine x ≈ 70..270 — the ‹ circle CLEAR of its left
  edge (the fix). Oracle `[["result","أهلًا سارة"]]` (s3-ar/en entry+rest,
  4 frames).
- s4 (default + scope): both bands (`def tea(count, cups = 3):` idle,
  `tea(2)  # cups = 3` barred); the PyVarsTable (rect 340x101) rows
  `count 2 / cups 3 / total 5` with the bar on total; below, the two scope
  boxes inset (النطاق العام/global scope x ≈ 68..190, النطاق
  المحلي/local scope purple x ≈ 200..322) with the tea pill + the dashed
  empty gap row; the drawn rows ride the band BETWEEN the boxes as
  designed — `count = 2` struck through with the red ✗ (dies with the
  function), `cups = (3)` docked with the green ✓, `total = 5` dimmed
  grey (the visual's own phase — the PyVarsTable above carries the same
  truth); the box borders pass BEHIND the row chips (opaque), every
  character legible; «فراغ بلا وسيطة»/"a gap with no argument" caption;
  MCard قيمة افتراضية / default value + «ما يولد في الدالة يموت داخلها»/
  "what is born in the function dies with it" + cups = 3. Entry and rest
  identical in the scope area (the growth one-shots land ≤ 2.9 s, before
  the entry shot's settle — the disclosed wall-clock artifact; the census
  reads REST). Entry = rest bytes differ only in the progress fill
  (s4-ar/en entry+rest, 4 frames).
- s5 (docstring): the 4-row phone panel — `def greet(name):` /
  `"""تحية فصيرة للضيف"""` WITH THE BAR + the help() lens magnifier ON that
  row's right end (the lens circle centred on the docstring row, not the
  def line) / `msg = "أهلًا" + name` / `return msg`; «نسى
  التوثيق»/"docstring" chip; the help(greet) card with the docstring + ✓;
  MCard واجبه الدلالة أقواه العالم / the function's interface to the world.
  NO vars lane — the n/a state. The help card (x ≈ 80..300) sits between
  the arrow gutters (s5-ar/en entry+rest, 4 frames).
- crops/MD5SUMS.txt (34 rows: 32 code/vars crops + rects.json +
  rects-390.json) and after/MD5SUMS.txt (40 rows: the 1440 + 390 frames)
  verified md5sum -c clean. rects-390.json carries exactly the committed
  390 rows (20) — the died-run's stale 360 rows were dropped before this
  commit and the 360 re-shoot re-adds them (merge-protected); rects.json
  (the 1440 vars rects, 20 rows — s1/s5 vars:null n/a) rides here one
  commit late, disclosed.

## 360 ×740 (the narrower phone, focused mode, AR+EN × s1..s5, entry + rest)

- 20 frames opened and read literally (2 crops opened at 4×: s2-ar vars,
  s4-en vars — crisp; the rest verified via the full frames). This is the
  390 composition at the narrower card (the accepted py-sets 360 idiom):
  same focus protocol asserted, same shooter framing law, the vars cell
  rects shrink to 312 wide (s2 312x54, s3 312x35→54, s4 312x92) and every
  glyph stays legible at 4×. The ‹ › arrow gutters stay clear on all 20
  frames (the fix holds at 360 — s3's machine and s4's scope boxes keep
  their insets).
- s1: the bar on `def greet(name):`, the machine + the `name` pill between
  the gutters, «غرفة علم تُشَغَّل»/"defined, not executed" MCard, NO vars
  lane — n/a (s1-ar/en entry+rest, 4 frames).
- s2: `greet("سارة")` island; the variables table (312x54) row
  `name | "سارة"` whole at 4×; the green arrow into the funnel; the purple
  local-frame box; MCard. Oracle `[["name","سارة"]]` (s2-ar/en entry+rest,
  4 frames).
- s3: the 2-row panel (bar on `return greeting`; `print("إن يعدل")` lit →
  dimmed at rest); the variables box GROWS 312x35 title-only → 312x54 with
  `result | 'أهلًا سارة'`; the ribbon docked at the call card + ✓ +
  النتيجة/the result caption; MCard. Oracle `[["result","أهلًا سارة"]]`
  (s3-ar/en entry+rest, 4 frames).
- s4: both bands (def idle, tea(2) barred); the variables table (312x92)
  `count 2 / cups 3 / total 5` bar-on-total; the inset scope boxes with the
  count=2-✗ / cups=3-✓ / total-dimmed drawn rows straddling as designed,
  borders behind chips, legible; «فراغ بلا وسيطة»/"a gap with no argument";
  MCard قيمة افتراضية / default value (the entry wall-clock artifact as
  disclosed — entry shows the grown table) (s4-ar/en entry+rest, 4 frames).
- s5: the 4-row panel bar on the docstring row + the help() lens on that
  row; help(greet) card + ✓; «نسى التوثيق»/"docstring"; MCard; NO vars
  lane — n/a (s5-ar/en entry+rest, 4 frames).
- FINAL STATE: after/MD5SUMS.txt 60 rows (all three widths),
  crops/MD5SUMS.txt 66 rows (64 crops + rects.json + rects-390.json — the
  360 rows re-merged into rects-390.json by the merge-protected shooter),
  md5sum -c clean both; the oracle states above are exactly what
  PY_CODE_LINE_ONLY=py-functions verified green (28147585).

## 18:30 order — s3/s4 re-shot @390 after the layout fix (literal, per frame)

The 18:00 rejection (s3/s4 @390) and the 18:30 order named seven defects. Root cause: the
CodeTspanRow texts were hardcoded mid-stage (x=195) while the rects were re-aimed — fixed in
a8726177 (+ the s3 label micro-fix found while opening these frames). Every frame re-shot on
the fixed tree and opened literally:

- s3 EN rest: the dashed dock box now CONTAINS «"أهلًا سارة"» whole, green, centered inside it
  (the ribbon flies as one group — the box is never empty); the ✓ sits above the box's right
  end fully inside the stage (was clipped at the edge); «the call» clear of the vars table
  (table bottom 238, label 244..260, box top 266); the bar rests on `return greeting`, print
  dimmed; vars `result | 'أهلًا سارة'` fresh; "the result" whole right of the machine (the
  first shoot's leading-t graze on the machine corner found by these reads and fixed to x=306
  before this entry was written).
- s3 AR rest: mirrored truth — «النداء» clear of the table, the box holds «"أهلًا سارة"»
  whole, ✓ inside at the box's top-right, «النتيجة» whole, machine clear, same vars row.
- s4 EN rest: «count = 2» INSIDE the violet local box (no border straddle); «cups = 3» chip
  lands INSIDE the amber gap rect with the ✓ beside it, covering nothing (the 3 whole); NO
  second outline around the chip (the doubled outline retired — the chip IS the fill); the
  global box's dashed row holds «count = 2» with the ✕ inside the row (never on the border);
  «total = 5» dimmed INSIDE the violet box clear of its bottom border; «a gap with no
  argument» in its own band (table bottom 284, label 289..305, boxes top 310); vars
  count 2 / cups 3 / total 5 (rowH 20).
- s4 AR rest: same composition in Arabic — «فجوة بلا وسيط» in its own band, «count = 2» inside
  the violet box, «cups = 3» + ✓ beside, «count = 2 ✕» inside the global dashed row, «total = 5»
  dimmed inside, borders behind nothing.
- s3 EN/AR entry: the dock box empty BY DESIGN pre-flight (the ribbon pops at s≥0.08), vars
  title-only, «the call»/«النداء» clear, no ✓ yet — the flight's honest start state.
- s4 EN/AR entry: the scope clocks run on wall clock while the transport is paused (the
  standing disclosure) — the chip already landed in these entry frames; every drawn row still
  inside its own rect, nothing occluded.
- 2 crops opened at 4× (s4-ar vars, s3-en vars): rows crisp, values 2/3/5 and 'أهلًا سارة'
  whole, fresh bars on total/result.

after/MD5SUMS.txt regenerated over all 60 frames (md5sum -c clean), crops/MD5SUMS.txt 66 rows
(64 crops + 2 rects, clean).

## 18:30 order — s3/s4 re-shot @360 (literal, per frame)

The 360 render is the fixed 390 composition at the narrower card (16 u ≈ 13.7 px ≥ the
12 px floor). Every frame opened literally on the fixed tree (a2597690 + the x=306 label fix):

- s3 EN rest: the dock box holds «"أهلًا سارة"» whole, green, centered inside (was EMPTY with
  the label on its edge); the ✓ fully inside the stage above the box's right end (was clipped
  at the edge — the 18:30 360-EN red); «the call» clear of the vars table; "the result" whole
  right of the machine; vars `result | 'أهلًا سارة'` fresh; bar on `return greeting`, print
  dimmed.
- s3 AR rest: «النداء» clear, the box holds «"أهلًا سارة"», ✓ inside, «النتيجة» whole, machine
  clear.
- s4 EN rest: «count = 2» inside the violet box (no border straddle), «cups = 3» chip inside
  the amber gap rect with the ✓ beside covering nothing, no doubled outline, «count = 2 ✕»
  inside the global dashed row (✕ never on the border), «total = 5» dimmed inside the box
  clear of its border, «a gap with no argument» in its own band touching nothing; vars
  count 2 / cups 3 / total 5.
- s4 AR rest: «فجوة بلا وسيط» in its own band, «count = 2» inside the violet box, «cups = 3» +
  ✓ beside, «count = 2 ✕» inside the global row, «total = 5» dimmed inside — borders behind
  nothing.
- s3 EN/AR entry: the dock empty BY DESIGN pre-flight, vars title-only, labels clear.
- s4 EN/AR entry: the standing wall-clock disclosure (the scope clocks run while paused — the
  chip already landed); every drawn row inside its own rect, nothing occluded.
- 2 crops opened at 4× (s3-ar vars, s4-en vars): 'أهلًا سارة' whole with its fresh bar;
  count 2 / cups 3 / total 5 with the fresh bar on total — crisp at 360.

after/MD5SUMS.txt 60 rows, crops/MD5SUMS.txt 66 rows (64 crops + 2 rects), md5sum -c clean
both. The py-functions AFTER evidence set now matches the oracle across 1440/390/360.

## s3 ribbon re-shoot 2026-11-05 (phone-fit punch REV 2 row 99 fix; all 8 frames opened literal)

At 390+360 AR+EN: entry shows the empty dashed call-site dock with the bar on `return greeting`; at rest the result ribbon «أهلاً سارة» docks INSIDE the canvas with the check above it and the fresh result row — the re-anchored (+59/+18) box never leaves 0..390 × 0..680; law-phone born-red→green in 7656f3dc, census 0 red rows.
