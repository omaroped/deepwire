/* ============================================================
   RB-SLAM — the ONE pure SLAM math module (D7, Director §5).
   No React, no prose, no palette — bun-test importable and
   render-safe (every trig/derived float passes q2, the
   hydration law). The scenes draw ONLY from these exports, so
   the drawn geometry and the CI laws cannot disagree (L5/R4).

   WORLD: an apartment-shaped room (§5 loop beat: "a small
   apartment-shaped room") — outer 5.2 × 3.2 m, one interior
   wall with a 1.0 m door gap at its south end (wall A, x=2.2,
   y 1.0→3.2) and one interior wall with a 1.0 m gap at its
   east end (wall B, y=1.9, x 2.2→4.2). Three rooms: L, BR, TR.

   PATROL: 10 scan stations = 10 polyline vertices. Out through
   door A, east along BR, north through gap B, west into TR,
   turn at S5, and retrace the same corridor back — the honest
   way a patrol closes a loop when rooms have one door.

   DRIFT: the integrated error of a constant heading-rate bias
   and a small scale error is a growing spiral; the module draws
   its closed-form envelope (analytic, therefore deterministic —
   strictly more so than seeded noise, and the CI laws pin it):
     offset(s)  = εmax·(s/S)^1.6 · (cos φ(s), sin φ(s))
     φ(s)       = φ0 + κ·s          (εmax 0.34 m, φ0 110°, κ 0.5 rad/m)
     heading(s) = θmax·(s/S)        (θmax 0.30 rad)
   The believed (odometry-frame) trail bends away from the true
   trail; loop closure measures the TRUE S9→S0 delta (scan
   matching) and Gauss–Seidel relaxation distributes the 0.34 m
   loop error back along the 9 odometry edges.

   GRID: occupancy grid, res 0.10 m → 52 × 32 = 1664 cells,
   origin (0,0). A scan casts RAYS 24 beams over a 270° FOV
   centred on the heading, range 2.2 m, through the kit's real
   ray–segment intersection (rb-kit/geometry rayHits — L5);
   cells along each ray become free, the hit cell occupied.

   All angles rad CCW from +x, y-up metres (R4). U+2212 and
   Arabic-Indic rendering happen at the display boundary in the
   scenes via rb-kit fmtLen/fmtAngle/arDigits — never here.

   ------------------------------------------------------------
   D18 file-budget split: the module grew past the 400-line
   budget (468 L), so it is now a BARREL over cohesive
   siblings, code moved VERBATIM, evaluation order preserved:
     slam-types.ts  — Pose3, Cell, GridSpec, PoseGraphEdge
     slam-world.ts  — apartment, patrol, arc length, path walk
     slam-drift.ts  — drift envelope, drifted poses, trails
     slam-grid.ts   — occupancy grid, scans, snapshots
     slam-graph.ts  — pose graph, relaxation, loop error
   Every export below is a re-export: the scenes and the law
   files keep importing THIS path unchanged.
   ============================================================ */

export * from "./slam-types";
export * from "./slam-world";
export * from "./slam-drift";
export * from "./slam-grid";
export * from "./slam-graph";
