# VIEWED — FL1-rb evidence (rb-label-crossing law, FINISH-LINE §1 box 2, robotics half)

owner: w8   lane: robotics   claim: docs/team/claims/FL1-w8.md

## Birth — the law is born red (2026-11-01, catalog frozen at 816 geometry findings)

- `law-red.txt` / `law-red-rows.json` — the full-corpus birth catalog: **816 geometry-finding
  rows across 14 of 15 concepts** (rb-fsm clean; 5→12 probe-error rows are disclosed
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
