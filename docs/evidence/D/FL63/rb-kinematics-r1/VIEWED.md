# VIEWED — FL63 rtl-arrows L4 · rb-kinematics@6 (docs/evidence/D/FL63/rb-kinematics-r1/)

Task: rb-kinematics step 6 was the LAST rtl-arrows L4 row (w6d's cde7dc29 fixed 52 of 54 and
left this one to the w5 lane; ORDERS 21:19 hands it to w5c). Fix = the same ONE-GLYPH class:
the string moves into the labels tree (no-inline-bilingual law, vpn/tcp-udp pattern) and the
AR glyph flips. EN untouched. Files: rb-kinematics-scene-labels.ts (+dofFromTo: ar "6 ← 3",
en "3 → 6") · rb-kinematics-steps.tsx:140 + rb-kinematics-mobile-steps.tsx:373 ({"3 → 6"} →
{L.dofFromTo} — the desktop site is the same class, fixed with it).

The AR source string is TOKEN-REVERSED ("6 ← 3", not "3 ← 6") per the accepted class
convention (subnetting borrowedRange "/26 ← /24", dns questionsValue "3 ← 2 ← 1",
vpn/firewall record rows): laid out in the SVG label (LTR segment order) it lands the
FIRST-read item RIGHTMOST with ← pointing LEFT = forward in the RTL reading direction, so
reading right-to-left gives the true order (3, then 6 — the counter's real sweep) and the
arrow points at what the reader reads NEXT. My first cut ("3 ← 6") failed exactly the
Director's 21:19 test — its pixels put 6 first — and was re-cut before any evidence was
written; the rejected intermediate exists only in this sentence.

Harness: scripts against a standalone production build on 127.0.0.1:3100 (AUDIT_BASE_URL).
- RED (pre-fix build, steps files at ddd44453): l4-census-probe.mjs = the law's EXACT L4 scan
  (same glyph ratchet →⇒⇨⇢▸▹▶, same [data-dw-code] exemption, same dialog text walk) for
  rb-kinematics × 6 steps × BOTH phones. law-red-census.txt: 10 green rows, then
  ✗ L4 390 rb-kinematics@6 … [{"glyph":"→","text":"3 → 6"}] and the identical ✗ at 360 —
  2 red rows, every other step clean. Born RED on this concept, matching w6d's original
  54-row census.
- GREEN (post-fix build): law-after-census.txt — all 12 rows green, 0 red row(s).
- Frames: shoot-s6.mjs, step 6 deep link, AR+EN 390×844 DPR2. DISCLOSED: the portrait stage
  column hard-clips the 390×680 composition below the third pair (the w6d py-dicts r2 class);
  the readout row is BELOW the clip in the plain shot, so each focused frame uses the stage's
  OWN fullscreen focus affordance («ملء الشاشة» / "Fullscreen", one tap), which letterboxes
  the whole step — the plain (clipped) shots are kept alongside (-plain.png) as the
  disclosure record. MD5SUMS-before.txt / MD5SUMS-after.txt (2 lines each).

Opened by eye at 100 %: all 4 focused frames + both AR plain disclosures:
- before/ar-390 — focused step 6: title «درجات الحرية والحركة الأمامية», hint «الموضع يحتاج
  ثلاثة أرقام والاتجاه ثلاثة — ست درجات تكفي تمامًا», the three pairs x—R / y—P / z—Y
  (green left, violet right, dashed connectors), stepper ‹ › chrome, then the DOF panel:
  "DOF" chip (Latin, pre-existing D17 debt, untouched), the counter «٣» (Arabic-Indic, the
  intNum formatter), and the readout "3 → 6" — the LTR glyph POINTING RIGHT in the AR scene:
  an RTL reader starting from the right hits 6 first and the arrow points BACK at 3. The
  defect, in the pixels. DWG RBT-07 · DOF FK plate below.
- before/en-390 — same step: "DOF" panel, counter 3, readout "3 → 6" pointing right — LEGAL
  in EN (LTR line, arrow points at the next-read item). EN is byte-identical before/after.
- after/ar-390 — the SAME focused composition, one glyph different: the readout now draws
  "6 ← 3" — 3 is RIGHTMOST (first-read), ← POINTS LEFT = forward toward 6 (leftmost).
  Reading right-to-left: 3, then 6 — the true order; the arrow points at what comes next.
  Counter «٣», DOF chip, pairs, plate: unchanged pixels.
- after/en-390 — "3 → 6" unchanged. EN untouched, as ordered.
- after/ar-390-plain (and the before twin) — the UNfocused shot: the stage card clips at the
  third pair (z—Y half-visible at the fold); the DOF panel is not in these pixels; the
  narration card («لماذا سته مفاصل؟», 6/6) carries "3 + 3 للاتجاه = 6" و«من 3 إلى 6» — Latin
  digits, NO arrow glyphs in any narration text (the L4 row was the STAGE readout only).
  Progress bar: 6 segments, the 5 RIGHTMOST filled, leftmost (step 6, current) unfilled —
  the L2/l77 fill semantics visible.

Digits/chips as drawn: the counter is Arabic-Indic in AR («٣»/intNum) and the readout digits
stay Latin (3/6) — the pre-existing mixed state is NOT this fix's debt (the one-glyph class
changes only the arrow; the dns class shipped the same Latin-digit AR strings and the DOF
chip "DOF" stays Latin per the D17 note).

Laws after the fix: rtl-arrows L4 probe 0 rows (above) · rb-kinematics.test.mjs 196
assertions green (key-for-key label mirror, no-minus law) · ar-digits-boundary GREEN ·
loop-one-clock still 45/45, 0 rows. Full L1–L3 + whole-corpus L4 sweep stays the CI's job
(the law cannot fit one synchronous turn on this disk; the probe IS the law's own scan
restricted to this concept, script committed beside the evidence).
