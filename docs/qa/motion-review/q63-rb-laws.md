# Q6.3 motion review — rb-laws (/en/robotics/rb-laws)

Recorded: `videos/rb-laws-before.webm` → `videos/rb-laws-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** the Three Laws — their 1942 birth, the priority ladder, Speedy's equilibrium loophole, and the engineered-safety reality (ISO).

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 story | date-plate glow one-shot 0.4→1→0.4 over 2.4s → holds (rb-laws-scene.tsx:88, "guided quiescence D-022") | yes — the glow IS the narrated "watch the date glow" |
| 2 ladder | three law bars slide in 0.2+i·0.25, cascade arrow 1.1s | yes |
| 3 loophole | Speedy rides the orbit by stepT × 720° (player clock, deterministic) | yes |
| 4 reality | fence → arm+pedestal 0.5s → e-stop 0.85s → separation dim 1.1s | yes |
| 5 cobot | gauge bar fills 0.7–1.6s, sensing halo breathes once 1.0–2.2s → holds 0.25 | yes |

## Competing loops inventory

- Guided: **zero perpetual loops.** Every framer transition is a one-shot that settles; the s5 halo's keyframes have no `repeat`; the s1 glow is one-shot by comment. This scene is the codebase's reference implementation of D-022 quiescence.
- No SMIL in the scene file.
- Loop mode (`rb-laws-loop.tsx`, DUR=10): Speedy's eternal orbit with Law-2 (green, inward) and Law-3 (red, outward) pulsing in strict half-cycle alternation — the causal alternation IS the loop; radius never changes (the narration's claim). No competitors.

## Timing tied to narration

- s1 "Watch the date glow": glow at 0.25s, done by 2.65s inside a 10s step — the narrated event happens while the narration names it. Syncs.
- s3 orbit is stepT-pure: two revolutions across the step, equilibrium chip static — the narration's "balance at a fixed radius" is the rest state. Syncs. (With the harness paused, Speedy sits at angle 0 — the deterministic rest pose the audit also freezes.)
- s4/s5 ISO chips (ISO 10218 / ISO/TS 15066) and the 80% limit line are staged values — untouched (SME domain).
- P01-AG02 geometry fixes (Law-3 arrow outward, orbit/chip clearance) verified in comments and render.

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: entrance fades only; the date glow and halo land as static holds (they already hold at rest even without reduce). Nothing to lose — the steps are quiescent by design. q62-verify ALL PASS after edits.

## Verdict

Clean scene. No flags, no edits — after video = re-capture for the before/after pair.
