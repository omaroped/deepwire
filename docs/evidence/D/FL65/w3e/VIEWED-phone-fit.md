# VIEWED — FL65-w3e class 1: the rb-planning phone stage fits the band (rev 1)

Director ORDERS 21:58, class 1 (the 21:00 nit (c) follow-up): «at 360 the
grid's right column and start node A are cut — fit the grid inside the
stage band». Every frame below was OPENED and READ literally, pixel by
pixel, on the fixed build (fresh clean foreground `bun run build`, the
committed sw.js rides — no SW_KILL). 10/10 frames pass; the shooter
exited with 10 cells and wrote `frames/frames-report.json` + `frames/MD5SUMS.txt`
(10 rows, `md5sum -c` OK). Shooter: `scripts/w3e-fl65-phone-fit-shots.mjs`
(consent seeded pre-paint, fonts settled, per-frame geometry read from the
served DOM — the law's own measures).

## The law (born RED → GREEN, then wired)

`tests/ci/rb-planning-phone-fit.test.mjs` — the accepted FL63-ACT contract
verbatim shape (rb-fsm/rb-frames/rb-ai): **the stage svg fits the first
view at rest — svg box ⊂ bounded .dw-stage-frame window ∧ no rest
overflow — AR+EN × 390+360 × steps 1..5.**

- BORN RED on the pre-fix build: **20/20 rows red** —
  `law-red-phone-fit-both.txt` + `law-red-phone-fit-census.json`.
  Every row: svg 592.8 css tall @390 (svgOver **352.8**, the window
  hides **353** px: frame 240) / 540.5 @360 (svgOver **356.5**, hides
  **357**: frame 184) — the Director-named known red (w0b's FL65 census
  row «clip 357 / svgOver 356.5»), byte-matching their numbers. The
  window shows only the map band's top; the grid's bottom row — start
  cell A — is cut at 360, and the readouts/lanes/panel live below the
  fold of the scrollable frame.
- GREEN on the fixed build: **20/20 rows pass** —
  `law-green-phone-fit-both.txt` + `law-green-phone-fit-census.json`.
  Per-surface clearances (the fix moved the svg INTO the band):
  - @390: svg **190.1** css tall, svgOver **−48.9** (the svg bottom sits
    48.9 px ABOVE the frame bottom), clipPx **0**;
  - @360: svg **173.3** css tall, svgOver **−9.8** (9.8 px of air),
    clipPx **0**.
- WIRED at the END of test:ci (package.json pure tail append, +47 chars:
  `&& bun tests/ci/rb-planning-phone-fit.test.mjs`), per the order.

## The fix (LAYOUT, never a text shrink)

The old 390×680 portrait composition retired. The mobile scene rebuilt on
the ACCEPTED rb-fsm/rb-frames/rb-ai phone pattern:

- the stage svg keeps the **desktop 960×540 box** (the SAME kit `VIEW`
  from rb-planning-scene-parts — one world→screen map, the desktop grid
  geometry verbatim) rendered full-width: ≈ 340 px at 390 (scale 0.352)
  / ≈ 312 px at 360 (scale 0.325) — the svg is 190.1/173.3 css tall and
  OWNS the first-view band at rest;
- the teaching panel is a real HTML card (rb-mobile-stage `MPanel`)
  that portals to the end of the overlay's narration card — the
  readouts/legend/chips/notes keep their 12–16 px HTML sizes OUTSIDE the
  bounded window (nothing inside the frame scrolls — the law's
  no-rest-overflow clause);
- in-svg text floor **38 u** (M_TXT_U — 12/0.325 = 36.9 → 38): the only
  stage text is the A/B badges (38 u ⇒ 13.4/12.4 css px). Every other
  string moved to the panel using the EXISTING label keys byte-identical
  (mCellTitle/mRowG/mRowH/closedLegend/openLegend/ghLegend/costChip/
  straightChip/travelledLbl/greedyChip/astarChip/knownMapTitle/knownMapBody/
  pathNote/pathNoteBody/nav2Title/nav2Body + the s1–s5 hints);
- files: `rb-planning-scene-mobile.tsx` (chrome + s3/s4/s5, 182 lines) +
  NEW `rb-planning-scene-mobile-parts.tsx` (shared helpers + s1/s2,
  216 lines — the py-oop barrel split, both ≤ 400); the desktop
  `rb-planning-scene.tsx` narrow branch swaps to the new composition;
  the desktop branch is byte-untouched.

## The literal frame reads (10/10)

- **s1-1440-ar / s1-1440-en** — the DESKTOP composition byte-intact: the
  title lane, the end-anchored hint, the grid with both walls, the
  dashed A→B greedy line, the note card, the DWG plate, the ghost
  question chip, the start/goal margin names. My fix touched the mobile
  branch only — these frames are the regression proof (clip 0,
  svgOver 0, svg 606.4 css).
- **s1-390-ar / s1-390-en** — the whole 12×8 grid INSIDE the stage band:
  both walls complete, the dashed greedy line A→B, the A badge
  (bottom-left) and B badge (top-right) fully visible with their rings;
  svgOver **−48.9**, clip **0**. The narration card below carries the
  step title + prose; the teaching panel (head + hint + pill + note)
  sits at the card's end (its own scroll).
- **s1-360-ar / s1-360-en** — same whole-grid band at the narrow width:
  the right column AND the bottom row (start cell A) fully inside —
  the ordered crop is GONE; svgOver **−9.8**, clip **0**.
- **s5-390-ar / s5-390-en / s5-360-ar / s5-360-en** — the Director-named
  red surface at rest (stepT 0): the whole grid + the violet A* path
  ghost + A/B badges inside the band (the greedy line draws with the
  clock — length 0 at rest is the honest state); svgOver **−48.9**
  @390 / **−9.8** @360, clip **0** on all four.

## Disclosures

- the frames' rest state is ?step=N at stepT 0 (the player's rest): the
  s5 greedy line/X draw with the stepT clock (length 0 at rest — the
  same rest state the desktop frames pin);
- the teaching panel is BELOW the narration flow inside the narration
  card (the accepted MPanel docking — the D18-cap-occlusion pattern);
  the frames show the card's rest view — the readouts are reachable by
  the card's own scroll, outside the bounded stage window by design;
- the scene-overlap law exits with the SAME 13 pre-existing w6d
  punch-list rows (byte-unchanged from w7c's 032c16a2 disclosure) — my
  new mobile stage added none;
- tsc 0, eslint 0 on the three touched files; scene-line-cap PASS
  (398 total across the split, both ≤ 400); rb-planning-astar,
  rb-planning-loop, ar-latin-census, rb-planning-hint-pill all PASS on
  the fixed tree.
