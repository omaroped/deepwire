# Q6.3 motion review — dr-four-forces (/en/drones/dr-four-forces)

Recorded: `videos/dr-four-forces-before.webm` → `videos/dr-four-forces-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** lift from the pressure split, drag vs thrust, weight vs payload, and the V-tail elevon rule.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 airstream | 3 FlowDot streamlines over/under the wing (4–5s, one coordinated airflow) | yes |
| 2 lift | fast blue dots above (dur 3) vs slow grey dots below (dur 5.4) + lift arrow growing with stepT | yes — the two dot families ARE one claim (speed split) |
| 3 drag vs thrust | thrust/drag arrows lengthen with stepT ("the race of the two forces") | yes; propeller spin kept as the narrated "aircraft advances" cue |
| 4 weight | payload chips + weight/lift arrows (static step) | yes **after fix** (was: + 0.5s propeller spin on a parked, loading aircraft) |
| 5 V-tail | airflow dots strike the deflected elevon + climb arrow | yes **after fix** (was: + 0.5s propeller spin competing with the elevon story) |

## Competing loops inventory

- s1: 3× FlowDot SMIL animateMotion loops (ambient/shared.tsx:294) — the claim (airflow), one family. Not competing.
- s2: 7× FlowDot loops in two speeds — the claim (fast/slow split), still one family. The stepT lift arrow is player-clock, not a loop.
- s3/s4/s5: `PlaneSide` propeller framer spin 0.5s (kit.tsx:405) — **decorative**; competes in s4 (plane parked while boxes load; nothing narrates the prop) and s5 (elevon/climb story; the plane holds attitude) → **QUIETED** via a new opt-out `spinning` prop on PlaneSide (default true; dr-sky-conditions/dr-types call sites unchanged). s3 KEEPS the spin: narration says "the aircraft now advances" and the prop is the only advance cue on an otherwise static fuselage.
- s5: 2 FlowDots on the elevon stream — the claim.
- No SMIL `<animate>` opacity/colour loops anywhere in the scene.
- Loop mode (`dr-four-forces-loop.tsx`, DUR=12): stream field (fast/slow), breathing lift vector, force labels cycling in pairs — windowed phases of one story; no competition.

## Timing tied to narration

- **SME-GATED — FLAGGED, NOT TOUCHED (P03 §3):** narration s4 "the blue weight arrow shortens, then 10 and it stretches" vs a fixed-length weight arrow (scene:168); narration s5 "then it lifts and the nose falls" vs a single deflected elevon state (second phase not staged); narration s2 "turn red/blue" vs dot colours staged (grey/cyan). All are staging gaps owned by SME/rebuild — adding dynamics here would re-choreograph the scene, beyond Q6.3's surgical scope.
- Motion-side sync is clean: s2/s3 stepT-driven arrows advance with the player beat (narration speaks of growth while the bar/arrow grows); at paused t=0 the vectors hold their authored base lengths (30+62·t etc.).
- Speed dial 12→16 m/s in the telemetry strip flips exactly at the step boundary (scene:49) — synced.

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: propeller spin (where kept) freezes; FlowDots are SMIL (frozen by the loop-mode pause; non-transform opacity in guided); stepT arrows are React-prop geometry — they follow the player, which is user-driven, so nothing self-animates. q62-verify ALL PASS after edits.

## Verdict

2 flags → fixed (prop quieted in s4/s5 via kit opt-out prop). Three SME-gated narration/staging conflicts flagged only.
