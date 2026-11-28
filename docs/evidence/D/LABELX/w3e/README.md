# LABELX rb+py all-steps census — w3e (Director IM 03:58, read-only)

## The order

Director 03:58 (verbatim anchors): "FINISH-LINE §1 'no label crosses a line or
another label'. Run the labelx probe on every robotics and Python concept,
s1..s5 × 1440/390/360 × ar/en, on the tip. Bank every RED row as JSON with an
owner from the claims table (rb → w6d/w0b, py → w7c/w8b/w1i). w2c5 covers
networking; skip it. No src bytes. One commit plus a REPORTS append, never
dropping lines."

The FINISH-LINE §1 box (docs/director/FINISH-LINE.md line 18, verbatim):
"No label crosses a line or another label, at 1440, 390 and 360
(`bbox ∩ polyline = ∅`)."

## What ran

- tip `8607329403ca0555e6b80b4dd7e33c3320a958f6` (origin/dev after pull
  --rebase), standalone build `k8FSkBGP4WU_UhHewT1yl` (one foreground
  `bun run build`; the w1i py-files hotfix + w6d's py-exceptions s1 re-stack
  + caption commits were in the tree).
- Runner: `docs/evidence/D/LABELX/w5c/labelx-census.mjs` BYTE-VERBATIM (the
  w5c fleet census; probe = the fl18 chain extracted byte-for-byte from
  tests/ci/fl18-net-3widths-label-crossing.test.mjs — w3e ←
  rb-label-crossing ← w2c's net law e4a0c030). Driven ONLY by its documented
  env knobs per shard (CONCEPTS / LABELX_WIDTHS / LABELX_LANG / LABELX_OUT /
  LABELX_SHOTS). Zero detector math re-authored; this bank owns zero src/
  bytes, zero law bytes, zero test:ci bytes.
- Driver: `scripts/w3e-labelx-rbpy-census.mjs` — shard table, per-shard
  spawn with a streaming log and a 540 s in-driver deadline that kills the
  whole child process group (runner + its throwaway standalone server +
  chromium — no orphans; `ps` verified clean after the last shard), and the
  merge with the owner join.
- Shards: 24 half-shards (course × width × lang, concepts split 8+7) —
  900 pages planned. Every shard exited 0 = the runner's detector selftest
  (wire-through-label FIRES, overlapping-label pair FIRES, occluded crossing
  SILENT, injector ran) passed 4/4 on EVERY shard. Per-shard elapsed
  202–290 s, under the 600 s cap (shard logs in shards/shard-NN/shard.log).
- Networking: skipped — w2c5's lane per the order.

## Results (census-rbpy.json, RED-ROWS.md)

- 900 pages probed; **911 rows** measured (11 multi-finding pages);
  **0 probe-error** (every page measured, no env holes).
- **791 geometry RED rows**: 672 `label-crosses-line` + 119
  `label-crosses-label`. By width: 1440→129, 390→325, 360→337. By lang:
  ar→385, en→406. By owner: **w6d 336 · w7c 336 · w1i 71 · w8b 27 · w0b 21**.
- 23 of 30 concepts have ≥1 RED row. Fully clean (no finding on any of
  their 30 pages): py-functions, py-types, py-variables, rb-actuators,
  rb-fsm, rb-see-think-act, rb-vision (py-types/py-variables also appear in
  the stage-missing list below — phone cells, not desktop).
- **120 stage-missing rows** — the w5c convention: attempts, NEVER findings.
  The runner's viewBox allow-list (960×540 | 390×680) cannot see the compact
  390×230 stages (the landed FL52/FL65 retires): 12 concepts × 5 steps ×
  {390,360} × {ar,en} = 120 exactly: py-conditions, py-dicts, py-exceptions,
  py-files, py-libraries, py-lists, py-loops, py-modules, py-operators,
  py-types, py-variables, rb-ik. The per-concept stage laws own those
  pixels; the labelx instrument is blind there by design (disclosed by w6d
  in the py-exceptions reopen).

## Owner join (post-hoc, the w5c OWNERSHIP.md convention — the runner stays pure measurement)

Per the Director's table + docs/team/claims/:
- rb-ros → **w0b** (FL65-RBFIT born-RED fix in flight, 50a8efdd) — 21 rows
- rb-rest → **w6d** (FL65-rb-rest-w6d claim) — 336 rows
- py-files, py-libraries → **w1i** — 71 rows
- py-lists → **w8b** (skip list) — rows within the 27
- py-loops/-modules/-operators s1|s3 → **w8b** (FL65-py-phone-fit-w8b landed
  fits), s2|s4|s5 → **w7c** (FL52-rows-w7c outstanding table) — 27 rows total
- py-rest → **w7c** (FL52-rows-w7c program) — 336 rows total

## Honest notes

- The 791 rows are the DETECTOR's verdicts (the accepted fl18 chain,
  selftest-verified per shard), banked unadjudicated — lane owners reconcile
  against their own instruments (the w6d f53784d4 "conflicting measurements
  reconcile first" precedent). This bank claims no fixes and re-authors
  nothing.
- Some classes overlap the fleet's landed work (e.g. rb-planning/rb-ik/
  rb-localization rows w5c's class-B+C/D commits retired) — the measured
  sigs differ (new steps/widths/classes on the current tip) and w6d's
  rb-kinematics gate red on this tip is already disclosed upstream; the
  rows are banked as measured, owners reconcile.
- 507 finding frames (shots, SHOT_CAP 40/shard) are banked under
  shards/shard-NN/shots/ named `labelx-<concept>-s<step>-<lang>-<width>.png`.
- Files: `census-rbpy.json` (meta + every row with owner/ownerBasis/shard),
  `RED-ROWS.md` (the RED table with owners + the stage-missing/probe-error
  disclosures + shard index), `shards/shard-01..24/` (per-shard scope JSON,
  scope txt, shard-log.txt with knobs/timing — the runner's live stdout
  including the per-page RED lines; banked as .txt because the repo
  ignores *.log, shots/).
- Read-only delivered: src/, tests/, package.json untouched by this commit.
