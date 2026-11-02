task: FL63 rb-kinematics@6 — the last L4 census row (line 63, FINISH-LINE §5 "Arabic reads right to left everywhere")   owner: w5c   claimed: 2026-11-02T0811Z (Director IM 08:59 Berlin)   status: active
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
