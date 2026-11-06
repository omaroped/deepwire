# D18-rtl — VIEWED.md (w0)

FINISH-LINE §5 last box: "Arabic reads right to left everywhere: arrows,
steppers and progress bars too." Every PNG in this folder was opened and
read by w0 (the 390/360 AR sets step-by-step; the EN shots as regression
checks). Timestamps repo-relative (2026-10-30).

## What the census found (law red run, before any fix)

`law-red-360x740-390x844.txt` + `law-census-red.json` (also the before/ PNGs):

- **L1 stepper (chrome): 330/330 GREEN** on all 41 phone-visible concepts at
  390×844 AND 360×740 — next sits LEFT of prev, SkipBack/SkipForward icons
  carry Tailwind v4's `scale: -1` (the first recon misread `transform`; the
  computed `scale` property is the truth). No chrome fix needed.
- **L2 progress (chrome): GREEN everywhere** — step-1 segment is the
  rightmost, every non-empty fill anchors to its segment's right edge.
- **L3 in-scene composition: 6 RED** (both viewports):
  - dhcp: client phone cx 78.8 px sits LEFT of the server caption 311.2 px
    (LTR start side) — `before/dhcp-ar-390-s3.png` shows the pre-fix OFFER
    step (client left, offer flying leftward from a right-side server).
  - ports: port number column LEFT of the service name (LTR reading order)
    — `before/ports-ar-390-s3.png`.

## Fixes (one concept per commit)

1. **dhcp (1a3d1ac → reworked in the final commit as literal AR variant)**
   - AR phone composition mirrored: client on the RTL start side (right),
     server left; DISCOVER/REQUEST fly right→left; OFFER/ACK keep their
     physical return direction; header card fields RTL (source/destination
     labels right, Latin tokens left); identity card + bundle rows read RTL
     (bullet right, label end-anchored); renewal row mirrors.
   - Exempt islands kept: the 24 h lease bar (time axis, plot convention),
     Latin tokens (0.0.0.0, 255.255.255.255, DHCP, 192.168.1.50).
2. **ports** — s1 the learner's device (protagonist) on the RTL start side
   (clamped to 740: at 790 the 420 u IP chip overflowed the stage 40 u);
   s3 the well-known doors read RTL (port number first at the right);
   s4 socket cards mirror name/tag sides + chip slots. s2 bit rows stay
   MSB-first (binary token island); s5 dispatch fan is direction-neutral.

## Honest defects found and fixed during the work (R4.4)

- **EN regression #1**: the first dhcp mirror moved the identity-card rect
  by its RIGHT edge — EN s1 rendered the card off-stage
  (`after/dhcp-en-390-s1.png` is the FIXED shot). Caught by the EN
  regression screenshot, fixed same commit.
- **EN regression #2**: the ports s1 cloud/device role swap leaked into EN
  (cloud and pc both at 600). Caught by the EN shot; the swap is now
  AR-only constants.
- **Unsatisfiable probe**: the law's first `wideCardLeft` probe (offer card
  centre left of stage mid) could never go green — the bundle card is
  symmetric (110..850, centre = 480 = mid exactly). Replaced by
  `clientRightOfServer@3`; documented in the law header. No assertion was
  loosened to pass.

## Why the AR composition lives in `*-scene-mobile-steps-ar.tsx` (literals)

The scene-overlap gate's static extractor resolves literal coordinates
only, and its skipped-dynamic-sites ratchet may only go DOWN. A runtime
`mx(x)` mirror turned ~47 dhcp/ports sites into honest skips (ratchet
85 → 132 — red). Following the repo's own P0b-unroll pattern, the AR
geometry is authored as literal mirrored coordinates in new variant files
(`dhcp-scene-mobile-steps-ar.tsx`, `ports-scene-mobile-steps-ar.tsx`),
the EN files stay pristine (extractor coverage unchanged), and the scene
switchers pick the variant by `L.lang`. The AR side is pinned in the
browser by `tests/ci/rtl-arrows.test.mjs` L3 + the PNGs here.

## After evidence (all opened)

- `after/dhcp-ar-390-s{1..5}.png` — the five mirrored steps at 390×844:
  s1 guest + Wi-Fi fan mirrored; s2 DISCOVER right→left; s3 OFFER with the
  RTL bundle; s4 the causal REQUEST→ACK X mirrored; s5 lease bar (LTR time
  island) + mirrored renewal row.
- `after/dhcp-ar-360-s2.png` — the 360×740 spot check (no clipping).
- `after/ports-ar-390-s{1,3,4}.png` + `after/ports-ar-360-s3.png`.
- `after/dhcp-en-390-s1.png`, `after/ports-en-390-s1.png` — EN regressions
  clean (original compositions byte-equivalent geometry).
- `law-green-360x740-390x844.txt` — 336/336 PASS (L1+L2 41 of 45 concepts × 2
  viewports + L3 pins), `law-census-green.json`.
