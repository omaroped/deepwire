"use client";

/* ============================================================
   Rb-planning guided scene (960×540) — REBUILT per Director §5
   (D9). The stage is the scenario's REAL occupancy grid — the
   kit's OccupancyGrid primitive (the same grid world SLAM uses,
   here fully KNOWN: free cells white, blocked dark), mapped by
   the ONE kit view (24 px pad). Every number on stage is the
   scenario's real run (src/lib/planning — CI-pinned against a
   BFS oracle): the A* event stream, the g/h labels, the optimal
   cost, the manhattan foil. The ONLY robot is the kit's
   MobileRobotGlyph, driving the planner's own answer.

   1. the map — grid + A (start) / B (goal) + the planner-knows
      note; the greedy straight line GHOSTED (dashed danger) as
      the question "why not just walk straight?"
   2. A* expands — expansionAt(k) replayed with k =
      floor(smooth(stepT) · cost): closed cells tinted green,
      open cells amber (plain rects, recomputed per render),
      g/h labels on ≤ 6 frontier cells (labelledCells(k)); the
      legend counts are the replay's live open/closed counts
   3. the path — the optimal path's cells light in order from
      buildAstarRun().path as violet + the center polyline draws;
      honest chips: cost vs manhattan, both computed
   4. the robot drives — MobileRobotGlyph walks the path in
      world metres at constant speed (segment-to-segment on
      stepT), the kit trail behind, a live travelled-metres
      readout (kit fmtLen)
   5. greedy fails — the straight line draws and SLAMS into
      wall B (buildGreedyRun().hit): danger X on the hit cell,
      the A* path ghosts around it, comparison chips (greedy:
      failed vs A* cost) + the nav2 real-life note

   Determinism: render is a pure function of (step, stepT) plus
   the precomputed scenario — no Math.random, no clock reads;
   every coordinate passes the kit view (q2); U+2212 n/a (no
   negatives on this stage). Motion: framer INTRO for step
   entry, stepT-driven re-render for the frontier/path/robot —
   no per-cell framer.
   ============================================================ */

import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbPlanningLabels } from "./rb-planning-scene-labels";
import { MobileRobotGlyph, fmtLen, q2, type WorldPt } from "./rb-kit";
import {
  buildAstarRun,
  buildGreedyRun,
  expansionAt,
  labelledCells,
  cellToWorld,
  START,
  GOAL,
  RES,
  COLS,
} from "@/lib/planning/scenario";
import { manhattan } from "@/lib/planning/astar";
import {
  ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, INK3, VIEW,
  clamp01, lerp, smooth, StageGrid, StageBadges, CellRect, WorldPath, fillTpl, fmtCount,
  WALL_HIT_W, WALL_HIT_SCREEN,
} from "./rb-planning-scene-parts";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { RbPlanningMobileScene, MStepMap, MStepExpand, MStepPath, MStepDrive, MStepGreedy } from "./rb-planning-scene-mobile";

/* ---------- the ONE shared run (memoized inside the scenario) ---------- */

const R = buildAstarRun();
const GR = buildGreedyRun();
const COST = R.cost; /* 24 steps on the shipped layout (CI-pinned) */
const MANH = manhattan(START, GOAL); /* the straight-line fantasy */
const N = R.path.length; /* path cells (cost + 1) */

const START_W = cellToWorld(START.c, START.r);
const GOAL_W = cellToWorld(GOAL.c, GOAL.r);
const HIT_W = GR.hit ? cellToWorld(GR.hit.c, GR.hit.r) : null;
const TOTAL_M = (N - 1) * RES; /* the path's length in metres */

const pathCenter = (i: number): WorldPt => cellToWorld(R.path[i].c, R.path[i].r);

/* the grid's screen edges — the margin lanes where a badge cell's g/h pair
   reads from (Director 16:22: keep the pair, place it BESIDE the badge with
   >= 4 px air — the badge owns the cell centre, the lane owns the beside) */
const GRID_L = VIEW.toScreen({ x: 0, y: 0 }).x;
const GRID_R = VIEW.toScreen({ x: COLS * RES, y: 0 }).x;

/* the drawn portion of the path polyline: `upto` whole segments
   + a partial one — a pure function of the player clock */
/* LABELX: the route's two END cells pull back 0.4 of a cell step toward
   the interior — the A/B badge rings own their centres; the route ink
   (drawn + ghost) stops at the ring edge instead of under the letters */
function trimEnds(pts: WorldPt[]): WorldPt[] {
  if (pts.length < 2) return pts;
  const t = (from: WorldPt, to: WorldPt): WorldPt => ({
    x: q2(from.x + (to.x - from.x) * 0.4),
    y: q2(from.y + (to.y - from.y) * 0.4),
  });
  const out = pts.slice();
  out[0] = t(out[0], out[1]);
  out[out.length - 1] = t(out[out.length - 1], out[out.length - 2]);
  return out;
}

function drawnPath(upto: number, frac: number): WorldPt[] {
  const pts: WorldPt[] = [];
  for (let i = 0; i <= Math.min(upto, N - 1); i++) pts.push(pathCenter(i));
  if (upto < N - 1 && frac > 0) {
    const a = pathCenter(upto);
    const b = pathCenter(upto + 1);
    pts.push({ x: q2(lerp(a.x, b.x, frac)), y: q2(lerp(a.y, b.y, frac)) });
  }
  if (upto >= N - 1) return trimEnds(pts);
  return pts;
}

/* ============================================================
   The scene — 5 steps, exact GuidedSceneProps signature
   ============================================================ */

export function RbPlanningScene({ step, stepT = 0, labels }: GuidedSceneProps<RbPlanningLabels>) {
  const L = labels;
  /* 9-d (D18): at phone widths the desktop's 51 px cells fell to ~24 px and
     every g/h label dropped under the 12 px law. The mobile composition is
     authored AT the phone width (390×680 stacked — the rb-ik D4l /
     rb-localization 6-d pattern). The hook is SSR-safe: the first client
     render matches the server's desktop tree. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    /* FL65 follow-up (ORDERS 21:58 class 1, the born-RED
       rb-planning-phone-fit law's fix): the accepted rb-fsm/rb-frames/
       rb-ai narrow branch — each MStep* owns one MStage svg (the
       DESKTOP 960×540 box — the stage OWNS the first-view band at
       rest, svgOver < 0 on both 390/360) plus one MPanel HTML teaching
       card that portals to the end of the overlay's narration card.
       The old 390×680 portrait svg overflowed the bounded window
       (svgOver 352.8/356.5 — the grid bottom + start cell A cut). */
    return (
      <RbPlanningMobileScene labels={L}>
        {step === 0 ? <MStepMap labels={L} /> : null}
        {step === 1 ? <MStepExpand labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepPath labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepDrive labels={L} stepT={stepT} /> : null}
        {step === 4 ? <MStepGreedy labels={L} stepT={stepT} /> : null}
      </RbPlanningMobileScene>
    );
  }
  const hints = [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];
  return (
    <Scene title={L.title} dwg="DWG RBT-11 · PLANNING" accentVar={ACC}>
      {/* the top band is the only label lane above the grid. The title
          rides y=52 (NOT the old 30): CameraStage's pan/zoom hint chip
          floats top-2 centred over this same frame (page band y 196..222
          at 1440) and painted straight through the title at y=30 — the
          title∩hint law (tests/ci/rb-planning-title-hint.test.mjs, born
          RED 70846940) gates >= 4 px max-axis air; y=52 measures 7.7 px
          clear of the chip and still clears the frame's top-centre
          crosshair tick (scene y 6..18) by ~22 u, which retires the ten
          rb-planning title-vs-tick keys from the FL18-desktop catalog. */}
      <Lbl x={480} y={52} size={20} weight={700}>{L.title}</Lbl>
      {/* hint∩pill law FIX (born RED b6cf21ca): the centred hint at (742,30)
          ran its LEFT edge into the pill's right edge on the long EN hints
          (s1/s2 by 2 px, s5 by 16 px — the pill painted over the leading
          «the ») and kept only 3.2 px air on s4. The hint now anchors END at
          the pill-to-bracket lane: the pill spans scene x 369..591 and the
          frame's corner brackets start at 928, so x=924 + 13.5 u (the long
          EN hint s5 measures 318.7 u there) puts the hint at scene
          605..924 = 16.2 px pill air and 4.5 px bracket air in BOTH locales
          (AR renders rtl anchor-end the same right edge); the title's band
          (480,52) and the wall hatches (y 44..52) stay clear. */}
      <Lbl x={924} y={30} size={13.5} anchor="end" fill="var(--ink-2)">{hints[step] ?? L.s1Hint}</Lbl>
      {step === 0 ? <StepMap labels={L} /> : null}
      {step === 1 ? <StepExpand labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepPath labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepDrive labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepGreedy labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the map is known — why not walk straight? ---------- */

function StepMap({ labels: L }: { labels: RbPlanningLabels }) {
  /* LABELX: the ghost pulls BOTH ends back 0.4 of a cell along its own
     heading — the same ring-edge rule the route ink obeys; the bare
     endpoint used to sit in the «A» letter's box */
  const gdx = GOAL_W.x - START_W.x;
  const gdy = GOAL_W.y - START_W.y;
  const gl = Math.hypot(gdx, gdy) || 1;
  const pull = 0.4 * RES;
  const a = VIEW.toScreen({ x: START_W.x + (gdx / gl) * pull, y: START_W.y + (gdy / gl) * pull });
  const b = VIEW.toScreen({ x: GOAL_W.x - (gdx / gl) * pull, y: GOAL_W.y - (gdy / gl) * pull });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageGrid labels={L} />
      {/* the greedy question — the straight line, ghosted */}
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={DANGER} strokeWidth={2.4} strokeDasharray="7 7" opacity={0.5} />
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Note x={784} y={136} w={156} title={L.knownMapTitle} lines={[L.knownMapBody]} color={ACC} size={14} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <Chip x={610} y={516} label={L.ghostQ} color={DANGER} fontSize={14} h={30} />
      </motion.g>
      <StageBadges labels={L} />
    </motion.g>
  );
}

/* ---------- Step 2: A* expands — the frontier floods the walls ---------- */

function StepExpand({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* the replay clock: k closes revealed by the player clock (k >= 1 so closed and open both show at rest) */
  const k = Math.max(1, Math.min(COST, Math.floor(smooth(stepT) * COST)));
  const st = expansionAt(k);
  const few = labelledCells(k);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageGrid labels={L} />
      {/* closed green / open amber — plain rects, recomputed per render */}
      {st.closedCells.map((c, i) => (
        <CellRect key={`cl${i}`} c={c.c} r={c.r} fill={GREEN} opacity={0.35} kind="closed-cell" />
      ))}
      {st.openCells.map((o, i) => (
        <CellRect key={`op${i}`} c={o.cell.c} r={o.cell.r} fill={AMBER} opacity={0.45} stroke={AMBER} strokeWidth={1.5} kind="open-cell" />
      ))}
      {/* the g/h labels — ≤ 6, each inside its own cell (lane law).
          The A/B badge cells keep their pair too (Director 16:22 — the
          rejected class-2 deletion left the caption's f = g + h with
          nothing on stage): the badge owns the cell centre, so their pair
          reads from the MARGIN lane beside the cell — same ±8/+9 offsets,
          anchor flipped outward, ~17.6 u from the badge ring (the >= 4 px
          air the open-cell-gh law row gates; the old in-centre stack
          crossed the badge = the retired s2 label∩label keys). */}
      {few.map((l, i) => {
        const s = VIEW.toScreen(cellToWorld(l.cell.c, l.cell.r));
        const isStart = l.cell.c === START.c && l.cell.r === START.r;
        const isGoal = l.cell.c === GOAL.c && l.cell.r === GOAL.r;
        const gl = fillTpl(L.ghG, { g: fmtCount(l.g, L.lang) });
        const hl = fillTpl(L.ghH, { h: fmtCount(l.h, L.lang) });
        if (isStart || isGoal) {
          const gx = isStart ? q2(GRID_L - 4) : q2(GRID_R + 4);
          const anc = isStart ? "end" : "start";
          return (
            <g key={`gh${i}`}>
              <Lbl x={gx} y={q2(s.y - 8)} size={14} weight={700} anchor={anc} fill="var(--ink)">
                {gl}
              </Lbl>
              <Lbl x={gx} y={q2(s.y + 9)} size={14} weight={700} anchor={anc} fill="var(--ink-2)">
                {hl}
              </Lbl>
            </g>
          );
        }
        return (
          <g key={`gh${i}`}>
            <Lbl x={s.x} y={q2(s.y - 8)} size={14} weight={700} fill="var(--ink)">
              {gl}
            </Lbl>
            <Lbl x={s.x} y={q2(s.y + 9)} size={14} weight={700} fill="var(--ink-2)">
              {hl}
            </Lbl>
          </g>
        );
      })}
      {/* the legend — the replay's LIVE open/closed counts */}
      <rect data-kind="closed-legend" x={930} y={133} width={14} height={14} rx={3} fill={GREEN} opacity={0.8} stroke={GREEN} strokeWidth={1.2} />
      <Lbl x={870} y={141} size={14} weight={700} fill={GREEN}>{fillTpl(L.closedLegend, { n: fmtCount(st.closedCells.length, L.lang) })}</Lbl>
      <rect data-kind="open-legend" x={930} y={163} width={14} height={14} rx={3} fill={AMBER} opacity={0.8} stroke={AMBER} strokeWidth={1.2} />
      <Lbl x={870} y={171} size={14} weight={700} fill={AMBER}>{fillTpl(L.openLegend, { n: fmtCount(st.openCells.length, L.lang) })}</Lbl>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Chip x={870} y={216} label={L.ghLegend} color={AMBER} fontSize={14} h={30} />
      </motion.g>
      <StageBadges labels={L} />
    </motion.g>
  );
}

/* ---------- Step 3: the path — the algorithm's own answer ---------- */

function StepPath({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  const p = smooth(clamp01(stepT / 0.8));
  const upto = Math.min(N - 1, Math.floor(p * (N - 1)));
  const frac = p * (N - 1) - upto;
  const lit = upto + (frac > 0 ? 1 : 0);
  const cost = fillTpl(L.costChip, { n: fmtCount(COST, L.lang) });
  const straight = fillTpl(L.straightChip, { n: fmtCount(MANH, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageGrid labels={L} />
      {R.path.slice(0, lit).map((c, i) => (
        <CellRect key={`p${i}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.4} kind="path-cell" />
      ))}
      <WorldPath pts={drawnPath(upto, frac)} color={VIOLET} width={3} opacity={0.9} kind="found-path" />
      {/* the honest readout: cost vs manhattan — both computed */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <Chip x={870} y={140} label={cost} color={VIOLET} fontSize={14} h={30} glow />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <Chip x={870} y={178} label={straight} color={INK3} fontSize={14} h={30} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <Note x={784} y={224} w={156} title={L.pathNote} lines={[L.pathNoteBody]} color={VIOLET} size={14} />
      </motion.g>
      <StageBadges labels={L} />
    </motion.g>
  );
}

/* ---------- Step 4: the robot drives the answer ---------- */

function StepDrive({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* constant speed along the path, world metres (segment-to-segment) */
  const s = clamp01(stepT) * TOTAL_M;
  const i = Math.min(N - 2, Math.floor(s / RES));
  const u = clamp01(s / RES - i);
  const a = pathCenter(i);
  const b = pathCenter(i + 1);
  const pose = {
    x: q2(lerp(a.x, b.x, u)),
    y: q2(lerp(a.y, b.y, u)),
    th: q2(Math.atan2(b.y - a.y, b.x - a.x)),
  };
  const trail: WorldPt[] = [];
  for (let j = 0; j <= i; j++) trail.push(pathCenter(j));
  trail.push({ x: pose.x, y: pose.y });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageGrid labels={L} />
      {/* the answer, ghosted under the wheels */}
      {R.path.map((c, j) => (
        <CellRect key={`g${j}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.14} />
      ))}
      <WorldPath pts={trimEnds(R.path.map((_, j) => pathCenter(j)))} color={VIOLET} width={2.4} opacity={0.32} />
      <MobileRobotGlyph pose={pose} view={VIEW} trail={trail} />
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <Chip x={870} y={140} label={L.driveChip} color={ACC} fontSize={14} h={30} />
      </motion.g>
      {/* the live travelled readout — kit fmtLen, real metres (R4) */}
      <Lbl x={870} y={184} size={14} weight={700} fill={ACC}>
        {fillTpl(L.travelledLbl, { d: fmtLen(s, L.lang) })}
      </Lbl>
      <StageBadges labels={L} />
    </motion.g>
  );
}

/* ---------- Step 5: greedy fails, A* went around ---------- */

function StepGreedy({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  /* the straight line draws, then slams: it stops at the wall surface */
  const drawT = smooth(clamp01(stepT / 0.45));
  const end = WALL_HIT_W
    ? { x: q2(lerp(START_W.x, WALL_HIT_W.x, drawT)), y: q2(lerp(START_W.y, WALL_HIT_W.y, drawT)) }
    : { x: START_W.x, y: START_W.y };
  const a = VIEW.toScreen(START_W);
  const e = VIEW.toScreen(end);
  const hs = WALL_HIT_SCREEN;
  const xOp = clamp01((stepT - 0.5) / 0.15);
  const astar = fillTpl(L.astarChip, { n: fmtCount(COST, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageGrid labels={L} />
      {/* A*'s answer, ghosted — the way around */}
      {R.path.map((c, j) => (
        <CellRect key={`g${j}`} c={c.c} r={c.r} fill={VIOLET} opacity={0.15} />
      ))}
      <WorldPath pts={trimEnds(R.path.map((_, j) => pathCenter(j)))} color={VIOLET} width={2.4} opacity={0.34} />
      {/* the greedy line — it stops at the wall, it never reaches B */}
      <line data-kind="greedy-line" data-target-x={WALL_HIT_SCREEN.x} x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={DANGER} strokeWidth={3} strokeLinecap="round" opacity={0.9} />
      <polyline data-kind="greedy-polyline" points={`${a.x},${a.y} ${e.x},${e.y}`} stroke={DANGER} strokeWidth={3} strokeLinecap="round" opacity={0.9} />
      {hs && (
        <g opacity={xOp} data-kind="greedy-hit">
          <circle cx={hs.x} cy={hs.y} r={13} fill="var(--card)" stroke={DANGER} strokeWidth={1.4} />
          <line x1={q2(hs.x - 7)} y1={q2(hs.y - 7)} x2={q2(hs.x + 7)} y2={q2(hs.y + 7)} stroke={DANGER} strokeWidth={3.4} strokeLinecap="round" />
          <line x1={q2(hs.x + 7)} y1={q2(hs.y - 7)} x2={q2(hs.x - 7)} y2={q2(hs.y + 7)} stroke={DANGER} strokeWidth={3.4} strokeLinecap="round" />
        </g>
      )}
      {/* the comparison — failure vs the computed cost */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Chip x={600} y={516} label={L.greedyChip} color={DANGER} fontSize={14} h={30} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <Chip x={760} y={516} label={astar} color={VIOLET} fontSize={14} h={30} glow />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Note x={784} y={120} w={156} title={L.nav2Title} lines={[L.nav2Body]} color={CYAN} size={14} />
      </motion.g>
      <StageBadges labels={L} />
    </motion.g>
  );
}
