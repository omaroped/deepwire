# Finish-line evidence on fa3eeb61

Commit under test: `fa3eeb61c3f5d167d7952201132555c5ade23f17` (cloud/finish).
Every run is on a fresh `bun run build` of that commit, Chromium from the pinned Playwright.

## Gate commands
| Command | Exit |
|---|---|
| `bun run typecheck` | 0 |
| `bun run lint` | 0 |
| `bun scripts/scan-smil.mjs` | 0 |
| `bun run test:lazy` | 0 |
| `test:ci` (all 258 laws, one at a time, in 4 slices of the exact `test:ci` list) | 0 on every law — see `test-ci-258.tsv` |
| `bun run gates:ci` | 0 |

`gates:fast` is `gates:commit && gates:ci`, and `gates:commit` is typecheck, lint, scan-smil, test:lazy, test:ci. Every part exits 0 above.

## Evidence laws (D18, D19, landscape, A11Y)
`exits.tsv` holds the exit code and run time of each; the full output is in the matching `.txt`.

| Law | Covers | Exit |
|---|---|---|
| `d18-fit` | D18 one-screen fit at 390 and 360 | 0 |
| `d18-phone` | D18 phone text floor and fit | 0 |
| `d18-landscape` | landscape phone | 0 |
| `d19-cwv` | D19 performance budgets (budgets.json) | 0 |
| `a11y-chrome` | A11Y keyboard walk and focus on site chrome | 0 |
