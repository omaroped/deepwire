# First-load pass (2026-12-07)

Branch `finish/first-load`, base main `ca4d46a2`.

Profile: 390x844 DPR 2, slow 4G (150 ms RTT, 1.6384 Mbps down) + 4x CPU via CDP,
fresh context per run, median of 7 runs (same profile as `budgets.json` d19).

| route | LCP main | LCP branch | FCP main | FCP branch |
|---|---|---|---|---|
| /ar | 1876 ms | 1616 ms | 1296 ms | 1116 ms |
| /en | 1888 ms | 1600 ms | 1184 ms | 960 ms |
| /ar/python/py-loops | 1632 ms | 1524 ms | 1588 ms | 1472 ms |
| /en/networking/nat | 1576 ms | 1492 ms | 1544 ms | 1460 ms |

CLS stays at or under 0.0006 on every route. `scripts/budgets.mjs` on /ar:
font preload 5 files / 216.8 KB on main, 3 files / 139.0 KB on the branch;
initial JS 181.5 KB gz on both; HTML 72.0 KB -> 71.6 KB.

Files:
- `faux-vs-real-bold.png`: one Arabic string in `var(--font-sans)` on main.
  Rows: 400, 700 (synthetic bold, same width as 400), the real Bold, 600
  (synthetic), the real SemiBold.
- `home-{ar,en}-390-before-after.png`: main on the left, branch on the right.
- `home-{ar,en}-1440-after.png`: the branch at desktop width (half scale).

The law `tests/ci/font-first-load.test.mjs` is red on main and green on the branch.
