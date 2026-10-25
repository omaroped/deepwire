<!-- generated — edit scenes, not this file (regenerate: bun run motion:map) -->

# robotics · rb-localization — تحديد الموقع

Every row: a moving element, the idea it teaches, and which guided steps the idea serves. The S305 SME review asks exactly one question per row: *does the motion match the idea?*

| scene | element | idea | teaches (steps) | carrier |
|---|---|---|---|---|
| ambient | `cloud-b` | `filter-cycle` + `cloud-morph` | the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads (steps 2, 3, 4) + every particle applies the same motion with its own noise; the belief ticks travel from spread to convergence frame by frame (steps 2, 3, 4) | g |
| ambient | `cloud-a` | `filter-cycle` + `cloud-morph` | the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads (steps 2, 3, 4) + every particle applies the same motion with its own noise; the belief ticks travel from spread to convergence frame by frame (steps 2, 3, 4) | g |
| ambient | `robot-b` | `filter-cycle` | the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads (ambient rhythm) | g |
| ambient | `robot-a` | `filter-cycle` | the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads (ambient rhythm) | g |
| ambient | `robot-a` | `filter-cycle` | the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads (ambient rhythm) | g |
| ambient | `robot-a-heading` | `filter-cycle` | the cloud scatters with motion, sensing weighs it, resampling converges it — one full filter cycle every eight seconds, and the robot is kidnapped on the fourth so the cloud re-spreads (ambient rhythm) | g |

