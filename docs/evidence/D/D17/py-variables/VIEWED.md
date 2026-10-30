# VIEWED — py-variables §8 teaching-text pass (D17-py, w1)

All 40 PNGs in this folder were opened by w1 (Read tool, full image) before push.
Shot flow: scripts/d17-shots.mjs (DW_MODULE=python DW_CONCEPT=py-variables), pinned
?step=N deep links, player paused, 6.5 s settle, terms accepted once. 20 fulls
(5 steps × ar/en × 390×844 / 1440×900) + 20 narration-card crops. 390 framing
anchors the card below the sticky header (L21 law).

## Verdict

CLEAN. Every number in the new narrations is digit-exact with the stage, re-checked
frame by frame: s1 box counts 2→3→4→5 settles 5 · s2 code `x = 5 · name = "DeepWire"`
table x=5/name="DeepWire" · s3 `x = 5 → x = 7` old 5 forgotten · s4 `a = 100 · b = a`
table a=100/b=100 ONE object 100 · s5 sandbox x=3/y=100 console `x + y → 103`,
steppers −1/+1 (x) −5/+5 (y). Quiz arithmetic: 100+5=105, 3+105=108.

## Per-frame lines (the crop proves the narration card)

- s1 ar 390 — clean. الفكرة (الوسم x فوق الصندوق) / مثال بالأرقام (2 ثم 3 ثم 4 ثم 5 ويستقر على 5) / في الواقع (snake_case، PEP 8، user_name بدل data2) legible; title «صندوق يحمل اسمًا» visible; all Latin tokens isolated and attached correctly.
- s1 en 390 — clean; crop verifies the full text (counts up 2, then 3, then 4, then 5; snake_case, PEP 8, user_name, data2).
- s1 ar 1440 — clean; stage shows the named box x with the settled 5 + note «الاسم على الملصق»; card starts below the fold (known lane pattern).
- s1 en 1440 — clean; "A box with a name" card + stage box x:5.
- s2 ar 390 — clean. Crop verifies السطر ⁦x = 5⁩ / ⁦name = "DeepWire"⁩, خطأ شائع (x = x + 1 ليست معادلة متناقضة), في الواقع («x يستلم 5» لا «x يساوي 5»). The = sign sits correctly between علامة and هنا.
- s2 en 390 — clean; crop verifies "In the line x = 5 … name = \"DeepWire\"", the x = x + 1 mistake, "x gets 5", not "x equals 5".
- s2 ar 1440 — clean; stage: code `x = 5 · name = "DeepWire"`, boxes 5 / "DeepWire", table x=5 (fresh green) — digit-exact with the narration.
- s2 en 1440 — clean; same stage in EN, variables table fresh marker on x.
- s3 ar 390 — clean. Crop verifies من ⁦x = 5⁩ إلى ⁦x = 7⁩, خطأ شائع (لا جمع يحدث — 12 هي الوهم), في الواقع (المُنقّح سطرًا سطرًا). The (5 مع 7) parenthetical reads in correct RTL order.
- s3 en 390 — clean; crop verifies "moves from x = 5 to x = 7", "x becomes 12 (5 plus 7)" as the wrong belief, debugger real-life line.
- s3 ar 1440 — clean; stage: `x = 5 → x = 7` row (5 dimmed), box stamps 7, note «ماذا حدث للقيمة القديمة؟ … (5) تُنسى وتذهب» — exact.
- s3 en 1440 — clean; "What happened to the old value? … (5) is forgotten and discarded."
- s4 ar 390 — clean. Crop verifies ⁦a = 100⁩ / ⁦b = a⁩, صفان يعرضان 100 و100 لكن الكائن واحد, خطأ شائع (لا يُنسخ شيء), في الواقع (list.copy() أو التقطيع).
- s4 en 390 — clean; crop verifies "one object 100 carries two tags", list.copy() line.
- s4 ar 1440 — clean; stage: panel `a = 100 · b = a`, tags a/b, ONE object card 100 «الكائن 100», table a=100/b=100 (b fresh) — exact.
- s4 en 1440 — clean; "the object 100" caption — exact.
- s5 ar 390 — clean (the highest bidi risk: renders perfect). Crop verifies زر ⁦+5⁩ الخاص بـ⁦y⁩, choices أ) 105 ب) 108 ج) 103, الجواب: ب — y صارت 105 بعد أن كانت 100 و x ما زال 3 … المجموع الجديد: 108.
- s5 en 390 — clean; crop verifies "Press the +5 button under y once", a) 105 b) 108 c) 103, "Answer: b — y becomes 105 (from 100), x stays 3 … new sum: 108."
- s5 ar 1440 — clean; stage: sandbox x=3 (−/+) y=100 (−5/+5), console «المخرجات الحية» x + y → 103 — the very numbers the quiz moves.
- s5 en 1440 — clean; "Live output x + y → 103" — exact.

## Honest notes

1. **Number provenance:** every number re-verified from the scene modules this
   session — counts ["2","3","4","5"] in StepBox; `x = 5 · name = "DeepWire"` in
   StepAssign; `x = 5 → x = 7` in StepReassign; `a = 100 · b = a` + table rows in
   StepBind; val=3/other=100 + `x + y → {val+other}` in StepTry. The stage renders
   the same values digit-for-digit in both languages.
2. **1440 fold:** the narration card extends below the 1440 fold in every 1440 shot
   (known lane pattern, accepted on rb-ros); the 390 fulls + crops carry the
   complete text proof.
3. **s4 b-tag adjacency:** at the pinned bind state the cyan b tag chip sits
   immediately left of the variables table border — no text covered, no overlap
   gate touched (scene-overlap green on dev); noted for honesty.
4. **Old narration defects fixed by this pass:** old s5 EN claimed "click the
   stepper buttons" only; old s3 said the old value "fades and is forgotten" while
   the stage note says the same — kept consistent; no narration-vs-stage mismatches
   found in this concept (unlike py-conditions s5, fixed in its own commit).
5. **A11y debt landed in this commit (w7's prescribed diff, msgs/20261030T0040Z):**
   the ±1/±5 steppers in py-variables-scene{,-mobile}.tsx gained role="button",
   aria-label, tabIndex and Enter/Space (zero geometry/text change);
   a11y-scene-keyboard DEBT rows deleted, ratchet 2 → 0.
