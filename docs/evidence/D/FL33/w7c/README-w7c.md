# FL33/w7c — live two-strike re-run proof (FINISH-LINE §4 line 33 tick)

Per ORDERS 16:30 (claim 579066bb ACCEPTED): the tick rides the LIVE two-strike
re-run of w4's wired law (tests/ci/home-two-taps.test.mjs — born RED 61745393,
fix 3b6a2d4c, wired in test:ci) on the current tip. No twin law was built.

## Runs (production standalone builds, real chromium, full unsharded matrix per viewport)

| run | base | 390 ar+en | 1440 ar+en |
|-----|------|-----------|------------|
| run1 | 579066bb | 90 rows — 90 PASS / 0 FAIL | 90 rows — 90 PASS / 0 FAIL |
| run2 | 61621608 | 90 rows — 90 PASS / 0 FAIL | 90 rows — 90 PASS / 0 FAIL |

360 rows total, 0 rows ≥ 3 taps. Tap shapes from the row manifests:
- phone 390: every row 2 taps via drawer-row or glossary (nat included —
  the 3b6a2d4c header trigger path).
- desktop 1440: 30 rows × 1 tap (journey card) + 60 rows × 2 taps
  (glossary/palette).

## Base discipline

- run1 measured 579066bb; run2 measured 61621608 (the harness rebuilt after a
  supervision reset wiped BUILD_ID). Between the bases: 7dd65d87 (rb-ros scene
  fix — scene-internal), adffdea3 + 61621608 (docs/tests only). At staging time
  the tip is 06a09276 (http-https AR mirror — scene-internal, + finger law
  wired). git diff --name-only across all bases shows NO change under
  src/components/platform/, src/components/concept/concept-overlay.tsx, or any
  nav surface the law walks — the runs remain valid for the tick.
- Law file untouched (w4's). test:ci untouched. py-modules untouched (w1f).

## Environment disclosure

- Sandbox supervision resets checkout to main and wipes .next mid-session
  (several rebuilds; two attempts died to resets before this evidence). The
  two-strike pairs above are complete full-matrix runs — nothing sharded out.
- playwright 1.62.1 (bun resolution) needed chromium-1234: installed via CDN
  (`bunx playwright install chromium`), same as the D18 rounds.
