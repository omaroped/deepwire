# P03 DISCOVER — Drones sweep findings (compiled 2026-10-01)

Scope: 17 drone concepts — 17 guided trios + 17 ambient loops.
Inputs: P03-W1 specs (docs/plan/anim-specs/dr-*.md ×17 + dr-ambient-census.md) + P03-W2 capture/VLM sweep (102 shots; reports upload/peers/sweep/reports-p02/py-dr-*.txt).

## 1. VLM sweep pattern

- Desktop 1440: 27/34 PASS. Scene-specific desktop defects: **dr-flight-time** symbols box overlaps law box (ar+en); **dr-rc-chain** ar callout overlaps Tx·6CH outline; **dr-gcs** en "air telemetry" label collides with connector lines. Everything else page-level (390 clipping / journey void — same as P02).
- Worst concepts: dr-flight-time 0/6 PASS, dr-gcs 1/6, dr-rc-chain 1/6.
- dr-sky-conditions + dr-types VLM reports pending (429 ×2) — retry before BUILD gate.

## 2. SMIL law violations (P03 BUILD primary target)

- **14/17 guided scenes contain SMIL** (guided must be stepT/framer-driven; ambient SMIL engine is lawful).
- Epicenter: **kit.tsx (1008 L, >400 law)** ships SMIL Rotor/MotorGlyph/PlaneSide/AntennaGlyph used across scenes (flight-controller ×9, gcs ×8, esc-pwm FlowDot ×7, radio-link FlowDot ×8/Wire-flow ×6 etc.). One framer-driven conversion of the 4 kit glyphs clears most scenes.
- Scene-local SMIL to convert per scene: dr-types ×2 (propeller rotate :204, radar sweep :271), dr-radio-link ×8 (sine dashoffset :104, dial rotate :118, antenna breathing :158, gauge width :179 — must couple to stepT like signal bar :173, noise/ray opacity :223/:239, telemetry cascade :269, FPV triangle :299), dr-esc-pwm core pulse :110-111, anatomy :257, control-modes :153/:189/:204/:209, build-to-fly :71/:78/:103, brushless :84/:115/:188/:191, battery :207, power-grid :179/:315, rc-chain :86/:171.
- Dead `<animate fill>` no-op dr-gcs-loop.tsx:47 (ambient, dead code).
- Side effect: framer conversions come under MotionConfig → reduced-motion coverage improves (Q6.2).

## 3. Narration-vs-scene conflicts (~16, SME-GATED — do not touch numbers)

Full list in specs; hardest: dr-flight-time sliders 2500-20000/6-40 vs content 4000-22000/10-40; 28.5/14 vs computed 28.6/14.3; dr-esc-pwm servo claimed but not staged; dr-types "four then six then eight motors" vs static 4-rotor; dr-four-forces weight arrow fixed vs "shortens/stretches", "turns red below" vs gray dots; dr-sky-conditions five static claims; dr-power-grid 22.2 V vs drawn 4S vs telemetry 12.6 V in one scene; dr-control-modes AI branch + "watch the link vanish" vs oscillating opacity; dr-gcs "drag a waypoint" vs inert buttons; dr-brushless RPM climb vs static bars; dr-quad-dynamics no numbers staged at all.

## 4. Cross-concept numeric contradiction (SME)

KV **500** (propulsion-choice, receipted) vs **520** (brushless MOTOR_KV, build-to-fly). Also kit Readout 11px / ALbl 11-13px under the 14px label floor; inert `data-motion-map` on kit Rotor (battery-scene:339, prop never forwarded).

## 5. Structural

- All 17 trios lack -scene-texts.ts (Q5.4 split never applied to drones module) — Q-track, not BUILD.
- 13/17 ambient loops carry Latin identifier literals in .tsx ("ALT 120 m", "DUTY 25%", "2.4/5.8 GHz") — zero-prose-literals extension territory (Q8.1).
- Reduced-motion: no SMIL teaching motion gated (systemic; improves via framer conversion).
- Benchmark: dr-flight-time is the module's clean reference (zero SMIL, computed/state-driven); drone loops near networking bar except dr-quad-dynamics / dr-power-grid / dr-control-modes (chip+glow assertions, no measured quantity).

## Gate prediction (BUILD entry)

typecheck/lint/lazy/ci green at HEAD; scan-smil currently 0 findings (guided SMIL invisible to it — spec law, not gate); 45 UNVERIFIED facts logged for SME; quiz receipts complete (17/17).

## BUILD plan

- P03-B1: kit.tsx 4 glyphs → framer (clears kit-level SMIL in dependent scenes) + 3 VLM overlap fixes (dr-flight-time, dr-rc-chain ar, dr-gcs en) + gcs-loop dead animate.
- P03-B2: scene-local SMIL → stepT/framer conversions (§2 list).
- SME items untouched; verify via typecheck/lint/test:ci + recapture 3 overlap concepts.
