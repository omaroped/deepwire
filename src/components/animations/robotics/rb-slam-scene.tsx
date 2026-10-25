"use client";

/* ============================================================
   Rb-slam guided scene (960×540) — REBUILT per Director §5 D7
   on the accepted D5 pattern (rb-kinematics-scene): ONE derived
   metre view (parts VIEW — fitView over the apartment bounds,
   below the header band), ONE persistent robot + ONE persistent
   grid at scene level tweened by useStepMorph (T1/T2/T5), steps
   swapping over-layers with the 200 ms leave fade + staggered
   enter, every number through the formatters (fmtLen / num /
   pct — U+2212, Arabic-Indic in AR, never hand-typed digits),
   all prose from rb-slam-scene-labels.ts. The math is the pure
   slam module (src/lib/slam/slam.ts) via the parts surface, so
   the drawing cannot disagree with the CI laws (L5/R4).
   FIVE steps: 0 puzzle · 1 fan · 2 drift · 3 closure · 4
   everywhere.
   - 0 puzzle: the all-unknown grid + the true Room + the robot
     at S0; the map↔pose knot (two question chips, arrows both
     ways) + the grid-spec note.
   - 1 fan: the rover drives poseAlongPath(stepT) with REAL
     rays; the grid stage = ceil(stepT·10); the coverage
     readout from mapCoverage; station dots appear as passed
     (true arcs); travelled trail under the rover.
   - 2 drift: DRIFTED_GRID as ink + the true outline faint;
     TRAIL_DRIFTED ink vs TRAIL_TRUE dashed; believed-vs-truth
     markers at the S5 area; the drift badge = the module's
     accumulated error (driftMag, real metres).
   - 3 closure: the pose graph (nodes = graphPoseAt(k, pullT);
     odom edges thin, match edges dashed cyan, the loop edge
     S9→S0 dashed amber) pulls tight over the LAST 40% of the
     step clock (the 1.2 s pull); the ghost room (drifted frame)
     snaps onto the true Room across the pull; the matching scan
     pair S4/S6 glows when the pull starts. No bar-chart.
   - 4 everywhere: the clean map + the robot home at S0 + the
     localization / mapping / SLAM mini table (rects + Lbl in
     the furniture lane) + the real-world chip.
   ============================================================ */

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, clamp01m, lerp, morphEase, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSlamLabels } from "./rb-slam-scene-labels";
import { MSlamStage, MStepPuzzle, MStepFan, MStepDrift, MStepClosure, MStepEverywhere } from "./rb-slam-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { OccupancyGrid, Room, MobileRobotGlyph } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  ACC,
  AMBER,
  CYAN,
  GREEN,
  INK3,
  VIOLET,
  VIEW,
  LANE_L_X,
  LANE_R_X,
  FOOTER_Y,
  NOTE_Y,
  GHOST_SHIFT,
  driftMag,
  fmtLen,
  graphPoseAt,
  mapCoverage,
  num,
  pct,
  pathOf,
  poseAlongPath,
  q2,
  relaxError,
  travelled,
  NodeDot,
  ScanFan,
  WallLines,
  type Cell,
  type Pose3,
  LOOP_ERROR_M,
  PATH_LEN_M,
  RAYS_PER_SCAN,
  RANGE_M,
  SCAN_FOV_DEG,
  STATION_ARC,
  STATIONS,
  GRID,
  GRID_CELLS,
  GRID_STAGES,
  DRIFTED_GRID,
  DRIFTED_STATIONS,
  GRAPH_EDGES,
  TRAIL_DRIFTED,
  TRAIL_TRUE,
  WALLS,
} from "./rb-slam-scene-parts";

/* ---------- §7 D3: the step-morph adoption (T1/T2/T5) ----------
   The robot is ONE persistent MobileRobotGlyph and the map is ONE
   persistent OccupancyGrid — both live at the Scene level, tweened
   by the morph clock exactly like the D5 arm (pose lerp from the
   live pose at press time to the next step's anchor; the grid
   crossfades between its two stages). The leaving step subtree
   fades out across the first 200 ms; the entering subtree mounts
   after the morph settles and plays its own staggered intro. Back
   = the same tween reversed. Step 3 (closure) is graph-only: the
   grid and the robot step out of the scene there and return for
   the result. */

type GridCells = readonly Cell[];
type RobotPose = { x: number; y: number; th: number };

/* the robot's live pose per step — the morph's anchors come from
   here. 1 (fan) drives the patrol; 2 (drift) holds the true turn
   point S5 (the believed marker diverges beside it); 0 and 4 hold
   the start S0. */
function livePose(step: number, stepT: number): RobotPose {
  if (step === 1) return poseAlongPath(stepT);
  if (step === 2) return STATIONS[5];
  return STATIONS[0];
}

/* the map's live cells per step. 0 unknown · 1 the contract's
   stage clock (ceil(stepT·10), clamped) · 2 the bent ink map ·
   4 the clean result. Step 3 has no grid (the graph owns it). */
function liveGrid(step: number, stepT: number): GridCells {
  if (step === 0) return GRID_STAGES[0];
  if (step === 1) return GRID_STAGES[Math.min(10, Math.max(0, Math.ceil(stepT * 10)))];
  if (step === 2) return DRIFTED_GRID;
  return GRID_STAGES[10];
}

const hasRobot = (s: number) => s !== 3;
const hasGrid = (s: number) => s !== 3;

/* the persistent map layer (1664 kit cells through the ONE view) */
function GridL({ cells, opacity }: { cells: GridCells; opacity: number }) {
  return (
    <g opacity={opacity}>
      <OccupancyGrid cells={cells} cols={GRID.cols} rows={GRID.rows} res={GRID.res} origin={GRID.origin} view={VIEW} />
    </g>
  );
}

export function RbSlamScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSlamLabels>) {
  const L = labels;
  /* D7 (3-e, the rb-ik pattern): at phone widths the 960×540 stage shrank
     under the 12 px law, so the mobile composition is authored stacked —
     stage on top (2×2-merged occupancy blocks), teaching panel under it.
     The hook is SSR-safe: the first client render matches the server's
     desktop tree. All hooks below still run unconditionally. */
  const narrow = useNarrowViewport(640);
  /* the robot's live pose, stashed AFTER the morph hook's effect — so
     on a step-change commit the hook still reads the pre-change pose */
  const liveRef = useRef<RobotPose | null>(null);
  const m = useStepMorph(step, () => liveRef.current);
  useEffect(() => {
    liveRef.current = livePose(step, stepT);
  });

  /* ---------- the persistent robot (T1 pose tween) ---------- */
  let pose: RobotPose = livePose(step, stepT);
  let robotOp = 1;
  if (m.active) {
    if (hasRobot(m.to) && hasRobot(m.from)) {
      const fromPose = (m.snap as RobotPose | null) ?? livePose(m.from, 1);
      const toPose = livePose(m.to, 0);
      pose = {
        x: lerp(fromPose.x, toPose.x, m.t),
        y: lerp(fromPose.y, toPose.y, m.t),
        th: lerp(fromPose.th, toPose.th, m.t),
      };
    } else if (hasRobot(m.from)) {
      pose = (m.snap as RobotPose | null) ?? livePose(m.from, 1); /* leaves where it stands (T2) */
      robotOp = 1 - clamp01m(m.u / LEAVE_END);
    } else {
      pose = livePose(m.to, 0); /* enters at the new anchor */
      robotOp = clamp01m(m.u / LEAVE_END);
    }
  }

  /* ---------- the persistent map (grid-stage crossfade) ---------- */
  let gridCells: GridCells | null = hasGrid(step) ? liveGrid(step, stepT) : null;
  let gridOp = 1;
  let gridFrom: GridCells | null = null;
  let gridTo: GridCells | null = null;
  if (m.active) {
    if (hasGrid(m.to) && hasGrid(m.from)) {
      gridCells = null;
      gridFrom = liveGrid(m.from, 1);
      gridTo = liveGrid(m.to, 0);
    } else if (hasGrid(m.from)) {
      gridCells = liveGrid(m.from, 1);
      gridOp = 1 - clamp01m(m.u / LEAVE_END);
    } else if (hasGrid(m.to)) {
      gridCells = liveGrid(m.to, 0);
      gridOp = clamp01m(m.u / LEAVE_END);
    } else {
      gridCells = null;
    }
  }

  /* real rays only while the fan step is the resolved step */
  const effStep = m.active ? m.to : step;
  const rays = effStep === 1 ? { walls: WALLS, count: RAYS_PER_SCAN, fov: SCAN_FOV_DEG, range: RANGE_M } : undefined;

  const stepContent = (s: number, liveT = 1) => {
    switch (s) {
      case 0: return <StepPuzzle labels={L} />;
      case 1: return <StepFan labels={L} stepT={liveT} />;
      case 2: return <StepDrift labels={L} stepT={liveT} />;
      case 3: return <StepClosure labels={L} stepT={liveT} />;
      case 4: return <StepEverywhere labels={L} />;
      default: return null;
    }
  };

  /* [w2-merge: narrow-viewport switch wired from here] */
  if (narrow) {
    return (
      <MSlamStage labels={L}>
        {step === 0 ? <MStepPuzzle labels={L} /> : null}
        {step === 1 ? <MStepFan labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepDrift labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepClosure labels={L} stepT={stepT} /> : null}
        {step === 4 ? <MStepEverywhere labels={L} /> : null}
      </MSlamStage>
    );
  }

  return (
    <Scene title={L.title} dwg="DWG RBT-10 · SLAM" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {/* T2 leave: the outgoing step fades across the first 200 ms */}
      {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{stepContent(m.from)}</g> : null}
      {/* the persistent map — one grid, crossfaded between stages (T1) */}
      {gridCells !== null ? <GridL cells={gridCells} opacity={gridOp} /> : null}
      {gridFrom !== null ? <GridL cells={gridFrom} opacity={1 - m.t} /> : null}
      {gridTo !== null ? <GridL cells={gridTo} opacity={m.t} /> : null}
      {/* T1: the persistent rover — one glyph, tweened by the clock */}
      {hasRobot(step) || (m.active && hasRobot(m.from)) ? (
        <g opacity={robotOp}>
          <MobileRobotGlyph
            pose={pose}
            view={VIEW}
            rays={rays}
            trail={!m.active && step === 1 ? travelled(stepT) : undefined}
          />
        </g>
      ) : null}
      {/* T2 enter: the incoming step mounts after the morph settles */}
      {!m.active ? stepContent(step, stepT) : null}
    </Scene>
  );
}

/* ---------- Step 0 (idx 0): the map ↔ pose knot ---------- */

function StepPuzzle({ labels: L }: { labels: RbSlamLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      {/* the true room over the all-unknown sheet */}
      <Room walls={WALLS} view={VIEW} />
      {/* the question riding the rover's pose */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, ...EASE }}
        style={{ transformOrigin: "345px 348px" }}
      >
        <circle cx={345} cy={348} r={17} fill="var(--card)" stroke={ACC} strokeWidth={2.2} className="dw-elev" />
        <Lbl x={345} y={349} size={19} weight={800} fill={ACC}>?</Lbl>
      </motion.g>
      {/* the knot: each task needs the other — arrows both ways */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
        <Chip x={356} y={150} label={L.mapQ} color={CYAN} fontSize={13} h={28} />
        <Chip x={604} y={150} label={L.poseQ} color={VIOLET} fontSize={13} h={28} />
        <path d="M 424 141 C 458 129 502 129 536 141" fill="none" stroke={CYAN} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 536 141 L 524 135 M 536 141 L 528 150" fill="none" stroke={CYAN} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 536 159 C 502 171 458 171 424 159" fill="none" stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 424 159 L 436 153 M 424 159 L 432 168" fill="none" stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
      </motion.g>
      {/* the knot unties step by step */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }}>
        <Chip x={480} y={FOOTER_Y} label={L.bothAtOnce} color={GREEN} fontSize={12.5} h={28} />
        <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>
          {[L.gridWord, " ", num(`${GRID.cols} × ${GRID.rows} = ${GRID_CELLS}`, L.lang), " ", L.cellsWord, " · ", fmtLen(GRID.res, L.lang)]}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 1 (idx 1): the fan paints, the map builds ---------- */

function StepFan({ labels: L, stepT }: { labels: RbSlamLabels; stepT: number }) {
  const t = clamp01m(stepT);
  /* the contract's stage clock (ceil(t·10), clamped 0..10) */
  const stage = Math.min(10, Math.max(0, Math.ceil(t * 10)));
  const cov = mapCoverage(GRID_STAGES[stage]);
  /* station dots appear as PASSED — by true arc length */
  const arcNow = t * PATH_LEN_M;
  let lastPassed = -1;
  for (let k = 0; k < STATIONS.length; k++) if (arcNow >= STATION_ARC[k] - 1e-9) lastPassed = k;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      {/* scan stations, dropped as the rover passes them */}
      {STATIONS.map((st, k) => {
        if (arcNow < STATION_ARC[k] - 1e-9) return null;
        const s = VIEW.toScreen(st);
        const latest = k === lastPassed;
        return (
          <g key={k}>
            {latest ? <circle cx={s.x} cy={s.y} r={10} fill={CYAN} opacity={0.22} /> : null}
            <circle cx={s.x} cy={s.y} r={4} fill={CYAN} stroke="var(--card)" strokeWidth={1.4} />
          </g>
        );
      })}
      {/* left lane: the fan + what it paints */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Chip x={LANE_L_X} y={252} label={L.fanChip} color={CYAN} fontSize={12.5} h={28} />
        <Lbl x={LANE_L_X} y={292} size={11.5} fill="var(--ink-2)">{L.painted}</Lbl>
      </motion.g>
      {/* right lane: the coverage readout + the worked scan numbers */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={LANE_R_X} y={240} label={L.coverage} color={ACC} fontSize={12.5} h={28} />
        <Lbl x={LANE_R_X} y={288} size={26} weight={800} fill={ACC}>{pct(cov, L.lang)}</Lbl>
        <Lbl x={LANE_R_X} y={334} size={11.5} fill="var(--ink-2)">{[num(String(RAYS_PER_SCAN), L.lang), " ", L.raysWord]}</Lbl>
        <Lbl x={LANE_R_X} y={362} size={11.5} fill="var(--ink-2)">{[L.rangeWord, " ", fmtLen(RANGE_M, L.lang)]}</Lbl>
        <Lbl x={LANE_R_X} y={390} size={11.5} fill="var(--ink-2)">{[L.pathWord, " ", fmtLen(PATH_LEN_M, L.lang)]}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2 (idx 2): drift bends the believed map ---------- */

function StepDrift({ labels: L, stepT }: { labels: RbSlamLabels; stepT: number }) {
  /* the module's own accumulated error — a real number, 0 → 0.34 m */
  const mag = driftMag(stepT);
  const believed = VIEW.toScreen(DRIFTED_STATIONS[5]);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {/* the truth, faint under the believed ink */}
      <WallLines walls={WALLS} color="var(--ink-2)" width={2.2} opacity={0.45} />
      {/* trails: believed ink vs truth dashed (index-aligned samples) */}
      <path d={pathOf(TRAIL_TRUE)} fill="none" stroke={INK3} strokeWidth={1.8} strokeDasharray="5 6" opacity={0.85} />
      <path d={pathOf(TRAIL_DRIFTED)} fill="none" stroke="var(--ink)" strokeWidth={2.4} opacity={0.9} />
      {/* the believed pose marker at the S5 area (the rover = truth) */}
      <circle cx={believed.x} cy={believed.y} r={10} fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="3 3" />
      {/* right lane: the drift badge — real metres only */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={LANE_R_X - 112} y={244} width={224} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Chip x={LANE_R_X} y={276} label={L.driftChip} color={AMBER} fontSize={12} h={27} />
        <Lbl x={LANE_R_X} y={320} size={21} weight={800} fill={AMBER}>{fmtLen(mag, L.lang)}</Lbl>
        <circle cx={LANE_R_X - 68} cy={356} r={5} fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="2.5 2.5" />
        <Lbl x={LANE_R_X - 34} y={356} size={11.5} fill={VIOLET}>{L.believed}</Lbl>
        <circle cx={LANE_R_X + 32} cy={356} r={4.5} fill={GREEN} />
        <Lbl x={LANE_R_X + 66} y={356} size={11.5} fill={GREEN}>{L.truth}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3 (idx 3): the graph pulls the map true ----------
   pullT = eased progress over the LAST 40% of the step clock —
   the Director's 1.2 s pull-tight. Nodes ride graphPoseAt (the
   module's own drifted→relaxed tween); the ghost room (drifted
   frame) snaps onto the true Room; the matching scan pair
   S4/S6 glows when the pull starts. */

function StepClosure({ labels: L, stepT }: { labels: RbSlamLabels; stepT: number }) {
  const pullT = morphEase(clamp01m((stepT - 0.6) / 0.4));
  /* the scan-match highlight: rises fast at pull start, then rests */
  const glow = clamp01m(pullT / 0.18) * (1 - 0.7 * clamp01m((pullT - 0.35) / 0.65));
  const gx = q2(GHOST_SHIFT.x * (1 - pullT));
  const gy = q2(GHOST_SHIFT.y * (1 - pullT));
  const nodes: Pose3[] = Array.from({ length: STATIONS.length }, (_, k) => graphPoseAt(k, pullT));
  const n0 = VIEW.toScreen(nodes[0]);
  const s46 = VIEW.toScreen(nodes[4]);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      {/* the true trail the graph will land on */}
      <path d={pathOf(TRAIL_TRUE)} fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.6} />
      {/* the true Room — the snap target */}
      <Room walls={WALLS} view={VIEW} />
      {/* the ghost room (the odometry frame) snaps onto it */}
      <g transform={`translate(${gx} ${gy})`} opacity={0.65 * (1 - pullT)}>
        <WallLines walls={WALLS} color={AMBER} width={2.6} />
      </g>
      {/* the matching pair of REAL scans — same place, twice */}
      <ScanFan pose={STATIONS[4]} color={CYAN} opacity={glow} />
      <ScanFan pose={STATIONS[6]} color={CYAN} opacity={glow * 0.8} />
      {/* the pose graph: odom thin · match dashed cyan · loop dashed amber */}
      {GRAPH_EDGES.map((e, i) => {
        const a = VIEW.toScreen(nodes[e.i]);
        const b = VIEW.toScreen(nodes[e.j]);
        if (e.kind === "odom") {
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={INK3} strokeWidth={1.6} opacity={0.8} />;
        }
        if (e.kind === "match") {
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={CYAN} strokeWidth={2} strokeDasharray="5 5" opacity={0.85} />;
        }
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={AMBER} strokeWidth={2.6} strokeDasharray="7 5" />;
      })}
      {nodes.map((p, k) => (
        <NodeDot key={k} p={p} color={k === 0 ? GREEN : ACC} r={k === 0 ? 7.5 : 6} ring={k === 0} />
      ))}
      <Lbl x={s46.x + 12} y={s46.y - 22} size={11} fill={CYAN}>{"S4 · S6"}</Lbl>
      <Lbl x={n0.x} y={n0.y + 26} size={11} fill={GREEN}>{L.startNode}</Lbl>
      {pullT > 0.85 ? <Aura x={n0.x} y={n0.y} r={30} color={AMBER} pulse={false} peak={0.55} suffix="slam-loop" /> : null}
      {/* left lane: the loop-closure chip + the edge legend */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Chip x={LANE_L_X} y={258} label={L.closureChip} color={AMBER} fontSize={12.5} h={28} />
        <Lbl x={LANE_L_X} y={298} size={13.5} weight={700} fill={AMBER}>{[L.loopErrWord, " ", fmtLen(LOOP_ERROR_M, L.lang)]}</Lbl>
        <Lbl x={LANE_L_X} y={342} size={11.5} fill={INK3}>{L.odomEdge}</Lbl>
        <Lbl x={LANE_L_X} y={368} size={11.5} fill={CYAN}>{L.matchEdge}</Lbl>
      </motion.g>
      {/* right lane: pulled tight + the real convergence number */}
      {pullT > 0.92 ? (
        <motion.g
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ...EASE }}
          style={{ transformOrigin: `${LANE_R_X}px 280px` }}
        >
          <Chip x={LANE_R_X} y={280} label={L.straightChip} color={GREEN} fontSize={12.5} h={28} />
          <Lbl x={LANE_R_X} y={320} size={12} fill={GREEN}>{[L.residual, " ", fmtLen(relaxError(), L.lang)]}</Lbl>
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- Step 4 (idx 4): the result — and where it serves you ---------- */

const TABLE_X = [24, 332, 640];
const TABLE_W = 296;
const TABLE_Y = 450;
const TABLE_H = 48;

function StepEverywhere({ labels: L }: { labels: RbSlamLabels }) {
  const cols: Array<{ h: string; line: string; color: string }> = [
    { h: L.colLoc, line: L.locLine, color: CYAN },
    { h: L.colMap, line: L.mapLine, color: VIOLET },
    { h: L.colSlam, line: L.slamLine, color: ACC },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {/* the true room over the clean map; the rover is home at S0 */}
      <Room walls={WALLS} view={VIEW} />
      {/* the 3-column mini table — rects + Lbl in the furniture lane */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        {cols.map((c, i) => (
          <g key={i}>
            <rect x={TABLE_X[i]} y={TABLE_Y} width={TABLE_W} height={TABLE_H} rx={10} fill="var(--card)" stroke={c.color} strokeWidth={1.6} />
            <Lbl x={TABLE_X[i] + TABLE_W / 2} y={TABLE_Y + 18} size={12.5} weight={700} fill={c.color}>{c.h}</Lbl>
            <Lbl x={TABLE_X[i] + TABLE_W / 2} y={TABLE_Y + 38} size={11} fill="var(--ink-2)">{c.line}</Lbl>
          </g>
        ))}
      </motion.g>
      {/* left lane: the real world + the final coverage */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <Chip x={LANE_L_X} y={276} label={L.realWorld} color={GREEN} fontSize={12.5} h={28} />
        <Lbl x={LANE_L_X} y={314} size={11.5} fill="var(--ink-2)">{[L.vacuum, " · ", L.warehouse]}</Lbl>
        <Lbl x={LANE_L_X} y={346} size={12.5} weight={700} fill={ACC}>{[L.coverage, " ", pct(mapCoverage(GRID_STAGES[10]), L.lang)]}</Lbl>
      </motion.g>
    </motion.g>
  );
}
