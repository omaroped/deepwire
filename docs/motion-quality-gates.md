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

## The shared ratchet (S300)

Any WARN metric writes `baseline.json`; CI fails on REGRESSION vs baseline,
never on absolute value. Improvements reset the floor. The ratchet file is
committed per wave, diffed in review.
