# Q6.3 motion review — rb-cognition (/en/robotics/rb-cognition)

Recorded: `videos/rb-cognition-before.webm` → `videos/rb-cognition-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** robot cognition — candidate goals, exhaustive BFS, A*'s heuristic focus, safety reflexes bypassing the planner, and the behavior tree.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 goals | grid + robot static; three goal rings pop 0.5/0.75/1.0s | yes |
| 2 deliberative | BFS wavefront — cells light staggered by expansion index (0.4 + idx·0.045) | yes |
| 3 A* | A* wavefront (green) + path dots after the wave + heuristic line 0.3s | yes |
| 4 reflexes | robot advances 0.5–1.3s, crate falls 1.1s, reflex arrow draws 1.3–1.8s | yes |
| 5 tree | root → pills → children cascade 0.25→1.2s, failure path 1.5s | yes |

## Competing loops inventory

- Guided: **zero perpetual loops** — the expansion choreography is staggered one-shots (each lit cell fades in once and holds); no `repeat: Infinity`, no SMIL. D-022 quiescence holds (latest element settles ≈ 0.4 + 33·0.045 + 0.35 ≈ 2.2s into 12–13s steps).
- The two algorithms run on real integer math (bfsOrder/aStar in the file) — the wavefront order is the claim, not decoration.
- Loop mode (`rb-cognition-loop.tsx`, DUR=14): mini-grid lights in the same computed A* order, beacon glows throughout, path dots light at the end — one wavefront story; the beacon is a low-amplitude constant companion (the "heuristic" itself), not a competitor.

## Timing tied to narration

- s2 "watch the search wave advance uniformly in every direction": BFS lighting order is uniform rings by construction — the staggered delays render the wave. Syncs.
- s3 "compare this wave's footprint with the previous scene": cell counts staged as chips ({BFS.length}/{ASTAR.order.length} cells) — computed, not hard-coded; consistent with narration's "same optimal answer".
- s4 "fires instantly … within milliseconds": crate 1.1s → reflex arrow 1.3s (0.2s gap, the fastest beat in the scene) vs the planner's slow dashed arrow sitting stopped. Syncs.
- No SME-gated numeric conflicts on this concept (P02/P03 lists don't include it).

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: the wavefront collapses to fades (cells appear in order without motion); the final lit footprint + path dots still carry "A* explores less". q62-verify ALL PASS after edits.

## Verdict

Clean scene. No flags, no edits — after video = re-capture for the before/after pair.
