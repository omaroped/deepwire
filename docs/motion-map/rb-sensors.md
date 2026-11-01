<!-- generated — edit scenes, not this file (regenerate: bun run motion:map) -->

# robotics · rb-sensors — حزمة الحساسات

Every row: a moving element, the idea it teaches, and which guided steps the idea serves. The S305 SME review asks exactly one question per row: *does the motion match the idea?*

| scene | element | idea | teaches (steps) | carrier |
|---|---|---|---|---|
| ambient | `true-line` | `noise-scatter` | twenty readings of the same distance scatter around the true line (steps 4) | line |
| ambient | `dot` | `noise-scatter` | twenty readings of the same distance scatter around the true line (steps 4) | circle |
| ambient | `bracket` | `lidar-countdown` | the distance readout falls with every approach until it settles at 40 cm (steps 4) | line |
| ambient | `bracket-tick` | `lidar-countdown` | the distance readout falls with every approach until it settles at 40 cm (steps 4) | line |
| ambient | `ray` | `lidar-sweep` | the lidar rays strike the wall and paint its true hit points (steps 0, 4) | line |
| ambient | `ray-hit` | `lidar-sweep` | the lidar rays strike the wall and paint its true hit points (steps 0, 4) | circle |
| ambient | `cone-edge` | `ultra-breathe` | the ultrasonic cone breathes with the motion, its nearest echo shown at range (steps 0, 3) | line |
| ambient | `cone-edge` | `ultra-breathe` | the ultrasonic cone breathes with the motion, its nearest echo shown at range (steps 0, 3) | line |
| ambient | `cone` | `ultra-breathe` | the ultrasonic cone breathes with the motion, its nearest echo shown at range (steps 0, 3) | path |
| ambient | `cone-echo` | `ultra-breathe` | the ultrasonic cone breathes with the motion, its nearest echo shown at range (steps 0, 3) | circle |
| ambient | `wedge` | `cam-glide` | the camera's field of view glides with the rover toward the landmark (steps 0, 3) | path |
| ambient | `det-box` | `cam-lock` | the detection box pulses around the landmark the moment it enters the FOV (steps 3) | rect |
| ambient | `rover` | `approach-drive` | the rover drives the bay at constant speed, its path bending gently with the gyro's wander (steps 1, 2) | g |
| ambient | `rover-rot` | `approach-drive` | the rover drives the bay at constant speed, its path bending gently with the gyro's wander (steps 1, 2) | g |

