# VIEWED — FL1-rb evidence (rb-label-crossing law, FINISH-LINE §1 box 2, robotics half)

owner: w8   lane: robotics   claim: docs/team/claims/FL1-w8.md

## Birth — the law is born red (2026-11-01, catalog frozen at 816 geometry findings)

- `law-red.txt` / `law-red-rows.json` — the full-corpus birth catalog: **816 geometry-finding
  rows across 14 of the 15 robotics concepts** (rb-fsm clean; 5→12 probe-error rows are disclosed
  environment noise, never frozen). 45 slice run logs (`law-red-run-*.txt`) carry every
  hung-op skip inline (ORDERS 07:27 discipline).
- Every defect fixed in this lane has its frame pair in `<concept>/before|after/`, opened at
  100 % and read against the law row below. MD5SUMS-before/after.txt per concept.

## Round 1 — rb-see-think-act (8 rows → 0, all three viewports re-scanned green)

Fixes: (a) rb-kit `ArmGlyph.tsx` — the base joint's number badge rode world −π/2, which the
y-flip sends INTO the pedestal cone: the pedestal edge (sw 1.4), the ground line (sw 2.0) and
the hatching (sw 1.6) crossed the digit's bbox. The badge now rides the up-half perpendicular
to link 1 (pose-robust: world up stays screen up; ±90° off the link keeps the r-14 circle
clear of the link ray and the rotation arc). (b) `rb-see-think-act-scene-steps.tsx` — the
closed-loop note (loop circle r 12 + arrowhead + caption) rode y=478; the circle's bottom
(502) dipped 6 u into the BlueprintFrame title block (top edge 496). The note lifts 14 u.

Birth frames read (every one opened at 100 %):
- before/fl1rb-rb-see-think-act-s3-ar-1440.png — the green «حلقة مغلقة» note: the loop circle
  overlaps the «DWG RBT-07 · SEE THINK ACT» plate's top edge, the caption rides the frame
  corner. Matches law rows s3 ar@1440 (path sw=1.8 near 471,748).
- before/fl1rb-rb-see-think-act-s3-en-1440.png — the same class on EN: circle bottom sits on
  the plate border, the arrowhead points into the box. Matches row s3 en@1440.
- before/fl1rb-rb-see-think-act-s5-en-1440.png — the cobot card: the «1» badge sits ON the
  base joint's pedestal, the ground line striking through the digit, hatching under it.
  Matches rows s5 en@1440 («1» crossed by sw 1.4/2.0/1.6).
- before/fl1rb-rb-see-think-act-s5-ar-1440.png — the same class on AR («١» on the pedestal,
  ground line through the glyph). Matches rows s5 ar@1440.

After frames read (AR+EN, per ORDERS 07:27):
- after/fl1rb-rb-see-think-act-s3-ar-1440.png / -en-1440.png — the note is lifted 14 u: the
  circle, arrowhead and caption all clear of the plate; the composition still reads (the note
  annotates the loop from below the card, above the plate).
- after/fl1rb-rb-see-think-act-s5-ar-1440.png / -en-1440.png — the «1»/«١» badge now rides
  up-left of the base joint, perpendicular to link 1, clear of pedestal, ground and link;
  «2»/«٢» unchanged and clean.

Verification: CONCEPTS=rb-see-think-act re-run at 1440/390/360 — 0 findings, exit 0 on every
slice; the frozen ratchet reports no new sites.

## Round 2 — rb-slam 4 → 0 (2026-11-01T1000Z, w8)

Three fixes: (a) desktop s4 — the «S4 · S6» label rode (+12,−22) INSIDE the scan-match fan,
on the ghost room's right wall (sw 2.6 crossed the bbox, a fan ray grazed it); the whole room
was scanned in-page (segment-level) and the label anchors at (−110,−15) — the measured clear
window (interior, left of the fan, right of the dividing wall), holding at both pullT
extremes. (b) mobile s4 — the start-node chip rode the bottom-room wall (sw 3 through the
digits); the plan is wall-dense everywhere (scanned 200×56 → 120×44, no legal slot), so the
naming moves to the panel as a green MPill; the stage keeps the green-ringed start node.
(c) mobile s5 — the coverage chip rode the top-right interior wall (sw 5); same density
verdict, the number moves to the panel as an MRow; the stage keeps the clean map, home ring
and green Check.

Birth frames read (opened at 100 %):
- before/fl1rb-rb-slam-s4-ar-390.png — «نقطة البداية» chip: the odom polyline runs through the
  pill, dashes visible inside. Matches rows s4 ar@390 (line sw=3.0).
- before/fl1rb-rb-slam-s4-en-1440.png — «S4 · S6» on the ghost room's right wall, a scan ray
  grazing the corner. Matches rows s4 en@1440 (line sw=2.6).
(After frames: 8 total — s4+s5 × ar+en × 1440+390 — all opened: the label reads inside the
room clear of fan/walls; the phone s4/s5 stages carry no chip; the panel carries the naming
and the number.)

## Round 3 — rb-vision 18 → 0 (2026-11-01T1420Z shot, landed 1457Z, w8)

ONE class on every step at 390+360 (both locales): the scene title «الرؤية الحاسوبية» /
"Computer Vision" was pierced by the BlueprintFrame top centerline tick (stage.tsx: the
crosshair tick at x=w/2, y 6→18, sw 1.5 — drawing furniture, not a scene stroke). The mobile
portrait composition centred its 18-u title at (195,30) — bbox top ≈17.4 u — so the tick's
bottom tip entered the glyph box by ≈1–2 px on EVERY step (the Director's birth spot-check:
"a real but borderline finding"). The desktop scene never fired: its title sits at y=54, the
house clearance pattern. THE FIX (scene-side, rb-vision-scene-mobile.tsx only — no shared
chrome touched, no threshold moved): the whole header stack rides down as one composition —
title y 30→34 (bbox top ≈23.7 u: 5.6 u of real air under the tick), the 16-u hint lines
[53,74,95]/[59,81]/[62]→[58,79,100]/[64,86]/[67] (same 21 u rhythm, the title→hint air grows
3.4→4.4 u), and the s1/s2 pills y 122→127 (the pill OUTLINE is a sw-1.6 stroke corridor for
the law: the 3rd hint line's box ends ≈109 u, so the pill top keeps 3.8 u; the pill bottom
141 still clears the M_GY0 150 grid by 9 u). The scene body (grids, frames, chain, notes)
is untouched.

Birth rows covered by this round (frozen catalog, rb-vision slice): 16 keys — every
rb-vision@390:*/rb-vision@360:* label-crosses-line on the title. The 2 ratchet-NEW keys at
this round's first fixed run (en@390:s4, en@360:s5) are the birth run's two hung pages
(disclosed skips at the 30 s bound) scanned for the first time — same class, same
coordinates, no scene change behind them; the fix kills all 20.

Before frames read (opened at 100 %; banner-free — the terms store seeded FLAT
{version,hash,acceptedAt} per ORDERS 10:34; the birth set's 7 same-named full frames
carried the consent bar, so the before side was re-shot banner-free from the stash-rebuilt
pre-fix tree; the e25ca51c originals stay in git history, MD5SUMS-before.txt covers the
whole dir):
- before/fl1rb-rb-vision-s1-ar-390-header.png — the tick's tip meets the top ligature of
  «الرؤية الحاسوبية». Matches rows s1–s5 ar@390 (line sw=1.5 near (195,200)).
- before/fl1rb-rb-vision-s1-en-390-header.png — the tick pierces the "t" ascender band of
  "Computer Vision" (the Director's spot-check frame, re-shot clean). Matches s1–s5 en@390.
- before/fl1rb-rb-vision-s1-ar-360-header.png / s1-en-360-header.png — the same touch at 360,
  tick near (180,198). Matches rows s1–s5 ar@360 / s1–s4 en@360.
- before/fl1rb-rb-vision-s4-en-360-header.png — the tick enters the "C" cap zone on the
  detect step: the class is step-independent, exactly as the catalog says (every step).

After frames read (AR+EN × 390+360 × s1+s4, 8 full + 8 header crops, each opened at 100 %):
- after/fl1rb-rb-vision-s1-{ar,en}-390-header.png — the tick ends with clear air above the
  title; the hint block, the «كائن واحد»/"one object" pill and the grid's first rows sit in
  the same composition, nothing else moved. Caption below reads the s1 truth (الكاميرا لا ترى
  كوبًا… / "The camera sees a number grid") — matches the step.
- after/fl1rb-rb-vision-s1-{ar,en}-360-header.png — the same clearance at 360, pill and grid
  intact.
- after/fl1rb-rb-vision-s4-{ar,en}-390-header.png / -360-header.png — the header-only step:
  title clear of the tick, hint rides its 21 u rhythm, the sobel grid + detect row below
  unchanged. Caption "Bounding box and detection confidence" / «التعرف بصندوق الإحاطة ونسبة
  الثقة» matches s4.
- after/fl1rb-rb-vision-s4-ar-390.png (full frame) — NO consent bar anywhere; the stepper is
  at the bottom in thumb reach; the detect box, chip and caption all read true.

Verification: CONCEPTS=rb-vision re-run post-fix — 0 finding rows on every slice, and with
the driver knobs (RB_STEP=2 RB_VW=390) the twice-hung ar@390 s2 page scanned clean too:
every one of the 30 pages (2 locales × 3 viewports × 5 steps) is now scanned post-fix with
0 rows; the frozen ratchet reports no new sites and every count only shrank. The run logs
sit beside the frames (law-red-run-rb-vision-after-*.txt).

Next: rb-ros 20 (the claim's REMAINING list, ascending after rb-vision).

### Addendum — the owed law-red-rows-rb-safety-390.json (ORDERS 10:37, item on e25ca51c)

Regenerated at this round's tip (CONCEPTS=rb-safety RB_VW=390, RB_LB_JSON): **13 rows**
(12 label-crosses-line + 1 label-crosses-label), log beside it
(law-red-run-rb-safety-390-reproof.txt; the original birth run log law-red-run-rb-safety-390.txt
is untouched). The regeneration measures a birth-catalog GAP, not a regression: the frozen
816-key catalog holds only rb-safety@390's ADDENDUM keys (s5 ×3) — the birth run's s0–s4-era
rows for this slice (the run log shows the title class firing on every step, plus the «١»/«٢»
badge-on-circle class) were lost in the 97741dc0 ?step remap, and the slice's rows json was
the very file that was missing. 10 of today's 13 keys read as ratchet-NEW against the frozen
list: 8 are the rb-safety TITLE riding the same top-tick class rb-vision just fixed (the
rb-safety header round will kill them the same way), 2 are the s4 «٢»-on-circle row.
Disclosed so the full-corpus wiring run's "no new sites" check is read against a KNOWN gap;
the gap closes when the rb-safety round drives its rows to 0 (the same self-heal the
rb-vision round just demonstrated for its 2 hung-page keys). The frozen catalog itself is
NOT edited — it may only shrink.
