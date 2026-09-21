# Visual Noise Floor (S105)

> Law: the pixelmatch threshold must be ≥ 3× the measured noise floor. If the
> floor is high, investigate **before** re-baselining — a high floor buried
> under a raised threshold is how real regressions learn to hide.

## Protocol

Five consecutive `visual:regress` runs, zero code changes between them,
against the committed goldens, on the pinned renderer
(`scripts/render-env.mjs` + `tests/visual/render-pin.json`), 6-concept
sample spanning all 4 modules (216 frames: ip-address, tls,
rb-see-think-act, py-loops, dr-battery, dr-gcs — guided + loop, ar/en,
paper/terminal). Machine: this sandbox (single machine — the two-machine
leg of S115 belongs to the Docker runner and is WAITING-HUMAN).

Raw per-run reports: `tests/visual/reports/floor1..5.json` (they carry the
full per-frame `ratios` map — added for this protocol).

## Result (2026-09-21, pipeline v2)

| metric | value |
|---|---|
| runs | 5 |
| drift in any run | **0** (216/216 pass × 5) |
| global max per-frame ratio | **0.0015 %** |
| global max run-to-run range | **0.0015 %** |
| worst class | `loop/dr-gcs` (0.0015 %) |
| threshold in use | 0.15 % |
| **safety factor** | **100× (law needs ≥ 3×)** |

Per-frame and per-class tables: `tests/visual/noise-floor.json`.

## History — why the floor was re-measured (the D-021 triage)

The first floor attempt (pipeline v1) measured **0.2–0.57 % on guided-4
frames** — above the threshold, with borderline frames flipping sides
between runs. Investigation (probe scripts under `scripts/probe-*.mjs`)
found three separate causes, each fixed:

1. **Geometry-blind settle** — the freeze's settle detector watched only
   `getBoundingClientRect` (quantized to 0.1 px). An element fading out has
   identical geometry at every opacity, so settle passed mid-fade and
   captures caught the card at random fade moments (5 solo captures → 5
   distinct hashes on py-loops guided-4). Fix: quantized opacity joined the
   settle snapshot (`tests/audit/in-page-audit.js`).
2. **Perpetual guided-scene animations (D-022)** — 11 `repeat: Infinity`
   opacity pulses sat in GUIDED steps across networking + robotics
   (mac-address radar rings, subnetting ×2, router-switch, dhcp, rb ×6).
   Guided scenes must reach quiescence (motion law); each was converted to
   a one-shot entrance pulse → hold, preserving the teaching visual. One
   in-code comment claimed an opacity pulse was "settle-safe" — falsified
   by the new instrument.
3. **`animations:"disabled"` on screenshots** — Playwright's flag cancels
   *finished* WAAPI animations (framer's one-shot keyframes), snapping
   their opacity off the value the freeze had settled to. Removed: the
   freeze itself (SMIL pause + opacity-aware settle + fonts.ready) is the
   single determinism mechanism.

After the three fixes the same 5-run protocol measured the 0.0015 % floor
recorded above — the plan's "0.00–0.02 %" calibration holds for pipeline
v2.

## Byte-identity note (S111)

PNG files of the same frame may still differ **byte-wise** between runs
(worst class: dr-battery terminal frames) while decoding to pixels within
0.0015 % — SwiftShader/Chromium rasterization is not bit-reproducible
across process launches at the 1–3 AA-pixel level. The determinism gate is
therefore **pixel-identity within the noise floor**, not file-hash
identity. Byte-identity can only be claimed on the pinned Docker renderer
running on identical hardware (`docker/render/Dockerfile`, WAITING-HUMAN).
