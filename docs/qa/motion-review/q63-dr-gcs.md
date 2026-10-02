# Q6.3 motion review — dr-gcs (/en/drones/dr-gcs)

Recorded: `videos/dr-gcs-before.webm` → `videos/dr-gcs-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** the ground control station — desk trio, live interface readings, route planning with no-fly + RTL, open-source families, manual RC as the safety valve.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 components | LinkDot rides the twin link 3.2s (the data's journey) over marching dashes | yes — dot focal, dashes texture (house Wire-flow pattern) |
| 2 readings | attitude horizon banks 6s + map strip pans 7s | co-focal pair, kept — both narrated, spatially separated |
| 3 planning | route draws → holds → erases 6s (D-010-style cycle) | yes **after fix** (no-fly beacon re-period-locked) |
| 4 software | static panel, staggered rows only | yes |
| 5 manual | RC link dash flow 1.4s + asymmetric-throttle quad (answering sticks) | yes — both narrated |

## Competing loops inventory

- s1: marching dashes `strokeDashoffset [24,0]` 1.6s (dr-gcs-scene.tsx:172) + `LinkDot` framer motion-value loop 3.2s (:117) on the SAME link. Kept: dash flow is the wire's low-contrast texture, the dot is the packet — the established Wire+FlowDot pattern (dr-radio-link uses it identically). Documented, not staggered.
- s1: QuadTop already `spin={false}` (parked aircraft, scene:131) — house precedent for the quieting applied in dr-radio-link.
- s2: horizon `rotate [-10,12,-10]` 6s (:211) + map `x [0,-80,0]` 7s (:257) — **both narrated** ("pitch and roll tilt … the real map scrolls beneath"), different corners of the screen. Kept; two narrated loops in one step is this scene's designed density. Battery bar is static (S098 "non-increasing" fix, scene:246–247) — no fake recharge loop.
- s3: route draw/hold/erase 6s keyframes (:302) = focal; RTL return dash flow 1.8s (:346) = narrated "return home"; no-fly ring pulse `opacity [1,0.45,1]` **2.8s** (:325) — **decorative, competing**: a 2.14-beats-per-route-cycle racing beacon pulling the eye off the draw. → **FIXED: pulse period-locked to 6s**, one breath per route cycle (values unchanged — quiet, not removed; the beacon keeps its warning role).
- s4: no loops.
- s5: RC link `strokeDashoffset [26,0]` 1.4s (:420) = the strong link claim; QuadTop asymmetric `motorSpeeds [0.85,0.6,0.85,0.6]` with spin = the aircraft "answering the sticks" (banking thrust arcs + rotors) — narrated, kept.
- Loop mode (`dr-gcs-loop.tsx`, DUR=12): drone rides the route, no-fly circle breathes, RTL line draws home at the end — the same three loops but phase-composed on one 12s timeline; no competition by construction.

## Timing tied to narration

- s2 narration "the battery bar sinks slowly" vs a STATIC 64% bar (S098 deliberately froze it: a breathing bar taught a recharge that never happens). The narration says sinking; the scene shows a mid-flight state. **FLAGGED — not "fixed" by re-animating** (that would re-introduce the S098 defect); the value 64% is content-adjacent staging, SME owns the resolution (soften narration or accept a static mid-value).
- s3 "we drag one point and the plan changes on the spot" vs inert waypoint buttons (P03 §3 dr×16). **SME-GATED — FLAGGED, not touched** (adding drag = re-staging, out of Q6.3 scope).
- s1/s3/s5 loop periods sit at the fast end of the house 9–14s "alive" band because they are *guided* causal cycles, not ambient loops (that law scopes to ambients) — noted, no change.
- Telemetry values (14/18/12 m/s, 64%/41%/28%) are staged scene values — untouched.

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: horizon, map, dashes, route cycle and the re-locked beacon all freeze (framer loops hold first keyframe; MotionConfig kills transforms); the labeled static layout (waypoints, no-fly circle, chips) carries the step. q62-verify dr-gcs loop probes remain ALL PASS after edits.

## Verdict

2 flags: fixed (no-fly pulse re-period-locked 2.8s→6s); flagged-for-SME (battery-bar narration vs static bar; inert waypoint drag).
