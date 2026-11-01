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
