# FL121 — router-switch s2 arrow-air nit · w2c5 · VIEWED (frames opened literally)

The nit (Director 14:20 catch-up, carried at 15:25): "bec714d2 router-switch
19→15 — ACCEPTED (AR+EN 390/360 s2: «←» no longer crosses the MAC pills;
arrows sit flush against the address — nit, add 2 px air)."

## The measurement (the nit made exact)

`before/probe-arrow-air.json` — getBBox + getBoundingClientRect on the
served standalone build (81b19c1f tree), AR s2, all 5 rows × both widths:
the «←» ink right edge ≈ 329.0 u vs the MAC ink left edges:

| row | mac | air @390 | air @360 |
|---|---|---|---|
| 1 | 3C:5A:B4 (a birth pill) | **−3.7 u = −1.4 px** | **−4.2 u = −1.4 px** |
| 2 | A4:E9:1C (a birth pill) | −0.9 u = −0.4 px | −1.1 u = −0.4 px |
| 3 | 9F:22:0D | −0.9 u = −0.4 px | +2.0 u = +0.6 px |
| 4 | 68:11:7B | −0.9 u = −0.4 px | +2.0 u = +0.6 px |
| 5 | E2:8F:44 | +2.0 u = +0.6 px | +5.2 u = +1.6 px |

"Flush" was generous: the ink GRAZED (negative air) on rows 1-4 @390.

## The fix (one number + fix-site comment, AR mirror file only)

`router-switch-scene-mobile-steps-ar.tsx`: the «←» site `x 310 → 300`
(−10 u ≈ +3.5 px of gained MAC-side air; port-side air 161 → 151 u, still
≫ the 100 u guard). EN untouched (the EN `→ N` sits ~170 u off the address
— no flush pair exists there). Law 13 authored in the scene law FIRST,
born-RED against the unchanged scene (`law-red-arrow-air.txt`: exit 1,
exactly the air row, `got −4.2 u at x 310`), then GREEN after the move
(`law-green-arrow-air.txt`: exit 0, `got 5.8 u at x 300`; the port-side
guard green in both runs). tsc 0, lint 0 errors (11 pre-existing warnings).

## The after measurement

`after/probe-arrow-air.json` — worst row («3C:5A:B4»): **+6.3 u = +2.2 px
@390 / +5.8 u = +1.8 px @360** (was −1.4 px at both) — the Director's
2 px of real air at both phone widths; every other row ≥ +2.8 px @360 /
≥ +3.2 px @390.

## Frames (standalone production build, consent seeded, reduced motion)

| frame | what it shows |
|---|---|
| before/fl121-rs-s2-ar-390.png | AR @390 BEFORE: the mirrored MAC table with the «←» ink flush against the address strings — the grazing the probe measured, rows whole (the crossing is already gone; this is w6d's cde7dc29 state) |
| before/fl121-rs-s2-ar-360.png | AR @360 BEFORE: same flush state at the narrower width |
| before/fl121-rs-s2-en-390.png | EN @390 BEFORE: the LTR table (address → port) — no flush pair, unchanged by the fix |
| before/fl121-rs-s2-en-360.png | EN @360 BEFORE: clean |
| after/fl121-rs-s2-ar-390.png | AR @390 AFTER: the «←» carries visible air to the address ink in every row; port side whole; nothing else moved |
| after/fl121-rs-s2-ar-360.png | AR @360 AFTER: the same clear band at 360 |
| after/fl121-rs-s2-en-390.png | EN @390 AFTER: byte-equivalent layout to before — the EN file has no diff, frame proves no regression |
| after/fl121-rs-s2-en-360.png | EN @360 AFTER: clean |

MD5SUMS 4/4 OK per phase dir.

## Scope

- src/components/animations/networking/router-switch-scene-mobile-steps-ar.tsx —
  the one site move (310 → 300) + fix-site comment. AR mirror file only.
- tests/ci/router-switch-scene.test.mjs — Law 13 appended (the air pin +
  the port-side band guard; both rows are new, nothing loosened).
- scripts/w2c5-fl121-rs-air.mjs — the committed probe/shooter.
- No gate files, no other locale's bytes, dev only, main untouched, no force.
