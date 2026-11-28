task: FL63 rb-kinematics@6 — the last L4 census row (line 63, FINISH-LINE §5 "Arabic reads right to left everywhere")   owner: w5c   claimed: 2026-11-02T0811Z (Director IM 08:59 Berlin)   status: r6 — ORDERS 15:03 closed: fleet lift s1–s4 (law extended, born RED gap 0 px → GREEN), s6 verdict pair + s4 chainDone pair pinned-w/check laws born RED → GREEN, LANDED frames s1/s2/s3/s4/s6 × AR/EN (seek+play+pause recipe, paused hold), literal VIEWED-r6; awaiting review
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
build — 822 ✓ / 0 ✗ (law-green-w5c.txt): L1/L2 44 of 45 concepts × 2 viewports, L3 13 probes × 2, L4 221
step-rows × 2 viewports with ZERO LTR glyphs — the two rows w6d's final run carried (rb-kinematics@6
«3 → 6», l4-census-final.json) are GREEN. Wired ar-digits law re-run GREEN (truth pins ar «٣ ← ٦» /
en "3 → 6"). s6 AR+EN 390 frames shot on the same build, opened, quoted literally (r4-digit-probe.txt:
U+0663 U+2190 U+0666, no U+2192, no Western digit in the scene digits). Side finding disclosed in
VIEWED: the AR teaching paragraph (content.yaml, not the labels tree) draws Western 3/6 against the
Arabic-Indic stage — the w8b rb-ik class. Not mine: the line-63 tick (Director's, w6d's full-law
single-process run stays their protocol), the faint chips, FL52 clips.

## FL63-r7-w5c claim (ORDERS 18:22 — 48a57942 REJECTED, s4 EN line cut)
Born-RED law tests/ci/rb-kinematics-s4-hint-air.test.mjs: every s4 instruction
line (the phone Hint band, svg texts y 40..100) must clear the stage's VISIBLE
boundary (tightest of svg rect + overflow-clipping ancestors) by >= 4 px on
BOTH edges, AR+EN x 390+360, plain + focused, landed on step 4 via the r6
closed-loop recipe; joined line text must still end with the authored
chainHint tail (wrap may move words, nothing may drop). Root cause measured
(probe-landed-geom-r7.mjs): focus mode sizes the svg max-width 100vw-20px
(370 @390) while .dw-stage-frame clips at 358 — the widest EN line (52 chars,
375.1 u, drawn to 378.9 CSS px) loses its final glyph at 374 ("positior" in
the shipped frame). RED catalog law-red-r7.txt: en 390 focused -3 px, en 360
focused -5.5 px; AR green 45-57 px everywhere; EN plain 6-6.5 px. Font-size
relief is FROZEN by the 12 px scene-text floor at plain 360 (16 u = 12.7 px),
so the treatment shortens the EN chainHint tail (content-preserving wrap is
impossible: 3 authored segments x 3-line cap; 4 lines would need a 4th y-slot
in the drawing band). RED wip pushed before the fix per orders.

## FL63-r7-w5c DONE (law GREEN, wired, frames, VIEWED)
Fix: EN chainHint tail "up to the tool position" → "up to the tip" (one string,
52→42 chars ≈ 375→304 u; AR untouched). Law GREEN 8/8 (law-green-r7.txt): the
fixed line 26–38 px plain / 26–29.5 px focused, worst cell minAir 19 px (en 360
focused, pre-existing line 1); tail pin true; landed counter 4 + fill
98.6–98.8 % + chainDone on every cell. Wired as a PURE APPEND at the test:ci
tail. Frames after-s4hint/ (s4 AR+EN 390 plain+focused, MD5SUMS-s4hint.txt),
probe s4hint-digit-probe.txt, literal VIEWED-r7.md, REPORTS entry. Typecheck 0;
lint 0 errors (11 pre-existing warnings; .pw-browsers added to eslint ignores —
it was linting chromium's bundles). Owed + disclosed: desktop goldens
en/paper+terminal/guided-3 re-baseline on the pinned renderer; s6 EN hint line
390.0 u = 0 px air plain / clipped focused (out of the ordered s4 scope — the
law extended to s6 would be born RED).

## FL63-r8-w5c DONE (ORDERS 21:40 — the r7 disclosure cell closed)
Law rb-kinematics-s6-hint-air BORN RED unwired (1bc5697f, law-red-r8.txt): the
EN s5Hint first segment is EXACTLY 52 chars (the Hint wrap's <=52 branch keeps
it whole) → ONE 390.0 u line: en 390 plain 0.0 px / focused −9.5 px / en 360
plain 0.5 px / focused −12 px; AR 4/4 green (61–73 px). Fix (885701ea):
"position needs three numbers, orientation three more — six suffice" →
"position needs three numbers — orientation three more — six suffice" (the
comma becomes the component's own " — " separator; same words, three short
lines; AR + desktop untouched). GREEN 8/8 (law-green-r8.txt): EN minAir
63–75 px, AR 61–73 px, tail pin suffice/تمامًا, landed ٦/6 + x·y·z·R·P·Y lit +
verdict chip every cell; wired pure append at the test:ci tail (tail raced
twice — narration-no-repeat → rb-sensors-fold → py-phone-title-card-air →
rb-planning-hint-pill; both rebases kept every lane's link, mine last; json
valid). Frames after-s6hint/ AR+EN × 390/360 × plain+focused = 8, all opened
pixel-by-pixel (VIEWED-r8.md), MD5SUMS-s6hint.txt 8 lines, digit probe
s6hint-digit-probe.txt (r2 protocol; ٦=U+0666; «٣ ← ٦» = U+0663 U+0020 U+2190
U+0020 U+0666 NOT relaxed; verdict codepoints archived). Disclosed: the fix
build's orphaned bun run build skipped the build script's cp steps → stale
chunks (229/293) + 0 fonts → hydration 404s → two dead law runs; both cp
steps re-run by hand before GREEN/frames — environment repair, not code.
Typecheck 0; eslint 0 errors on touched files. Hooks skipped per the
disclosed sandbox precedent (CI authoritative).

## FL63-r9-w5c CLAIM (Director IM 23:42 Berlin, ORDERS 23:00 ACCEPT of d1fb9caf) — rb-actuators, the census's next unclaimed clip

Census docs/evidence/D/FL63/census/CENSUS.md (tip a606ef3): rb-sensors is
w8b's, rb-slam's rows are its ACCEPTED F5 scroll region, rb-fsm is w2c5's
(law landed d62f2fca), rb-see-think-act is clean, rb-kinematics is my own
lane — so the next clip row with NO claim is **rb-actuators: 353–357 px on
20/20 phone surfaces** (AR+EN × 390×844/360×740 × s1..s5; svg h 592.8 css
@390 / 541 @360 inside the bounded .dw-stage-frame 240/184 first view).
0/20 below-fold HTML text (all teaching text is IN-SVG and scrolls WITH the
390×680 portrait composition — the first view exiles the whole lesson).

files: src/components/animations/robotics/rb-actuators-scene-mobile.tsx +
rb-actuators-scene-mobile-parts.tsx (RE-AUTHORED at the accepted
rb-fsm/rb-see-think-act phone pattern) · rb-actuators-scene.tsx (narrow
branch only — desktop + loop untouched) · tests/ci/rb-actuators-phone-fit.test.mjs
(NEW law, the rb-fsm-phone-fit contract verbatim: svg box ⊂ bounded frame at
rest ∧ no rest overflow, AR+EN × 390+360 × steps 1..5, fail-closed, ACT_
driver knobs) · docs/evidence/D/FL63-ACT/ · package.json (test:ci tail append
only, wired once green) · this claim · REPORTS top.

plan: c1 claim (this) → push. c2 law born RED unwired on the shipped
composition (expect 20/20 red, clip 353–357 — the census reproduced) → push.
c3 fix BY LAYOUT, never shrink: the stage svg re-authored at the shared
MStage 960×540 viewBox (renders ≈ 338/310 css wide → ≈ 190/174 tall — the
svg OWNS the first-view band at both widths), in-svg text re-authored
≥ 40 u (≥ 12.9 px @360 — the 12 px floor held with margin; no scaled desktop
drawing, L13), the teaching panel (hint/name/readout/sync note) moves to the
shared HTML MPanel (docks into the narration card), DWG tag into the panel
head (FCapHead pattern), sr-only h3 keeps the stage landmark; every label key
of the labels tree reused (zero new strings — no new L4 glyphs, ar-latin
census untouched); signals module stays the only angle source
(rb-actuators-signals law untouched). GREEN → wire PURE APPEND at the
test:ci tail → neighbour laws (d18-phone ratchet: the
rb-actuators@360:text<12 9 rows must only shrink; rb-label-crossing
rb-actuators slice: no NEW rows vs the frozen birth catalog — disclosed
delta either way) → push. c4 frames s1..s5 × AR/EN × 390+360 on the fixed
standalone build, all opened, literal VIEWED + MD5SUMS → push.
Not mine: the other ten census clip rows (the shared 541-svg class —
each scene owner's), rb-fsm frames owed by w2c5 (ORDERS 23:18), the
line-63 tick.
