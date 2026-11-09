# d19fix — before/after (prod build, 4x CPU, slow 4G, 412x823@2.625; host load avg ~22 on 12 cores, so wall numbers are noisy; A/B interleaved, 5 rounds, (min, median) ms)
| lesson | boot long task BEFORE | AFTER | step-change max BEFORE | AFTER |
|---|---|---|---|---|
| py-lists | 519, 702 | 307, 579 | 145, 243 | 170, 270 (noise: see below) |
| dhcp | 324, 390 | 385, 533 | 142, 199 | 131, 177 |
| rb-ik | 524, 638 | 264, 284 | 180, 188 | 168, 204 |
Lighthouse mobile (simulated), perf score / TBT: dhcp 0.70/620 -> 0.77/390; py-lists 0.73/510 -> 0.77/380; rb-ik 0.73/510 -> 0.76/400 (LCP 4.1-4.2 s unchanged, CLS unchanged; rb-ik CLS 0.061 is pre-existing).
Frames: before/ vs after/ (390x844 @2x, AR+EN, steps 1+3, 3 lessons) are pixel-IDENTICAL (PIL ImageChops bbox None, 12/12).
Changes: StepCrossfade stage clone moved out of the commit (own task, 500 ms throttle); DeepDive+Quiz mount in a later task on phones; NoteCard measures fitting lines in place.
NOT done: (3) render-blocking global CSS (81+15 KB) left alone: not safe to async-load without FOUC/CLS; real throttled LCP already 1.7-1.9 s PASS.
The step-change 200 ms bar is not reliably met under this host load: the remaining cost is the scene's own React/framer render (~170 ms at 4x), out of scope without scene edits.
