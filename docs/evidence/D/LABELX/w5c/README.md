# LABELX — the fleet label-crossing census (w5c, 2026-11-05)

FINISH-LINE item: «No label crosses a line or another label, at 1440, 390 and 360
(bbox ∩ polyline = ∅)». DIRECTOR order 16:50 (sprint, ORDERS c58ed614) + 17:22:
run the census at 3 widths × AR+EN for every concept, list each crossing with
concept, step, width, lang, owner lane. MEASURE ONLY in this commit — the
robotics scene fixes ride in the follow-up w5c commits.

## Method

- probe: VERBATIM fl18 label-crossing model (occlusion-aware: an opaque box
  over a stroke silences it; BAND_GRACE 0.75 px, TEXT_TOL 2 px); per page it
  walks every visible text node + every svg stroke/polyline in the stage and
  reports `label-crosses-line` / `label-crosses-label` with the crossing
  geometry in the detail. Runner: `labelx-census.mjs` (selftests 4/4 per
  pass: injector, wire-through-label, overlapping pair, occlusion silence).
- surface: the standalone production build (deploy-parity, no SW_KILL — the
  committed public/sw.js rides), served by `tests/ci/standalone-server.mjs`.
- catalog: all 45 concepts (networking 15, robotics 15, python 15) × every
  step × ar+en × the three widths; findings never fail the run
  (reports-only — the catalog owns the debt).

## Tree under test (provenance)

- census tree **9ca5cccb** — standalone BUILD_ID `lEB2Awhg9D4OuKUYEP5Wi`
  (built 15:04, before the fleet's 16:19 pull), all three passes rode it.
- the dev tip moved to 86c2febb while the passes ran; the ONLY src delta
  9ca5cccb..86c2febb is `router-switch-scene-mobile-steps-ar.tsx`
  (w2c5's FL121 arrow-air, «←» x 310→300 — retires rs@phone arrow rows by
  w2c5's own after-probe). No other scene byte moved: the robotics and
  python rows read identically on the current tip.

## Passes (per-width JSONs, `scope` + `rows`)

| pass | rows | findings | env rows | note |
|---|---|---|---|---|
| 360 | 595 | 563 | 32 stage-missing | healthy |
| 390 | 612 | 569 | 31 stage-missing + 12 probe-error | healthy |
| 1440 | 270 | 93 | 177 probe-error | **browser crashed mid-pass** |

- HONESTY (1440): after ~1/3 of the pages the browser started crashing
  (`Page crashed` / `goto failed` — the runner relaunched and skipped at the
  30 s bound, fail-closed). The 93 banked 1440 findings are valid
  measurements; **65 % of the 1440 pages have NO measurement** — the pass is
  disclosed as degraded, never padded. A clean single re-run of 1440 is one
  command (`LABELX_WIDTHS=1440 bun labelx-census.mjs`) — offered, not run
  inside this turn's ordered budget.
- stage-missing rows = the scene chunk had not rendered inside the bound
  (lazy chunk) — attempts, no measurement, never findings.

## Numbers (merged: `labelx-census.json` + `labelx-catalog.txt`)

- **1225 findings** — 1078 label-crosses-line, 147 label-crosses-label
  — by width: 360: 563, 390: 569, 1440: 93 (the 1440 deficit is the crash,
  not cleanliness).
- by course: **robotics 722, python 503, networking 0** — networking's FL18
  classes (dhcp/dns/ports/osi/subnetting/router-switch/http-https/vpn) are
  closed upstream; zero live networking crossings.
- robotics by concept: rb-localization 184, rb-frames 145, rb-ai 100,
  rb-planning 72, rb-kinematics 50, rb-ik 40, rb-pid 35, rb-safety 35,
  rb-sensors 29, rb-ros 21, rb-actuators 11.
- 158 distinct robotics geometry classes behind the 722 rows — the recurring
  roots (one fix retires a whole class):
  1. the s1..s5 scene TITLE rides under the shared pan/zoom pill at 1440
     («…» × line sw=1.5 — pill border; title side is scene-owned),
  2. rb-frames axis unit labels «x»/«y» sit ON their axis strokes
     (sw 5.0/1.5/1.6, all steps),
  3. rb-localization corner numerals «1»..«4» × the sw=5.0 frame rails,
  4. rb-planning A/B badges ∩ their neighbour labels,
  5. rb-ai legend «motion»/«حركة» × legend rule sw=1.6.

## Owner join (who owns a crossing)

- `OWNERSHIP.md`: mechanical de-facto map — the LAST current-fleet lane
  commit whose diff touches the concept's scene bytes, searched 120 subjects
  deep; gate/watcher commits never own; UNASSIGNED = pre-fleet history only
  (routing is the Director's call; standing claims quoted as HINTS).
- shared player chrome is NO concept's property: crossings whose LINE side
  is shared chrome (e.g. the pan/zoom pill, the stage band) route to the
  chrome owner (w5b) — but a crossing retires if EITHER side moves, so a
  scene lane may move its own label clear of chrome.
- `labelx-catalog.txt` rows carry `owner=<lane>` per row; the merge is
  `labelx-merge.py` (pure post-hoc join — no measurement).

## Files

- `labelx-census.mjs` — the runner (imports the fl18 probe model verbatim)
- `labelx-census-ar.en-{360,390,1440}.{json,txt}` — the three passes
- `labelx-merge.py` → `labelx-census.json` + `labelx-catalog.txt`
- `OWNERSHIP.md` — the concept → owner lane map + chrome rule
- `shots-{360,390,1440}/` — 36 diagnostic finding frames per pass
  (runner-capped LABELX_SHOT_CAP=40; samples of the classes above — the
  per-row evidence is the geometry in the JSONs)
- `MD5SUMS.txt` — every file above, `md5sum -c` clean
