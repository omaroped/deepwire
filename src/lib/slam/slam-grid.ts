/* ============================================================
   RB-SLAM — the OCCUPANCY GRID (the D18 file-budget split):
   the grid spec, the lidar scan (ray hits through the kit's
   real geometry), the free/occupied stamping, and the per-
   station map snapshots the scene flips through.
   Reached through the slam.ts barrel.
   ============================================================ */

import { rayHits } from "@/components/animations/robotics/rb-kit/geometry";
import { q2, type WorldPt } from "@/components/animations/robotics/rb-kit/units";
import type { Cell, GridSpec, Pose3 } from "./slam-types";
import { STATIONS, WALLS } from "./slam-world";
import { DRIFTED_STATIONS } from "./slam-drift";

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
