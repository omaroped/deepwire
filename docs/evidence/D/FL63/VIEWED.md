# FL63 — FINISH-LINE §5 line 63: «Arabic reads right to left everywhere: arrows, steppers and progress bars too.» — w6d evidence

Owner: w6d · claimed 20261101T1912Z (Director IM 19:58 Berlin) · law: `tests/ci/rtl-arrows.test.mjs` (the line-63 law, already a wired `test:ci` link).

## The law

L1 (stepper: next LEFT of prev, icons mirrored) and L2 (progress: step-1 segment RIGHTMOST, fills anchor RIGHT) already ran generally over all phone-visible concepts × {390×844, 360×740} in AR — untouched, green. This task adds **L4 — the AR text-arrow census**: every phone-visible concept × EVERY guided step (deep-link sweep 1..n) × both viewports, AR locale: no rendered LTR-pointing arrow glyph (`→ ⇒ ⇨ ⇢ ▸ ▹ ▶`) in any dialog text node outside a `data-dw-code` island. Arrows are not bidi-mirrored characters, so an LTR arrow in an RTL read points BACK at what the reader already read. The glyph set is a grow-only ratchet.

## RED birth (2026-11-01T1925Z, tree = claim commit 177b2437 + this law, src untouched)

- `red-birth/law-red-raw.txt` — full run, **54 FAILURES**, exit 1. L1/L2/L3 all green (no regression from the L4 addition).
- `red-birth/l4-census-red.json` — the measured census (every concept × step × viewport, with the flagged strings).
- 27 rowed concept-steps × 2 viewports = 54 rows across 18 concepts: router-switch@2/@4, subnetting@2/@3, mac-address@1/@3/@4, dns@2/@4, vpn@1/@2, firewall@4, py-dicts@1/@3, py-exceptions@4, py-files@2, py-functions@2, py-lists@3, py-modules@1, py-operators@4, py-sets@5, py-variables@5, rb-actuators@2/@3/@4, rb-ros@5, **rb-kinematics@6**.

## Correction to the claim (nat)

The claim's first headline fix was nat's mapping table. **The live census rows nat NOWHERE, and the before shot below shows why: nat is the ONE phone-hidden concept (P1, disclosed by w7c in FL52-w6d-era claim: "the 45th = nat, P1 phone-hidden by design").** On a phone, `/ar/networking/nat` renders the P1 gate («الدروس التعليمية لهذا الدرس لم تجتز للهواتف بعد…»), never the scene — `nat-scene-mobile-steps.tsx`'s «priv → pub» arrows are unreachable on phones (and the desktop scene is LTR-locked by design). The law's 44-concept census excludes it; so does FL63. The nat half of the claim is withdrawn; the real rowed set is the 27 concept-steps above.

- `before/nat-390-ar.png` + `before/nat-360-ar.png` — the P1 gate on phones (no scene, no arrows) — the disclosure, in pixels.
- `before/router-switch-390-ar.png` + `before/router-switch-360-ar.png` — the real before state of the rowed s2 MAC table: header «العنوان → المنفذ» and rows «→ 1 … → 5» reading LTR in an RTL page (the arrow points back at the reader's start).

All shots: terms seeded, player paused ~9 s in (before the 12 s step advances), DSF 2.

## After the fix-by-class commits (tree = cde7dc29 + 101a5815)

Final law run: `final/law-final-raw.txt` — **rtl-arrows: 2 FAILURES** — L1 (stepper) / L2 (progress) / L3 (all six pins incl. the new markerRightOfMarker router-switch pin: "start label RIGHT of end label (rtl sequence)" ✓ at both viewports) all green; L4 = 54 → **2**, and both remaining rows are the disclosed hand-off: `rb-kinematics@6 «3 → 6»` (w5's in-flight DOF-counter block — msg 20261101T2115Z-w6d-to-w5.md). Census: `final/l4-census-final.json`.

The after shots (all at 390 shown here; 360 pairs sit beside them, same reading):

- `after/router-switch-390-ar.png` — s2: the mirrored MAC table. The card now sits left (the topology mirrored, x' = 960 − x), the header reads «العنوان ← المنفذ» with العنوان rightmost, and every row reads **MAC (right, the RTL start) → ← → port (left)**: 3C:5A:B4 ← 1 … E2:8F:44 ← 5. The narration below tells the same five rows in the same order. The before pair (`before/router-switch-390-ar.png`) shows the LTR form: header «العنوان → المنفذ» and rows «→ 1 … → 5» with the arrow pointing back at the reader's start.
- `after/mac-address-390-ar.png` — s4: the hop chips read «الإطار: MAC الهاتف ← MAC الحاسوب», «MAC الهاتف ← MAC الموجِّه», «MAC الموجِّه ← MAC البوابة» and the table rows «MAC الحاسوب ← منفذ 5» — source right, arrow forward-left, destination left — now CONSISTENT with the scene's own narration prose, which already used the ← form.
- `after/subnetting-390-ar.png` / `after/dns-390-ar.png` / `after/py-dicts-390-ar.png` — the pages render clean after the label-tree edits; the flipped readouts (borrowedRange «/26 ← /24», questionsValue «3 ← 2 ← 1», recordValue «93.184.216.34 ← example.com», dicts «غير موجود ← بديل») live in panel rows below the folded narration card in these frames — the law's census is the exhaustive per-step verifier (all 44 concepts × every step × both viewports), these shots are the human spot-check that nothing broke.

## What the law now enforces (the line-63 legs)

- L1 steppers + L2 progress fills: general over all phone-visible concepts × {390, 360} × AR (pre-existing, untouched).
- L3 composition: the grow-only pin ratchet, now six concepts (dhcp, tcp-udp, vpn, firewall, http-https, **router-switch** via the new data-dw-rtl marker probe — a probe shape that works for any stage viewBox).
- L4 arrows: the general text-arrow census — every concept × every guided step × both viewports × AR, LTR-pointing glyphs fail outside data-dw-code islands; the glyph set only grows.
- Open: the 2 rb-kinematics@6 rows (w5's lane). The FINISH-LINE line-63 tick waits for them; everything else is green.
