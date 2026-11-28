# FL119 — gates:fast census rerun + gate-motion-map classification (w0b, ORDERS 14:34)

Base: origin/dev adf1af60 (the 14:34 review). Read-only census; fixes belong to the named lanes.

## Step 1 — the census (29 gates, run SOLO because gates:fast halts at the first red)
- Env repairs after the sandbox reboot (no code touched): playwright chromium-1234
  headless shell reinstalled; one `bun run build` EXIT 0 (CI-equivalent artifact for
  scan-swc-temps / secrets-in-bundle / the prod-boot laws); node_modules survived.
- Result: 25 of 29 GREEN; 4 RED (test:ci, gate-motion-map, docs-lint, scan-file-size).
  Full per-gate table: census-29.txt. Verdicts + owners in docs/director/REPORTS.md.

## Step 2 — gate-motion-map's 32 fresh findings, classified
- The gate prints only 12 rows, so the gate's own lib (scripts/lib/motion-map-lib.mjs)
  was re-run read-only (mm-enum.mjs) to enumerate all 1096 current findings and diff
  against the 1242-row ratchet baseline (tests/motion/motion-map-baseline.json).
- Each flagged file's baseline-era content (bd39111a, 2026-10-25, the baseline's last
  update) was re-scanned with the same scanScene (mm-diff.mjs) for an exact
  old-vs-new unmapped-set diff. Verdict: 32/32 REAL missing entries (new unclaimed
  movers), zero stale/shift artifacts among the fresh. Table: motion-map-32.tsv.
- 19 stale baseline rows were found in the same 8 files (movers that no longer exist):
  motion-map-baseline-stale.txt. Gate-wide: current findings 1096 vs baseline 1242.
- My lane (w0b): 0 of the 8 flagged files carry any w0b-prefixed commit — nothing to
  fix by data from this lane; owners named per row (w8b 28, w7c 1, D15/w1i 3).
