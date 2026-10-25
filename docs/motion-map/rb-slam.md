<!-- generated — edit scenes, not this file (regenerate: bun run motion:map) -->

# robotics · rb-slam — الرسم مع التحديد SLAM

Every row: a moving element, the idea it teaches, and which guided steps the idea serves. The S305 SME review asks exactly one question per row: *does the motion match the idea?*

| scene | element | idea | teaches (steps) | carrier |
|---|---|---|---|---|
| ambient | `trail` | `patrol-drive` | the rover drives the patrol station by station at constant linear speed, turning in place at each waypoint (steps 1) | polyline |
| ambient | `chord` | `drift-bend` + `loop-snap` | the believed chords bend away from the truth station by station until closure comes (steps 2, 3) + the graph's nodes and chord endpoints pull from the drifted pose to the straight one over 1.2 s (steps 2, 3) | line |
| ambient | `node` | `loop-snap` | the graph's nodes and chord endpoints pull from the drifted pose to the straight one over 1.2 s (steps 3) | g |
| ambient | `rover` | `patrol-drive` | the rover drives the patrol station by station at constant linear speed, turning in place at each waypoint (steps 1) | g |
| ambient | `rover-rot` | `patrol-drive` | the rover drives the patrol station by station at constant linear speed, turning in place at each waypoint (steps 1) | g |

