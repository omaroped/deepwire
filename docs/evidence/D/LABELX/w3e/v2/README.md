# LABELX rb+py all-steps census V2 — w3e (Director IM 07:40, read-only re-run)

## The order

Director 07:40: "re-run the same census on the CURRENT dev tip (ec1f23d6+; it
ran on 86073294, before c861e3a7, w5c fix-3 4359383b and w0b rb-ik 1fd05ecd).
Bank it as census-v2 with a per-owner delta table (closed / still open / new
rows) under the 06:26 owner split (w6d, w7c, w8b, w1i, w0b, w5c rb-planning).
Census evidence only, no product code. Push to dev as Omar, --no-verify, one
REPORTS entry."

## What ran

- tip `d020af0767bc9b6ed9e16f44b623ae76c21bc61d` (origin/dev after pull
  --rebase; past ec1f23d6, c861e3a7, 4359383b, 1fd05ecd — carries w7c's
  py-conditions compact redraw, w5c's fix-3 tick clamp, w0b's rb-ik debt
  fixes), standalone build `kGJIASukItDKSRYHt0zmB` (one foreground
  `bun run build`).
- Same instrument as v1: the w5c census runner BYTE-VERBATIM, env-driven
  shards (CONCEPTS/LABELX_WIDTHS/LABELX_LANG/LABELX_OUT/LABELX_SHOTS),
  driver `scripts/w3e-labelx-rbpy-census.mjs` extended ONLY with: the
  W3E_BANK bank-dir override, the 06:26 owner join (rb-planning → w5c),
  and the sig-exact delta computation. Detector math untouched.
- 24 half-shards, 900 pages planned, per-shard 203–304 s (under the 600 s
  cap), every shard's detector selftest 4/4 PASS (exit 0). Disclosed env
  repair: the sandbox wiped chromium_headless_shell-1234 again (third fleet
  occurrence) — reinstalled before shard 1; shards 1–2's first 8 s no-browser
  passes were discarded (the driver rmSync + re-ran them). ps verified clean
  after the last shard (no orphans).
- Networking skipped (w2c5's lane), same as v1.

## Results — v2 measured 485 rows: 332 RED, 153 stage-missing, 0 probe-error

v1 (tip 86073294, bank census-rbpy.json) had 791 RED. Delta, sig-exact keys
(course,id,step,lang,vw,kind,sig) — a fix that MOVED a label reads as a
closed+new pair; owners reconcile (disclosed):

| owner | closed | still open | new | v2 total |
|---|---|---|---|---|
| w5c (rb-planning) | 72 | 0 | 0 | 0 |
| w0b (rb-ros) | 21 | 0 | 0 | 0 |
| w6d (rb rest) | 130 | 134 | 0 | 134 |
| w7c (py program) | 216 | 120 | 0 | 120 |
| w8b (py-lists + s1/s3) | 12 | 15 | 0 | 15 |
| w1i (py-files/libraries) | 30 | 41 | 22 | 63 |
| **total** | **481** | **310** | **22** | **332** |

- The 22 new rows are ALL w1i's (py-files/py-libraries) — the lane is
  mid-rework (05:57 REJECT + reopen in flight); the sig-exact keys differ
  from v1's classes (the rewrite moved labels).
- Fully clean concepts in v2 (16 still carry ≥1 RED): rb-actuators, rb-ai,
  rb-frames, rb-fsm, rb-ik, rb-planning, rb-ros, rb-see-think-act, rb-slam,
  rb-vision, py-functions, py-operators, py-types, py-variables.
- v2 RED by width: 1440→104, 390→110, 360→118; by lang ar→155, en→177.
- 153 stage-missing rows = attempts, never findings (the w5c convention):
  the compact 390×230 stages are invisible to the runner's viewBox
  allow-list. 13 concepts on the phone cells (rb-ros JOINED the list — its
  680 canvas retired into the 390×228 band by w0b's landed fix; the probe
  is blind there by design, the rb-ros band law owns those pixels).
- By-owner counts above RE-ATTRIBUTE v1's rb-planning rows (banked w6d in
  v1) to w5c per the 06:26 split, so the delta is apples-to-apples.

## Files

- `census-rbpy.json` — v2 meta (tip, build, delta block, shards) + every
  row with owner/ownerBasis/shard.
- `RED-ROWS.md` — the v2 RED table with owners + the delta table + the
  stage-missing/probe-error disclosures + shard index.
- `shards/shard-01..24/` — per-shard scope JSON, scope txt, shard-log.txt
  (the runner's live stdout incl. per-page RED lines; banked as .txt — the
  repo ignores *.log), shots/ (finding frames).

Census evidence only: zero src/, zero law bytes, zero test:ci bytes touched.
