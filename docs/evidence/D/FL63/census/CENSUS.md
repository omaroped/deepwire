# FL63 (FINISH-LINE line 63, w8b) — rb-slam-fold style FIRST-VIEW census, tip a606ef3, 2026-11-02 ~21:0xZ

ORDERS 20:28: run the rb-slam-fold style first-view check across ALL robotics
concepts at 390 and 360, AR and EN; push the census as wip; take the worst
concept. Scope = all 15 robotics concepts (rb-kinematics measured too — its
fix lane is w5c's per the standing queue; the census only measures).

Method (the rb-slam-fold probe pattern, now generic): the SERVED production
build (one `next build` EXIT=0, standalone server, BUILD_ID of this run —
dev-server OOM precedent avoided per orders), phone dialog 390x844 + 360x740
DPR2 isMobile hasTouch SW-blocked, terms seeded, deep-linked `?step=1..5`,
settle 1.5 s. Per page the probe measures INSIDE the bounded `.dw-stage-frame`
window (the overflow-hidden/scroll first view): `clipPx = scrollHeight -
clientHeight`, the stage svg bbox vs the fold, and every text-bearing block /
data-dw marker / button classed FULLY-BELOW the fold or CUT by it.
300 rows, 0 failed: docs/evidence/D/FL63/census/firstview-census.json.
Probe: scripts/fl63-firstview-census.mjs (committed this commit).

## Ranking (text blocks below the fold, then max clip)

| concept | below-fold surfaces (of 20 = 5 steps x ar/en x 390/360) | max clip 360 | max clip 390 | first below-fold text |
|---|---|---|---|---|
| rb-sensors | **20/20** | 460 | 377 | `p "خمس حواس على جسد واحد…"` + `span "المُشفِّر"` (the five-sensor legend) |
| rb-slam | 20/20 | 455 | 370 | hint/coverage/pills — the ACCEPTED rb-slam-fold scroll region (law S5-F5 keeps the panel below the map; its §5 table strip is ON the first view) |
| rb-fsm | 0/20 | 62 | 16 | — |
| rb-see-think-act | 0/20 | 0 | 0 | — |
| 11 others (actuators, ai, frames, ik, kinematics, localization, pid, planning, ros, safety, vision) | 0/20 | 353–357 | 353 | — |

## Worst concept: rb-sensors

The five-sensor legend — `المُشفِّر / IMU / الليدار / فوق الصوتي / الكاميرا`
(encoder / IMU / lidar / ultrasonic / camera), the colour→sensor identity of
EVERY drawn field (cone, FOV wedge, rays, triad, wheel ticks — DIRECTOR.md §5
rb-sensors) — lives ONLY in the below-fold MPanel (s1) or partial per-step
swatch rows, and the step narration `p` sits with it: 20/20 surfaces have
their teaching text fully below the first view, 258–291 px down a 184 css
(360x740) / 240 css (390x844) window. At 390 the stage svg itself FITS the
first view (botIn 233.5 <= 240) — only the text is exiled; at 360 the svg
bottom (245.4) clips 61 px — the disclosed tall-composition class.

## Disclosures

- The uniform 353–357 px clip on 11 of 45 concepts with ZERO below-fold text blocks
  is the svg itself (tall in-frame scene composition scrolling at full scale
  inside the bounded frame) — the d18-fit disclosed scene-redraw debt,
  scene owners', never a shrink (d18-fit F-rows stay 176/176 green).
- rb-slam's 20/20 below-fold rows are its ACCEPTED post-r2 state (the fold
  law's own F5: hint/coverage/pills stay below the map as the scroll region).
- One production build reused for the whole census (SW_KILL not set; build
  log /tmp/fl63-build2.log EXIT=0); three zombie standalone servers from
  earlier lanes were killed before the build could fit the sandbox's RAM
  (build attempts otherwise died silently — disclosed, not a code failure).
