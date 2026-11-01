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

---

# DESKTOP FIX — the Director's 03:42 order (ORDERS 02:40 entry 1) — the s2 verdict check onto the verdict column at 1440 (w3b, 2026-11-01)

The DESKTOP disclosure above is CLOSED by this section. Law 9 appended to
tests/ci/firewall-scene.test.mjs (append-only — every earlier law byte-untouched):
the desktop s2 Check box (the shared gate's model, r = 11·size/18 + 1.5) must
not intersect ANY label of the s2 desktop frame — title, hint, the three
rule-row labels, noMatch, firstMatch, both chip labels — resolved against
firewall-labels.ts in BOTH locales, with the shared gate's measured text
metrics (ADV400/ADV700/ARADV verbatim from scene-overlap.test.mjs, per-script
shaping 0.85, half-height 0.62/0.68·size) and a zero-fallback honesty pin
(unmodeled chars must stay empty). Plus the mobile law 7b twins: the check
rides the verdict column right of the card and stays on the matched row's
line. Scale-invariant: intersections in the 960×540 authored units are the
same intersections at 1440.

## Red → green
- RED (law-desktop-red.txt, exit 1): exactly 2 firings — «firstMatch» in BOTH
  locales under the check box 628.1..651.9 × 256.1..279.9 (AR label box
  617.6..702.4 × 259.8..276.2; EN 598.3..721.7 × 260.6..275.4). Every other
  label clear; every character modeled. The Director's 1440 EN finding,
  re-derived from source.
- Fix (one site + its transformOrigin): `Check x 640→750` — the chip column
  (the x the packet443 chip already rides), y=268 unchanged (the matched
  row-2 line); the caption stays centred at 660; nothing else moves.
- GREEN (law-desktop-green.txt, exit 0, 94 ✓): check box 738.1..761.9 —
  16.4 u clear of the EN caption box, 35.7 u of the AR one. scene-overlap
  (the 57-pin mobile gate), firewall-loop, dns-scene, net-truth, scene-text
  all still PASS; the desktop ≤400-line budget holds (342).

## Frames (before / after, AR + EN, 1440×900 dsf-1, s2)
Before shot on the stashed pre-fix tree (check@640), after on the fix tree
(check@750), same local `next dev -p 3210` server, same shooter
(scripts/w3b-fw-dns-shots.mjs, ?step=2, transport pause, settle budget).
Every frame opened one by one at capture time (the Read tool).
- w3b-firewall-en-s2-desktop-before-1440.png: THE DEFECT — the ✓ stamped
  mid-word on «the first match decides» (over "fir|st"). Hint «rules are
  examined in order — the first match decides», rows, chip and narration
  «The rules list 2/5» all match firewall-labels.ts EN.
- w3b-firewall-en-s2-zoom-verdict-col-desktop-before-1440.png: zoom — the
  circle over "fir…match"; packet :443 chip + dashed drop unaffected.
- w3b-firewall-ar-s2-desktop-before-1440.png: same defect on
  «أول تطابق يحسم» — the ✓ over the caption's first word; narration
  «قائمة القواعد 2/5» matches.
- w3b-firewall-ar-s2-zoom-verdict-col-desktop-before-1440.png: zoom — the
  circle over «أول».
- w3b-firewall-en-s2-desktop-after-1440.png: the ✓ rides RIGHT of the
  caption, vertically on rule 2's line (the green ALLOW port 443 band);
  caption fully legible; every caption identical to before.
- w3b-firewall-en-s2-zoom-verdict-col-desktop-after-1440.png: zoom —
  «the first match decides  ✓», visible clearance.
- w3b-firewall-ar-s2-desktop-after-1440.png: the ✓ after the caption in
  reading order, on rule 2's line; «أول تطابق يحسم» fully legible.
- w3b-firewall-ar-s2-zoom-verdict-col-desktop-after-1440.png: zoom — clean
  caption + mark pair.
MD5s in MD5SUMS-desktop-before.txt / MD5SUMS-desktop-after.txt.

No caption changed before/after in either locale; the only moved glyph is
the verdict check (its scale transformOrigin follows it); the caption, rows,
card, chip, wires and hints are untouched.

---

# S4 DESKTOP FIX — the Director's ORDERS 04:20 item 4 — the threshold label clear of the Cross@546,428 (w3b, 2026-11-01)

w4's scene-overlap-desktop gate (red by order, ORDERS 04:20) fired on MY
lane: «OVERLAP firewall StepStateful [en]: L:stoppedAtThreshold intrudes
11.7×14.9u into Cross@546,428 — owner w3b». The fake-reply group authors
the cross at (546,428) size 16 and the label centred at (480,428) — the EN
string "stopped at the threshold" is 132.8 u wide (the gate's model,
re-derived by Law 10), so its box reached 546.4 into the cross box
(534.7..557.3). AR (92.2 u) cleared it — EN-only finding.

**Fix (one attr)**: the label moves LEFT, x 480→452 (anchor stays middle —
the only direction-safe anchor for the AR string). **Law 10 appended** to
tests/ci/firewall-scene.test.mjs (append-only, self-contained): the s4
threshold label box vs the cross box, BOTH locales, the shared gate's
models. RED (law-s4-desktop-red.txt, exit 1: exactly the EN firing, the
gate's 11.7×14.9 re-derived) → GREEN (law-s4-desktop-green.txt, exit 0:
EN 16.3 u clear, AR 8.6 u… wait, AR box 433.9..526.1 vs cross 534.7 — 8.6
u clear). The desktop gate's OVERLAP count drops 10 → 9 (all three w3b
findings cleared; the remaining 9 are w4's http-https ×2 + tls ×1, w2b's
subnetting ×1, and w4's five selftest calibration pins authored against
the PRE-fix tree — his file, see REPORTS).

**Frames (before / after, AR + EN, 1440×900 dsf-1, ?step=4)** — every
frame opened; MD5s in MD5SUMS-s4desk.txt:
- w3b-firewall-en-s4-s4desk-before-1440.png + -zoom-threshold-…: THE
  DEFECT — «stopped at the thresho⊗» — the label's tail runs into the
  cross; captions verified (statelessHint above, request out, reply
  stopped, a fake reply, narration «The forgetful guard 3/5»).
- w3b-firewall-ar-s4-s4desk-before-1440.png + zoom: AR shows the label
  clear of the cross (the finding is EN-only) — the before AR frame is
  the honest pair-mate.
- w3b-firewall-{ar,en}-s4-s4desk-after-1440.png + zooms: the label rides
  clear LEFT of the ⊗ in both locales (EN gap 16.3 u, AR 8.6 u); every
  caption identical pre/post; the cross, the amber fake-reply path, the
  chip and the green ledger row untouched.
