/*
 * RB-PLANNING A* — the D9 laws as a test (Director §5).
 *
 *   Run: bun tests/ci/rb-planning-astar.test.mjs
 *
 * Pins the pure module on the shipped scenario:
 *   - OPTIMALITY: A* path cost == independent BFS oracle distance;
 *     every CLOSE event pops its cell at the TRUE distance;
 *   - ADMISSIBILITY: every open event's g ≥ oracle g (never optimistic),
 *     h == manhattan(cell, goal), f == g + h (the labels are true);
 *   - PATH SHAPE: starts at START, ends at GOAL, 4-connected steps
 *     (no diagonal jumps, no corner cutting), never enters a blocked
 *     cell, length == cost + 1;
 *   - GREEDY FOIL: the straight line FAILS on the shipped layout —
 *     it stops at a blocked cell (wall B) and never reaches the goal;
 *   - DETERMINISM: the same inputs → byte-identical event streams;
 *   - THE GRID: 12 × 8 × 0.5 m = a 6 × 4 m world; walls where authored.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  astar, bfsDistances, greedyLine, manhattan, cellIdx, isBlocked,
} from "../../src/lib/planning/astar.ts";
import {
  buildAstarRun, buildGreedyRun, buildOracleDistances, expansionAt, labelledCells,
  PLANNING_GRID, START, GOAL, COLS, ROWS, RES,
} from "../../src/lib/planning/scenario.ts";

const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

/* ---------- the grid ---------- */
strictEq("grid is 12 × 8", `${COLS}×${ROWS}`, "12×8");
strictEq("cell is 0.5 m", RES, 0.5);
ok("start is free", !isBlocked(PLANNING_GRID, START.c, START.r));
ok("goal is free", !isBlocked(PLANNING_GRID, GOAL.c, GOAL.r));
ok("wall A blocks col 6 rows 0–5",
  [0, 2, 5].every((r) => isBlocked(PLANNING_GRID, 6, r)) && [6, 7].every((r) => !isBlocked(PLANNING_GRID, 6, r)));
ok("wall B blocks col 3 rows 4–7",
  [4, 7].every((r) => isBlocked(PLANNING_GRID, 3, r)) && [0, 3].every((r) => !isBlocked(PLANNING_GRID, 3, r)));

/* ---------- the run ---------- */
const R = buildAstarRun();
const oracle = buildOracleDistances();
const goalDist = oracle[cellIdx(PLANNING_GRID, GOAL.c, GOAL.r)];

ok(`A* is reachable (cost ${R.cost})`, R.reachable && R.cost > 0);
strictEq(`path cost == BFS oracle distance (${goalDist})`, R.cost, goalDist);
strictEq("path length == cost + 1 cells", R.path.length, R.cost + 1);

/* ---------- path shape: 4-connected, legal, end-to-end ---------- */
const p0 = R.path[0];
const pN = R.path[R.path.length - 1];
ok("path starts at START", p0.c === START.c && p0.r === START.r);
ok("path ends at GOAL", pN.c === GOAL.c && pN.r === GOAL.r);
ok("every path cell is free", R.path.every((c) => !isBlocked(PLANNING_GRID, c.c, c.r)));
for (let i = 1; i < R.path.length; i++) {
  const a = R.path[i - 1];
  const b = R.path[i];
  const d = Math.abs(a.c - b.c) + Math.abs(a.r - b.r);
  if (d !== 1) {
    ok(`path step ${i} is 4-connected (got ${d})`, false);
    break;
  }
}

/* ---------- label truth: g, h, f on every event ---------- */
{
  let badH = 0;
  let badF = 0;
  let optimistic = 0;
  for (const e of R.events) {
    if (e.kind !== "open") continue;
    if (!near(e.h, manhattan(e.cell, GOAL))) badH++;
    if (!near(e.f, e.g + e.h)) badF++;
    const truth = oracle[cellIdx(PLANNING_GRID, e.cell.c, e.cell.r)];
    if (e.g < truth) optimistic++;
  }
  ok("every open event: h == manhattan(cell, goal)", badH === 0);
  ok("every open event: f == g + h", badF === 0);
  ok("no open event is optimistic (g ≥ oracle distance)", optimistic === 0);
  let badClose = 0;
  for (const e of R.events) {
    if (e.kind !== "close") continue;
    const truth = oracle[cellIdx(PLANNING_GRID, e.cell.c, e.cell.r)];
    if (!near(e.g, truth)) badClose++;
  }
  ok("every CLOSE pops at the TRUE distance (A* guarantee)", badClose === 0);
}

/* ---------- the S detour: the path must cross BOTH gaps ---------- */
ok("the path squeezes through wall B's gap (visits col 3 at rows 0–3)",
  R.path.some((c) => c.c === 3 && c.r <= 3));
ok("the path squeezes through wall A's gap (visits col 6 at rows 6–7)",
  R.path.some((c) => c.c === 6 && c.r >= 6));
ok(`the detour is real (cost ${R.cost} > manhattan ${manhattan(START, GOAL)})`,
  R.cost > manhattan(START, GOAL));
/* the path-to-goal law (Director 04:15): the oracle distance to the
   goal falls by EXACTLY 1 at every step — the path never wanders,
   every move is one step closer, and the last cell IS the goal. */
{
  /* distances TO the goal: BFS rooted at GOAL (the start-rooted oracle
     measures the wrong gradient on an obstructed grid) */
  const toGoal = bfsDistances(PLANNING_GRID, GOAL);
  let monotone = true;
  for (let i = 0; i < R.path.length; i++) {
    const c = R.path[i];
    if (toGoal[cellIdx(PLANNING_GRID, c.c, c.r)] !== R.cost - i) monotone = false;
  }
  ok("path-to-goal: goal-distance falls exactly 1 per step (cost−i)", monotone);
  ok("path-to-goal: the final cell IS the goal at distance 0",
    R.path[R.path.length - 1].c === GOAL.c && R.path[R.path.length - 1].r === GOAL.r
    && toGoal[cellIdx(PLANNING_GRID, GOAL.c, GOAL.r)] === 0);
}

/* ---------- the greedy foil ---------- */
const G = buildGreedyRun();
ok("the greedy straight line FAILS on the shipped layout", !G.reached);
ok("it stops at a BLOCKED cell (the wall it slams into)", G.hit !== null && isBlocked(PLANNING_GRID, G.hit.c, G.hit.r));
ok("the greedy line walks from START toward the goal", G.cells[0].c === START.c && G.cells[0].r === START.r);
ok("the greedy hit sits between start and goal (a real slam, not the goal cell)",
  G.hit !== null && !(G.hit.c === GOAL.c && G.hit.r === GOAL.r));

/* ---------- expansion replay + labelled cells ---------- */
{
  const st = expansionAt(10);
  ok("expansionAt(10) shows 10 closed cells", st.closedCells.length === 10);
  ok("open cells never overlap closed cells",
    st.openCells.every((o) => !st.closedCells.some((c) => c.c === o.cell.c && c.r === o.cell.r)));
  const labels = labelledCells(10);
  ok(`labelled cells are a deterministic few (${labels.length} ≤ 6)`, labels.length >= 1 && labels.length <= 6);
  ok("each label: f == g + h and g ≥ 1", labels.every((l) => near(l.f, l.g + l.h) && l.g >= 1));
}

/* ---------- determinism ---------- */
{
  const a = astar(PLANNING_GRID, START, GOAL);
  const b = astar(PLANNING_GRID, START, GOAL);
  strictEq("same grid → byte-identical events", JSON.stringify(a.events), JSON.stringify(b.events));
  const flip = astar({ ...PLANNING_GRID, blocked: PLANNING_GRID.blocked.slice() }, START, GOAL);
  strictEq("copied grid → identical path", JSON.stringify(a.path), JSON.stringify(flip.path));
}

process.exit(failures() === 0 ? 0 : 1);
