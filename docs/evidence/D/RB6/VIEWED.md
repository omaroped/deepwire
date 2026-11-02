# VIEWED — RB6 rb-sensors frames (docs/evidence/D/RB6/frames/)

Harness: scripts/fl23-loop-frames.mjs against the standalone build on 127.0.0.1:3100, terms +
pause-OFF seeded, ?mode=loop, one frame per cell of {ar, en} × {1440, 390} = 4 frames, each
with its manifest line (stage box, SMIL count, the LoopPanel desc). SMIL parity 92 = 92 sites
in all four; stage 1078×606 @1440, 340×191 @390. MD5SUMS.txt (4 lines). Opened by eye at 100 %:

- rb-sensors-loop-en-1440.png — the loop mid-approach: caption "approach: the lidar counts
  down to the wall"; the brown rover (two dark wheels, white hub, green heading wedge)
  partway down the corridor; 5–6 thin teal lidar rays fanning to the right wall each ending
  in a small square hit dot; the dashed teal distance line under the corridor reading
  "1.21 m"; the tan translucent ultrasonic cone (plus a narrower inner wedge) breathing ahead
  of the rover; the dashed amber detection box with a violet landmark dot inside, upper right
  — cam-lock's box around cam-glide's landmark; the dotted grey driven line behind the rover
  (approach-drive's path). approach-drive, lidar-sweep, lidar-countdown, ultra-breathe,
  cam-glide, cam-lock all in the pixels; noise-scatter is the loop's stop-phase element
  (the desc names it: "the dots cluster around the true-distance line").
- rb-sensors-loop-ar-1440.png — the same loop mirrored chrome: chip «الروبوتات» right, title
  «حزمة الحساسات», caption «الاقتراب: الليدار يعدّ المسافة إلى الحائط», the same rover + rays
  + cone + dashed box + violet landmark, the readout «١٫٢١ م» in Arabic-Indic digits with «م»,
  desc RTL below: «روبوت يسوق في ممر نحو الحائط وحواسّه الخارجية تعمل معًا: أشعة الليدار ترتد
  عن الحائط وقراءته تعدّ تنازليًا حتى يوقف عند 0.40 م، …». Same elements as EN.
- rb-sensors-loop-ar-390.png — 340×191 stage at 390: the whole composition fits (corridor,
  rover, rays, hit dots, cone, box, «١٫٢١ م»), «مباشر ∞» card with the full desc (8 lines RTL);
  no clipping.
- rb-sensors-loop-en-390.png — the same at EN: "1.21 m" readout, desc lines visible through
  "...measured eight times in a row and the dots cluster around the true-distance line: one
  reading is never the truth. The rover backs to its start pose, every reading returns to its
  first value, and the count begins again." — noise-scatter's idea stated in the desc.

Digits as drawn: "1.21 m" Latin in EN, «١٫٢١ م» Arabic-Indic in AR; "0.40 m" Latin in the EN
desc, "0.40" Latin in the AR desc prose (pre-existing narration style, not this task's).
Verdict the pixels support: the 7 declared ideas are visualized by real moving elements in
the loop — the "dead ideas" were the scanner's blind spot, closed by 3461cefa and re-proven
green on the current tip (gate-fresh-census.txt: rb-sensors 0 rows).
