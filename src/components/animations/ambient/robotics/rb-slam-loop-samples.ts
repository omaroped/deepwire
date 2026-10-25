/* split from rb-slam-loop-samples.ts (file-size ratchet) — verbatim move, no behavior change */

/* ============================================================
   Rb-slam loop samples — the ONE clock (the accepted D4/D5
   pattern: rb-ik-loop-samples / rb-kinematics-loop-samples).
   PURE module — no React, bun-test importable: every SMIL
   string the loop renders is computed here from the real SLAM
   module (src/lib/slam/slam.ts — L5: the drawn geometry and
   the CI laws cannot disagree), through ONE fixed view. A CI
   test re-derives all of it from the slam module and compares.

   THE 24 s CYCLE — 4 beats on ONE clock (24 s = the ONE dur;
   every fade/tween below rides the master clock or a window
   that tiles 24 s exactly; gate-period LCM = 24):

     beat 1  EXPLORE   t 0.00–0.42  (0.00–10.08 s)
       the rover drives the 10-station patrol (poseAlongPath,
       arc-uniform speed) out through door A, east along BR,
       north through gap B, west into TR, and retraces the same
       corridor back to S0. Waypoint stops: at each interior
       vertex it turns in place (a real differential-drive
       behaviour) for TURN = 0.012 of the cycle; the drive spans
       the remaining DRIVE_SPAN proportionally to segment
       length, so the LINEAR speed is constant on every segment.
       Six map layers (GRID_STAGES after stations 0,2,4,5,7,9 —
       the delta against the previous shown snapshot) fade in as
       the rover reaches each scan station and STAY: the map
       visibly fills while it drives. The TRUE trail (faint)
       dash-reveals behind the rover in lockstep (same keys).
     beat 2  DRIFT     t 0.42–0.62  (10.08–14.88 s)
       the believed (odometry) geometry draws in beside the
       truth: the 9 believed chord segments (S_k→S_{k+1} as the
       odometry frame reports them = the pose graph's odom
       edges, drawn from GRAPH_NODES_DRIFTED) draw in staggered;
       the ghost walls (DRIFTED_GRID occupied cells — the map
       as the drifting odometry built it) fade in offset from
       the true cells; the true room outline fades in faint as
       the reference.
     beat 3  CLOSURE   t 0.62–0.82  (14.88–19.68 s)
       the graph appears: 10 nodes pop on the believed trail
       and the AMBER DASHED loop edge S9→S0 closes the chain —
       the edge whose scan-match measurement (the TRUE delta)
       contradicts the bent odom chain by LOOP_ERROR ≈ 0.32 m.
       Then the pull-tight: over SNAP_START..SNAP_END
       (0.675–0.725 = 0.05 · 24 s = the 1.2 s snap) the nodes
       and the believed chords tween drifted → relaxed
       (GRAPH_NODES_RELAXED, the Gauss–Seidel solution) through
       PRECOMPUTED eased keyframes (EASE = smoothstep, 10 steps
       — SMIL just plays the strings), and the ghost walls
       crossfade into the true map's own cells (post-closure the
       map is REBUILT from the relaxed poses — a re-render, not
       a rigid tween; the graph itself tweens exactly).
     beat 4  CLEAR     t 0.82–1.00  (19.68–24.00 s)
       everything fades to the empty unknown grid, the true
       trail un-draws (dash retract 0.94→0.98) and the parked
       rover turns in place (0.94→1.00) from its arrival heading
       (west) back to east — the next patrol's start pose.

   L4 SEAM PROOF (t=1 frame == t=0 frame):
     - rover translate: first value == last value (P0); rover
       rotate: first "0.00" == last "0.00" (it re-orients during
       beat 4); the rover never fades — same pose both ends;
     - true-trail dash: first "0.00 1000.00" == last (retract);
     - every opacity-gated group (6 map layers, room outline,
       ghost walls, nodes, loop edge) carries 0 at t=0 AND t=1
       (the snap tweens hold their end states under opacity 0 —
       the wrap jump is invisible by construction);
     - captions: the last window ends 0.995, the first starts
       0.02 — opacity 0 at both wrap ends.
     The snap strings themselves are NOT first==last (drifted ≠
     relaxed) — they are hidden at the wrap by the opacity law
     above, which is what the L4 FRAME law demands.

   VIEW / FILL LAW (L2, checked numerically): PX_PER_M = 70 is
   the LARGEST scale that keeps the top caption lane clear of
   the tallest wall AND the room off the bottom safe line:
     room 5.2×3.2 m → 364×224 px at origin (58, 254) — box
     x 58..422, y 30..254; fill 364/480 = 75.8 % ≥ 55 %.
     (The ≈81 px/m reading of the brief — 421 px wide — leaves a
     270−259.2 = 10.8 px total vertical margin: smaller than any
     readable caption lane, so it cannot host the L3 lane the
     same brief requires; 70 px/m is the maximal lawful scale.)
     Top caption lane: captions centred (240, 15) at 12 u
     (17 u below the 520 px viewport) — glyph box bottom ≤ 25.2;
     the tallest wall's top edge = 30 − 2.5/2 = 28.75 → ≥ 3.5 px
     clear: NO caption pixel ever crosses the room drawing.
     Bottom edge 254 + 1.25 = 255.25 ≤ 260 (the accepted loops'
     bottom safe line).
     Believed geometry stays inside the room: TRAIL_DRIFTED
     through this view spans x 80.4..382.1, y 76.2..225.3 ⊂ room
     box (recomputable — see the believed-trail exports).

   SMIL strings are SCREEN-space: the stage is y-down, so a
   world-CCW heading th renders as rotate(−th·180/π) — the same
   negation rb-ik/rb-kinematics use. Every float is q2 or a
   2-decimal string (the hydration law).
   ============================================================ */

export * from "./rb-slam-loop-samples-clock";
export * from "./rb-slam-loop-samples-layers";
