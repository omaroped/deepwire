/* ============================================================
   A* on the occupancy grid — the REAL search, pure TypeScript
   (Director §5, D9). 4-connected grid, Manhattan heuristic
   (admissible → optimal on a unit-cost grid), full open/closed
   bookkeeping exposed as a deterministic event stream the scene
   and loop REPLAY (L5: the animation runs the real algorithm).
   Metres at the boundaries only: cells are integer coordinates;
   the display maps them through the kit view. No React, no DOM,
   no text. Seeded layouts — same input, same events, SSR == client.
   ============================================================ */

export interface Cell {
  c: number;
  r: number;
}

export interface Grid {
  cols: number;
  rows: number;
  /** metres per cell edge */
  res: number;
  /** row-major, true = occupied (wall/obstacle) */
  blocked: boolean[];
}

export const cellIdx = (g: Grid, c: number, r: number): number => r * g.cols + c;
export const inGrid = (g: Grid, c: number, r: number): boolean =>
  c >= 0 && c < g.cols && r >= 0 && r < g.rows;
export const isBlocked = (g: Grid, c: number, r: number): boolean =>
  !inGrid(g, c, r) || g.blocked[cellIdx(g, c, r)];

/** Manhattan distance in cells (the admissible heuristic for 4-connected moves) */
export const manhattan = (a: Cell, b: Cell): number =>
  Math.abs(a.c - b.c) + Math.abs(a.r - b.r);

/* ---------- the search event stream ---------- */

export type AstarEvent =
  | { kind: "open"; cell: Cell; g: number; h: number; f: number; from: Cell }
  | { kind: "close"; cell: Cell; g: number }
  | { kind: "fail" };

export interface AstarResult {
  events: AstarEvent[];
  /** the optimal path start→goal (empty when unreachable) */
  path: Cell[];
  /** g at the goal (path length in steps; -1 when unreachable) */
  cost: number;
  /** bookkeeping counts for the honest readouts */
  opened: number;
  closed: number;
  reachable: boolean;
}

const KEY = (c: Cell) => `${c.c},${c.r}`;

/**
 * A* over the grid. Each loop iteration pops the open cell with the
 * lowest f (ties broken by insertion order — deterministic), CLOSES
 * it (emitting a close event), then OPENS each walkable neighbour
 * not yet closed with g+1, h = manhattan(n, goal), f = g+h. The
 * scene/loop replay these events; the path is read off the came-from
 * map, so the drawn path IS the algorithm's own answer.
 */
export function astar(g: Grid, start: Cell, goal: Cell): AstarResult {
  if (isBlocked(g, start.c, start.r) || isBlocked(g, goal.c, goal.r)) {
    return { events: [{ kind: "fail" }], path: [], cost: -1, opened: 0, closed: 0, reachable: false };
  }
  const events: AstarEvent[] = [];
  const closed = new Set<string>();
  const gScore = new Map<string, number>([[KEY(start), 0]]);
  const cameFrom = new Map<string, Cell>();
  /* the open set as a stable priority queue (array scan — grids are small,
     determinism beats cleverness: lowest f, then lowest h, then FIFO) */
  type Node = { cell: Cell; f: number; h: number; seq: number };
  const open: Node[] = [{ cell: start, f: manhattan(start, goal), h: manhattan(start, goal), seq: 0 }];
  let seq = 1;
  let opened = 1;
  let closedCount = 0;
  events.push({ kind: "open", cell: start, g: 0, h: manhattan(start, goal), f: manhattan(start, goal), from: start });

  while (open.length > 0) {
    /* pop lowest f (tie → lowest h → oldest) */
    let bi = 0;
    for (let i = 1; i < open.length; i++) {
      if (open[i].f < open[bi].f || (open[i].f === open[bi].f && open[i].h < open[bi].h)) bi = i;
    }
    const cur = open.splice(bi, 1)[0];
    const ck = KEY(cur.cell);
    if (closed.has(ck)) continue;
    closed.add(ck);
    closedCount++;
    events.push({ kind: "close", cell: cur.cell, g: gScore.get(ck) ?? 0 });

    if (cur.cell.c === goal.c && cur.cell.r === goal.r) {
      /* reconstruct the path — the algorithm's own answer */
      const path: Cell[] = [];
      let walk: Cell | undefined = goal;
      while (walk) {
        path.unshift(walk);
        walk = cameFrom.get(KEY(walk));
      }
      return {
        events,
        path,
        cost: gScore.get(ck) ?? -1,
        opened,
        closed: closedCount,
        reachable: true,
      };
    }

    const ng = (gScore.get(ck) ?? 0) + 1;
    const nbrs: Cell[] = [
      { c: cur.cell.c + 1, r: cur.cell.r },
      { c: cur.cell.c - 1, r: cur.cell.r },
      { c: cur.cell.c, r: cur.cell.r + 1 },
      { c: cur.cell.c, r: cur.cell.r - 1 },
    ];
    for (const n of nbrs) {
      const nk = KEY(n);
      if (closed.has(nk) || isBlocked(g, n.c, n.r)) continue;
      if (!gScore.has(nk) || ng < (gScore.get(nk) ?? Infinity)) {
        gScore.set(nk, ng);
        cameFrom.set(nk, cur.cell);
        const h = manhattan(n, goal);
        open.push({ cell: n, f: ng + h, h, seq: seq++ });
        opened++;
        events.push({ kind: "open", cell: n, g: ng, h, f: ng + h, from: cur.cell });
      }
    }
  }
  events.push({ kind: "fail" });
  return { events, path: [], cost: -1, opened, closed: closedCount, reachable: false };
}

/* ---------- greedy straight line — the foil ---------- */

export interface GreedyResult {
  /** the straight line's cells start→hit (inclusive of the hit cell) */
  cells: Cell[];
  /** the first blocked cell on the line (the wall it slams into) */
  hit: Cell | null;
  /** did the straight line reach the goal? */
  reached: boolean;
}

/** Sample the straight segment start→goal at fine steps and collect the
 *  cells it crosses, in order — the "greedy" planner that never looks
 *  around. Stops at the first blocked cell. */
export function greedyLine(g: Grid, start: Cell, goal: Cell): GreedyResult {
  const samples = 200;
  const cells: Cell[] = [];
  let hit: Cell | null = null;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const c = Math.round(start.c + (goal.c - start.c) * t);
    const r = Math.round(start.r + (goal.r - start.r) * t);
    const cell = { c, r };
    if (cells.length === 0 || cells[cells.length - 1].c !== c || cells[cells.length - 1].r !== r) {
      if (isBlocked(g, c, r)) {
        hit = cell;
        cells.push(cell);
        break;
      }
      cells.push(cell);
    }
  }
  const last = cells[cells.length - 1];
  const reached = !!last && last.c === goal.c && last.r === goal.r;
  return { cells, hit, reached };
}

/* ---------- independent oracle: BFS distances (for the CI laws) ---------- */

/** Breadth-first step-count from `src` to every reachable cell — the
 *  unit-cost optimal distances A* must reproduce (tests/ci). */
export function bfsDistances(g: Grid, src: Cell): number[] {
  const dist = new Array(g.cols * g.rows).fill(-1);
  if (isBlocked(g, src.c, src.r)) return dist;
  dist[cellIdx(g, src.c, src.r)] = 0;
  const queue: Cell[] = [src];
  while (queue.length > 0) {
    const cur = queue.shift() as Cell;
    const d = dist[cellIdx(g, cur.c, cur.r)];
    for (const n of [
      { c: cur.c + 1, r: cur.r },
      { c: cur.c - 1, r: cur.r },
      { c: cur.c, r: cur.r + 1 },
      { c: cur.c, r: cur.r - 1 },
    ]) {
      if (isBlocked(g, n.c, n.r)) continue;
      const ni = cellIdx(g, n.c, n.r);
      if (dist[ni] === -1) {
        dist[ni] = d + 1;
        queue.push(n);
      }
    }
  }
  return dist;
}
