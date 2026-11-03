# VIEWED — FL65-w3e class 2: the §8 notes unit clear of the fixed chrome (rev 1)

Director ORDERS 21:58, class 2 (the 21:00 nit (b)): «at 360 the notes
frame's floating tutor/feedback buttons cover note row 3». Every frame
below was OPENED and READ literally, pixel by pixel, on the fixed build
(the same clean foreground build the class-1 law greened on). 6/6 frames
pass; the shooter exited with 6 cells and wrote
`frames-notes/frames-report.json` + `frames-notes/MD5SUMS.txt` (6 rows,
`md5sum -c` OK). Shooter: `scripts/w3e-fl65-notes-fab-shots.mjs` (consent
seeded pre-paint, fonts settled, per-frame geometry read from the served
DOM — the law's own measures, at the READING REST block:center — the pin
idiom the Director's evidence frame used).

## The law (born RED → GREEN, then wired)

`tests/ci/rb-planning-notes-fab-clearance.test.mjs` — per lang × vw
(390×844 + 360×740, AR+EN), TWO pinned rests each (the anchored open,
block:start; the reading rest, block:center):

**the §8 «في الواقع» unit opens WHOLE in the clear zone — the unit
header ≥ 4 px under the sticky dialog header's bottom AND the unit's
last row (row 3) ≥ 8 px above the lifted FAB band top** (band identity
asserted: top = viewport − 192 ± 2, the 8.75rem lift + the 52 px tutor
FAB — the detector cannot go vacuous).

- BORN RED on the pre-fix tree: **4/4 rows red** —
  `law-red-notes-fab-both.txt` + `law-red-notes-fab-census.json`:
  - the anchored open hid the unit header UNDER the sticky bar on all 4
    surfaces (h2 top 0.0–0.4 vs the bar's 68 px bottom — air
    −67.6…−68.1);
  - the reading rest parked EN row 3 **33 px UNDER the FAB band at
    360×740** (row-3 bottom 581 vs band 548) — the exact class the
    Director's notes frame captured; the AR unit passed the 8 px floor
    by 0.9 px (air 8.9) at center, and the frame's own deeper
    token-pinned scroll covered it (the Director's evidence).
- GREEN on the fixed build: **4/4 rows pass** —
  `law-green-notes-fab-both.txt` + `law-green-notes-fab-census.json`.
  Served clearances per surface (header air / row-3 air):
  - open rest: ar-390 **12.3 / 233.9** · en-390 **11.9 / 151.1** ·
    ar-360 **12.4 / 129.9** · en-360 **12 / 47**;
  - center rest: ar-390 **125.3 / 120.9** · en-390 **83.9 / 79.1** ·
    ar-360 **73.4 / 68.9** · en-360 **32 / 27**.
- WIRED at the END of test:ci (pure tail append,
  `&& bun tests/ci/rb-planning-notes-fab-clearance.test.mjs`).

## The fix (SCROLL GEOMETRY, never text)

One phone-scoped rule in `globals.css` (the established D18 portrait
scope, inside the overlay dialog only):

    .concept-overlay-dialog .reading-column > section {
      scroll-margin-block: 5rem 12.5rem;
    }

5rem above (the sticky bar's 68 px + air) and 12.5rem below (the 192 px
FAB band + 8 px air): BOTH pinned rests now land the unit whole in the
clear zone. `scroll-margin` moves only where anchored scrolls LAND —
zero layout shift at any rest state, zero text bytes, desktop and
landscape untouched.

## The literal frame reads (6/6)

- **notes-360-ar** — the ordered defect surface, now clean: the «في
  الواقع» header fully below the sticky bar; rows 1–3 ALL readable,
  row 3's last line ends 68.9 px above the FAB band (the FABs sit over
  the quiz heading below, not over row 3); the row-3 «A*» island still
  paints star-right-of-A (the accepted 6cd9c439 body-iso fix intact).
- **notes-360-en** — the born-red worst case (was 33 px UNDER the
  band): the whole unit reads clear, row 3 ends 27 px above the band.
- **notes-390-ar / notes-390-en** — the whole unit clear at the taller
  phone (row 3 air 120.9 / 79.1), the quiz heading visible below.
- **notes-1440-ar / notes-1440-en** — the desktop surface: the unit
  renders mid-page, no fixed band intrudes (air ~250 both edges) —
  the scroll-margin rule does not engage at md+.

## Disclosures

- the law's rests are the standards anchoring positions (block:start /
  block:center); a reader's manual scroll is their own — transient
  pass-under of FIXED chrome is the nature of fixed UI; the contract
  pins that every ANCHORED opening of the unit lands it clear, which is
  the FL65 rest-state discipline (the d18-land/r4 reserve idiom, here
  as scroll margins);
- the fix is scoped inside the overlay dialog at the D18 portrait
  scope; the quiz panel's reading-column section is not a DeepDive
  section (`.reading-column > section` matches the four deep-dive
  sections only — overview/analogy/terms/real-world; the quiz root is
  a div);
- tsc untouched (css only); the class-1 law re-verified green on this
  same build before the frames (the build serves both classes).
