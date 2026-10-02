# Q6.3 motion review — dr-radio-link (/en/drones/dr-radio-link)

Recorded: `videos/dr-radio-link-before.webm` → `videos/dr-radio-link-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** the RF bridge — commands climb, data descends; frequency, antennas/range, interference, and the FPV side link.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 RF bridge | 4 FlowDots + 2 Wire flows crossing both directions (the narration's claim) | yes **after fix** (was: + 4 rotor spins) |
| 2 frequencies | wave dash-travel (1.2s) + cycle dial 1 rev/s (1s) | co-focal pair, kept — see below |
| 3 antennas | quad recedes + both gauges fall, stepT-driven (S097 law) | yes (omni circle breathes — narrated contrast object) |
| 4 interference | TX waves collide → static rays flicker + RSSI static path (the shatter) | yes **after fix** (was: + 4 rotor spins) |
| 5 two-way + FPV | cascade chips + up/down FlowDots + FPV blink — three labeled branches | yes **after fix** (was: + 4 rotor spins) |

## Competing loops inventory (per step, repeat:Infinity / SMIL)

- s1: 4× `Rotor` framer spins (QuadTop, dur≈1.84s) — **decorative, competing** (aircraft parked on the bridge; nothing narrates rotors) → **QUIETED** (`spin={false}`, the same opt-out dr-gcs s1 uses for its parked quad, dr-gcs-scene.tsx:131). FlowDots/Wires = the claim, kept. Wi-Fi arcs static at 0.45 opacity — already quiet.
- s2: wave `strokeDashoffset [0,-32]` 1.2s (dr-radio-link-scene.tsx:120–121) + dial `rotate 360` 1s (:136). Both narrated ("the drawn wave completes its cycles per second" / dial = the counter); spatially separated (wave top, dial center); **kept as the scene's one intentional co-focal pair** — documented, not staggered (a silent wave or a frozen dial would orphan a narrated claim).
- s3: omni circle `r [40,62,40]` 4s breathing (:185) — the narration explicitly contrasts "a cone … instead of a spreading circle", so the breathing object is the referenced claim; kept. Quad rotors spin while the aircraft recedes (in flight, honest); gauges are stepT-coupled, not loops.
- s4: 8 static rays `opacity [0.85,0.3,0.85]` 1.4s in phase (:286–287) + RSSI static path 0.9s (:258) + 2 wave flows — the shatter IS the claim, rays in phase read as one flicker. 4 rotor spins — **decorative, competing** → **QUIETED** (`spin={false}`).
- s5: 5 cascade chips 2.8s (0.55 stagger, :329) + 4 FlowDots + 2 Wire flows (two labeled directions = claim) + FPV triangle blink 2s (:363, "separate side link" = narrated liveness) — kept. 4 rotor spins — **decorative, competing** (a fifth simultaneous loop family over the two-path story) → **QUIETED** (`spin={false}`).
- Loop mode (`dr-radio-link-loop.tsx`, DUR=12): masts bob (3s), arcs pulse anti-phased (windowed, full-loop), payload dots trade up/down (2.4s). Coordinated single story; no competition.

## Timing tied to narration

- s3 narration "the two gauges … together stretch" — both bars now read the SAME stepT beat (P03-B2 fix, scene:206–210); with the player paused the harness shows the t=0 state (full bars, quad near) — consistent with "as it recedes" semantics.
- s4 narration "the link's two waves shatter before it": rays sit at the wire midpoint, flicker in phase. Syncs.
- s5 narration lists five descending readings; five cascade chips staged (labels.dataSpd…dataAlt). Syncs.
- Telemetry values (2.4 / 5.8 GHz, -60dB, RSSI -92dB) are staged scene values — untouched (SME domain).

## Reduce-motion state

Q6.2 engine verified after edits. Under reduce: framer rotor loops (the ones kept in s3) freeze; framer keyframe loops (wave, dial, rays, chips, FPV) freeze at first keyframe; SMIL Wire/FlowDot flows are frozen by the platform pause in loop mode and are non-transform (dashoffset/opacity) in guided. The two directional Wire flows and labeled chips still carry "two-way" statically. q62-verify ALL PASS after edits.

## Verdict

3 flags → fixed (rotor quieting ×3 steps, kit-level `spin` opt-out already existed). Co-focal pair in s2 documented with rationale.
