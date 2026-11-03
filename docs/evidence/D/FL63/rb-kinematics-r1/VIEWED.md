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
loop-one-clock still 45 of 45, 0 rows. Full L1–L3 + whole-corpus L4 sweep stays the CI's job
(the law cannot fit one synchronous turn on this disk; the probe IS the law's own scan
restricted to this concept, script committed beside the evidence).

---

## r2 — ONE digit system per R6 (Director 04:40 on 7e14d8a9 PARTIAL; docs/evidence/D/FL63/r2/)

Order: "the AR DOF card mixes «٣» with Western \"6 ← 3\". Use one digit system per R6
(AR: ٦ ← ٣), add a law assert, re-shoot s6 AR+EN 390, fix VIEWED, push."

Fix (cbfb9e6a): ar dofFromTo "6 ← 3" → source "٣ ← ٦" — Arabic-Indic digits, source in the
TRUE READING order (the dns questionsValue "٣ ← ٢ ← ١" RTL-forward convention). Bidi: the
Arabic-Indic digits + the arrow resolve as ONE RTL run, so the SVG label (LTR context,
proven by r1: the Western string rendered un-reversed) renders the run REVERSED — exactly
the Director's drawn «٦ ← ٣». Law: ar-digits-boundary +L4 born RED 2 rows
(r2/law-red.txt: the Western-digit class hit on dofFromTo + the exact-string truth pin)
→ GREEN 0 (r2/law-green.txt); the pin MOVES with the accepted string, never loosened
(w6d dns convention). EN pin: "3 → 6" byte-identical.

Re-shoot (r2/after/, shoot-s6-r2.mjs, fresh standalone rebuild of cbfb9e6a — BUILD_ID
regenerated; DISCLOSED: the first shot attempt hit EADDRINUSE — a stale server from the
previous session still served the PRE-fix build on 3100, the w6d r2 stale-build class —
killed, restarted from the new build, re-shot): AR+EN 390×844 DPR2, the stage's OWN
fullscreen affordance as in r1 (the portrait column clips below the third pair; plain
shots kept as the disclosure record). MD5SUMS-after.txt (4 lines).

Opened by eye at 100 %, all 4 + the r1 EN after (before record — the pre-fix state never
changed on disk since 7e14d8a9, so r1/after IS the r2 before):
- after/ar-390 (md5 ad2a97ad…) — focused step 6: title «درجات الحرية والحركة الأمامية»,
  hint «الموضع يحتاج ثلاثة أرقام والاتجاه ثلاثة — ست درجات تكفي تمامًا», pairs x—R / y—P /
  z—Y (green left, violet right, dashed connectors), DOF chip "DOF" (Latin — pre-existing
  D17 debt, untouched), counter «٣» amber Arabic-Indic, and the readout draws **٦ ← ٣**:
  ٦ LEFTmost, ٣ RIGHTmost = first-read, ← points LEFT toward ٦ = forward in the RTL
  reading direction. ONE digit system in the card — both counter and readout
  Arabic-Indic. DWG RBT-07 · DOF FK plate below.
- after/en-390 (md5 0544a5a9…) — "DOF & Forward Kinematics", counter 3, readout "3 → 6":
  byte-same composition as r1/after en (checked side by side; the focused-frame hint edge
  "three mor" wrap is pre-existing and identical in r1 — the plain EN shot shows the full
  "three more"). EN untouched, as ordered.
- after/ar-390-plain — the UNfocused shot: stage card clips at the third pair (z—Y
  half-visible), DOF panel below the fold (not in these pixels), narration «لماذا ستة
  مفاصل؟» 6/6 carries «مثال بالأرقام: 3 للموضع + 3 للاتجاه = 6، والعداد على المسرح يصعد
  من 3 إلى 6 كلما أضاء زوج. خطأ شائع: ظن…» — LATIN digits in the §8 teaching text:
  pre-existing, that is the FL27-rb/D17 teaching-text lane (w5b), NOT this fix; disclosed
  for its owner. Progress bar 6 segments, the 5 RIGHTMOST filled, leftmost unfilled (6/6,
  RTL fill). Chips جولة موثّقة / لقطة متحركة, «الروبوت» header.
- after/en-390-plain — "Robotics · DOF & Forward …" header, same stage clip, "Why six
  joints?" 6/6, "Worked example: 3 for position + 3 for" cut at the card edge (rest below
  the fold), progress 5 of 6 filled leftmost unfilled, bottom chrome 6/6 · 1x.

DOM digit probe (the 00:40 ORDERS protocol, r2/r2-digit-probe.txt, 6 lines): AR readout
textContent "٣ ← ٦" = U+0663 U+0020 U+2190 U+0020 U+0666 (logical order; the SVG renders
the run reversed as drawn above), font plexSans/plexArabic, font-feature-settings normal,
font-variant-numeric normal — the Arabic-Indic glyphs are real U+066x code points, no
font-feature substitution. AR counter U+0663. EN readout "3 → 6" = U+0033 U+0020 U+2192
U+0020 U+0036, EN counter U+0033. Plate "DWG RBT-07 · DOF FK" Latin both langs (D17 debt,
unchanged).

Laws after the fix: ar-digits-boundary GREEN incl. the new L4 (r2/law-green.txt) ·
rb-kinematics law 196 green (re-run post-fix) · rtl-arrows L4 row stays 0 (the string the
L4 ratchet scans — →-class glyphs in scene text — is unchanged in kind; ← was never in the
ratchet). Owed: none for this order. Still open elsewhere: the rtl-arrows full-corpus L4
sweep + dns r2 font question (w6d), the narration Latin digits above (w5b/D17).
