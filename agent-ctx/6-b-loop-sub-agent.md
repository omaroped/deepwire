# Task 6-b — rb-localization ambient loop rebuild (loop sub-agent)

Task D6 sub-agent 6-b · branch dev · no commits (parent merges)

## What was built

**1. `scripts/d6-loop-samples.mjs` (NEW — the generator)**
- Imports the REAL filter run (`buildLoopRun`/`loopStart` from `src/lib/localization/scenario.ts`) and the kit's ONE world→screen conversion (`fitView`/`q2` from `rb-kit/units.ts`). Bun runs the TS natively.
- Map: `fitView({minX:-0.4,minY:-0.4,maxX:8.4,maxY:6.4}, 480, 270, 10)` → **PXM = 36.76 px/m, ORIGIN = (92.96, 245.28)** — emitted into the samples module together with precomputed wall/landmark/robot screen coords.
- Clock: 65 keyTimes (t = i/64 → 0.5 s steps). One cycle = 16 keyTimes = 8 s: **move kt 0..5 (smoothstep) → sense kt 5..10 (sensing only weighs — values rest) → resample kt 10..14 (smoothstep) → hold kt 14..16**. 32 s = 4 cycles; the kidnap opens cycle 4.
- Visible cloud = particle indices 0..47 of every state array (`N_PARTICLES_VIS = 48`).
- **L4 seam, by construction + measurement**: every emitted string satisfies `values[0] == values[64]` (98/98 checked at generation, hard-fails otherwise). The kidnap cycle's resample beat LANDS ON the loop's `first` cloud so the wrap is pixel-exact; the generator measures the equivalence and bakes it into the emitted header: **est(after₄) − est(first) = 0.264 m** (both are the filter's converged belief at loopStart; all 4 cycle errors 0.33/0.29/0.17/0.16 m ≤ 0.7 law), **rms per-particle hop 0.506 m = 18.6 px** spread inside the 2 s converge glide.
- The two cloud groups + two robot groups crossfade at the kidnap over **exactly 400 ms** (`KID = [0.75, 0.7625]`); the wrap hands back over another 400 ms (`WRAP = [0.9875, 1]`) between groups whose pixels coincide.
- Emits `CAP_MOVE/SENSE/RES/KID` (one caption per cycle — the arithmetic forces this: three ≥ 2.5 s-plateau captions cannot fit inside an 8 s cycle once Timed's 3 % fades (0.96 s each at 32 s) are paid) and `KID/WRAP/OP_KT/OP_A/OP_B` masks.
- Deterministic: ran twice, `diff` clean, byte-identical (92,853 bytes, 209 lines — under the 400-line file-size cap). Asserts fail the run (exit 1, nothing emitted) on any violated law.

**2. `rb-localization-loop-samples.ts` (GENERATED, do not hand-tune)**
Pure data: DUR=32, KT, N_PARTICLES_VIS, PXM/ORIGIN, WALLS_S, LM_S, CH_W/CH_H, ROBOT_B, P_VALUES (48), P_VALUES_KID (48), R_T, R_ROT, the caption windows, KID/WRAP, OP masks. No user-visible text. The seam assertions + measured numbers live in its header comment.

**3. `rb-localization-loop.tsx` (REWRITE, 186 lines)**
- Static room: 4 wall lines (stroke 3) + 4 beacons (card circles r 5.2, Latin digits 1–4 via ALbl, fs-scaled).
- Two 48-dot cloud groups (r 2.2, `var(--net-violet)`, opacity 0.75) — each dot is `<g><animateTransform translate values={P_VALUES[i]} keyTimes={KT} dur=32s begin=0 linear/><circle/></g>`.
- Two robots: pre-kidnap robot A = nested `<g translate (R_T)> > <g rotate (R_ROT)> > glyph` (the D4 nested-child pivot fix); post-kidnap robot B = STATIC at ROBOT_B (== loopStart on screen — kidnapped robots relocalize while stationary, and that pose IS the L4 wrap pose). Kit-style glyph: 0.40×0.30 m chassis, two dark wheel bars, one green heading notch.
- Opacity crossfades: literal `values="1;1;0;0;1"` / `"0;0;1;1;0"` over `keyTimes="0;0.75;0.7625;0.9875;1"` — inlined as literals ON PURPOSE so scan-smil/scan-smil-law0 statically verify count/span/mono (they pass). Keep in sync with the samples' OP_* exports.
- Captions: ONE centred slot (240, 256 — below the south wall at y≈245.3, in the D4l safe area), 4 Timed windows, amber/green/violet/danger, `fs()` ×1.42 below 520 px viewport.
- Header comment states: 32 s period, L1–L6 honored, the one-clock claim (98 animateTransforms share dur/begin/KT), kidnap-every-4th-cycle, the L4 seam mechanics. `export { RB_LOCALIZATION_LOOP_LABELS }` kept (registries green).

**4. `rb-localization-loop-texts.ts` (REWRITE)**
AR first, EN mirror: `ariaTitle` + `capMove/capSense/capRes/capKid` (the brief's four captions verbatim) + updated `RB_LOCALIZATION_LOOP_LABELS` describing the new loop.

## Verification (all exit 0)
1. `bun scripts/d6-loop-samples.mjs` ×2 → byte-identical ✓ (summary: 48/200 particles, 65 keyframes, 98/98 strings seamed, est dist 0.264 m, rms hop 18.6 px, plateaus 6.08/6.08/6.08/5.44 s)
2. `bun run typecheck` ✓
3. `bun scripts/scan-smil.mjs` → 0 findings ✓ (206 elements, 146 dynamic attrs skipped)
4. `bun tests/ci/no-arabic-literals.test.mjs` → 23/23 ✓
5. `bun tests/ci/rb-localization-filter.test.mjs` (untouched) ✓
Extra: `bun run lint` 0/0 · `scan-smil-law0` ✓ · `gate-period` 0 new · `scan-file-size` OK (samples 209 lines) · `rb-ik-loop.test.mjs` (untouched) ✓ · `generated-registry`/`no-inline-bilingual`/`ambient-visibility` ✓

## For the parent (not 6-b's files)
- **gate-motion-map**: `ambient/rb-localization` gains 8 NEW unmapped movers (`animateTransform:2-4`, `animate:4`, `Timed#1-4`; `:1`/`animate:1-3` were already baselined). Ratchet with `--update-baseline` at merge, or add `motionIdeas` to `src/content/robotics/rb-localization.ts` and claim the movers — claims were impossible for 6-b because the content declares no `motionIdeas` yet.
- **scan-typography**: 6 pre-existing NEW findings, all in the concurrent 6-a/other files (`layout-specimen-texts.ts`, `mac-address-scene.tsx`, `rb-ik-scene-parts.tsx` ×2, `rb-kit/units.ts`, `rb-localization-scene-labels.ts`) — none from 6-b.
- `docs/motion-map/rb-localization.md` regenerates clean (no data-idea claims in the loop → no drift beyond the ratchet above).
- Loop filmstrip evidence (`rb-localization-loop-strip.png`) is still owed by the D6 evidence step; the loop's DUR is read from source by the strip tooling pattern.

## Design decisions worth remembering
- One caption per CYCLE (not per beat): with DUR = 32 s, Timed's fixed 3 % fades cost 1.92 s per window, so a 2.5 s beat window cannot hold a 2.5 s plateau — the four captions teach one idea per 8 s cycle (L3-safe, measured 5.44–6.08 s plateaus).
- The post-kidnap robot is STATIC (not driving cycle 4's truth): driving would end the loop 1.1 m away from the wrap pose and break L4; a kidnapped robot relocalizing while stationary is also the honest story.
- The resample-beat pin is documented in the generated header as a MEASURED equivalence (0.264 m estimate distance), not a silent fudge — L4's letter (last frame == first) over the alternative 400 ms wrap-shimmer between two different converged clouds.
