"use client";

/* ============================================================
   Rb-see-think-act scene — MOBILE steps (D13 390 redo).
   Split from the rb-fsm phone pattern: the stage svg keeps the
   960×540 viewBox rendered full-width (≈ 358 px at 390 → in-svg
   text ≥ 32 u renders ≥ 12 px) and the teaching panel is real
   HTML stacked under it. Five steps mirror the desktop's five;
   every number comes from src/lib/sta/sta.ts; the metre worlds
   stay metre through the kit's derived views.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura } from "../shared";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";
import {
  BEAT, BLIND_POSE, BLIND_TIMES, BLIND_X, CLOCK_ROWS,
  CONVERGE_PATH, CORRIDOR, DRIVE_Y, LANE, OBSTACLE,
  TRIO_POSES, bezPts, blindPose, clamp01, convergeControls,
  convergeErr, convergePose,
} from "@/lib/sta/sta";
import {
  ARM_VIEW, CONVERGE_VIEW, CORRIDOR_VIEW, TRIO_VIEW,
  ActMotorGlyph, EyeGlyph, ThinkGlyph,
} from "./rb-see-think-act-kit";
import { ArmGlyph, MobileRobotGlyph } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MStage, MPanel, MHint, MRow, MSwatch, StageBg } from "./rb-mobile-stage";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK3 = "var(--ink-3)";

interface MStepProps<L> {
  labels: L;
  stepT?: number;
}

/* the vertical cycle: the desktop triangle laid onto one centreline —
   see (top) → think (middle) → act (bottom), the module's own node
   coordinates only as the glyph ANCHORS; the arrows are the module's
   S2T/T2A beat windows with the same pop timing */
const NODE_X = 480;
const NODE_YS = { see: 130, think: 280, act: 430 };

function CycleNodes({ labels: L, pulse }: { labels: RbSeeThinkActLabels; pulse: boolean }) {
  return (
    <g>
      {[
        { y: NODE_YS.see, Glyph: EyeGlyph, label: L.see, color: CYAN },
        { y: NODE_YS.think, Glyph: ThinkGlyph, label: L.think, color: VIOLET },
        { y: NODE_YS.act, Glyph: ActMotorGlyph, label: L.act, color: GREEN },
      ].map(({ y, Glyph, label, color }) => (
        <g key={label}>
          <circle cx={NODE_X} cy={y} r={46} fill="var(--card)" stroke={color} strokeWidth={3} />
          <g transform={`translate(${NODE_X} ${y}) scale(1.1)`}><Glyph /></g>
          <Lbl x={NODE_X + 86} y={y + 2} size={32} weight={700} fill={color}>{label}</Lbl>
        </g>
      ))}
      {pulse ? <Aura x={NODE_X} y={NODE_YS.see} r={54} color={CYAN} pulse peak={0.5} /> : null}
    </g>
  );
}

/* ---------- M-step 1: the pure cycle — vertical, on the beat ---------- */

export function MStepPure({ labels: L }: MStepProps<RbSeeThinkActLabels>) {
  const cmd = { x: NODE_X + 86, y: (NODE_YS.think + NODE_YS.act) / 2 };
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <CycleNodes labels={L} pulse />
        {/* the forward arrows: see→think, think→act (module beat windows) */}
        {([["s2t", NODE_YS.see, NODE_YS.think, CYAN], ["t2a", NODE_YS.think, NODE_YS.act, VIOLET]] as const).map(([id, y1, y2, color]) => (
          <g key={id}>
            <line x1={NODE_X} y1={y1 + 52} x2={NODE_X} y2={y2 - 54} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
            <polygon points={`${NODE_X},${y2 - 44} ${NODE_X - 9},${y2 - 60} ${NODE_X + 9},${y2 - 60}`} fill={color} />
          </g>
        ))}
        {/* the feedback return: one big left bow act→see (the module's a2e) */}
        <path d={`M ${NODE_X - 40} ${NODE_YS.act} C 150 ${NODE_YS.act - 40}, 150 ${NODE_YS.see + 40}, ${NODE_X - 40} ${NODE_YS.see + 10}`}
          fill="none" stroke={INK3} strokeWidth={3.5} strokeDasharray="10 9" strokeLinecap="round" />
        <polygon points={`${NODE_X - 44},${NODE_YS.see + 6} ${NODE_X - 62},${NODE_YS.see + 18} ${NODE_X - 56},${NODE_YS.see - 2}`} fill={INK3} />
        <Lbl x={158} y={(NODE_YS.see + NODE_YS.act) / 2} size={32} fill={INK3} anchor="middle">{L.feedback}</Lbl>
        {/* the command chip rides think→act on the module's beat window */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], y: [NODE_YS.think, NODE_YS.think, cmd.y, cmd.y] }}
          transition={{ delay: BEAT.t2a.headAt, duration: 1.4, times: [0, 0.12, 0.9, 1], ease: "linear" }}
        >
          <Chip x={cmd.x} y={0} label={L.motionCmd} color={GREEN} fontSize={32} h={44} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.s1Hint} />
        <div className="mb-1 flex flex-wrap items-center gap-4">
          <MSwatch color={CYAN} label={L.see} />
          <MSwatch color={VIOLET} label={L.think} />
          <MSwatch color={GREEN} label={L.act} />
        </div>
        <MRow label={L.world} value={L.feedback} color={INK3} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 2: the confident blind — the corridor strip ---------- */

export function MStepBlind({ labels: L, stepT }: MStepProps<RbSeeThinkActLabels>) {
  const t = clamp01(stepT ?? 0);
  /* the module's 4-keyframe recoil ride, times from BLIND_TIMES */
  const pose = blindPose(t);
  const x0 = BLIND_X.map((x) => (x - BLIND_POSE.x) * CORRIDOR_VIEW.pxPerM);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the corridor: floor + lane + obstacle (module metres, kit view) */}
        <rect x={CORRIDOR_VIEW.toScreen({ x: 0, y: 0 }).x} y={CORRIDOR_VIEW.toScreen({ x: 0, y: CORRIDOR.h }).y}
          width={CORRIDOR.w * CORRIDOR_VIEW.pxPerM} height={CORRIDOR.h * CORRIDOR_VIEW.pxPerM} fill="var(--panel)" />
        <line x1={CORRIDOR_VIEW.toScreen({ x: LANE.x0, y: DRIVE_Y }).x} y1={CORRIDOR_VIEW.toScreen({ x: LANE.x0, y: DRIVE_Y }).y}
          x2={CORRIDOR_VIEW.toScreen({ x: LANE.x1, y: DRIVE_Y }).x} y2={CORRIDOR_VIEW.toScreen({ x: LANE.x1, y: DRIVE_Y }).y}
          stroke={INK3} strokeWidth={2.4} strokeDasharray="9 9" opacity={0.7} />
        <rect x={CORRIDOR_VIEW.toScreen({ x: OBSTACLE.x0, y: OBSTACLE.y0 }).x} y={CORRIDOR_VIEW.toScreen({ x: OBSTACLE.x0, y: OBSTACLE.y1 }).y}
          width={(OBSTACLE.x1 - OBSTACLE.x0) * CORRIDOR_VIEW.pxPerM} height={(OBSTACLE.y1 - OBSTACLE.y0) * CORRIDOR_VIEW.pxPerM}
          fill={DANGER} opacity={0.75} rx={4} />
        {/* the programmed path + the blind rover riding it (recoil keyframes) */}
        <motion.g
          initial={{ opacity: 0, x: x0[0] }}
          animate={{ opacity: 1, x: x0 }}
          transition={{ delay: 0.5, duration: 1.5, opacity: { delay: 0.5, duration: 0.2 }, x: { delay: 0.5, duration: 1.5, times: [...BLIND_TIMES], ease: "linear" } }}
        >
          <MobileRobotGlyph pose={pose} view={CORRIDOR_VIEW} />
        </motion.g>
        {/* the impact mark where the box gets slammed */}
        <Lbl x={CORRIDOR_VIEW.toScreen({ x: BLIND_POSE.x, y: OBSTACLE.y0 - 0.25 }).x}
          y={CORRIDOR_VIEW.toScreen({ x: BLIND_POSE.x, y: OBSTACLE.y0 - 0.25 }).y} size={40} weight={800} fill={DANGER}>!</Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.s2Hint} />
        <MRow label={L.programmedPath} value={L.openLoop} color={CYAN} />
        <MRow label={L.collision} value="!" color={DANGER} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 3: closing the loop — converge floor ---------- */

export function MStepClosed({ labels: L, stepT }: MStepProps<RbSeeThinkActLabels>) {
  const t = clamp01(stepT ?? 0);
  const { pose, err } = convergePose(t);
  const ctrl = convergeControls(err);
  const toPts = (pts: ReadonlyArray<[number, number]>) =>
    pts.map(([px, py]) => { const s = CONVERGE_VIEW.toScreen({ x: px, y: py }); return `${s.x},${s.y}`; }).join(" ");
  const actual = toPts(bezPts(CONVERGE_PATH.from, ctrl.c1, ctrl.c2, CONVERGE_PATH.to, 32));
  const desired = toPts(bezPts(CONVERGE_PATH.from, CONVERGE_PATH.c1, CONVERGE_PATH.c2, CONVERGE_PATH.to, 32));
  const errT = CONVERGE_VIEW.toScreen({ x: CONVERGE_PATH.to[0], y: CONVERGE_PATH.to[1] + 0.35 });
  const danger = err >= 0.4;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <polyline points={desired} fill="none" stroke={INK3} strokeWidth={2.6} strokeDasharray="9 9" opacity={0.75} />
        <polyline points={actual} fill="none" stroke={ACC} strokeWidth={3.2} strokeLinecap="round" />
        <MobileRobotGlyph pose={pose} view={CONVERGE_VIEW} />
        {/* the error bar, live on the player clock */}
        <rect x={errT.x - 60} y={errT.y - 12} width={120} height={24} rx={12} fill="none" stroke="var(--hairline)" strokeWidth={2} />
        <rect x={errT.x - 60} y={errT.y - 12} width={120 * clamp01(err / 1.15)} height={24} rx={12}
          fill={danger ? DANGER : ACC} opacity={0.85} />
      </MStage>
      <MPanel>
        <MHint text={L.s3Hint} />
        <MRow label={L.desiredPath} value={L.closedLoop} color={INK3} />
        <MRow label={L.actualPath} value={L.correction} color={ACC} />
        <MRow label={L.errorBar} value={err.toFixed(2)} color={danger ? DANGER : ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 4: the loop's clock — Hz bands in-svg, rows in HTML ---------- */

export function MStepClock({ labels: L }: MStepProps<RbSeeThinkActLabels>) {
  const rowY = [170, 300, 430];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {CLOCK_ROWS.map((r, i) => {
          const y = rowY[i];
          const color = [GREEN, CYAN, VIOLET][i];
          const labels = [L.homeRobot, L.selfDriving, L.motorCurrent];
          return (
            <g key={r.hz}>
              <Lbl x={140} y={y} size={32} fill="var(--ink-2)" anchor="end">{labels[i]}</Lbl>
              <Chip x={NODE_X + 40} y={y} label={r.hz} color={color} fontSize={32} h={46} />
              {/* the tick band: r.ticks sweeps across the 12 s step clock */}
              {Array.from({ length: r.ticks }, (_, k) => (
                <rect key={k} x={640 + (k * 280) / r.ticks} y={y - 14} width={6} height={28} rx={3} fill={color}
                  opacity={0.85} />
              ))}
            </g>
          );
        })}
      </MStage>
      <MPanel>
        <MHint text={L.s4Hint} />
        {CLOCK_ROWS.map((r, i) => (
          <MRow key={r.hz} label={[L.homeRobot, L.selfDriving, L.motorCurrent][i]} value={r.hz}
            color={[GREEN, CYAN, VIOLET][i]} />
        ))}
        <MHint text={L.latencyNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 5: every robot, one loop — the trio ---------- */

export function MStepBodies({ labels: L }: MStepProps<RbSeeThinkActLabels>) {
  const home = TRIO_VIEW.toScreen(TRIO_POSES.vacuum);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* vacuum + rover ride the kit glyph; the cobot is the kit arm */}
        <MobileRobotGlyph pose={TRIO_POSES.vacuum} view={TRIO_VIEW} />
        <Lbl x={home.x} y={home.y + 46} size={32} fill="var(--ink-2)">{L.vacuum}</Lbl>
        <MobileRobotGlyph pose={TRIO_POSES.rover} view={TRIO_VIEW} />
        <Lbl x={TRIO_VIEW.toScreen(TRIO_POSES.rover).x} y={TRIO_VIEW.toScreen(TRIO_POSES.rover).y + 46} size={32} fill="var(--ink-2)">{L.rover}</Lbl>
        <g transform={`translate(${TRIO_VIEW.toScreen({ x: 3.6, y: 1.15 }).x} ${TRIO_VIEW.toScreen({ x: 3.6, y: 1.15 }).y})`}>
          <ArmGlyph q={[0.9, 0.7]} links={[0.5, 0.4]} view={ARM_VIEW} />
        </g>
        <Lbl x={TRIO_VIEW.toScreen({ x: 3.6, y: 1.15 }).x} y={TRIO_VIEW.toScreen({ x: 3.6, y: 1.15 }).y + 52} size={32} fill="var(--ink-2)">{L.cobot}</Lbl>
        {/* one pulse sweeps all three bodies */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ delay: 0.6, duration: 2.2, times: [0, 0.5, 1] }}>
          <Aura x={home.x} y={home.y} r={54} color={ACC} pulse={false} peak={0.5} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.s5Hint} />
        <MRow label={L.oneLoop} value="1" color={ACC} />
      </MPanel>
    </motion.div>
  );
}
