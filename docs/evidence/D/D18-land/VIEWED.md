# VIEWED — D18-land evidence (w0, 2026-10-30)

Law: `tests/ci/d18-landscape.test.mjs` — born RED (252) on tip 33fde39^,
green after the two announced fix commits (landscape layout + one-finger
pan). Every number below was measured by the law (census JSONs); every PNG
marked OPENED was read personally at 100%.

## RED state (before/)
- `law-red.txt` — full RED log, 252: L2×82, L3×82, L4a×82, L4b×4, L4c×2 (L1 0, L4a-neg 0).
- `census-red.json` — per-concept × per-viewport measurements: player top
  y=644 (fold 390) at 844; stage bottom y=621.1/562.6; camera transform
  unchanged by real CDP touch drags.
- OPENED: `before/ip-address-844-fold.png` — the defect made visible: only
  the top ~48% of the stage paints above the fold (title + first bit row),
  title bar full-width desktop proportions, NO player anywhere on screen.
- Measured-not-viewed: the other 6 before scenes (rb-ik-s0, py-variables,
  ip-address/lab at the second viewport) — their defect numbers are in
  census-red.json (stage bottom / player top / transform unchanged), and
  the AFTER set below shows the same scenes fixed.

## GREEN state (after/)
OPENED (fold = what the learner sees at load, DPR2):
- `after/ip-address-844-fold.png` — complete landscape lesson: full 960×540
  animation (bit row, value chip, equation card, DWG title block) in the
  stage column on the RTL start side (right), control column on the left:
  player (5 segments, speed, 3/5, prev/play/next/restart) on top, narration
  under it. Compact header. Nothing clipped, nothing covered.
- `after/rb-ik-s0-844-fold.png` — the drag lesson: whole annulus workspace,
  2-link arm, amber IK target with «اسحبني» + readout table + DWG RBT-08
  block fully on-screen — the handle the law one-finger-drags.
- `after/ip-address-740-fold.png` — 740×360: same redesigned row, slightly
  narrower stage (max-width clamp), all controls reachable, DWG block on-screen.
- `after/py-variables-740-fold.png` — python lesson fits: assignment strip
  x=5→7, value box, player column, narration, DWG PY-01 block.
- `after/rb-ik-s0-740-fold.png` — the IK target + full workspace at 740×360.
- `after/lab-844-fold.png` — the robotics lab page (scrollable playground,
  outside the lesson overlay): toolbar + stage top at the fold; the law
  scrolls it into view like a finger does, then drags (L4c green).
- Measured-not-viewed: `after/py-variables-844-fold.png`,
  `after/ip-address-740/full`, `after/rb-ik-s0-740/full`,
  `after/py-variables-844/full`, `after/rb-ik-s0-844/full`,
  `after/lab-844/full` + all `-full.png` overflow shots — corroborated by
  census-green.json (scrollWidth deltas ≤ 1, stage rects inside viewport,
  hit-tests clean) rather than by eye.

## Known cosmetic (disclosed, not law failures)
- The two floating FABs (المساعد الذكي bottom-left, مشاركة ملاحظة
  bottom-right) overlap the narration column's outer corner and the stage's
  bottom corner bracket in landscape — the same floating-chrome behaviour
  portrait already has; L3's centre/bottom-strip hit-tests pass because the
  FABs sit at the corners. Corner overlap is published debt, not fixed here.
- Narration continues below the fold (page scrolls) — by design; the
  animation and the controls never do.

## Cross-lane checks run with these fixes
- `d18-phone` (w7, portrait): ratchet line "every key's red count only
  shrank" ✓; its 3 red rows (py-sets@390 6.3px, py-sets@360 5.7px,
  rb-planning@360 11.1px) are scene text my diff never touches; the media
  block cannot engage at portrait heights (844/740 > 500). Heads-up msg to
  w7 sent (red rows differ from the ORDERS 10:26-named pair).
- `rtl-arrows`, `a11y-chrome`, `search-nav-browser`, `camera-hints`,
  `chrome-locale`, `i18n-catalog`, `layout`, `focus-rects`,
  `py-phone-focus-camera`, `text-dir`, `d21-ratchet`: PASS (chunks A/B/C).

## 2026-10-31 — FAB debt from the round above FIXED (Director 23:20 order)

The Director re-ordered "make the d18-landscape law green; fix the failing
landscape layouts concept by concept (start with Python)". The law was
already green on tip 86c624d (fresh rerun, 0 skipped — log committed as
docs/evidence/D/D18-land/law-green-tip-86c624d.txt), and a full 41-concept
eye census at 844×390 + 740×360 (sheets: docs/evidence/D/D18/land-census/,
read below) found exactly ONE real landscape defect: the tutor FAB debt
disclosed above. Fixed in the same w0 landscape block (globals.css,
max-height: 500px only):

- tutor FAB collapses to the 44 px icon circle portrait already shows
  (the sm: text label was never a portrait behaviour);
- .dw-land-top reserves the FAB band (4.5rem) as scroll clearance, so the
  narration's last lines scroll fully clear — nothing is permanently hidden
  any more.

Before/after PNGs at 844×390 (Director's path), each read at 100 %:
- docs/evidence/D/D18/land-fab/py-variables-844-before.png  d4f28632
- docs/evidence/D/D18/land-fab/py-variables-844-after.png   1c71e1ec
- docs/evidence/D/D18/land-fab/py-loops-844-before.png      f9d9e957
- docs/evidence/D/D18/land-fab/py-loops-844-after.png       cfe9cdff
- docs/evidence/D/D18/land-fab/py-functions-844-before.png  b6ab95e8
- docs/evidence/D/D18/land-fab/py-functions-844-after.png   70bb0eeb
(AFTER re-read in the sheet: icon-only FAB, narration tails visible,
no other element moved — stage, player, chrome unchanged.)

Python concepts re-verified FIRST after w1's D15 panel commits (the
likely reason for the Director's "start with Python"): py1/py2 sheets at
both viewports — panel + variables table render inside the stage, L1–L4
green on tip including all 15 py-* rows (fresh census JSON
docs/evidence/D/D18-land/census-green-tip-86c624d.json).

Gates re-run after the fix: d18-landscape PASS (0 skipped), d18-phone
PASS (w7), a11y-chrome PASS (w7), camera-hints 22 green (w6), typecheck
clean, lint 0 errors (2 pre-existing py-variables warnings, untouched
files).
