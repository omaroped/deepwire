<!-- seeded by bun run review:gen — verdicts & findings below the table are HAND-FILED -->

# SME review · drones · dr-battery — اختيار البطارية

**Play the scene:** [guided](/?m=drones&c=dr-battery&mode=guided) · [loop](/?m=drones&c=dr-battery&mode=loop) — Choosing the Battery

Four questions per row: match · timing · readability · no false claims (docs/sme-review/PROTOCOL.md).

| scene | element | idea | teaches (steps) | carrier | verdict |
|---|---|---|---|---|---|
| guided | `step1-enter` | `factors-overview` | the four decision factors enter together: mAh, C-rating, cell count S, and weight (steps 1) | motion.g |   OK |
| guided | `step2-enter` | `capacity-weight-loop` | the capacity↔weight loop: the marker climbs, the weight column rises, the lift arrow grows with it (steps 2) | motion.g |   OK |
| guided | `step3-enter` | `c-rate-tradeoff` | the C-rate trade: at 25C the flight-time bar stands long, at 200C the speed wheel spins fast — no absolute best (steps 3) | motion.g |   OK |
| guided | `speed-wheel` | `c-rate-tradeoff` | the C-rate trade: at 25C the flight-time bar stands long, at 200C the speed wheel spins fast — no absolute best (steps 3) | g |   OK |
| guided | `step4-enter` | `voltage-selector` | the voltage ladder: series cells and the voltage readout follow the interactive S-selector (steps 4) | motion.g |   OK |
| guided | `step5-enter` | `chemistry-choice` | two chemistries with their brands while a rotor spins — the mission pulls the choice (steps 5) | motion.g |   OK |
| guided | `brand-rotor` | `chemistry-choice` | two chemistries with their brands while a rotor spins — the mission pulls the choice (steps 5) | Rotor |   OK |

## Findings

<!-- file per PROTOCOL.md verdict vocabulary; one bullet per finding: verdict · row · what · action -->

reviewer: agent-proxy (pending human confirmation)

- **FIX (filed → resolved this commit) · `step3-enter` + `speed-wheel` : `c-rate-tradeoff`** — the idea text promised "the flight-time bar shortens", a dynamic the scene never animates: the low-C station shows a static LONG bar, the high-C station a fast-spinning wheel. The contrast IS the teaching (no absolute best), so the fix rewords the idea to describe what is actually shown: "at 25C the flight-time bar stands long, at 200C the speed wheel spins fast" (AR + EN in `src/content/drones/dr-battery.ts`). Re-verdict after fix: **OK** — first catch of the protocol on its first run.
- **NOTE · `step4-enter:voltage-selector`** — "follows the interactive S-selector" is React state (re-render on click), not a tween; the claimed motion on the step group is the entrance. The pedagogy (cells and voltage follow the choice) is delivered the moment the learner clicks — the interactive step pattern working as designed.
- **NOTE · `brand-rotor:chemistry-choice`** — the rotor visualizes "a mission in flight" (ambient iconography); it does not itself pull the choice — the mission-dependence is carried by the notes/narration. Accepted: the row marks the mission context, not the decision logic.
- **Timing verified per step**: group entrances are the vehicles; the only true continuous motions are the speed-wheel (1.6s / 3 turns, high-C side only) and the brand rotor (2.2s) — both match their rows.
