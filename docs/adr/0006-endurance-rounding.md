# ADR-0006: Endurance rounding discipline (S077)

**Status:** WAITING-HUMAN — decision prepared, sign-off box open (🤝 step; protocol §0.10).
**Decider:** Gorg (product owner). **Prepared by:** the agent, 2026-09-20.
**Revisit trigger:** any new governed number whose exact decimal contradicts a published display.

## Context

The canonical endurance example is 10 Ah at 21 A: 60 × 10 ÷ 21 = **28.571428…** minutes.
The source report printed **28.5** (truncation). The platform today carries **three
inconsistent values** for the same law (evidence from the live tree):

| surface | value today | mechanism |
|---|---|---|
| `dr-flight-time-scene.tsx` static chips (steps 2–3) | "≈ 28.5" / "28.5 min" | hand-typed strings |
| `dr-flight-time-scene.tsx` live lab (step 5) | `raw.toFixed(1)` → **"28.6"**, `safe.toFixed(1)` → **"14.3"** | computed |
| `src/content/drones/dr-flight-time.ts` prose (AR+EN) | "نحو 28.5" / "about 28.5", halved to "14" | hand-typed |
| `src/content/quizzes/drones-b.ts` (options + explanations ×2) | "نحو 28.5" | hand-typed |
| `contracts/dr-flight-time.json` teaches line | "≈28.6 min" | hand-typed |
| plan S092 acceptance | expects **28.6** | — |

The live readout and the contract already say 28.6; the prose, the quiz and the static chips
say 28.5. A learner watching the lab sees 28.6 minutes after reading 28.5 in the narration —
and the halved pair disagrees too (14 in prose vs 14.3 in the lab).

## Options

1. **Round-half-up to 1 decimal (28.6 / 14.3)** — deterministic, matches `toFixed(1)` and the
   `round1` helper in `src/lib/course-constants`, machine-checkable by the `readoutEquals`
   clause kind (S075); the plan's own S092 expects 28.6.
2. **"≈ 28–29 min" band wording** — friendlier prose, but untestable: no contract can assert a
   band without re-inventing the precision it hides, and the live readout still prints a number.

## Decision (prepared; awaiting sign-off)

**Option 1.** Every governed display of the endurance law uses round-half-up at one decimal:
theoretical **28.6**, guaranteed **14.3**. Integer narrative prose may say "نحو 14 دقيقة"
(the field-practice statement) because 14 is the integer rounding of 14.3 — but any decimal
in prose must be 28.6 / 14.3. No surface may print 28.5.

## Consequences

- One value across scene, narration, quiz, contract, tutor — `readoutEquals` can pin the lab.
- The scan-course-numbers R3 rule can add 28.6 to the governed set once aligned (28.5 becomes
  a flagged near-miss automatically — the ratchet tightens).
- Future worked examples (different Ah/A) inherit the same `round1` discipline.

## Execution worklist (applied on sign-off, one commit)

1. `dr-flight-time-scene.tsx` chips: "600 ÷ 21 ≈ 28.6", "≈ 28.6 min", "28.6 min" (3 strings).
2. `src/content/drones/dr-flight-time.ts`: 4 AR strings + 3 EN strings — 28.5 → 28.6
   (the "14 دقيقة مضمونة" integer prose stays).
3. `src/content/quizzes/drones-b.ts`: option rows + 2 explanation pairs — 28.5 → 28.6.
4. `contracts/dr-flight-time.json`: any 28.5 → 28.6 (teaches line already correct).
5. Add a `readoutEquals` clause to `contracts/dr-flight-time.json`: the step-4 lab raw readout
   must equal `60 * ah / amps` with `{ah: 10, amps: 21}` (S092 territory, lands with it).
6. Verify: `rg "28\.5"` finds no stale copy; `bun run contracts --concepts=dr-flight-time`
   green; `scan-course-numbers` gains 28.6/14.3 to GOVERNED and 28.5 to the near-miss net.

---
**Sign-off:** ☐ Gorg — date: ________ (option 1 accepted / option 2 / other: ________)
