/* ============================================================
   rb-planning scenario — THE one shared A* run (D9).
   Occupancy grid (the SAME rb-kit OccupancyGrid primitive the
   lessons draw), start, goal, seeded layout, the A* event stream,
   the greedy foil, and the world mapping cell→metres. The guided
   scene, the loop samples generator and the CI laws ALL read this
   one module — L5 truth: the animation runs the real algorithm.
   Deterministic: no randomness at all (the layout is authored),
   so SSR == browser frame for frame.
   ============================================================ */

import {
  astar,
  bfsDistances,
  greedyLine,
  cellIdx,
  type AstarResult,
  type Cell,
  type Grid,
} from "./astar";

/* ---------- the grid: 12 × 8 cells of 0.5 m → a 6 × 4 m room ---------- */

export const COLS = 12;
export const ROWS = 8;
export const RES = 0.5; /* metres per cell */

/** row-major, true = occupied. Authored layout: two staggered walls
 *  that force the optimal path into an S — wall A (col 6, rows 0–5,
 *  gap at the bottom rows) and wall B (col 3, rows 4–7, gap at the
 *  top rows). The straight "greedy" line from start to goal slams
 *  into wall B; A* reads the gap and zigzags through both. */
export const BLOCKED: boolean[] = (() => {
  const b = new Array(COLS * ROWS).fill(false);
  const set = (c: number, r: number) => {
    b[r * COLS + c] = true;
  };
  for (let r = 0; r <= 5; r++) set(6, r); /* wall A — gap rows 6–7 */
  for (let r = 4; r <= 7; r++) set(3, r); /* wall B — gap rows 0–3 */
  return b;
})();

export const PLANNING_GRID: Grid = { cols: COLS, rows: ROWS, res: RES, blocked: BLOCKED };
export const START: Cell = { c: 0, r: 7 }; /* bottom-left */
export const GOAL: Cell = { c: 11, r: 0 }; /* top-right */

/** cell (c,r) → world metres, y-up (R4). Row 0 is the TOP row. */
export function cellToWorld(c: number, r: number): { x: number; y: number } {
  return { x: (c + 0.5) * RES, y: (ROWS - r - 0.5) * RES };
}

/* ---------- the real searches (run once, memoized) ---------- */

let astarMemo: AstarResult | null = null;

/** The A* event stream + path on the shipped layout. */
export function buildAstarRun(): AstarResult {
  if (astarMemo) return astarMemo;
  astarMemo = astar(PLANNING_GRID, START, GOAL);
  return astarMemo;
}

let greedyMemo: ReturnType<typeof greedyLine> | null = null;

/** The greedy straight line — it slams the wall. */
export function buildGreedyRun(): ReturnType<typeof greedyLine> {
  if (greedyMemo) return greedyMemo;
  greedyMemo = greedyLine(PLANNING_GRID, START, GOAL);
  return greedyMemo;
}

let bfsMemo: number[] | null = null;

/** Independent optimal distances from START (the oracle the CI law
 *  checks A* against). */
export function buildOracleDistances(): number[] {
  if (bfsMemo) return bfsMemo;
  bfsMemo = bfsDistances(PLANNING_GRID, START);
  return bfsMemo;
}

/* ---------- per-expansion phase readouts for the scene ---------- */

export interface ExpansionState {
  /** events revealed up to (and including) this index */
  upto: number;
  openCells: Array<{ cell: Cell; g: number; h: number; f: number }>;
  closedCells: Cell[];
  done: boolean;
}

/** Expand the event stream up to `k` closes (k = 0..cost): the state
 *  RIGHT AFTER the k-th close event — which cells are open and which
 *  are closed. The (k+1)-th close is NOT included. */
export function expansionAt(k: number): ExpansionState {
  const run = buildAstarRun();
  const openCells: ExpansionState["openCells"] = [];
  const closedCells: Cell[] = [];
  const openedSet = new Map<string, { cell: Cell; g: number; h: number; f: number }>();
  let closes = 0;
  for (let i = 0; i < run.events.length; i++) {
    const e = run.events[i];
    if (e.kind === "close") {
      if (closes >= k) break;
      closes++;
    }
    if (e.kind === "open") openedSet.set(`${e.cell.c},${e.cell.r}`, { cell: e.cell, g: e.g, h: e.h, f: e.f });
    if (e.kind === "close") {
      openedSet.delete(`${e.cell.c},${e.cell.r}`);
      closedCells.push(e.cell);
    }
  }
  for (const v of openedSet.values()) openCells.push(v);
  const run0 = buildAstarRun();
  return { upto: closes, openCells, closedCells, done: run0.reachable && closes >= run0.cost };
}

/** The g/h/f labels the scene may show on `a few` cells — picked
 *  deterministically: every 7th open cell in event order, max 6. */
export function labelledCells(k: number): Array<{ cell: Cell; g: number; h: number; f: number }> {
  const st = expansionAt(k);
  return st.openCells.filter((_, i) => i % 7 === 0).slice(0, 6);
}
