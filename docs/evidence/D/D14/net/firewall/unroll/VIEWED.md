# firewall — UNROLL FIX: w4 finding 2 (msgs/20261101T0310Z) — the s2 verdict check off the rules row band (w3b, 2026-11-01)

Every PNG below was opened one by one at capture time (the Read tool), not
taken on faith. MD5s in MD5SUMS-before.txt / MD5SUMS-after.txt. Captured on
a local `next dev -p 3210` server of the working tree (before = dev d288ad1b
scene + only the test-file law added; after = the fix commit's tree), via
scripts/w3b-fw-dns-shots.mjs (deep-links ?step=2, transport pause, settle
budget — the w2-fl1-shots capture contract, lang fixed into the filename
after the first run's overwrite bug was caught by reading the frames).

## The finding and the fix
w4's unroll resolves the rules.map sites in MStepRules and fires ONE
glyph-on-container finding: the green first-match check «Check@600,290»
(38 u → 49.4×49.4 u box with the gate's r = 11·size/18 + 1.5 model) sat ON
the rule-2 row band `rect@84,258 552×64`. Fix: the check moves to (690,290)
— the verdict column right of the rules card, on the matched row's line.
The row's own green fill + stroke carry the verdict on the band (w4's note:
"the row already carries its meaning if the Check rides the row's edge
clear of the band"); the 24 u band→card gap (636..660) cannot carry the
49.4 u box at any readable size, and x=680 would cross the card edge by
4.7 u — 690 clears card and bands by ≥ 5.3 u. Pinned by Law 7b in
tests/ci/firewall-scene.test.mjs (band-disjointness for all three rows +
matched-row alignment + verdict-column seat; RED on the old geometry —
law-red.txt, exit 1 — GREEN after — law-green.txt, exit 0).

## Frames (before / after, AR + EN, 390×844 dsf-2 and 1440×900 dsf-1, s2)
- w3b-firewall-ar-s2-before-390.png: AR phone frame. Captions verified
  against firewall-labels.ts AR: «حزمة :443» chip, «1 · DENY port 23»,
  «2 · ALLOW port 443» (green band), «3 · رفض كل الباقي», «لا تطابق»,
  «أول تطابق يحسم», «تمر», hint «القواعد تُفحص بالترتيب — وأول تطابق يحسم»,
  narration «قائمة القواعد». THE DEFECT VISIBLE: the ✓ rides the rule-2
  band's right end, inside the band.
- w3b-firewall-ar-s2-zoom-rules-band-before-390.png: stage-coord zoom of
  the card + verdicts — the ✓ sits inside the band, on the band fill.
- w3b-firewall-en-s2-before-390.png: EN mirror, same captions EN
  (packet :443 / no match / the first match decides / passes), same defect.
  (The BETA pill + tutor FAB over the narration card are the known
  dock-clearance debt, ORDERS 00:40 — w7's lane, untouched.)
- w3b-firewall-en-s2-zoom-rules-band-before-390.png: EN zoom, ✓ on band.
- w3b-firewall-ar-s2-after-390.png: the ✓ now sits in the verdict column
  right of the card, vertically on the rule-2 line, clear of band and card;
  every caption identical to before.
- w3b-firewall-ar-s2-zoom-rules-band-after-390.png: zoom — band clean, ✓
  outside with visible clearance; the green pass wire starts below-left,
  no touch.
- w3b-firewall-en-s2-after-390.png / -zoom-…-after-390.png: EN mirror of
  the same, clean.
- w3b-firewall-{ar,en}-s2-before-1440.png + -zoom-…-before-1440.png:
  DESKTOP composition (the finding is mobile-only; the gate scans the
  *-scene-mobile-steps files). Captions verified (rules list, no match,
  first match decides, passes). BEFORE-note: the desktop s2 check at
  (640,268) touches the firstMatch label centred at (660,268) — see the
  disclosure below; static, both langs.
- w3b-firewall-{ar,en}-s2-after-1440.png + -zoom-…-after-1440.png: byte-same
  desktop composition as before (my change is in the mobile steps file only)
  — the pairs prove zero desktop impact.

## DISCLOSED (adjacent desktop defect, NOT w4's finding, NOT fixed here)
The desktop s2 `Check x={640} y={268} size={17}` statically overlaps the
firstMatch label (Lbl centred at 660,268) in AR and EN — the EN 1440 zoom
shows the circle covering "fir|st" of "the first match decides". The
scene-overlap gate does not scan desktop compositions and w4's list is
mobile-only, so no instrument sees it. Left untouched (accepted frame, no
pin, out of this task's scope); reported in REPORTS 2026-11-01T0410Z — fix
on order (the file is in my lane).

No collisions remain in the mobile s2; every rendered caption matches its
label key in both languages on every frame; the fix changes one glyph seat
and nothing else.
