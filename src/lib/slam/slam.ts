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
   ============================================================ */

import { q2, type WorldPt } from "@/components/animations/robotics/rb-kit/units";
import { rayHits, type Segment } from "@/components/animations/robotics/rb-kit/geometry";

/* ---------- public shapes ---------- */

export interface Pose3 { x: number; y: number; th: number }

export type Cell = 0 | 1 | 2; /* 0 unknown · 1 free · 2 occupied */

export interface GridSpec { cols: number; rows: number; res: number; origin: WorldPt }

export interface PoseGraphEdge {
  i: number;
  j: number;
  /** measured translation delta (node_j − node_i) in the world frame, metres */
  dx: number;
  dy: number;
  /** odom: consecutive odometry · loop: the start revisit · match:
   *  a retrace scan-match (S8↔S2, S7↔S3, S6↔S4 — the robot drives
   *  the same corridor twice, so scan matching pins the chain at
   *  three places before the final start recognition) */
  kind: "odom" | "loop" | "match";
  /** information weight — odometry accumulates error along the ride
   *  (weak), scan matching re-observes the same geometry (strong);
   *  this is the standard g2o/GTSAM covariance ratio, 0.25 vs 1.0 */
  w: number;
}

/* ---------- the apartment (true geometry, y-up metres) ---------- */

export const WALL_A_X = 2.2;
export const WALL_B_Y = 1.9;
export const DOOR_A_MIN = 0.0; /* wall A gap: y 0 → 1.0 */
export const DOOR_A_MAX = 1.0;
export const GAP_B_MIN = 4.2; /* wall B gap: x 4.2 → 5.2 */
export const GAP_B_MAX = 5.2;

export const ROOM_W = 5.2;
export const ROOM_H = 3.2;

/* outer walls clockwise (y-up) so the kit's hatches land outside;
   interior walls get one consistent hatch side each */
export const WALLS: readonly Segment[] = [
  { a: { x: 0, y: 0 }, b: { x: ROOM_W, y: 0 } },
  { a: { x: ROOM_W, y: 0 }, b: { x: ROOM_W, y: ROOM_H } },
  { a: { x: ROOM_W, y: ROOM_H }, b: { x: 0, y: ROOM_H } },
  { a: { x: 0, y: ROOM_H }, b: { x: 0, y: 0 } },
  { a: { x: WALL_A_X, y: DOOR_A_MAX }, b: { x: WALL_A_X, y: ROOM_H } },
  { a: { x: WALL_A_X, y: WALL_B_Y }, b: { x: GAP_B_MIN, y: WALL_B_Y } },
];

/* ---------- the patrol: 10 stations = 10 polyline vertices ---------- */

type StationDef = [number, number];

/* out: S0 L-room → S1 → door A → S2 BR → S3 east → north through
   gap B → S4 TR → S5 turn; back: S6 gap → S7 BR → door A → S8 → S9 */
const STATION_XY: readonly StationDef[] = [
  [0.6, 0.6],
  [1.6, 0.6],
  [2.75, 0.55],
  [4.65, 0.55],
  [4.7, 2.5],
  [3.2, 2.5],
  [4.7, 2.5],
  [4.65, 0.55],
  [2.75, 0.55],
  [1.0, 0.6],
];

function segHeading(k: number): number {
  /* heading LEAVING vertex k (the return leg drives the reverse way) */
  const a = STATION_XY[k];
  if (k === STATION_XY.length - 1) {
    const p = STATION_XY[k - 1];
    return q2(Math.atan2(a[1] - p[1], a[0] - p[0]));
  }
  const b = STATION_XY[k + 1];
  return q2(Math.atan2(b[1] - a[1], b[0] - a[0]));
}

/** the 10 true scan stations (th = heading leaving the vertex) */
export const STATIONS: readonly Pose3[] = STATION_XY.map(([x, y], k) => ({
  x: q2(x),
  y: q2(y),
  th: segHeading(k),
}));

/** the closed patrol polyline (true path), per vertex + back to S0 */
export const PATH_LOOP: readonly WorldPt[] = [
  ...STATION_XY.map(([x, y]) => ({ x: q2(x), y: q2(y) })),
  { x: q2(STATION_XY[0][0]), y: q2(STATION_XY[0][1]) },
];

/* ---------- arc length + pose-along-path ---------- */

const SEG_LEN: number[] = [];
let PATH_LEN = 0;
for (let k = 0; k < PATH_LOOP.length - 1; k++) {
  const d = Math.hypot(PATH_LOOP[k + 1].x - PATH_LOOP[k].x, PATH_LOOP[k + 1].y - PATH_LOOP[k].y);
  SEG_LEN.push(q2(d));
  PATH_LEN = q2(PATH_LEN + d);
}
/** total patrol length, metres (worked-example number) */
export const PATH_LEN_M = PATH_LEN;

/** cumulative arc length at each station */
export const STATION_ARC: readonly number[] = (() => {
  const out: number[] = [0];
  for (let k = 1; k < STATION_XY.length; k++) out.push(q2(out[k - 1] + SEG_LEN[k - 1]));
  return out;
})();

function lerp(a: number, b: number, t: number): number {
  return q2(a + (b - a) * t);
}

/** True pose at patrol fraction t ∈ [0,1] (polyline walk; heading =
 *  direction of travel). Deterministic, q2-safe. */
export function poseAlongPath(t: number): Pose3 {
  const s = Math.min(Math.max(t, 0), 1) * PATH_LEN;
  let acc = 0;
  for (let k = 0; k < SEG_LEN.length; k++) {
    const L = SEG_LEN[k];
    if (s <= acc + L || k === SEG_LEN.length - 1) {
      const u = L === 0 ? 0 : Math.min(1, (s - acc) / L);
      const a = PATH_LOOP[k];
      const b = PATH_LOOP[k + 1];
      return {
        x: lerp(a.x, b.x, u),
        y: lerp(a.y, b.y, u),
        th: q2(Math.atan2(b.y - a.y, b.x - a.x)),
      };
    }
    acc += L;
  }
  return { x: PATH_LOOP[0].x, y: PATH_LOOP[0].y, th: 0 };
}

/* ---------- the drift field (analytic envelope, see header) ---------- */

export const DRIFT_MAX_M = 0.34;
const PHI0 = 1.92; /* rad ≈ 110° */
const KAPPA = 0.12; /* rad per metre — a SLOW direction swing (~103° over
                       the patrol): real odometric drift bends one way
                       consistently; a fast spiral would make the odometry
                       deltas directionally inconsistent and no pose-graph
                       relaxation could explain them */
const THETA_MAX = 0.3; /* rad */

/** odometry error at true arc length s: offset (m) + heading bias (rad) */
export function driftAt(s: number): { dx: number; dy: number; dth: number } {
  const u = PATH_LEN === 0 ? 0 : Math.min(Math.max(s, 0), PATH_LEN) / PATH_LEN;
  const mag = DRIFT_MAX_M * Math.pow(u, 1.6);
  const phi = PHI0 + KAPPA * s;
  return { dx: q2(mag * Math.cos(phi)), dy: q2(mag * Math.sin(phi)), dth: q2(THETA_MAX * u) };
}

/** believed pose at patrol fraction t (arc = t·PATH_LEN — exact) */
export function driftedPoseAlongPath(t: number): Pose3 {
  const p = poseAlongPath(t);
  return driftedPoseAtArc(p, t * PATH_LEN);
}

/** believed pose for a TRUE pose whose arc length along the patrol is
 *  s (stations know their arc exactly; the retrace corridor makes
 *  geometric projection ambiguous, so arcs are always carried, never
 *  re-derived) */
export function driftedPoseAtArc(p: Pose3, s: number): Pose3 {
  const d = driftAt(s);
  return { x: q2(p.x + d.dx), y: q2(p.y + d.dy), th: q2(p.th + d.dth) };
}

/** the 10 stations as the ODOMETRY frame believes them */
export const DRIFTED_STATIONS: readonly Pose3[] = STATIONS.map((p, k) =>
  driftedPoseAtArc(p, STATION_ARC[k])
);

/** true trail, one sample per ~10 cm (drawing polyline) */
export const TRAIL_TRUE: readonly WorldPt[] = (() => {
  const n = Math.max(2, Math.round(PATH_LEN / 0.1));
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = poseAlongPath(i / n);
    return { x: p.x, y: p.y };
  });
})();

/** believed trail — the bent one the scene draws in ink (arc = the
 *  same sample's true arc, so the two trails stay index-aligned) */
export const TRAIL_DRIFTED: readonly WorldPt[] = TRAIL_TRUE.map((p, i) => {
  const d = driftAt((i / (TRAIL_TRUE.length - 1)) * PATH_LEN);
  return { x: q2(p.x + d.dx), y: q2(p.y + d.dy) };
});

/* ---------- the occupancy grid ---------- */

export const GRID: GridSpec = { cols: 52, rows: 32, res: 0.1, origin: { x: 0, y: 0 } };
export const GRID_CELLS = GRID.cols * GRID.rows; /* 1664 */

export const RAYS_PER_SCAN = 24;
export const SCAN_FOV_DEG = 270;
export const RANGE_M = 2.2;

function cellIndex(x: number, y: number): number {
  const col = Math.floor((x - GRID.origin.x) / GRID.res);
  const row = Math.floor((y - GRID.origin.y) / GRID.res);
  if (col < 0 || col >= GRID.cols || row < 0 || row >= GRID.rows) return -1;
  return row * GRID.cols + col;
}

/** one lidar scan: hit points (world, q2) for RAYS beams over the FOV */
export function scanHits(pose: Pose3): Array<WorldPt | null> {
  const half = ((SCAN_FOV_DEG / 2) * Math.PI) / 180;
  const out: Array<WorldPt | null> = [];
  for (let i = 0; i < RAYS_PER_SCAN; i++) {
    const a = pose.th - half + (2 * half * i) / (RAYS_PER_SCAN - 1);
    const h = rayHits({ x: pose.x, y: pose.y }, a, WALLS);
    if (h && h.t <= RANGE_M) out.push(h.p);
    else out.push(null);
  }
  return out;
}

/** stamp ONE scan into cells: free along each ray, occupied at hits */
export function stampScan(cells: Cell[], pose: Pose3): void {
  const half = ((SCAN_FOV_DEG / 2) * Math.PI) / 180;
  for (let i = 0; i < RAYS_PER_SCAN; i++) {
    const a = pose.th - half + (2 * half * i) / (RAYS_PER_SCAN - 1);
    const h = rayHits({ x: pose.x, y: pose.y }, a, WALLS);
    const tEnd = h && h.t <= RANGE_M ? h.t : RANGE_M;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    /* free cells along the beam, sampled at res/2; stop just short of
       the hit so the hit cell itself stays occupied */
    const steps = Math.floor(tEnd / (GRID.res / 2));
    for (let s = 1; s <= steps; s++) {
      const d = s * (GRID.res / 2);
      if (h && d > tEnd - GRID.res * 0.5) break;
      const idx = cellIndex(pose.x + d * dx, pose.y + d * dy);
      if (idx >= 0 && cells[idx] === 0) cells[idx] = 1;
    }
    if (h && h.t <= RANGE_M) {
      const idx = cellIndex(h.p.x, h.p.y);
      if (idx >= 0) cells[idx] = 2;
    }
  }
}

function blankGrid(): Cell[] {
  return new Array<Cell>(GRID_CELLS).fill(0);
}

/** GRID_STAGES[k] = the map after scanning stations 0..k−1.
 *  Stage 0 is the all-unknown grid (§5 step 1). 11 snapshots. */
export const GRID_STAGES: ReadonlyArray<readonly Cell[]> = (() => {
  const stages: Cell[][] = [blankGrid()];
  let cells = blankGrid();
  for (let k = 0; k < STATIONS.length; k++) {
    cells = [...cells];
    stampScan(cells, STATIONS[k]);
    stages.push(cells);
  }
  return stages;
})();

/** the map as the ODOMETRY frame builds it — every scan stamped at
 *  the DRIFTED pose (the bent ink map of §5 step 3) */
export const DRIFTED_GRID: readonly Cell[] = (() => {
  const cells = blankGrid();
  for (const p of DRIFTED_STATIONS) stampScan(cells, p);
  return cells;
})();

/** fraction of cells known (free+occupied) — the coverage readout */
export function mapCoverage(cells: readonly Cell[]): number {
  let known = 0;
  for (const c of cells) if (c !== 0) known++;
  return q2(known / GRID_CELLS);
}

/* ---------- the pose graph + relaxation ---------- */

export const LOOP_EDGE_FROM = STATIONS.length - 1; /* S9 */
export const LOOP_EDGE_TO = 0; /* S0 */

/** the retrace scan-match pairs: S8↔S2, S7↔S3, S6↔S4 — the robot
 *  re-drives the same corridor, so each pair observes the SAME true
 *  place (measured delta = the true offset between the pair — what
 *  scan matching reports when two scans coincide) */
const MATCH_PAIRS: ReadonlyArray<readonly [number, number]> = [
  [2, 8],
  [3, 7],
  [4, 6],
];

/** the graph the scene draws: odometry edges between consecutive
 *  stations (measured = the DRIFTED deltas — what odometry reports),
 *  three retrace scan-match edges, and ONE loop-closure edge carrying
 *  the TRUE S9→S0 delta (what scan matching measures when the robot
 *  recognizes the start). */
export function buildPoseGraph(): { nodes: Pose3[]; edges: PoseGraphEdge[] } {
  const nodes = DRIFTED_STATIONS.map((p) => ({ ...p }));
  const edges: PoseGraphEdge[] = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    edges.push({
      i,
      j: i + 1,
      dx: q2(nodes[i + 1].x - nodes[i].x),
      dy: q2(nodes[i + 1].y - nodes[i].y),
      kind: "odom",
      w: 0.25,
    });
  }
  for (const [a, b] of MATCH_PAIRS) {
    edges.push({
      i: a,
      j: b,
      dx: q2(STATIONS[b].x - STATIONS[a].x),
      dy: q2(STATIONS[b].y - STATIONS[a].y),
      kind: "match",
      w: 1,
    });
  }
  edges.push({
    i: LOOP_EDGE_FROM,
    j: LOOP_EDGE_TO,
    /* scan matching measures the TRUE relative pose between the
       revisited place and the start — the correction the odom chain
       (drifted deltas) cannot know */
    dx: q2(STATIONS[LOOP_EDGE_TO].x - STATIONS[LOOP_EDGE_FROM].x),
    dy: q2(STATIONS[LOOP_EDGE_TO].y - STATIONS[LOOP_EDGE_FROM].y),
    kind: "loop",
    w: 1,
  });
  return { nodes, edges };
}

/** Weighted least-squares relaxation by Gauss–Seidel coordinate
 *  descent: each free node steps to the information-weighted average
 *  of the positions its edges demand (odometry bends — w 0.25;
 *  scan-matches hold — w 1). Node `anchor` (S0) never moves, which
 *  fixes the SLAM gauge. Pure, deterministic, converges to the
 *  weighted LS solution of the graph. */
export function relaxGraph(
  nodes: readonly Pose3[],
  edges: readonly PoseGraphEdge[],
  iterations: number,
  anchor = LOOP_EDGE_TO
): Pose3[] {
  const n = nodes.map((p) => ({ x: p.x, y: p.y, th: p.th }));
  /* adjacency: for node k, the position each incident edge demands */
  const wants: Array<Array<{ other: number; dx: number; dy: number; w: number; asTail: boolean }>> = nodes.map(() => []);
  for (const e of edges) {
    wants[e.i].push({ other: e.j, dx: e.dx, dy: e.dy, w: e.w, asTail: true });
    wants[e.j].push({ other: e.i, dx: e.dx, dy: e.dy, w: e.w, asTail: false });
  }
  for (let it = 0; it < iterations; it++) {
    for (let k = 0; k < n.length; k++) {
      if (k === anchor || wants[k].length === 0) continue;
      let sx = 0;
      let sy = 0;
      let W = 0;
      for (const d of wants[k]) {
        const o = n[d.other];
        if (d.asTail) {
          /* edge (k → other): wants n_k = n_other − delta */
          sx += d.w * (o.x - d.dx);
          sy += d.w * (o.y - d.dy);
        } else {
          /* edge (other → k): wants n_k = n_other + delta */
          sx += d.w * (o.x + d.dx);
          sy += d.w * (o.y + d.dy);
        }
        W += d.w;
      }
      if (W > 0) {
        n[k].x = q2(sx / W);
        n[k].y = q2(sy / W);
      }
    }
  }
  return n;
}

const GRAPH = buildPoseGraph();
/** the graph's nodes before relaxation (drifted) */
export const GRAPH_NODES_DRIFTED: readonly Pose3[] = GRAPH.nodes;
/** the graph's edges (9 odometry + 1 loop closure) */
export const GRAPH_EDGES: readonly PoseGraphEdge[] = GRAPH.edges;
/** the relaxed nodes (the Director's "pulled tight" targets) */
export const GRAPH_NODES_RELAXED: readonly Pose3[] = relaxGraph(GRAPH.nodes, GRAPH.edges, 80);

/** max |relaxed − true| over the stations — the convergence number */
export function relaxError(): number {
  let m = 0;
  for (let k = 0; k < STATIONS.length; k++) {
    const d = Math.hypot(
      GRAPH_NODES_RELAXED[k].x - STATIONS[k].x,
      GRAPH_NODES_RELAXED[k].y - STATIONS[k].y
    );
    if (d > m) m = d;
  }
  return q2(m);
}

/** tween between the drifted and relaxed graph nodes (the 1.2 s
 *  pull-tight; t 0 → drifted, 1 → relaxed) */
export function graphPoseAt(k: number, t: number): Pose3 {
  const a = GRAPH_NODES_DRIFTED[k];
  const b = GRAPH_NODES_RELAXED[k];
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    th: q2(a.th + (b.th - a.th) * t),
  };
}

/** the loop-closure error the closure must eat: how far S9's
 *  believed position sits from its true one — the worked-example
 *  number (scan matching measures the TRUE S9→S0 delta) */
export const LOOP_ERROR_M = q2(
  Math.hypot(
    DRIFTED_STATIONS[LOOP_EDGE_FROM].x - STATIONS[LOOP_EDGE_FROM].x,
    DRIFTED_STATIONS[LOOP_EDGE_FROM].y - STATIONS[LOOP_EDGE_FROM].y
  )
);
