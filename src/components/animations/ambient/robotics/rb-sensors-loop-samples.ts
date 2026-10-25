/* ============================================================
   Rb-sensors loop samples — the ONE clock (the accepted D4/D5/D7
   pattern: rb-slam-loop-samples / rb-ik-loop-samples). PURE
   module — no React, CI-importable: every SMIL string the loop
   renders is computed here from the REAL sensors module
   (src/lib/sensors/sensors.ts — L5: the drawn geometry and the
   CI laws cannot disagree) through ONE fixed view. A CI test
   re-derives all of it from the sensors module and compares.

   THE 28 s CYCLE — 3 beats on ONE clock (28 s = the ONE dur;
   every motion string below rides the master 24-key clock or a
   window that tiles 28 s exactly; gate-period LCM = 28):

     beat 1  APPROACH    t 0.00–0.40  (0.00–11.20 s)
       the rover drives the corridor from START (0.40, 0.60)
       toward the wall at x = 2.00 m. The module's drive clock is
       SECONDS (the CI pins the stop at T = (1.60−0.40)/V = 4 s),
       so each master key k/12 maps to module time u·T_DRIVE —
       u linear in the clock, constant ground speed. Its sensor
       fields ride with it, all real module/kit geometry:
       · lidar: 5 body-fixed fan rays (±24°) drawn WORLD-space,
         each endpoint the TRUE rayHits hit against CORRIDOR per
         key (no return → drawn to the 2.2 m range, clamped to
         the corridor box — the kit's own no-return rule); the
         hit dots mark real hits. As the rover nears the wall
         the fan closes in and every tip slides down the wall.
       · the gap bracket (cyan, under the drive lane) shrinks
         with the true gap — the ANALOG countdown 1.60 m → 0.40 m.
       · the lidar READOUT — the countdown's DIGITAL voice: the
         module's own lidarAt at 7 drive keys (every 2nd master
         key, a ~1.9 s sample-and-hold cadence), metres 2
         decimals through the kit's digit/unit rules (arDigits +
         RB_KIT_UNITS — no literals here; metres pinned, since
         fmtLen's cm branch would flip units mid-countdown). The
         final step (0.40 m at the stop) holds through beat 2.
       · ultrasonic: the 20° cone edges stand at the 0.60 m max;
         the green fill breathes at the LIVE ultraAt reading
         (null → full 0.60 m no-echo state; the echo dot pops
         when the wall enters cone range) — the coarse sensor's
         story in one shape.
       · camera: the 60° FOV wedge (the kit glyph's r = 0.55 m)
         glides with the rover; the landmark at (1.85, 0.95)
         carries a detection box that is ON exactly while
         camSees(pose) is true (discrete swap — a detection is
         binary), so it pops OFF as the landmark leaves the FOV.
     beat 2  STOP+READ   t 0.40–0.68  (11.20–19.04 s)
       the rover HOLDS at the 0.40 m gap; the true-distance line
       (the 0.40 m gap, violet) fades in and 8 of the 20 seeded
       noise samples pop one by one around it — dot k's x IS its
       sample (x = WALL_X − sample, so the σ ≈ 6 mm scatter is
       the honest few-pixel cluster), stacked on 8 rows above
       the drive lane; pops staggered ≈ 0.3 s (0.3/28 = 0.0107
       of the cycle). One reading is never the truth — the
       cluster is.
     beat 3  BACK+RESTART t 0.68–1.00  (19.04–28.00 s)
       the rover reverses to the start pose (0.68–0.86): a
       differential drive backing up holds its heading, so the
       reverse leg is the STRAIGHT line stop → START at the stop
       heading (the forward path's gentle wander curve stays
       visible as the dotted guide). The scatter + true line
       fade 0.70–0.76; the rover settles at START (0.86–0.94)
       and re-orients stop-heading → start-heading (0.94–1.00 —
       a no-op when the wander ends at 0, exact either way).
       Every animated string lands on its t=0 value: the L4 seam.

   THE STOP TIME — derived, not assumed (the module is authored
   in parallel; the contract allows both honest readings — a
   straight x(t) = START.x + V·t OR the integrated-wander curve,
   and the CI test explicitly stays agnostic to the curve shape).
   T_DRIVE is BISECTED on x(t) − STOP_X = 0 over [0, 3·T_DESIGN]
   (x is monotone on a forward drive): the rover stops with the
   design 0.40 m gap EXACTLY under either reading. Guards: a
   non-finite or never-reaching poseAlong falls back to
   T_DESIGN. Deterministic + pure — a CI test can replay it.

   L4 SEAM PROOF (t=1 frame == t=0 frame):
     - rover translate: key 0 == key 23 (the START pose); rover
       rotate: key 0 == key 23 (the start heading — the beat-3
       re-orientation lands on it exactly). The rover never
       fades.
     - EVERY sensor values string (5 rays × 4 attrs, cone edge
       x2/y2, cone fill d + opacity, echo dot cx/cy/opacity,
       wedge d, bracket x1, det-box opacity — all 24 values)
       has first == last: key 0 and key 23 evaluate the SAME
       start pose through the same pure helpers. The sensor
       fields never fade either.
     - opacity-gated groups (true line, 8 dots, 7 readout
       steps) rest at 0 on BOTH wrap ends (6-key windows).
     - captions: the last window ends 0.925, the first starts
       0.015 — no caption at either wrap end.
     - static substrate (floor rect, corridor walls, dotted
       drive guide, landmark dot) never animates.

   VIEW / FILL LAW (L2, derived — not hand-typed): the view is
   computed from CORRIDOR's bounding box: PXM = the largest
   multiple of 5 with the box inside y 28..260 (28 = the top
   caption lane floor — caption glyph boxes bottom ≤ 25.2; 260 =
   the accepted loops' bottom safe line) and 448 px wide (16 px
   side margins). For the contract corridor (bbox 2.0 × 1.2 m):
     PXM = 190 → box 380 × 228 px at origin (50, 258) —
     screen x 50..430, y 30..258; fill 380/480 = 79.2 % ≥ 55 %.
     Caption lane: centred (240, 15) at 12 u — glyph box bottom
     ≤ 25.2, corridor top edge 30 (−1.6 stroke → 29.2): ≥ 4 px
     clear. Bottom edge 258 ≤ 260. Scatter rows y_world
     0.790..1.112 stay inside the box; the landmark (1.85, 0.95)
     and its detection box clear the dots (47 px) and the wall
     (≥ 15 px).
     The READOUT display sits at world (STOP_X + 0.14, 0.09) —
     the wedge-proof band below the drive lane: the wedge
     (r 0.55, ±30° + the 8° wander) never reaches 0.60 − 0.36 =
     0.24 world, the bracket tick bottoms at 0.168, the glyph
     box (11 u, ±0.035 world) spans 0.055..0.125 — clear of the
     tick by ≥ 8 px and of the floor by ≥ 10 px. The ±24° lidar
     ray grazes that band only for x_r ∈ [0.50, 0.62] (a 1 px,
     0.5-opacity line under 0.9-opacity ink — legible).

   SMIL strings are SCREEN-space: the stage is y-down, so a
   world-CCW heading th renders as rotate(−th·180/π) — the same
   negation rb-slam/rb-ik use. Every float is q2 or a 2-decimal
   string (the hydration law); keyTimes carry 4 decimals. No
   prose literals at all — the readout strings are built from
   the kit's own digit/unit tables (rb-kit-texts).
   ============================================================ */

export {
  DUR,
  GAP_TRUE,
  START_POSE,
  T_DRIVE,
  STOP_POSE,
  GAP_AT_STOP,
  LANDMARK,
  CORRIDOR_BOX,
  PXM,
  ORIGIN,
  toScreen,
  CORRIDOR_RECT,
  CORRIDOR_LINES,
  DRIVE_END,
  HOLD_END,
  REVERSE_END,
  SETTLE_END,
  KT_LIST,
  KT,
  KEY_POSES,
  ROVER_T,
  ROVER_R,
  ROVER_X,
  ROVER_Y,
  ROVER,
} from "./rb-sensors-loop-samples-a";
export {
  RAY_OFFSETS_DEG,
  RAYS,
  ULTRA_HALF_DEG,
  ULTRA_RANGE,
  CONE_EDGE_L,
  CONE_EDGE_R,
  CONE_FILL,
  CONE_ECHO,
  CAM_FOV_DEG,
  CAM_RANGE,
  WEDGE_D,
  LM,
  DET_BOX,
  type RayStrings,
} from "./rb-sensors-loop-samples-b";
export {
  BRACKET_Y_WORLD,
  BRACKET,
  READOUT,
  SAMPLES8,
  DOTS,
  TRUE_LINE,
  TRAIL_PTS,
  CAPS,
  BEATS,
  KEY_STATES,
  type KeyState,
} from "./rb-sensors-loop-samples-c";
