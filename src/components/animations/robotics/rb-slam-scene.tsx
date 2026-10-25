"use client";

/* split from rb-slam-scene.tsx (file-size ratchet) — verbatim move, no behavior change */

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
import { Scene, Lbl, clamp01m, lerp, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSlamLabels } from "./rb-slam-scene-labels";
import { MSlamStage, MStepPuzzle, MStepFan, MStepDrift, MStepClosure, MStepEverywhere } from "./rb-slam-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { OccupancyGrid, MobileRobotGlyph } from "./rb-kit";
import {
  ACC,
  VIEW,
  GRID,
  GRID_STAGES,
  DRIFTED_GRID,
  STATIONS,
  WALLS,
  RAYS_PER_SCAN,
  SCAN_FOV_DEG,
  RANGE_M,
  poseAlongPath,
  travelled,
  type Cell,
} from "./rb-slam-scene-parts";
import { StepPuzzle, StepFan, StepDrift, StepClosure, StepEverywhere } from "./rb-slam-scene-steps";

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
