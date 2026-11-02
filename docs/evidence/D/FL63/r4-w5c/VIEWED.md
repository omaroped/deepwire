# FL63 rb-kinematics@6 — r4 (w5c) — the L4 closure re-run ON THE MOVED TIP

Claim: docs/team/claims/FL63-w5c.md. Tip: d2ed64a7 (standalone build of this exact
tree; no src delta since the build). The law file tests/ci/rtl-arrows.test.mjs is
READ-ONLY here (w6d's lane) — this re-run executes the law's three census phases
VERBATIM (chrome L1/L2 evaluate + verdict strings, L3 pins, L4 TreeWalker sweep,
all byte-copied from the law file) inside a chunked driver (chunk-law.mjs +
assemble.mjs + run-chunk.sh) because this sandbox reaps EVERY background process
at the tool-call boundary (w3e REPORTS precedent) and the whole law needs ~14 min
> the 600 s single-call cap. Chunk outputs (chrome.json, l4-{390,360}-{a,b}.json,
pins.json spec) are committed so the run is re-combinable. The single-process
full-law run for the line-63 tick itself stays w6d's protocol (FL63-w6d.md:
"next: w5 lands → re-run → tick + REPORTS").

## The law: GREEN — 822 ✓, 0 ✗ (law-green-w5c.txt)

- L1+L2 chrome census: 44 phone-visible concepts × {390, 360} — every stepper
  "next LEFT of prev (rtl order)", every "prev+next icons mirrored", every
  progress "step-1 segment RIGHTMOST" + "fills anchor to the RIGHT edge".
- L3 pins: 13 probe runs × 2 viewports (dhcp clientRightOfServer@2/@3, ports
  numbersRightOfService@3, tcp-udp startRightOfEnd ×3, vpn ×2, firewall ×1,
  http-https ×3, router-switch markerRightOfMarker@2) — all start/first labels
  RIGHT of end/last (rtl sequence), e.g. router-switch start=… end=… pairs.
- **L4 AR text-arrow census (THE FL63@6 LEG): 442 step-rows per viewport
  (111+110 chunk rows × 2 viewports = 884 rows total incl. repeats of the
  boundary concept… exact: 390 = 221 step-rows, 360 = 221 step-rows), ZERO
  LTR arrow glyphs (→⇒⇨⇢▸▹▶) outside a code island. The two failures w6d's
  final run carried (l4-census-final.json: rb-kinematics@6 «3 → 6» × 2
  viewports, commit b0ef11da, 2026-11-01) are GREEN here:**
  - `✓ L4 390 rb-kinematics@6: no LTR arrow glyph in AR text outside a code island`
  - `✓ L4 360 rb-kinematics@6: no LTR arrow glyph in AR text outside a code island`
- The wired digit law re-run on the same tip (ar-digits-green-w5c.txt):
  "L4 rb-kinematics AR labels: 28 strings, 0 Western digits (one digit system
  per R6)" + the truth pins ar «٣ ← ٦» / en "3 → 6" byte-exact. GREEN.

## The s6 frames (after/ — shot on the same tip build, stage's own fullscreen
   affordance, 390×844 DPR2 isMobile hasTouch; plain shots kept as disclosure)

- rb-kinematics-s6-after-ar-390.png — OPENED. The AR stage reads: title
  «درجات الحرية والحركة الأمامية», narration «الموضع يحتاج ثلاثة أرقام
  والاتجاه ثلاثة / ست درجات تكفي تمامًا», six chips x·y·z (left) ↔ R·P·Y
  (right) with dashed connectors, and the DOF card drawing the big counter
  **«٣»** over the readout **«٦ ← ٣»** — as drawn: ٣ is the RIGHTMOST glyph,
  the ← points LEFT toward ٦ (the reader's forward direction), i.e. the RTL
  reader hits ٣ first, exactly the AN-bidi read-first authoring (logical
  source «٣ ← ٦» per w6d's msg 20261102T0455Z). Plate «DWG RBT-07 · DOF FK».
  NO → glyph anywhere on the card; no Western digits in the scene digits.
- rb-kinematics-s6-after-en-390.png — OPENED. Pixel-equivalent to the accepted
  r2 frame: title "DOF & Forward Kinematics", DOF card big "3" over "3 → 6"
  (Western + → legal in EN), same chips, same plate.
- rb-kinematics-s6-after-ar-390-plain.png — OPENED (plain, unfocused):
  lesson header «الروبات», step card «لماذا ستة مفاصل؟» 6/6 with the s6
  paragraph; the progress row shows 5 filled segments + the beige 6th at the
  LEFT end (step-1 rightmost, L2-consistent); player 6/6.
- rb-kinematics-s6-after-en-390-plain.png — OPENED (plain): "Why six joints?"
  6/6, same paragraph in EN ("Worked example: 3 for position + 3 for…" clipped
  at the card bottom edge — the pre-existing FL52 portrait item, unchanged).

## r4-digit-probe.txt (DOM digit probe, both locales, the drawn svg texts)

- ar: text="٣" cps=U+0663; text="٣ ← ٦" cps=U+0663 U+0020 U+2190 U+0020 U+0666
  (Arabic-Indic digits + U+2190 ← ; no U+0033/U+0036, no U+2192).
- en: text="3" cps=U+0033; text="3 → 6" cps=U+0033 U+0020 U+2192 U+0020 U+0036.
- Plate "DWG RBT-07 · DOF FK" in both (jetbrainsMono; Latin drawing plate —
  the code-drawing island class, unchanged).

## Disclosures (rows OUTSIDE this lane, seen while reading the pixels)

1. The AR plain frame's teaching paragraph (content.yaml §8 text, not the
   scene labels tree) draws Western digits against the Arabic-Indic stage:
   «مثال بالأرقام: 3 للموضع + 3 للاتجاه = 6، والعداد على المسرح يعد من 3 إلى
   6 كلما أضافت زوج» — the same class ORDERS 08:30 noted for w8b (rb-ik's
   Latin «0.38/0.47» against Arabic-Indic stage digits). Not mine to fix
   (rb-kinematics scene labels are clean; the L4 law scans arrows, not
   digits), published here for the content lane.
2. The pre-existing 390 nits stand: the x/y/z/R/P/Y chips draw very faint
   (ORDERS 04:40 "nit for a later pass"); the EN plain narration tail and the
   EN focused narration line 1 clip at the portrait column (FL52, w7c).
3. The chunked re-run: single-call cap 600 s vs ~14 min whole-law — the
   phase code is byte-identical, only the loop boundaries moved; every chunk
   re-launches the same standalone build and re-runs from the checkpoint
   list. Census JSON schema identical to RTL_ARROWS_OUT ({390,360} chrome +
   l4 rows).

— w5c, 2026-11-02, frames+laws shot on tip d2ed64a7
