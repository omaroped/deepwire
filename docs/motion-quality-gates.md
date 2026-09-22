# Motion quality gates — the spec before the code (S289)

> The three new audit gates of the Motion Constitution, specified like
> contracts: input, math, verdict, budget. Fixtures-before-trust (S290)
> ships a deliberately-broken scene per gate; the kill lists (S291) name
> every historical defect each gate would have caught.

## Gate A — Period truth (S294: declared-vs-actual)

- **Input:** the built scene/loop module's SMIL tree + the manifest's
  `loopPeriodSec` / scene `DUR`.
- **Math:** actual period = LCM over every timed child of its own `dur`
  (and each `begin` offset folded in); fractions use exact rational LCM
  (no float periods).
- **Verdict:** |declared − actual| < 0.001 s ⇒ pass; else FAIL naming the
  element whose dur breaks the LCM.
- **Budget:** ≤2 s per scene (static analysis, no browser).

## Gate B — Seam continuity (S295: the loop joins invisibly)

- **Input:** the frozen audit page at t=0 and t=period (per animated
  attribute of every element inside `<animate>`/`animateTransform`).
- **Math:** for each attribute, `state(0)` vs `state(period)` distance in
  user units; opacity/transform decomposed to (x,y,angle,scale).
- **Verdict:** max distance ≤ 0.5 user unit and opacity delta ≤ 0.01 ⇒
  pass; else FAIL naming attribute + the two states.
- **Budget:** ≤6 s per loop (reuses the audit freeze route + pause/setCurrentTime).

## Gate C — Velocity continuity (S296: no invisible velocity flips)

- **Input:** every cubic-bezier `keySplines` segment + its keyTimes.
- **Math:** spec-exact bezier evaluation (Newton–Raphson on x(t) to 1e-7),
  segment endpoints → per-element velocity series; flip = sign change
  between adjacent segments at a shared keyTime that the narration does
  not declare (a declared bounce whitelists via the clause).
- **Verdict:** zero undeclared velocity flips ⇒ pass.
- **Budget:** ≤3 s per scene (static).

## Gate D — Motion-map (S303: Law #3 becomes data)

- **Input:** per concept, the declared `motionIdeas[]` vocabulary
  (`src/content/{module}/{id}.ts`) and both scene files' JSX trees
  (guided scene + ambient loop), scanned statically.
- **Schema:** two levels — the concept declares ideas
  `{ id, ar, en, steps }` (kebab ids, steps 0–5, 0 = ambient-only
  rhythm); every moving element claims one via
  `data-motion-map="{elementId}:{ideaId[+ideaId…]}"` on its claim
  carrier: the immediate JSX parent for raw SMIL, the element itself
  for framer `motion.*` and for registry components that animate
  internally (Wire2/FlowDot/GlowNode/PhaseDot/Timed/Ripple always;
  Wire `flow`, Aura `pulse`, Bearing `active`, Rotor `spin` —
  conditional, mode recorded in the gate's registry).
- **Verdict:** four finding classes — `unmapped` (a motion source with
  no claim: the decorative mover), `tombstone` (a claim on an element
  that never moves: the map asserts a falsehood), `dead-idea`
  (declared, never visualized: dead pedagogy flagged like dead code),
  `unknown-idea` (a claim referencing an undeclared id: ungoverned
  vocabulary). Schema/format violations are hard, never baselined.
- **Instrument truth:** the capability registry self-verifies against
  the real shared files on every run — an `always` entry whose body
  lost its animation, an unregistered export that grew one, or a
  stale conditional fails the gate itself before any scene is read.
- **Identity scheme:** occurrence-indexed per file (`{tag}:{n}` among
  unmapped sources of that tag), the gate-seam house convention. Any
  mapping fix batch shifts indices — recount in full and regenerate
  the baseline in the same commit (MISTAKES.md L7).
- **Budget:** ≤2 s over all 122 scene files (static, no browser).
- **Fixture contract:** `tests/motion/fixtures/motion-map-{clean,broken}/`
  — the broken twin plants all four defect classes and MUST fail
  (asserted by `tests/motion-map-fixture.test.mjs`, wired into
  `test:ci`); the clean twin is the positive control. Both trees are
  excluded from tsc/eslint: they prove gate behavior, not types.

## Gate E — Motion quality (S302: the runtime gate)

What it proves: the guided scene's CHOREOGRAPHY behaves — measured on the
REAL render at the browser's native frame rate, not parsed from source.
Gate C reads declared splines statically; Gate E measures what actually
moves, including everything framer drives that static analysis cannot see.

- **Subject:** guided scenes (the learning surface). Ambient loops are
  excluded deliberately: they already carry Gate A (period truth), Gate B
  (seam continuity), Gate C (velocity continuity, spec-exact spline
  evaluation) and the visual goldens. Gate E exists for the framer
  choreography none of those can see.
- **Sampling:** the /audit probe loaded with `&live=1` — the S163
  capture-freeze (`skipAnimations`) applies only to capture legs, which
  never pass live=1, so goldens stay byte-identical. Per concept × lang ×
  step: 2.2 s of native-fps sampling (entrance + settle), every visible
  element tracked (bbox center + size + opacity in stage viewBox units
  through the inverse screen CTM), fonts awaited before t0 (the S308
  lesson: a mid-window font swap reads as teleports).
- **Detectors (per element, mover-classified):**
  - `velocity-spike` — |v| > 3× median outside the entrance/exit
    boundaries AND teleport-shaped (motion vanishes within 2 frames
    after: a layout snap / keyed remount). A declared tween's onset or
    peak decays over many frames and is exempt.
  - `direction-reversal` — ≥ 2 dominant-axis sign flips in a ONE-SHOT
    (one flip = spring settle bounce). Periodic movers (≥ 4 flips) and
    looping-SMIL lineage (animateMotion / indefinite repeat anywhere up
    the ancestor chain, case-safe via getAttribute — CSS attribute
    selectors lowercase and MISS `repeatCount` on SVG) are exempt: wrap
    and rotation flips are the choreography, and loop seams ride Gates A/B.
  - `overshoot` — excursion past the rest pose (median of the final 10%
    of frames) on the approach side, > 4% of travel; one-shot movers only.
  - `declared-static` — a Gate-D claim carrier or SMIL-animated element
    moving < 0.5 u over ≥ 40% of the window while visible: the tombstone
    check at RUNTIME (Gate D proves the claim exists; Gate E proves the
    motion does).
- **Declared surface:** the behavioral detectors run on the DECLARED
  motion surface only (claim carriers + SMIL-animated elements). Free-form
  unclaimed movers produced only sampling artifacts (group-union drift,
  font reflow, off-stage helpers) in the WARN-phase triage — they are the
  Gate D annotation worklist, not Gate E's subject. Telemetry for every
  tracked element still ships in the report.
- **Mutation-proven:** an overshoot keyframe planted on the claimed
  `step2-enter:capacity-weight-loop` carrier (dr-battery) fired at 49.3%
  of travel; reverted; slice re-run green.
- **Ratchet (S300, WARN phase):** `tests/motion/motion-quality-baseline.json`
  maps finding-key → first-sighting detail. Acked findings exit 0; NEW
  findings exit 1 even in WARN; improvements tighten via --update-baseline
  (local, intended action — nightly runs never write).
- **Run:** `motion:quality` (default slice = first 3 manifest-ordered
  concepts per module ∪ every annotated concept; --all = full catalog;
  --concepts= / --langs= to slice). Per-concept reports regenerate into
  `docs/motion-quality/{concept}.md`; run JSONs rotate under
  `tests/motion/reports/` (untracked, ADR-0001 evidence class). The
  nightly (ci.yml schedule) is where the full catalog drift-check lives —
  push runs never pay the ~5-minute live-sampling bill.

## The shared ratchet (S300)

Any WARN metric writes `baseline.json`; CI fails on REGRESSION vs baseline,
never on absolute value. Improvements reset the floor. The ratchet file is
committed per wave, diffed in review.

## The kill lists (S291) — which historical defects each gate would have caught

| gate | kills (Appendix-B # + named incidents) | would have caught |
|---|---|---|
| Law-0 (S293) | **#1** values/keyTimes mismatch (browser ignores) · **#7** (partially: malformed arrays that survive sparse sampling are caught at SOURCE instead) | every hand-edited keyTimes block; the D-010 seam class entered through exactly this door |
| Period truth (S294) | **#3** audit window shorter than the true loop (the D-010 near-miss class: compressed loops under-sampled) | any dur edit that desynchronizes the declared window |
| Seam continuity (S295) | **#7** overflow visible in ONE state (edges sampled at t=0/t=period) · **D-010** SMIL seams (all 10 fixes would have been caught pre-merge) | the entire seam class the 2026-09 triage fixed by hand |
| Velocity continuity (S296) | **#1** (again: splines silently dropped) · invisible velocity flips that read as "jitter" complaints (the VLM class S318 tracks) | bezier edits that break easing continuity |
| Runtime contrast (S298) | **#5** ink-3 low-contrast fills (the M82 VLM catch becomes a MACHINE gate) | any future token drift below AA |
| Motion-map (S303) | **#2** decorative movers that illustrate nothing (the NO MEANINGLESS MOTION law was prose until now) · tombstone maps asserting motion that does not exist · idea vocabulary drift (dead ideas, ungoverned claims) | any future mover added without a pedagogical reason — the gate asks "which idea does this teach?" at PR time |

The kill list is the gate's résumé: a gate whose list is empty is a gate
nobody needs — candidates for deletion, not additions.

## The quarterly doc-implementation audit (S292)

`node scripts/motion-gates-audit.mjs` (wired quarterly in the deps workflow)
re-reads THIS file against the code: every spec number here (thresholds,
budgets, verdict constants) is grepped in the gate scripts and must match —
docs and implementation that drift are two lies instead of one truth (the
S172 law applied to gates). The script exits 1 on drift, listing each stale
constant.
