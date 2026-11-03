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
