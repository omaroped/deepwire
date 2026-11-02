# FL63 rb-kinematics@6 — r8 (w5c) — the s6 hint-line air law (ORDERS 21:40)

Tip: 1bc5697f (law BORN RED unwired) + this fix set. Claim: docs/team/claims/FL63-w5c.md.
The 21:40 order: the r7 disclosure cell — "the s6 EN hint line you disclosed
(390.0u = 0 px air plain, clipped when focused)" — extend the hint-air law to
s6 born RED, fix, GREEN, wire as a pure append, shoot s6 AR+EN at 390/360,
literal VIEWED.

## The law — tests/ci/rb-kinematics-s6-hint-air.test.mjs (born RED → GREEN, wired test:ci tail as a pure append)

Same instrument as the ACCEPTED s4 law, new step: landed on step 6 via the r5
closed-loop recipe (deep-link ?step=6 → the player's own Play → poll the stage
DOM until the big counter draws ٦/6, all six pair chips x·y·z·R·P·Y are lit
with no dim g[opacity="0.22"] ancestor, and the verdict chip is drawn), every
s6 hint line in the y 40..100 band must clear the stage's VISIBLE boundary —
the tightest of the svg rect and every overflow-clipping ancestor — by ≥ 4 px
on BOTH edges, AR+EN × 390+360, plain AND focused. The joined line text must
still carry the authored s5Hint tail (wrap may move words, nothing may drop).

- **Born RED** (law-red-r8.txt, commit 1bc5697f): 4 FAILURES, all EN — the
  first s5Hint segment "position needs three numbers, orientation three more"
  is EXACTLY 52 chars, so the phone Hint wrap's `<= 52` branch kept it as ONE
  390.0 u centered line: en 390 plain 0.0 px (L0 R0 — the r7 disclosure
  reproduced), en 390 focused −9.5 px (the .dw-stage-frame clipper slices the
  tail), en 360 plain 0.5 px, en 360 focused −12 px. AR 4/4 green (61–73 px).
  Geometry as measured: plain svgW 340 @390 / 310 @360; focused svgW 370 /
  340, clipper right 374 / 344. Landed criteria true on every cell
  (stepper 6/6).
- **Fix** (commit 885701ea, EN labels only): s5Hint
  "position needs three numbers, orientation three more — six suffice" →
  "position needs three numbers — orientation three more — six suffice".
  The comma becomes the component's OWN " — " separator: same words, three
  short lines. AR untouched. Desktop renders only chainHint (s5Hint is
  phone-s6-only) — no desktop surface touched.
- **GREEN** (law-green-r8.txt): 8/8. EN minAir 63–75 px across all cells
  (lines 75/98.5/138 px air plain @390); AR 61–73 px byte-stable vs RED.
  Tail pin suffice/تمامًا true every cell; landed counter + chips + verdict
  true every cell.
- **Wired**: "&& bun tests/ci/rb-kinematics-s6-hint-air.test.mjs" appended
  after rb-planning-hint-pill (the CURRENT last link — the tail moved twice
  under this lane: narration-no-repeat → rb-sensors-fold → py-phone-title-
  card-air → rb-planning-hint-pill; two rebase conflicts resolved keeping
  every lane's link, mine last; one-line diff, json valid).

## The frames — after-s6hint/ (8, all opened pixel-by-pixel before writing this)

Shooter: shoot-s6hint-r8.mjs over the production standalone (the fixed build),
390×844 and 360×844 DPR2 isMobile hasTouch, terms seeded pre-paint. Landed
recipe = the law's. MD5SUMS-s6hint.txt (8 lines). Digit probe
s6hint-digit-probe.txt (r2 protocol: textContent + U+ codepoints + fonts).

1. **rb-kinematics-s6-landed-ar-390-plain.png** — page header «الروبوتات ·
   درجات الحرية وال…», stage title «درجات الحرية والحركة الأمامية» whole; the
   hint band draws TWO lines, both whole with visible air both sides:
   «الموضع يحتاج ثلاثة أرقام والاتجاه ثلاثة» then «ست درجات تكفي تمامًا»
   (probe: air L73/R73, L110.5/R110.5). The six pair chips x·y·z (green,
   right column in RTL) paired by dashed connectors to R·P·Y (violet) are ALL
   lit. The teaching panel shows «لماذا ستة مفاصل؟» and the counter «6/6».
   Player bar 6/6, all six segment pills filled, Play shown = landed/paused at
   the end. The DOF/verdict panel is BELOW the unfocused card's clip — the
   known plain-state occlusion (disclosed since r5); the focused frame
   carries it.
2. **rb-kinematics-s6-landed-ar-390-focused.png** — the fullscreen letterbox:
   same title, same TWO whole hint lines with air (probe: L67.5/R79.5,
   L108.5/R120.5), six chips lit; the DOF card now visible: label DOF, the
   big stamped digit «٦» (U+0666), the truth pin «٣ ← ٦» (probe cps
   U+0663 U+0020 U+2190 U+0020 U+0666 — the R6-pinned reading, NOT relaxed),
   the verdict chip «ستة مفاصل تمنح موضعًا واتجاهًا معًا» with the green
   check, and the plate «DWG RBT-07 · DOF FK». Focused chrome disclosed:
   titlebar buttons top, floating prev/next arrows over the stage edges,
   «100%» zoom pill.
3. **rb-kinematics-s6-landed-ar-360-plain.png** — cell 1 at 360: identical
   composition, both hint lines whole with air (probe: L65/R65, L100/R100),
   chips lit, 6/6, player landed.
4. **rb-kinematics-s6-landed-ar-360-focused.png** — cell 2 at 360: hint lines
   whole (probe: L61/R73, L98.5/R110.5), ٦, «٣ ← ٦», verdict chip + check,
   DWG plate.
5. **rb-kinematics-s6-landed-en-390-plain.png** — THE FIXED CELL: the hint
   band now draws THREE short centered lines, each whole with generous air:
   "position needs three numbers" / "orientation three more" / "six suffice"
   (probe: L75/R75, L98.5/R98.5, L138/R138 — the old single 390.0 u line is
   GONE). Title "DOF & Forward Kinematics"; six chips lit; "Why six joints?"
   panel; 6/6; player bar 6/6 landed.
6. **rb-kinematics-s6-landed-en-390-focused.png** — the formerly-slicing cell:
   the three lines hold 71–83 px of air each side (probe), "six suffice" ends
   INSIDE the stage with ~138 px to the plate edge — nothing clipped; DOF
   card: big 6, truth pin "3 → 6", verdict chip "six joints give position and
   orientation" + green check, plate "DWG RBT-07 · DOF FK".
7. **rb-kinematics-s6-landed-en-360-plain.png** — cell 5 at 360: three whole
   lines (probe: L69/R69, L90/R90, L126.5/R126.5); the page-header crumb
   truncates "DOF & Forw…" — that is the PAGE header's own ellipsis above the
   stage, not the stage svg.
8. **rb-kinematics-s6-landed-en-360-focused.png** — cell 6 at 360: three
   whole lines (probe: L75/R63, L98.5/R86.5, L138/R126), 6, "3 → 6", verdict
   chip + check, plate; focused chrome as cell 2.

## Landed evidence (every cell, plain AND focused)

counter ٦ (ar) / 6 (en) drawn; chips x·y·z·R·P·Y all lit (no dim
g[opacity="0.22"] ancestor); verdict chip drawn; the focused re-verify held
(focusedHold=true in the probe for all 4 cells). The stepper reads 6/6.

## Disclosures

- The fix build's orphaned `bun run build` (a 570 s tool-cap kill mid-law)
  skipped the build script's cp steps — the standalone then shipped stale
  chunks (229 vs 293) and 0 font files; every page 404'd its hydration JS and
  the [role=dialog] wait died twice. Both cp steps re-run by hand (chunks
  293, media 12) before the GREEN run and these frames — environment repair,
  not code (law-green-r8.txt NOTE).
- The shooter's tail (pkill of the 3100 server) outlived its tool call —
  artifacts were already complete; MD5SUMS-s6hint.txt is the shooter's own
  final write (8 lines = all 8 cells landed and shot, the script exits 1
  otherwise).
- Plain frames clip the DOF/verdict panel below the unfocused card window —
  the disclosed unfocused-occlusion class (r5/D15); the DOM probes + focused
  frames carry those contents.
- Focused frames show the fullscreen chrome (titlebar, floating prev/next
  arrows, 100% zoom pill) — disclosed chrome, not stage content.
- test:ci tail raced twice under this lane (two other lanes appended while
  this one ran); both rebases kept every link, mine last — the wiring stays a
  pure append relative to whatever the tail was.
