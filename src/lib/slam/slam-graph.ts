/* ============================================================
   RB-SLAM — the POSE GRAPH (the D18 file-budget split): the
   graph the scene draws (odometry edges, three retrace scan-
   match edges, ONE loop closure carrying the TRUE S9→S0 delta),
   the Gauss–Seidel relaxation, the relaxed/drifted node sets,
   the pull-tight tween and the worked-example loop error.
   Reached through the slam.ts barrel.
   ============================================================ */

import { q2 } from "@/components/animations/robotics/rb-kit/units";
import type { Pose3, PoseGraphEdge } from "./slam-types";
import { STATIONS, lerp } from "./slam-world";
import { DRIFTED_STATIONS } from "./slam-drift";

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
