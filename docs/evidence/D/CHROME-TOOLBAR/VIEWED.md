# VIEWED — CHROME TOOLBAR BOUNDS (w5b, Director IM 20:00)

Every frame in this lane is opened and read literally BEFORE any verdict
line is written. Append-only: the BEFORE arc (rev 1) is the born-RED
state on the pre-fix tree; the AFTER arc lands with the fix.

## BEFORE arc (rev 1) — the pre-fix tree, standalone of tip 27b4c94f

Shooter: `shoot-chrome-toolbar.mjs before` (DPR2, isMobile, hasTouch,
SW-blocked, terms seeded pre-paint, deep-linked ?step=1, settled at
first view). Pinned per frame in before/MD5SUMS.txt (md5+name pairs
verify clean: 8/8 OK).

- **before/chrome-ar-360-titlebar.png** — THE DEFECT CELL. The ⤢
  fullscreen button at the far end of the terminal titlebar is CUT: its
  rounded square is sliced by the card's right edge, the arrows glyph
  sits flush against the cut. The Globe URL pill is crushed to a bare
  globe sliver. Pinned numbers: titlebar over 12 px, fsRight 355 vs
  cardRight 344 → fsCut +11 (the button box passes the card box).
- **before/chrome-ar-360-full.png** — same page whole: the cut ⤢ at the
  card's top-right, crushed Globe pill; narration, player bar, FABs all
  clean — the defect is the titlebar row alone.
- **before/chrome-ar-390-titlebar.png** — the fragile control: ⤢ WHOLE
  with a thin margin (fsRight 357 vs cardRight 374, fsCut −17). One AR
  glyph more and this cell cuts too.
- **before/chrome-ar-390-full.png** — full page: titlebar whole, Globe
  pill still a bare sliver, player bar clean.
- **before/chrome-en-360-titlebar.png** — the EN control at the defect
  width: ⤢ whole with clear margin ("Guided"/"Loop" are 63+51 px vs AR
  80+82 — the row fits). fsCut −17.
- **before/chrome-en-360-full.png** — full page clean: URL pill wider
  than AR's, ⤢ whole, player bar clean.
- **before/chrome-en-390-titlebar.png** — ⤢ whole, generous margin.
- **before/chrome-en-390-full.png** — full page clean.
- **birth-shots/chrome-toolbar-rb-actuators-ar-360.png** — the FL63-ACT
  defect witness concept at DPR1: ⤢ cut at the card edge, same class.
- **birth-shots/chrome-toolbar-router-switch-ar-360.png** — NETWORKING
  concept, same cut — the shared chrome fails on every concept.
- **birth-shots/chrome-toolbar-py-loops-ar-360.png** — PYTHON concept,
  same cut — 3/3 courses reproduce the law's rows.

## The law's birth (pre-fix tree)

`bun tests/ci/chrome-toolbar-bounds.test.mjs` (full corpus) — exit 1,
selftest 4/4 PASS, **6 finding rows, one class**: ar@360 on all three
sample concepts → `row-overflow/titlebar` (content 338×70 vs box
326×70) + `clipped-by-ancestor/titlebar` («ملء الشاشة» rect
(311,118)…(355,162) passes the dw-stage-card box (16,104)…(344,386)).
en@360, ar@390, en@390: 0 rows. A second take reproduced the 6 finding
rows byte-identical (take2 archived). One deterministic hung op per
take (rb-actuators en@360 fonts evaluate at the 30 s bound — page
skipped, browser relaunched, disclosed; the same op class the FL18 runs
hit). Detector honesty note: the first birth attempt's clean control
reported 10 phantom rows — the .dw-land-player is max-md:fixed inside
.dw-land-side-col (overflow-hidden), and a fixed subtree escapes an
ancestor's overflow unless its containing block sits below the clipper;
the detector now models that rule (the phantom rows are gone, the real
defect rows unchanged).

## AFTER arc (rev 2) — the fixed tree, fresh standalone of the fix commit

THE FIX (src/components/concept/terminal-frame.tsx, 10+/4−): below sm
the decorative traffic dots yield (`max-sm:hidden` — aria-hidden, not a
tap target) and the row gap tightens one step (`max-sm:gap-2`); sm+ is
byte-identical. No button shrank: tabs keep min-h-44 + px, the ⤢ keeps
its 44×44 box, the player bar untouched. Freed slack goes to the URL
pill (flex-1), which un-crushes from a bare globe sliver to a real pill.

Shooter: `shoot-chrome-toolbar.mjs after` (same phone pattern, same
cells). Pinned per frame in after/MD5SUMS.txt (8/8 md5+name OK):

- **after/chrome-ar-360-titlebar.png** — THE HEALED DEFECT CELL. The ⤢
  button is WHOLE: full rounded square, arrows glyph centred, 17 px of
  clear margin to the card edge (pinned: over 0, was 12; fsRight 327
  vs cardRight 344 → fsCut −17, was +11). The Globe pill is wide. Dots
  yielded.
- **after/chrome-ar-360-full.png** — full page: titlebar clean, ⤢ whole
  with margin, pill wide; narration, stage, player bar, FABs all
  identical to the before full — the fix touches the titlebar row only.
- **after/chrome-ar-390-titlebar.png** — ⤢ whole (fsCut −17), pill wide.
- **after/chrome-ar-390-full.png** — full page clean, same as before
  except the dots yield and the pill gains their room.
- **after/chrome-en-360-titlebar.png** — EN control at the defect width:
  ⤢ whole with the same 17 px margin the AR cell now has — parity.
- **after/chrome-en-360-full.png** — full page clean.
- **after/chrome-en-390-titlebar.png** — ⤢ whole, pill wide.
- **after/chrome-en-390-full.png** — full page clean.

## The law GREEN (post-fix tree)

`bun tests/ci/chrome-toolbar-bounds.test.mjs` (full corpus, fresh
standalone of the fixed tree) — **exit 0, 0 finding rows**, selftest
4/4 PASS: ar@360 on all three concepts 0 rows (was 2 each), every other
cell 0 rows. Same deterministic hung op as both birth takes
(rb-actuators en@360, this time at the probe op — page skipped +
relaunch, disclosed; the cell's cleanliness is pinned by the shooter's
after/chrome-en-360 frames + the law-green txt row count). The birth's
6 finding rows are RETIRED by the one-class fix; the committed ratchet
stays the retired empty set (any future finding row fails the live
check).
