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

## Notes

- The first s2 shots exposed a real collision (the `=` at x=288 sat under the
  ~80 u-wide `"DeepWire"` token at x=330) — caught by VIEWING, fixed at the
  source (respaced row 75/105/135/163/197/250/308), re-shot, re-viewed.
- The pageerror SyntaxError seen in probes exists on EVERY page of dev
  (home, ports, py-variables) — the known P0/P0-b class, lead's lane
  (ORDERS 18:30), NOT introduced by this commit.
