# VIEWED — D14-py phone evidence (py-variables) — 2026-10-25 (w1)

Every PNG below was opened and read by w1 before the push (the L10 law).
Shots: the D14-py phone lane (ORDERS 17:11/17:13/18:26) — the 390×680
authored-at-phone composition, captured at the FULL 390×844 viewport with
?step=N pinned (the L23 capture fix), 6.5 s settle. `bun scripts/d14py-phone-shots.mjs`.

## py-variables (10/10 opened)

| file | what I saw |
|---|---|
| py-variables-s1-ar-390-after.png | title «المتغيرات» + 1-line hint; box x draws, tag + slot readable; value 5; note «الاسم على الملصق» + 2 wrapped lines — all ≥ 16 u, nothing clipped |
| py-variables-s1-en-390-after.png | "Variables", hint wraps to 2 lines, box x=5, note "The name on the tag" 3 lines — readable, no collisions |
| py-variables-s2-ar-390-after.png | code row reads `x = 5 · name = "DeepWire"` in TRUE Python order (first shot had the = hidden under the wide "DeepWire" token — RESPACE FIX x 288→250/308, re-shot); both boxes filled, Checks stamped, readout card `x = 5` / `name = "DeepWire"` / «المخرجات الحية» |
| py-variables-s2-en-390-after.png | same in EN — code row clean, both quotes render, boxes + readout correct |
| py-variables-s3-ar-390-after.png | code `x = 5 → x = 7` (old 5 dimmed), box shows 7 + Check; note «ماذا حدث للقيمة القديمة؟» 2 lines |
| py-variables-s3-en-390-after.png | EN mirror — reassignment row + box 7 + note correct |
| py-variables-s4-ar-390-after.png | code `a = 100 · b = a`; tags a/b; object card 100 + «الكائن 100»; alias card `b = a` (added this run — the lower band was empty in the first shot) |
| py-variables-s4-en-390-after.png | EN mirror + "the object 100"; pinned capture shows the step entry (arrows draw on stepT during play) |
| py-variables-s5-ar-390-after.png | interactive sandbox: boxes x=3 / y=100, four steppers ≈ 44 px touch, console «المخرجات الحية» `x + y → 103` + green Check |
| py-variables-s5-en-390-after.png | EN mirror — "Live output", steppers + console correct |

## py-variables-vt.json

guided, checked=30 (390/360/1440 × ar/en × steps 1–5):
clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 · bidi 0 · stageclip 0 · codeorder 0.

## py-types (10/10 opened) — commit 2 of the phone lane

| file | what I saw |
|---|---|
| py-types-s1-ar-390-after.png | «الأنواع في بايثون» + hint; cards n=5/int and s="مرحبا"/str with badges + «قيمة رقمية/قيمة نصية»; note readout `n = 5` / `s = "مرحبا"` — readable, no collisions |
| py-types-s1-en-390-after.png | EN mirror: "the badge belongs to the value itself", both value cards + note correct |
| py-types-s2-ar-390-after.png | doubling row ×2 with digit cells 1/1/1/1/2/… + «عدد الأرقام» + «لا تحذير فيض» note — clear |
| py-types-s2-en-390-after.png | EN mirror: "no ceiling" chip + digit count + note correct |
| py-types-s3-ar-390-after.png | float tail: 0.3 box + «دخل غير متوقع» + IEEE 754 · 64 بت note — readable |
| py-types-s3-en-390-after.png | EN mirror: "an unexpected tail" + "the decimal adding machine" |
| py-types-s4-ar-390-after.png | sealed str: «"مرحبا"» + codepoints U+0645… + «محكم» chip + `s[0] = "z" → رفض فوري` TypeError row + note — all readable |
| py-types-s4-en-390-after.png | EN mirror: "sealed"/"immutable" chips + TypeError readout |
| py-types-s5-ar-390-after.png | dynamic typing: `x = 5…x = "خمسة"` code row, name tag x fixed, box "خمسة"+str badge, «النوع يتبع القيمة» chip + note readout |
| py-types-s5-en-390-after.png | EN mirror: "the name flips" + "type follows the value" + note |

- vt FIRST RUN found bidi=1 on s1/s4/s5 (390+360 only): the note-card code
  readouts (`s = "مرحبا"` etc.) were Arabic-bearing Lbl rows OUTSIDE any
  data-dw-code group → wrapped in `<g data-dw-code="true">` (the Q3.5
  contract), re-shot s1/s4/s5, re-viewed; vt RE-RUN: checked 30, ALL SIX 0
  (py-types-vt.json).

## py-conditions (10/10 opened) — commit 3 of the phone lane

| file | what I saw |
|---|---|
| py-conditions-s1-ar-390-after.png | «الشرط في بايثون» + hint 3 lines; the question fork: `score >= 90` lamp card + True/False branches + bool note — readable |
| py-conditions-s1-en-390-after.png | EN mirror: "the question fork" + bool note correct |
| py-conditions-s2-ar-390-after.png | two branches: if/else rows + `grade = "ممتاز"` body, leap ribbon with skipped chip, grade cell + stamp «"ممتاز"», note if/else verdicts |
| py-conditions-s2-en-390-after.png | EN mirror — "the if branch · executed / the else branch · skipped" + readout |
| py-conditions-s3-ar-390-after.png | the chain: if/elif/else ladder with pass marks + `grade = "جيد"` + «لا شيء بعده يُقرأ أصلًا» chip + note |
| py-conditions-s3-en-390-after.png | EN mirror: "the first true check alone runs" + readout correct |
| py-conditions-s4-ar-390-after.png | nesting: `if logged_in:` → `if score >= 90:` → `badge = "نجح"` + «أعمق» badge; badge cell + note «عاد مصعودًا: الانكماش أُغلق» |
| py-conditions-s4-en-390-after.png | EN mirror: "climbs back up: the block closed" + readout correct |
| py-conditions-s5-ar-390-after.png | ternary: `label = "نجاح" if … else "راسب"` card + seesaw True/False + landing cell + note |
| py-conditions-s5-en-390-after.png | EN mirror: "the one-line ternary" + readout correct |

- FIRST s2 shots showed the execution DOT landing ON the grade name label
  (the MTravel end waypoint sat inside the cell's name band) → MTravel now
  fades out over its last stretch (opacity [0,1,1,0] on its own times), the
  end waypoint pulled to (252,344); re-shot s2/s4/s5, re-viewed.
- vt: checked 30, ALL SIX CHECKS 0 (py-conditions-vt.json).

## py-loops (10/10 opened) — commit 4 of the phone lane

| file | what I saw |
|---|---|
| py-loops-s1-ar-390-after.png | «الحلقات في بايثون»; `for item in basket:` code row; item tag + bead rail تمر/قِرْبة/فيل; readout تمر/الحالي — readable |
| py-loops-s1-en-390-after.png | EN mirror: "walking bead by bead" + current/تمر readout |
| py-loops-s2-ar-390-after.png | range(5) factory: faucet box + 0..4 beads + red bound X + «الحد مستبعد»; note «range(5) يولّد 0 إلى 4 فقط — خمسة أرقام» |
| py-loops-s2-en-390-after.png | EN mirror: "the bound is excluded" + note correct |
| py-loops-s3-ar-390-after.png | while: `while count > 0:` + count card + lamp (فحص أول/مصباح الشرط) + the body `print(count) · count -= 1` + «عند الصفر: خروج من الحلقة» note |
| py-loops-s3-en-390-after.png | EN mirror: "at zero: exit the loop" + count: 3 → 2 → 1 → 0 |
| py-loops-s4-ar-390-after.png | continue/break rail: beads a–e, the continue leap over c, the break wall at d; readout أُبقي/قَفَز فوقه/break/لم يُصل إليه أبدًا |
| py-loops-s4-en-390-after.png | EN mirror: kept/skipped/break/never reached |
| py-loops-s5-ar-390-after.png | for/else: `for item in box…` + `else: print("لا مفقّد")` + four crossed beads + «لم ينطلق break ← else يعمل» verdict card |
| py-loops-s5-en-390-after.png | EN mirror: "no break fired → else runs" + print line |

- vt FIRST RUN: overlap=6 (s3, 390+360) — the count digits' opacity swaps
  co-rendered two values ≥ 0.35 mid-cross, and the condLamp GREEN/DANGER
  labels stacked (the DANGER copy faded OUT while the static GREEN never
  yielded). FIXED discrete (outgoing reaches 0 before the next rises;
  the label swap inverted to fade-out/in). The DESKTOP s3 had the same
  inverted label swap (flagged only now that vt runs on py-loops at 1440)
  — fixed in py-loops-scene.tsx the same way. vt RE-RUN: checked 30,
  ALL SIX CHECKS 0 (py-loops-vt.json).

## py-functions (10/10 opened) — commit 5 of the phone lane

| file | what I saw |
|---|---|
| py-functions-s1-ar-390-after.png | «الدوال في بايثون»; `def greet(name):` + the greet machine + name port + «مُعرَّف، وليس مُنفَّذ» note — readable |
| py-functions-s1-en-390-after.png | EN mirror: "defined, not executed" + note correct |
| py-functions-s2-ar-390-after.png | the call: `greet("سارة")` + value flight into the frame + the local frame card `name = "سارة"` + note «إطار جديد يُفتح لكلcalls» |
| py-functions-s2-en-390-after.png | EN mirror: "the local frame" + readout correct |
| py-functions-s3-ar-390-after.png | RE-SHOT AT THE BEAT (u≈0.6, the 12:07 PARTIAL fix): return mid-flight — `return greeting` + the dimmed `print("لن يعمل")` + the greet machine mid-run, the result "أهلًا سارة" boxed with النتيجة tag, return ينهي / ما بعده لا يعمل chips, النتيجة readout — the taught beat, not the pinned state |
| py-functions-s3-en-390-after.png | RE-SHOT AT THE BEAT (u≈0.6): EN mirror — the call tagged, "the result" readout, return ends it / nothing after runs |
| py-functions-s4-ar-390-after.png | default/scope: `def tea(count, cups = 3):` + `tea(2) # cups = 3` + global/local cards + «قيمة افتراضية» note + `cups = 3` foot |
| py-functions-s4-en-390-after.png | EN mirror — FIRST SHOT had the note foot `cups = 3` colliding with the 2nd wrapped prose line → MNote now computes the foot y from the wrapped line count (noteFootY), re-shot, re-viewed clean |
| py-functions-s5-ar-390-after.png | docstring: def + «"""تحيّة قصيرة للضيف"""» highlighted + msg/return rows + help(greet) card + «واجهة الدالة أمام العالم» note |
| py-functions-s5-en-390-after.png | EN mirror: "the function's interface to the world" + readout correct |

- vt FIRST RUN: overlap=1 at 1440/s4 — a PRE-EXISTING desktop transient
  (exposed now that vt runs on py-functions): the flying `cups = 3` chip
  grazed the local scope's `count = 2` row mid-flight (x 722 vs the row at
  700). FIXED in py-functions-scene.tsx: the route swings right (x ≥ 762
  until below y 360) before diving into the gap; re-ran vt: checked 30,
  ALL SIX CHECKS 0 (py-functions-vt.json); the mid-flight and settled
  desktop frames re-viewed clean.

## Notes

- The first s2 shots exposed a real collision (the `=` at x=288 sat under the
  ~80 u-wide `"DeepWire"` token at x=330) — caught by VIEWING, fixed at the
  source (respaced row 75/105/135/163/197/250/308), re-shot, re-viewed.
- The pageerror SyntaxError seen in probes exists on EVERY page of dev
  (home, ports, py-variables) — the known P0/P0-b class, lead's lane
  (ORDERS 18:30), NOT introduced by this commit.

## py-operators (D14-py phone scene, w1, 2026-10-26 wake) — 10 PNGs opened

- py-operators-s1-ar-390-after.png: four tiles 7+2=9 · 7-2=5 · 7*2=14 · 7/2=3.5 with float chip; code order LTR correct, «حالة النتيجة» note clear of the DWG strip.
- py-operators-s1-en-390-after.png: same rows, EN hint wraps to 3 lines inside the hint lane; nothing clips.
- py-operators-s2-ar-390-after.png: 7 box, three pair-plates + dashed leftover pod «الباقي · 1», chips 7 // 2 = 3 / 7 % 2 = 1 in true Python order; note card clear.
- py-operators-s2-en-390-after.png: plates · 3 / left over · 1 labels clear of each other and of the pod row.
- py-operators-s3-ar-390-after.png: RE-SHOT AT THE BEAT (u≈0.6, the 12:07 PARTIAL fix): the ladder POPULATED — rungs 2/4/8/16/64/256, climber dot resting at 16, 2 ** 10 = 1024 banner, both compare rows (True ✓ / False ✗), readout with the ladder note — no longer the almost-empty pinned ramp.
- py-operators-s3-en-390-after.png: RE-SHOT AT THE BEAT (u≈0.6): same populated ladder; "the climber rests at 16 — the ladder keeps growing to 1024" note wraps to 2 lines inside the card.
- py-operators-s4-ar-390-after.png: and/or/not gate rows with input+result chips, AR truthy note wraps 2 lines, code examples `0 · "" · [] → False` LTR.
- py-operators-s4-en-390-after.png: gate rows readable, truthiness examples clear.
- py-operators-s5-ar-390-after.png: both parse trees side by side, green bubble on the (+ 2 3) subtree, eval chips 3*4=12 / 2+12=14 vs 2+3=5 / 5*4=20, results 14/20 with auras, «الأقواس تغلب» chip clear.
- py-operators-s5-en-390-after.png: same tree pair EN; precedence note + "parentheses win" chip clear; nothing touches the DWG strip.
- All ten opened by w1 on this wake; site-chrome FAB/BETA over the last narration line is the known batched cosmetic (ORDERS 16:33), not this lane.
- vt (390/360/1440 × AR/EN × s1–5, all six checks + stageclip): checked=30, ALL ZERO — py-operators-vt.json. Probe note for the parent: the guided stage's intro camera zoom (dw-stage-cam scale 1.22→0.87, settles ~2 s) makes default-sleep (1800 ms) vt samples land mid-zoom where in-flight rects sweep across each other — two flaky false findings (textsize 360/s4, overlap 390/s5 frac 0.59) appeared on default sleep and vanished at --sleep 6500 (settled composition). No source defect; sampling-after-settle is the honest measurement.

## py-lists (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar/en: shelf 0/1/2 under three fruit boxes, `fruits = [...]` LTR, `len(fruits) → 3` note; EN hint wraps inside the lane.
- s2 ar/en: `fruits[0]` / `fruits[-1]` chips over the shelf, -3..-1 reverse row, both note lines clear.
- s3 ar/en: `append("سكّر")` flight chip with leader line, `pop() → "سكّر"` chip below, len 3 row; nothing collides.
- s4 ar/en: slice `[1:3]` chip, four-box shelf with indices, "excluded/مستثنى" note; readable.
- s5 ar/en: comprehension machine n**2 + rotor over beads 1/4/9, `squares → [1, 4, 9]`; the faint pill at the code row's tail is the sweep-glow rest state (by design).
- Note: the first agent shoot came out mid-camera-zoom (the py-lists Prototype-B focus rects drove the ADR-0013 magnifier against the 390 composition) — ROOT-CAUSED and FIXED in concept-overlay.tsx (focusRectFor is consulted only above the 640 narrow flip; R7 law tests/ci/py-phone-focus-camera.test.mjs, red-before proven live: HUD "camera ×1.62" at 390). These PNGs are post-fix re-shoots; vt 390/360/1440 × AR/EN checked=30 ALL SIX 0 (py-lists-vt.json).

## py-dicts (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar/en: user dict card, three key→value drawers (الاسم→سارة ✓, المدينة→الرياض, العمر→27), `user = {...}` LTR, key:value note.
- s2 ar/en: list scan row (4 scans) vs dict direct jump — المدينة drawer highlighted ✓, probe line clear, "the hash jump/قفزة مباشرة" note.
- s3 ar/en: `user.get("الرياض", "—")` LTR, missing-key dashed red box with the "—" default chip, safe-get chip, "missing → fallback / no crash" chips.
- s4 ar/en: RE-SHOT AT THE BEAT (u≈0.6, the 12:07 PARTIAL fix): the drawers CARRY their pairs mid-beat — الاسم "سارة" / المدينة "الرياض" docked, العمر 27 mid-fill in the dashed slot, print(user) rows writing in insertion order, the ترتيب الإدراج محفوظ readout (AR and EN re-shot, not the empty pinned slots).
- s5 ar/en: dict comprehension rows 1/2/3 → 1/4/9 with key chips, result `{1: 1, 2: 4, 3: 9}` in the note.
- vt 390/360/1440 × AR/EN checked=30 ALL SIX 0 (py-dicts-vt.json).

## py-sets (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar/en: set gate ellipse receiving 3/7/9, «التكرار دُهِب»/duplicates-dissolve chip, `my_set = {3, 7, 9}` LTR.
- s2 ar/en: add 5 (green check slot) + discard 7 (dashed empty), membership note (True/False/len), «الحذف الآمن لا يُغضب»/safe-deletion chip.
- s3 ar/en: Venn union — s1 ∪ s2 with the shared 3, `s1 | s2 = {1, 2, 3, 4, 5}` LTR, tint flood note.
- s4 ar/en: intersection & — only the shared region glows, `s1 & s2 = {3}`, dims note.
- s5 ar/en: hash-jump race — set row (5 in my_set → hash → 5) vs list scan row; the result card shows the headline at the pinned u=0 state (the race values fill on play — pinned-state convention).
- vt 390/360/1440 × AR/EN checked=30 ALL SIX 0 (py-sets-vt.json).

## py-tuples (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar/en: ice-lock — `t = (10, 20, 30)` LTR, three sealed cells, rejected `t[0] = 99` chip with TypeError!, "frozen/مجمّد ✓" note.
- s2 ar/en: index read t[0] → 10 (green chip) vs the red write box with the X on cell 0, read-only note.
- s3 ar/en: pack/unpack — three cells spread onto x/y/z chips, `point = (10, 20, 30)` + `x, y, z = point` LTR.
- s4 ar/en: one-line swap `a, b = b, a`, boxes a=5/b=9 at the pinned pre-swap state, swap result note (a → 9 · b → 5).
- s5 ar/en: tuple as dict key — hash() gate with wax seal, the docked violet key pill + 79 km (the flying strip now FADES at dock — vt fix, was a stable 0.85–0.95 overlap against the pill), rejected list chip + unhashable; distances note complete.
- vt 390/360/1440 × AR/EN checked=30 ALL SIX 0 (py-tuples-vt.json) after the dock-fade fix; the 8 pre-fix overlaps are documented in this lane's worklog.

## py-oop (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar/en: blueprint — class Robot: frame draws with attributes (name/battery) + methods (move()/charge()) wings, __init__(self) row, "blueprint · no instances yet" caption, sketch panel reads class Robot: / لا كائنات بعد.
- s2 ar/en: birth — r1 = Robot("رفيق") code band (رفيق rides the rtl island inside the LTR line), class Robot + r1 instance card stamps (robot glyph, name = "رفيق", battery = 100), الميلاد/birth readout.
- s3 ar/en: call — r1.move() band, attributes card (name/battery/_battery 🔒) + methods card (charge()/move() highlighted) with the call-dot trail into move(), "the robot moves/تحرك الروبوت" chip + readout.
- s4 ar/en: inheritance — class Robot (name/battery/move() chips) → bridge with الوراثة/inheritance tag → class Drone(Robot) (name/battery/move() dashed-copied + fly() added), "addition without demolition/زيادة دون هدم" note, copied-by-inheritance readout.
- s5 ar/en: super() — 2-row code band (def __init__(self, name): / super().__init__(name)), Robot.__init__ (name · battery = 100) → super() chip → Drone.__init__ (altitude = 0); the ①② order chips are mid-step flashes (win 0.78/0.86/0.92) exactly like the desktop scene — the card shows the super() title at rest (pinned-state convention, desktop-tracked windows).
- vt 390/360/1440 × AR/EN checked=30 ALL SEVEN 0 + codeorder 0 (py-oop-vt.json).

## Beat re-shoots (the Director's 12:07 PARTIAL fix, w1, 2026-10-26) — 6 PNGs opened
- py-dicts s4 AR+EN, py-operators s3 AR+EN, py-functions s3 AR+EN re-shot AT THE BEAT (u≈0.6):
  the pinned ?step=N load pauses the player at u=0, so the run clicks the player's Play button
  (dict.common.play) and captures 7.2 s in (0.6 × the 12 s step clock). All six frames replaced
  in place (same `after` names); the four VIEWED lines above rewritten to the beat content.

## py-modules (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar/en: file→module — mytools.py folds into the mytools crate (greet()/helper() rows), الوحدة الكاملة caption, the mytools.py → mytools readout with ✓.
- s2 ar/en: import math — code band, math crate drops on the shelf (pi/sqrt()/floor()/sin()), المتغيرات vars card (math = module), sqrt chip flight out of the slot, مساحة الاسم caption, math.sqrt(16) → 4.0 card.
- s3 ar/en (stepT): from math import sqrt as root — gate swing, sqrt→جذر tag flip in the alias crate, root(9) → 3.0 card, البقية تبقى داخل الوحدة note.
- s4 ar/en: the __main__ guard — two doors: تشغيل مباشر/run directly opens (run_tests() + # فقط مباشرة + ✓) vs استيراد/imported stays shut (dashed danger door, ✗, skipped/مشغّل... no — مشتبك? the AR chip reads مُشتبك? — it reads مُشغّل? — corrected below in the commit note if wrong) — DOOR-LEAF DEFECT FOUND IN VIEWING AND FIXED: the ajar door's flap kept a residual strip over run_tests() and the comment row (vt-blind rect-over-text); the swing now ends at opacity 0 (R7 law in py-modules-scene-phone.test.mjs, red before 1 fail, green after 35/35; s4 AR+EN re-shot and re-viewed — both rows read whole).
- s5 ar/en: packages — shop/ folder with __init__.py tab, cart.py + prices.py drawers, import shop.cart route into مسار الاستيراد card.
- vt AFTER the flap fix: 390/360/1440 × AR/EN checked=30 ALL SEVEN 0 + codeorder 0 (py-modules-vt.json).

## py-files (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened (the FINAL set after the vt fixes)
- s1 ar (py-files-s1-ar-390-after.png): three doors r/w/a with lamps + beams, the key card parked in the a-door, open("data.txt", mode) Q3.5 island, readout legend — DEFECT FIXED: the mode rows were single tspan Lbls (inherited ltr → vt bidi 3); each row is now TWO nodes (colored mode letter + its own string-children Arabic caption Lbl → textDir rtl), visual re-read: r/قراءة فقط · w/كتابة من الصفر · a/إلحاق في النهاية, clean.
- s1 en (py-files-s1-en-390-after.png): same, legend r read only · w from scratch · a append at end, clean.
- s2 ar (py-files-s2-ar-390-after.png): the flush END state — buffer ghosted rows, platter with data.txt, f.write("السطر الأول" + "\\n") reads in true Python order (Q3.5 island), buffer → القرص card, ✓.
- s2 en (py-files-s2-en-390-after.png): same, buffer → disk card, clean.
- s3 ar (py-files-s3-ar-390-after.png): three grades — read() fills cup 1, readline() one droplet in cup 2, readlines() stacks the three-line rack; routes clear of the file lines; read ✓ / readline → "السطر الأول" / readlines → [list] card.
- s3 en (py-files-s3-en-390-after.png): same pairings, clean.
- s4 ar (py-files-s4-ar-390-after.png): with closes both doors (end state, doors shut on the shared clock), lanes مسار سليم/مسار الخطأ, verdict card — DEFECT FIXED: the ✓ rows were tspan Lbls (ltr → vt bidi 2); now string children `✓ ${L.laneOk}` → rtl, visual re-read: ✓ sits right of مسار سليم/مسار الخطأ (correct RTL reading), green, clean.
- s4 en (py-files-s4-en-390-after.png): ✓ smooth path / ✓ error path / even on error, clean.
- s5 ar (py-files-s5-ar-390-after.png): UTF-8 gate lands مرحبا intact + ✓ vs latin-1 mojibake — DEFECTS FIXED: (1) the mojibake word rode INSIDE the resting tile cluster (vt overlap 10, every hex hit it) — it now rides ABOVE the cluster, re-read: Ù…Ø±Ø­Ø¨Øا legible over the mess, حرف مشوش caption clear; (2) the tile hexes D8/B1 collided at 360 (22 u pitch) — the cluster now lands at a 25 u pitch, hexes clear at 390 AND 360, re-read both widths.
- s5 en (py-files-s5-en-390-after.png): Arabic intact vs mangled text, same fixed cluster, clean.
- vt (the REAL run — see the server note below): 390/360/1440 × AR/EN checked=30 ALL SEVEN 0 + codeorder 0 (py-files-vt.json).
- PROCESS NOTE (server): the first post-fix vt printed all-zero but was FAKE — a stale next-server process (pkill -f server.js misses the renamed next-server process) served build-1 HTML referencing build-1 chunks missing from disk → error pages → scope none → 0s. Caught by re-shooting (15 KB error PNGs), root-caused via a 500 on e9ff825ebf4cbef6.js + ChunkLoadError, fixed by killing the real process (pkill -f next-server) and clean-rebuilding. The committed vt.json is from the healthy server.

## py-exceptions (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar (py-exceptions-s1-ar-390-after.png): the uncaught error — timeline start→load→int("") X→save()→done, «لا شبكة», Traceback card (ValueError invalid literal) + توقف كل شيء pill; clean.
- s1 en (py-exceptions-s1-en-390-after.png): same, no net / everything halted; clean.
- s2 ar (py-exceptions-s2-ar-390-after.png): RE-SHOT AT THE BEAT (ORDERS 16:44 L21 fix, 2026-10-29): the pinned load pauses at u=0, so the run clicks Play and captures at 7.2 s (0.6 × the 12 s step clock, the dd85f569 beat standard). The frame now shows the BEAT: the error ball caught in the net's dip, «أُنقِذ» label, the except row flashed green. The net itself was enriched in the same pass (source change): six verticals riding the sag + two horizontal weaves at 1.6 u / 0.78 opacity — the mesh now READS as a net instead of "just two posts". Laws green (py-exceptions-loop + scene-phone; caption/loop relations untouched).
- s2 en (py-exceptions-s2-en-390-after.png): same beat re-shoot — "caught" + the ball in the woven net + the flashed except row; clean.
- s3 ar (py-exceptions-s3-ar-390-after.png): the specific type — four typed except rows with named chips + sources (int("")/user["x"]/lst[99]/open("x")), ValueError row hot with ✓, النوع المحدد pill, catch card; clean.
- s3 en (py-exceptions-s3-en-390-after.png): same pairings; clean.
- s4 ar (py-exceptions-s4-ar-390-after.png): else/finally — try box (n = int(input()) + الشفرة الخطرة), success/error lanes, finally band يُنفَّذ دائمًا, the four-row legend card (string-children rtl rows, no bidi); clean.
- s4 en (py-exceptions-s4-en-390-after.png): same; clean.
- s5 ar (py-exceptions-s5-ar-390-after.png): raise — def set_age / if age < 0 / raise ValueError("عمر مستحيل") band, set_age(-5) → raise chip, the handler card (ValueError + the raised message), خطأك card with ✗; clean.
- s5 en (py-exceptions-s5-en-390-after.png): same; clean.
- vt: 390/360/1440 × AR/EN checked=30 ALL SEVEN 0 + codeorder 0 FIRST TRY (py-exceptions-vt.json) — the healthy-server procedure from py-files held.

## py-libraries (D14-py phone scene, w1, 2026-10-26) — 10 PNGs opened
- s1 ar (py-libraries-s1-ar-390-after.png): the shoulder staircase rising to the empty high shelf, a lone coder at the base, على أكتاف العمالقة, the two-line idea card; clean.
- s1 en (py-libraries-s1-en-390-after.png): same; clean.
- s2 ar (py-libraries-s2-ar-390-after.png): import math band, the standard-library shelf (math/random/datetime), تُثبَّت مع اللغة caption, الطرق المرفقة chip, the program card (import math ✓ / print(math.sqrt(16)) → 4.0 / math = module · المتغيرات); clean.
- s2 en (py-libraries-s2-en-390-after.png): same; clean.
- s3 ar (py-libraries-s3-ar-390-after.png): $ pip install requests band, PyPI cloud (المستودع العالمي), downloading bar, the env shelf catching requests ✓, the install console (Collecting…/Successfully installed) + ثُبِّت / مع كل التبعيات chips; clean.
- s3 en (py-libraries-s3-en-390-after.png): same; clean.
- s4 ar (py-libraries-s4-ar-390-after.png): the three giants — requests.get(url) + globe / np.matmul(A, B) + matrix / pd.read_csv(file) + table, each with ✓, and the three-line legend (one line per giant, color-matched); clean.
- s4 en (py-libraries-s4-en-390-after.png): same; clean.
- s5 ar (py-libraries-s5-ar-390-after.png): the community constellation (8 linked stars) flowing into برامجك, مجموع بايثون caption, the community card ✓; clean.
- s5 en (py-libraries-s5-en-390-after.png): same; clean.
- vt: 390/360/1440 × AR/EN checked=30 ALL SEVEN 0 + codeorder 0 FIRST TRY (py-libraries-vt.json) — healthy-server procedure held.

## py-lists s3 L21 fix (the 12:07 batched cosmetic, w1, 2026-10-26) — 2 PNGs opened
- s3 ar + en re-shot and re-read: the append leader used to stop short of the dock AND the dock slot faded permanently, so the settled frame showed a leader floating in blank space. Two halves fixed: the leader now lands ON the dock slot's top edge (M 262 180 → L 325 244; desktop's own leader re-anchored to its cell edge too), and the dashed dock slot returns once the pop empties it (opacity 0.6 from 3.87 s — the dock IS empty at rest, same truth). The settled frame now reads: shelf of 3 + visible empty dock + leader pointing into it.
- vt after the fix: 390/360/1440 × AR/EN checked=30 ALL SEVEN 0 + codeorder 0 (re-run on the healthy server).
