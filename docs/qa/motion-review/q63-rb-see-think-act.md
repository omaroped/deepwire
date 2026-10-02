# Q6.3 motion review — rb-see-think-act (/en/robotics/rb-see-think-act)

Recorded: `videos/rb-see-think-act-before.webm` → `videos/rb-see-think-act-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** the sense→think→act→world loop — pure cycle, open-loop crash, closed-loop convergence, loop rates, one loop in every body.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 pure cycle | three nodes pop 0.25/0.75/1.0s, arrows fade 0.5s, world+feedback 1.3s | yes **after fix** (was: + three simultaneous Aura breathers) |
| 2 blind | robot slides in 0.6–1.5s (easeIn), box drops 0.9s, impact marks 1.55s | yes — one crash causal chain |
| 3 closed loop | error bar + actual path + wedge all driven by stepT (player clock) | yes |
| 4 clock | three Hz rows slide in 0.25+i·0.3 (tick-density visual) | yes |
| 5 bodies | three body cards in 0.25/0.55/0.85s | yes |

## Competing loops inventory

- s1: 3× `Aura` SMIL opacity pulses (4.2s, in phase — shared.tsx:1015–1018) over eye/think/act — **decorative, competing**: the narration walks the cycle sequentially ("a sensing eye glows, an arrow enters a thinking box, an arrow leaves toward a spinning motor"), while all three glows breathed at once, flattening the sequence into a uniform pulse. → **QUIETED**: `pulse={false}` ×3 → static radial glow (the same treatment dns-scene already gives its payoff auras). The glow claim ("a sensing eye glows") survives as a static glow; the pop-in choreography becomes the single focal movement.
- s2–s5: no loops (all one-shot; s3 is stepT-pure geometry).
- No `repeat: Infinity` framer loops anywhere in the file.
- Loop mode (`rb-see-think-act-loop.tsx`, DUR=9): signal dot circulates the triangle; each node glows exactly at its ring fraction; rotor spins only while the motor node is lit. One causal loop, windowed phases, no competitors — the ambient does sequentially what the guided step now states statically.

## Timing tied to narration

- s3 "watch the red error bar shrink with every cycle": bar width 40+err·160 and the wedge opacity are stepT functions — they shrink as the step plays, reaching 0% at t≈0.87. Syncs; paused harness shows the 100% start state honestly.
- s4 "5 / 50 / thousands of Hz": tick counts 10/26/64 staged; labels are content values — untouched (SME domain).
- s2 "it strikes it and moves on as if nothing happened": impact marks at 1.55s after the robot stops at ~1.5s — the strike reads after arrival, correct causality.
- Step-8 comment ("the three pipeline nodes breathe light") documented the old intent; Q6.3 supersedes the breathing under D-022 — the spec note here records that decision.

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: pops/fades only; the static auras (post-fix) are already reduce-safe; s3 stepT geometry follows the user-driven player. q62-verify ALL PASS after edits.

## Verdict

1 flag → fixed (3 in-phase decorative breathers quieted to static glow; sequential-glow re-choreography noted as a future option, out of surgical scope).
