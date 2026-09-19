# Animation Laws

> Every law below was earned by a real failure (audit storm, loop defect,
> WCAG miss, bundle regression). New animations must satisfy all of them;
> the gates exist to make sure they do.

## A. SMIL laws (ambient loops, 480×270, pure SMIL)

1. **`const DUR = N` is mandatory.** The concept manifest
   (`scripts/gen-concept-manifest.ts`) parses `const DUR = N` from each loop
   file to size the audit/golden/sequence windows to the **full SMIL
   period**. A loop without it silently falls back to 11s and half its cycle
   goes unaudited. (This was a real blind spot: the old fixed 6s window
   never saw phases 6–14s, which is where the rb-distributed bounds defect
   lived for weeks.)
2. **keyTimes must span [0, 1]** and start at exactly 0.
3. **Value count == keyTimes count.** Derive one from the other, never type
   both by hand (the Ripple birth-defect class: a mismatched pair makes the
   browser ignore keyTimes entirely and the animation plays wrong while
   looking innocent at a glance).
4. **Seamless seam**: the first and last values of any repeating animation
   must be equal, or the loop visibly snaps at restart. The SMIL scanner
   (`scripts/scan-smil.mjs`) flags seam mismatches, count mismatches and
   keyTimes not starting at 0.
5. **No CSS filters in ambient loops** (perf law); glow is done with
   layered opacity strokes / radial gradients.
6. **Windowed events** (a pulse inside a long cycle): build them with
   `pulseAnim(start, rise, hold, peak)` from `ambient/shared.tsx` — it emits
   matched values/keyTimes pairs by construction.
7. **Every transition carries its own repeat**; fades ≈ 3% of cycle.

## B. Guided scene laws (960×540)

1. Scenes receive `{ step, stepT, labels }` and must be pure functions of
   them — the audit freezes them at stepT ∈ {0, .25, .5, .75, 1}.
2. **No CSS-keyframe geometry animation** (bounds/settle audits are blind to
   it — the audit-exclusivity law). Geometry changes via React props or
   framer-motion; opacity/color breathing may use SMIL.
3. Entrance motion: framer-motion springs must **settle** — the audit waits
   for 3 stable geometry snapshots; a perpetual spring = "unsettled"
   violation (fail loud, never flaky).
4. Text is never shadowed/glowed; elevation goes on cards, chips get the
   `glow`/`lift` props (rect only). `modTextSafe()` guards module-accent
   label colors.
5. Time flows **top-to-bottom** in timeline scenes (y ascending = later);
   causal replies depart exactly at their trigger's arrival y (see the
   TCP handshake scene for the reference pattern).

## C. Determinism laws (the freeze discipline)

1. `document.fonts.ready` before any measurement.
2. SMIL: `stage.pauseAnimations()` + `stage.setCurrentTime(t)`.
3. Springs: settle-wait before evidence extraction (probing early reads
   chips still at opacity 0 — a real contract-authoring bug).
4. The audit runs **exclusive** — no builds/typechecks in parallel (a
   concurrent tsc once starved the CPU and produced a 291-violation storm
   out of clean code).
5. The `/audit` route is test-only; production routes never mount it.

## D. Teaching-contract laws (`contracts/<id>.json`)

1. Every concept in the manifest MUST carry a contract — coverage is a
   gate, not a convention.
2. Clauses encode **causality**: order of events (`loopOrder`, `textOrder`),
   visibility windows (`loopWindow` — visible only inside its window),
   monotonic quantities (`loopMonotonic` — "the lease bar drains"),
   geometry relations ("the wrist never passes through the table").
3. Matchers use **Latin-stable substrings** (SYN, seq=, 443) so clauses hold
   in both AR and EN renderings; `lang: "en"` only for localized strings.
4. A clause passes with evidence or fails with evidence. No skip flags, no
   soft asserts.

## E. Pixel-truth laws (goldens)

1. A golden may only be certified from a **0-violation frame** — never
   certify a broken render.
2. Loop goldens are captured at **fractions of the full period**
   (0.1 / 0.35 / 0.6 / 0.85 × `loopPeriodSec`); guided at stepT=0.5.
3. **Deterministic schedule (guided frames)**: the screenshot fires at a
   FIXED 5.6s offset from scene mount — after every framer-motion entrance
   completes (staggered delays reach ~5.4s: packets 4.5s, py-exceptions
   2.3+i·0.18) and every spring has decayed. Settle-only screenshots land
   at a random moment per capture (springs read "stable" at 0.25px
   quantization while still wobbling; delayed entrances read "stable" at
   opacity 0 before they start) — that nondeterminism once produced a
   49-frame 0.16–2.6% run-to-run drift class. SMIL loop frames are frozen
   exactly and never had the problem.
4. Noise floor 0.15% of pixels. Above it = drift = gate failure.
5. **Intentional drift is promoted explicitly** (`bun run visual:regress --
   --promote`, or `-- --promote-current` right after a fresh plain run to
   skip the second capture) and committed with the change that caused it;
   unintentional drift is a regression to fix.
6. Diff images for every drifted frame land in `tests/visual/diffs/` — the
   failure is seen, not counted.

### Known audit limitation (documented honestly)

The deterministic geometry audit settles each state at ~1.2s and may
measure BEFORE deeply-delayed entrances (delay > ~1.9s) begin. Elements
hidden at opacity 0 are excluded from bounds/overlap at that instant.
Coverage for those elements comes from the goldens (captured at 5.6s,
fully rendered), the teaching contracts (settle + opacity-aware probe)
and the VLM sequence review (frames sampled at stepT 0.3/0.8). Extending
the audit's settle to 5.6s would cost ~+2h per full run — the tradeoff
is deliberate: fast audit gate every commit, deep pixel/semantic gates
on the same states.

## F. Motion standards (feel)

- Camera/scene spring: `{ stiffness: 200, damping: 26 }` (concept camera).
- UI transitions: 200–250ms, easing `[0.16, 1, 0.3, 1]` (expo-out).
- Spline easing for travelers on curved paths (linear velocity on curved
   paths reads as robotic; boundary times preserved so payload windows stay
   synced).
- Loops read as "alive": 9–14s periods, ≥3 distinct phases per cycle.

## G. Theme & accessibility laws

- Colors via CSS variables only (`--mod-*`, `--ink-*`, `--net-*`), never
  raw hex — Paper and Terminal are two token sets over one geometry.
- **Text contrast ≥ 4.5:1** (WCAG AA): `--ink-3` is banned for text fills
  (measured 2.28:1 paper / 3.25:1 terminal — the ink-3 → ink-2 sweep);
  module-accent labels use the brightened `--mod-*-text` tokens on
  terminal (the raw accents measured 3.2–4.6:1).
- Terminal dot-grid opacity ≥ 0.11 (invisible below).
- Arabic text: RTL layout, Arabic-first labels; Latin technical terms stay
  Latin.

## H. Claim discipline (VLM and humans alike)

Any visual complaint — "the packet fades mid-flight", "the label clips" —
is proven or disproven with **measured geometry**
(`scripts/probe-geometry.mjs` dumps per-phase bboxes/opacity) BEFORE code
changes. Frame sequences for motion claims (`bun run visual:sequence`).
Three independent witnesses settle disputes: geometry audit numbers, pixel
goldens, VLM frame sequences. The majority of VLM complaints in Step 8
were disproven by numbers; the ones that held were fixed.

## I. Bundle laws

- Concept-specific code ships via **static `import()` paths** in
  `lazy-registry.tsx` (one chunk per concept; Turbopack).
- The eager `registry.tsx` is audit-probe/server-only.
- The lazy/eager **sync test** must pass (`bun tests/lazy-registry.test.mjs`).
- Tooling (`scripts/`, `tests/`) is never imported by `src/`.
- Initial JS budget: **< 200KB gz** — measured by
  `scripts/measure-initial-js.mjs`, gated in CI.
