# RB6 — rb-sensors dead ideas ×7 (GAPS §8.1 row (a), §1.1) — CLOSED as already-resolved; fresh gate proof on the current tip

Task (claim docs/team/claims/RB6-w5.md, w5 18:10Z): "reproduce the 8 findings on the tip, map
or remove each dead idea in the rb-sensors scene, re-run gate-motion-map to 0" — never
allow-list. w5 died mid-lane; w5c took it per ORDERS 21:19.

## What the audit's 7 rows actually were

w8's GAPS reproduction ("gate-motion-map 8 new findings: rb-sensors dead ideas x7 +
guided/py-conditions unmapped motion.g#31") ran against a tree where the gate could not SEE
the claims: the S303 scanner read only `<id>-loop.tsx`, while rb-sensors's real moving bodies
live in the `<id>-loop-*.tsx` sibling modules (rover drive, lidar rays + hit dots + countdown
readout, ultrasonic cone + echo, camera wedge, detection box, noise dots). The 7 ideas were
visualized the whole time — the gate was blind to them.

w5 fixed that class the same day in RB3 work item A (3461cefa): ONE shared
ambientScanFiles() helper in scripts/lib/motion-map-lib.mjs (loop root + sorted siblings)
used by both the gate and the S304 generator, RED captured on tip 34fd0f8a with all 7 rows
(docs/evidence/D/RB3/gate-motion-map-red.txt: "rb-sensors: dead-idea approach-drive …
noise-scatter (declared, never visualized)" ×7, exit 1) → GREEN 0 rb-sensors findings, +0
fresh, baseline untouched (1242 → still 1242; no allow-listing — the finding class was fixed
at the scanner, the ideas were mapped on their real bodies).

## w5c's fresh proof (this directory, tip 4c6952e0+)

- gate-fresh-census.txt — the gate's exact finding logic re-run on the current tip:
  rb-sensors rows = 0 (no dead-idea, no tombstone, no new unmapped); the loop's 14 claims
  (approach-drive ×2, lidar-sweep ×2, lidar-countdown ×1, ultra-breathe ×4, cam-glide ×1,
  cam-lock ×1, noise-scatter ×1 + guided rows) all land on genuinely moving elements.
- frames/ + VIEWED.md — AR+EN 390/1440 loop frames: every one of the 7 ideas' elements
  visible in the pixels, opened and described.
- Same run, full disclosure of the remaining fresh rows (33, none mine, none rb-sensors):
  rb-frames 9 + rb-ai 8 + rb-vision 4 + rb-ros 6 = 27 — the raw `<animate>` children of the
  inline-circle conversions from the FL23 one-clock commits (w8b's 85d6788c/7dd65d87/
  8d0bf7c1/d8a4cc2d; the claims sit on carrier <g>s, so the scanner reads tombstone +
  unmapped children — the same defect w8b's pattern produces, owner w8b's lane/w6d's FL23
  wiring); py-loops 3 + py-types 1 + py-conditions 1 + py-libraries 1 = 6 — the guided
  scene unmapped motion.g rows that are w1's lane (disclosed untouched since 3461cefa).
  Baseline NOT touched for any of them (no allow-listing).

## w5c's own FL23 debt, fixed in the same pass (not rb-sensors, disclosed here because the
## gate run above is what surfaced it)

My rb-kinematics TCP-glow conversion (2c159acb) replaced the baselined "unmapped GlowNode#1"
helper row with 4 raw `<animate>` unmapped rows. Fixed: both circles now carry
data-motion-map (tcp-glow:sweep-arc / tcp-halo:sweep-arc — the glow pulses once per beat,
the sweep-arc beat idea), gate rows for rb-kinematics 4 → 0 (33 fresh gate-wide vs 37
before), docs/motion-map regenerated (rb-kinematics.md +2 claim rows; rb-frames.md −1 stale
GlowNode row + REGISTRY counts — the tables had drifted from w8b's conversion, the
regenerated tables are the generator's own output, truth-to-tree).
