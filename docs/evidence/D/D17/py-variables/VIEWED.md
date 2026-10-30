# VIEWED — py-variables §8 teaching-text pass (D17-py, w1) — RE-SHOT after the
# value-carrier wording fix (the s2/s4 chip standard, Director 06:25)

All 40 PNGs in this folder were opened before push: the 20 × 390 (10 fulls +
10 narration crops) by w1 personally (Read tool, full image); the 20 × 1440
(10 fulls + 10 crops) by a review sub-agent per the Director's instruction,
with a per-frame verdict list (all OK) returned and spot-checked against w1's
390 reads.
Shot flow: scripts/d17-shots.mjs (DW_COURSE=python DW_CONCEPT=py-variables),
pinned ?step=N deep links, player paused, 6.5 s settle, terms accepted once.
20 fulls (5 steps × ar/en × 390×844 / 1440×900) + 20 narration-card crops.
390 framing anchors the card below the sticky header (L21 law).

## What changed in this pass

s2 + s4 narrations re-worded (AR first, EN mirror) to the value-carrier
standard: the digits belong to the TRAVELING chip, never to row/table content
— the old s2 "فيظهر صفه… جدول المتغيرات" / "its row appears fresh and green…
in the variables table" and s4 "صفان جديدان في الجدول" / "two fresh table
rows" described the DESKTOP-ONLY variables table the phone never renders.
New s2: a glowing chip carrying the value 5 departs from its spot on the code
line (the line keeps its text) and settles inside box x — border flashes
green, check stamps — then the "DeepWire" chip follows four tenths of a
second later. New s4 ending: the ONE object 100 carries both tags a and b —
two names pointing at one object, not two objects. Digits unchanged and
digit-exact with both stages; the §8 law (teaching-text.test.mjs) enforces
the no-row/table ban for this concept and is green.

## Verdict

CLEAN. Every number in the narrations is digit-exact with the stage, re-checked
frame by frame: s1 box counts 2→3→4→5 settles 5 · s2 code `x = 5 · name = "DeepWire"`
chips 5 / "DeepWire" land in boxes x / name · s3 `x = 5 → x = 7` old 5 forgotten ·
s4 `a = 100 · b = a` ONE object 100, tags a/b · s5 sandbox x=3/y=100 console
`x + y → 103`, steppers −1/+1 (x) −5/+5 (y). Quiz arithmetic: 100+5=105, 3+105=108.

## Per-frame lines (the crop proves the narration card)

- s1 ar 390 — clean. الفكرة (الوسم x فوق الصندوق) / مثال بالأرقام (2 ثم 3 ثم 4 ثم 5 ويستقر على 5) / في الواقع (snake_case، PEP 8، user_name بدل data2) legible; all Latin tokens isolated and attached correctly.
- s1 en 390 — clean; crop verifies the full text (counts up 2, then 3, then 4, then 5; snake_case, PEP 8, user_name, data2).
- s1 ar 1440 — clean; stage shows the named box x with the settled 5 + note «الاسم على الملصق»; card title + الفكرة visible, rest below the fold (the documented 1440 lane pattern, honest note below).
- s1 en 1440 — clean; "A box with a name" card + stage box x:5.
- s2 ar 390 — clean. Crop verifies the NEW chip wording: تنطلق رقاقةٌ تحمل القيمة 5 … نص السطر يبقى مكانه والرقاقة هي التي تسافر … ويُختم الصح فوقه … تسافر رقاقة "DeepWire" … — NO جدول, NO صف anywhere in the frame. خطأ شائع (x = x + 1 ليست معادلة متناقضة) و في الواقع («x يستلم 5» لا «x يساوي 5») intact; bidi clean incl. x = 5 and "DeepWire" inline.
- s2 en 390 — clean. Crop verifies the new text end-to-end: "a chip carrying the value 5 departs from its spot on the code line toward box x — the line keeps its text; the chip is what travels … four tenths of a second later the "DeepWire" chip travels the same way into box name" — NO "row", NO "table". Common mistake + "x gets 5", not "x equals 5" intact.
- s2 ar 1440 — clean; stage: code `x = 5 · name = "DeepWire"`, boxes 5 / "DeepWire"; visible narration line carries the new wording (full sentence attested by the 390 crop; 1440 folds the card — honest note below).
- s2 en 1440 — clean; same stage in EN; no "row"/"table" in the visible line.
- s3 ar 390 — clean. Crop verifies من ⁦x = 5⁩ إلى ⁦x = 7⁩, خطأ شائع (لا جمع يحدث — 12 هي الوهم), في الواقع (المُنقّح سطرًا سطرًا). The (5 مع 7) parenthetical reads in correct RTL order.
- s3 en 390 — clean; crop verifies "moves from x = 5 to x = 7", "x becomes 12 (5 plus 7)" as the wrong belief, debugger real-life line.
- s3 ar 1440 — clean; stage: `x = 5 → x = 7` row (5 dimmed), box stamps 7, note «ماذا حدث للقيمة القديمة؟ … (5) تُنسى وتذهب» — exact.
- s3 en 1440 — clean; "What happened to the old value? … (5) is forgotten and discarded."
- s4 ar 390 — clean. Crop verifies the NEW ending: فيصير الكائن الواحد 100 يحمل الوسمين ⁦a⁩ و⁦b⁩ معًا: اسمان يشيران إلى كائنٍ واحد، لا كائنين — NO صفان, NO الجدول. خطأ شائع (لا يُنسخ شيء: كائن واحد 100 عليه ملصقان) و في الواقع (list.copy() أو التقطيع) intact.
- s4 en 390 — clean. Crop verifies "the one object 100 ends up carrying both tags a and b: two names pointing at one object, not two objects" — NO "table rows".
- s4 ar 1440 — clean; stage: panel `a = 100 · b = a`, tags a/b, ONE object card 100 «الكائن 100» — the narration's one-object truth visible on stage; new idea-line wording confirmed in the crop.
- s4 en 1440 — clean; "the object 100" caption — exact; visible card line carries the new wording.
- s5 ar 390 — clean (the highest bidi risk: renders perfect). Crop verifies زر ⁦+5⁩ الخاص بـ⁦y⁩, choices أ) 105 ب) 108 ج) 103, الجواب: ب — y صارت 105 بعد أن كانت 100 و x ما زال 3 … المجموع الجديد: 108.
- s5 en 390 — clean; crop verifies "Press the +5 button under y once", a) 105 b) 108 c) 103, "Answer: b — y becomes 105 (from 100), x stays 3 … new sum: 108."
- s5 ar 1440 — clean; stage: sandbox x=3 (−/+) y=100 (−5/+5), console «المخرجات الحية» x + y → 103 — the very numbers the quiz moves.
- s5 en 1440 — clean; "Live output x + y → 103" — exact.

## Honest notes

- The 1440×900 frames fold the narration card below the fold (title + first
  line visible only) — the previously-accepted lane pattern. The FULL new s2/s4
  sentences are attested by the 390 crops (the phone card fits the frame); the
  1440 review sub-agent confirmed the visible portions + stage digits and
  reported zero row/table tokens in any visible line.
- s1–s3, s5 narration texts are unchanged from the accepted 48caae3b pass; the
  re-shoot re-verifies them because the same d17-shots flow re-captured all 20
  fulls + 20 crops.
- The stage scene geometry is unchanged in drawing terms: the mobile file was
  split (steps → py-variables-scene-mobile-steps.tsx, ORDERS 06:15 headroom);
  the phone law scans the union and stays green; the 390 fulls here ARE the
  post-split render proof.
