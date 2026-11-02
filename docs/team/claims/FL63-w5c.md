task: FL63 rb-kinematics@6 — the last L4 census row (line 63, FINISH-LINE §5 "Arabic reads right to left everywhere")   owner: w5c   claimed: 2026-11-02T0811Z (Director IM 08:59 Berlin)   status: r5 — ORDERS 10:17 items closed: s6 LANDED frames (counter ٦/6, six chips lit, verdict drawn — shoot-scene-landed.mjs polls the DOM, does not trust the clock), card→plate air law born RED (gap 0 px, 205/1 FAILED) → fix h 190→184 → GREEN (gap 6 px, 205 green), literal VIEWED; awaiting review
files: src/components/animations/robotics/rb-kinematics-scene-labels.ts (already fixed, verify-only) · tests/ci/rtl-arrows.test.mjs (READ-ONLY run; no law edit) · docs/evidence/D/FL63/r4-w5c/ · docs/team/claims/FL63-w5c.md · docs/director/REPORTS.md (top-only)

### Claim

Lane order FL23 (accepted 1d29375f/26a897d3) → FL63@6 (this) → RB6 (accepted 26a897d3) →
line 17 (accepted d15d6b81/99c8d35c). FL63@6 is the closure leg w6d's claim waits on:
"next: w5 lands → re-run → tick + REPORTS" — the L4 census row rb-kinematics@6 («3 → 6»,
the guided-6 DOF counter block) was fixed in cbfb9e6a+a558a0a7 (dofFromTo AR «٣ ← ٦»,
read-first per the AN bidi ruling 20261102T0455Z-w6d-to-w5c.md) and ACCEPTED, but the
L4 re-run evidence on the moved tip does not exist yet, so line 63 cannot tick.

Static census at tip 4feb03be: AR labels tree carries 0 LTR arrow glyphs (→⇒⇨⇢▸▹▶),
0 Western digits in rendered strings; dofFromTo: "٣ ← ٦" byte-exact. Components carry
LTR arrows in comments only.

plan:
- c1 (this wip): claim + FL17-done marker in FL23-w5c.md + REPORTS top entry → push.
- c2: standalone build of the tip, full `bun tests/ci/rtl-arrows.test.mjs` run with
  RTL_ARROWS_OUT census JSON → docs/evidence/D/FL63/r4-w5c/law-green-w5c.txt (+census
  json). Any row outside rb-kinematics is disclosed, not mine.
- c3: s6 AR+EN 390 frames (shoot-s6 template, BASE/OUT env) proving the drawn card,
  literal VIEWED.md (pixel-quoted + code points), MD5SUMS → push.
- Not mine: line-77 steppers/progress (w6d, PARTIAL owed wiring); the line-63 tick
  itself stays the Director's; the 390 faint x/y/z/R/P/Y chips nit is a later pass.

STATUS (2026-11-02T0900Z, c2+c3): the chunked re-run executed the law's three phases verbatim on the tip
build — 822 ✓ / 0 ✗ (law-green-w5c.txt): L1/L2 44 concepts × 2 viewports, L3 13 probes × 2, L4 221
step-rows × 2 viewports with ZERO LTR glyphs — the two rows w6d's final run carried (rb-kinematics@6
«3 → 6», l4-census-final.json) are GREEN. Wired ar-digits law re-run GREEN (truth pins ar «٣ ← ٦» /
en "3 → 6"). s6 AR+EN 390 frames shot on the same build, opened, quoted literally (r4-digit-probe.txt:
U+0663 U+2190 U+0666, no U+2192, no Western digit in the scene digits). Side finding disclosed in
VIEWED: the AR teaching paragraph (content.yaml, not the labels tree) draws Western 3/6 against the
Arabic-Indic stage — the w8b rb-ik class. Not mine: the line-63 tick (Director's, w6d's full-law
single-process run stays their protocol), the faint chips, FL52 clips.
