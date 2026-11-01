"use client";

/* split from rb-see-think-act-scene.tsx (file-size ratchet) — verbatim move,
   no behavior change: the Pop primitive + steps 1-3 (pure cycle, confident
   blind, closing the loop). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";
import {
  A2E, ACT, ARM_LINKS, ARM_Q, BEAT, BLIND_POSE, BLIND_TIMES, BLIND_X,
  CONVERGE, CONVERGE_LBL, CONVERGE_PATH, CORRIDOR, DRIVE_Y, EYE, ERR_DANGER,
  IMPACT, LANE, OBSTACLE, S2T, T2A, THINK, bezPts, clamp01,
  convergeControls, convergeErr, convergePose,
} from "@/lib/sta/sta";
import { ARM_VIEW, CORRIDOR_VIEW, CONVERGE_VIEW, ActMotorIcon, EyeGlyph, ThinkGlyph } from "./rb-see-think-act-kit";
import { ArmGlyph, MobileRobotGlyph, q2 } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER } from "./rb-see-think-act-scene-parts";

/* tiny delayed pop for arrowheads + verdict marks */
function Pop({ at, children }: { at: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: at, duration: 0.15 }}>
      {children}
    </motion.g>
  );
}

/* ---------- Step 1: the pure cycle — the loop RUNS ----------
   the beat clock is the MODULE's BEAT: nodes pop 0.15/0.3/0.45 ·
   sense arrow draws 0.6–1.05 · perception dot rides 1.0–1.8 ·
   think decides 1.8–2.3 · act arrow draws 1.6–2.05 · command chip
   rides 2.3–3.25 · motor spins 3.2 · loop-back arrow draws
   3.4–3.9 · feedback verdict pops 3.9 — the cycle closes in time */

export function StepPure({ labels: L }: { labels: RbSeeThinkActLabels }) {
  const sXs = S2T.route.map((p) => p[0]);
  const sYs = S2T.route.map((p) => p[1]);
  const sT = S2T.route.map((_, k) => k / (S2T.route.length - 1));
  const cXs = T2A.route.map((p) => p[0]);
  const cYs = T2A.route.map((p) => p[1]);
  const cT = T2A.route.map((_, k) => k / (T2A.route.length - 1));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the three pipeline glows — quiescent; the run below is the story */}
      <Aura x={EYE.x} y={EYE.y} r={64} color={CYAN} dur={4.2} pulse={false} />
      <Aura x={THINK.x} y={THINK.y} r={60} color={VIOLET} dur={4.2} pulse={false} />
      <Aura x={ACT.x} y={ACT.y} r={62} color={ACC} dur={4.2} pulse={false} />

      {/* BEAT — the forward arrows draw themselves in narrative order */}
      <motion.path d={S2T.d} fill="none" stroke={CYAN} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: BEAT.s2t.drawAt, duration: BEAT.s2t.drawDur, ease: "linear" }} />
      <Pop at={BEAT.s2t.headAt}>
        <path d={S2T.head} fill={CYAN} />
      </Pop>
      <motion.path d={T2A.d} fill="none" stroke={VIOLET} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: BEAT.t2a.drawAt, duration: BEAT.t2a.drawDur, ease: "linear" }} />
      <Pop at={BEAT.t2a.headAt}>
        <path d={T2A.head} fill={VIOLET} />
      </Pop>

      {/* the eye — sense */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: BEAT.pops.see, ...EASE }} style={{ transformOrigin: `${EYE.x}px ${EYE.y}px` }}>
        <EyeGlyph />
        <Lbl x={EYE.x} y={EYE.y + 76} size={15} weight={700} anchor="middle" fill={CYAN}>{L.see}</Lbl>
      </motion.g>

      {/* BEAT — the think block pulses while deciding (scale/opacity keyframes) */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: BEAT.pops.think, ...EASE }} style={{ transformOrigin: `${THINK.x}px ${THINK.y}px` }}>
        <motion.g
          initial={{ opacity: 1, scale: 1 }}
          animate={{ scale: [1, 1.05, 1, 1.05, 1], opacity: [1, 0.85, 1, 0.85, 1] }}
          transition={{ delay: BEAT.think.at, duration: BEAT.think.dur, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" }}
          style={{ transformOrigin: `${THINK.x}px ${THINK.y}px` }}
        >
          <ThinkGlyph />
          <motion.rect x={THINK.x - 60} y={THINK.y - 40} width={120} height={80} rx={12} fill={VIOLET} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.22, 0, 0.22, 0] }} transition={{ delay: BEAT.think.at, duration: BEAT.think.dur, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" }} />
        </motion.g>
        <Lbl x={THINK.x} y={THINK.y + 66} size={15} weight={700} anchor="middle" fill={VIOLET}>{L.think}</Lbl>
      </motion.g>

      {/* BEAT — the motor spins the wheels when the command lands */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: BEAT.pops.act, ...EASE }} style={{ transformOrigin: `${ACT.x}px ${ACT.y}px` }}>
        <ActMotorIcon ACT={ACT} spinAt={BEAT.spinAt} />
        <Lbl x={ACT.x} y={ACT.y + 76} size={15} weight={700} anchor="middle" fill={ACC}>{L.act}</Lbl>
      </motion.g>

      {/* BEAT — the perception dot rides sense→think (linear + times) */}
      <motion.g
        initial={{ opacity: 0, x: sXs[0], y: sYs[0] }}
        animate={{ opacity: [0, 1, 1, 0], x: sXs, y: sYs }}
        transition={{
          delay: BEAT.dot.at, duration: BEAT.dot.dur, times: [0, 0.12, 0.8, 1], ease: "linear",
          x: { delay: BEAT.dot.at, duration: BEAT.dot.rideDur, times: sT, ease: "linear" },
          y: { delay: BEAT.dot.at, duration: BEAT.dot.rideDur, times: sT, ease: "linear" },
        }}
      >
        <circle r={7} fill={CYAN} className="dw-glow-networking" />
        <circle r={3} fill="var(--card)" />
      </motion.g>

      {/* BEAT — the command chip rides think→act (the packets pattern) */}
      <motion.g
        initial={{ opacity: 0, x: cXs[0], y: cYs[0] }}
        animate={{ opacity: [0, 1, 1, 0], x: cXs, y: cYs }}
        transition={{
          delay: BEAT.chip.at, duration: BEAT.chip.dur, times: [0, 0.08, 0.85, 1], ease: "linear",
          x: { delay: BEAT.chip.at, duration: BEAT.chip.rideDur, times: cT, ease: "linear" },
          y: { delay: BEAT.chip.at, duration: BEAT.chip.rideDur, times: cT, ease: "linear" },
        }}
      >
        <Chip x={0} y={0} label={L.motionCmd} color={VIOLET} fontSize={12} h={26} />
      </motion.g>

      {/* BEAT — the loop-back arrow draws itself to sense */}
      <motion.path d={A2E.d} fill="none" stroke={GREEN} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: BEAT.a2e.drawAt, duration: BEAT.a2e.drawDur, ease: "linear" }} />
      <Pop at={BEAT.a2e.headAt}>
        <path d={A2E.head} fill={GREEN} />
      </Pop>

      {/* the world they act upon */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">{L.world}</Lbl>
      </motion.g>

      {/* the verdict where the story lands: feedback — the whole secret */}
      <motion.g
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: [0.7, 1.1, 1] }}
        transition={{ delay: BEAT.verdictAt, duration: 0.5, times: [0, 0.6, 1], opacity: { delay: BEAT.verdictAt, duration: 0.25 } }}
        style={{ transformOrigin: "480px 440px" }}
      >
        <Chip x={480} y={440} label={L.feedback} color={GREEN} fontSize={12} h={26} w={210} />
        <Check x={604} y={440} size={16} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the confident blind ---------- */

export function StepBlind({ labels: L }: { labels: RbSeeThinkActLabels }) {
  const V = CORRIDOR_VIEW;
  /* floor, lane, box, labels — the MODULE's metres through the derived view */
  const f0 = V.toScreen({ x: 0, y: 0 }), f1 = V.toScreen({ x: CORRIDOR.w, y: CORRIDOR.h });
  const lane0 = V.toScreen({ x: LANE.x0, y: DRIVE_Y }), lane1 = V.toScreen({ x: LANE.x1, y: DRIVE_Y });
  const box0 = V.toScreen({ x: OBSTACLE.x0, y: OBSTACLE.y1 }), box1 = V.toScreen({ x: OBSTACLE.x1, y: OBSTACLE.y0 });
  const boxMid = V.toScreen({ x: OBSTACLE.x0, y: (OBSTACLE.y0 + OBSTACLE.y1) / 2 });
  const pathLbl = V.toScreen({ x: LANE.lbl.x, y: LANE.lbl.y });
  /* the drive keyframes: the MODULE's metre waypoints replayed
     through the view's scale (start → hit → recoil → hit) */
  const driveX = BLIND_X.map((x) => q2((x - BLIND_POSE.x) * V.pxPerM));
  /* impact strokes + verdict, anchored on the lane through the view */
  const impMid = V.toScreen({ x: IMPACT.mid.x, y: IMPACT.mid.y });
  const crossP = V.toScreen({ x: IMPACT.cross.x, y: IMPACT.cross.y });
  const crossLblY = V.toScreen({ x: 0, y: IMPACT.crossLblY }).y;
  const impA = Array.from({ length: IMPACT.n }, (_, k) => V.toScreen({ x: IMPACT.aX, y: IMPACT.aY - k * IMPACT.step }));
  const impB = Array.from({ length: IMPACT.n }, (_, k) => V.toScreen({ x: IMPACT.bX, y: IMPACT.bY - k * IMPACT.step }));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <Chip x={180} y={158} label={L.openLoop} color={DANGER} fontSize={13} h={30} w={150} />

      {/* the corridor floor */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={f0.x} y={f1.y} width={q2(f1.x - f0.x)} height={q2(f0.y - f1.y)} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the programmed path — a straight repeat, fixed by design */}
        <path d={`M ${lane0.x} ${lane0.y} L ${lane1.x} ${lane1.y}`} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="10 7" />
        <Lbl x={pathLbl.x} y={pathLbl.y} size={12} fill={DANGER}>{L.programmedPath}</Lbl>
        {/* the box in the way */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
          <rect x={box0.x} y={box0.y} width={q2(box1.x - box0.x)} height={q2(box1.y - box0.y)} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
          <line x1={box0.x} y1={boxMid.y} x2={box1.x} y2={boxMid.y} stroke={AMBER} strokeWidth={1.2} opacity={0.6} />
        </motion.g>
        {/* BEAT — the blind rover drives its repeat, SLAMS the box, recoils */}
        <motion.g
          initial={{ opacity: 0, x: driveX[0] }}
          animate={{ opacity: 1, x: driveX }}
          transition={{ delay: 0.5, duration: 1.5, opacity: { delay: 0.5, duration: 0.2 }, x: { delay: 0.5, duration: 1.5, times: [...BLIND_TIMES], ease: "linear" } }}
        >
          <MobileRobotGlyph pose={BLIND_POSE} view={V} />
        </motion.g>
        {/* impact marks + the collision verdict stamp */}
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, duration: 0.25 }} style={{ transformOrigin: `${impMid.x}px ${impMid.y}px` }}>
          {impA.map((p, k) => (
            <line key={k} x1={p.x} y1={p.y} x2={impB[k].x} y2={impB[k].y} stroke={DANGER} strokeWidth={2.4} strokeLinecap="round" />
          ))}
        </motion.g>
        {/* impact marks + the collision verdict stamp (the CROSS pops
            with the scale beat; the label fades in unscaled — a scaled
            12 u label samples below 12 px in the visual-truth run) */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: [0.6, 1.15, 1] }}
          transition={{ delay: 1.85, duration: 0.35, times: [0, 0.55, 1] }}
          style={{ transformOrigin: `${crossP.x}px ${crossP.y}px` }}
        >
          <Cross x={crossP.x} y={crossP.y} size={20} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.05, duration: 0.15 }}>
          <Lbl x={crossP.x} y={crossLblY} size={12} weight={700} fill={DANGER}>{L.collision}</Lbl>
        </motion.g>
        {/* the severed feedback arrow */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 1.35, duration: 0.5 }}>
          <path d="M 480 300 C 430 280 380 300 356 340" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="4 6" />
          <line x1={406} y1={282} x2={444} y2={312} stroke={DANGER} strokeWidth={2.6} />
          <line x1={444} y1={282} x2={406} y2={312} stroke={DANGER} strokeWidth={2.6} />
        </motion.g>
      </motion.g>

      <Lbl x={480} y={496} size={12} fill="var(--ink-2)">{L.noChecking}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: closing the loop ---------- */

export function StepClosed({ labels: L, stepT }: { labels: RbSeeThinkActLabels; stepT: number }) {
  const V = CONVERGE_VIEW, P = CONVERGE_PATH;
  /* deterministic on the player clock — the MODULE's error decay:
     the error sags the actual path, then the correction pulls it
     onto the desired one (err → 0) */
  const t = clamp01(stepT);
  const err = convergeErr(t);
  const { c1, c2 } = convergeControls(err);
  const floor0 = V.toScreen({ x: 0, y: 0 }), floor1 = V.toScreen({ x: CONVERGE.w, y: CONVERGE.h });
  const curveD = (a: [number, number], b: [number, number], c: [number, number], d: [number, number]) => {
    const [s0, s1, s2, s3] = [a, b, c, d].map((p) => V.toScreen({ x: p[0], y: p[1] }));
    return `M ${s0.x} ${s0.y} C ${s1.x} ${s1.y} ${s2.x} ${s2.y} ${s3.x} ${s3.y}`;
  };
  /* the error wedge between the two curves, sampled in metres */
  const wedge = [...bezPts(P.from, P.c1, P.c2, P.to, 12), ...bezPts(P.from, c1, c2, P.to, 12).reverse()]
    .map((p) => { const s = V.toScreen({ x: p[0], y: p[1] }); return `${s.x},${s.y}`; })
    .join(" ");
  /* BEAT — the rover advances along its own converging path
     (stepT-driven): the MODULE's metre pose + tangent heading */
  const roverPose = convergePose(t).pose;
  const endS = V.toScreen({ x: P.to[0], y: P.to[1] });
  const desiredLbl = V.toScreen({ x: CONVERGE_LBL.desired.x, y: CONVERGE_LBL.desired.y });
  const actualLbl = V.toScreen({ x: CONVERGE_LBL.actual.x, y: CONVERGE_LBL.actual.y });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      <Chip x={180} y={170} label={L.closedLoop} color={GREEN} fontSize={13} h={30} w={150} />

      {/* two paths converging (metres through the derived view) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={floor0.x} y={floor1.y} width={q2(floor1.x - floor0.x)} height={q2(floor0.y - floor1.y)} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* BEAT — the desired path draws itself (the target) */}
        <motion.path d={curveD(P.from, P.c1, P.c2, P.to)} fill="none" stroke={GREEN} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.9, ease: "linear" }} />
        <Lbl x={desiredLbl.x} y={desiredLbl.y} size={12} fill={GREEN}>{L.desiredPath}</Lbl>
        {/* the actual path — sags, then converges onto the desired as stepT advances */}
        <motion.path d={curveD(P.from, c1, c2, P.to)} fill="none" stroke={CYAN} strokeWidth={2.6} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 0.45 }} />
        <Lbl x={actualLbl.x} y={actualLbl.y} size={12} fill={CYAN}>{L.actualPath}</Lbl>
        {/* the error wedge between them */}
        <polygon points={wedge} fill={DANGER} opacity={err * 0.16} />
        {/* the rover riding the actual path (metre pose + tangent heading) */}
        <MobileRobotGlyph pose={roverPose} view={V} />
      </motion.g>

      {/* the error bar — shrinks with stepT */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={740} y={240} width={170} height={180} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={825} y={268} size={12} fill="var(--ink-2)">{L.errorBar}</Lbl>
        <rect x={766} y={286} width={120} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <rect x={768} y={288} width={Math.max(8, ((40 + err * 160) / 200) * 116)} height={12} rx={6} fill={err > ERR_DANGER ? DANGER : GREEN} />
        <Lbl x={825} y={332} size={17} weight={800} anchor="middle" fill={err > ERR_DANGER ? DANGER : GREEN}>{`${(err * 100).toFixed(0)}%`}</Lbl>
        <Chip x={825} y={372} label={L.correction} color={CYAN} fontSize={12} h={24} w={110} />
      </motion.g>

      {/* the closed-loop note — its loop icon draws itself.
          FL1-w8 (rb-label-crossing birth): the note rode at y=478 and the
          loop circle (r 12 → bottom 502) dipped 6 u into the BlueprintFrame
          title block (top edge y=496, «DWG RBT-07 …» plate) — the green
          sw=1.8 stroke crossed the plate text on both locales (the s3 birth
          rows). The whole note lifts 14 u: circle bottom 488, the card
          above ends ≈ y 435 — clear on both sides. */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.5 }}>
        <motion.path d="M 250 464 a 12 12 0 1 1 -0.01 0" fill="none" stroke={GREEN} strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 0.6, ease: "linear" }} />
        <Pop at={1.85}>
          <path d="M 258 452 L 270 460 L 256 467 Z" fill={GREEN} />
        </Pop>
        <Lbl x={290} y={464} size={12} anchor="start" fill={GREEN}>{L.closedLoop}</Lbl>
      </motion.g>

      {/* landing verdict — the loop closes (stepT-gated) */}
      {err <= 0 ? (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} style={{ transformOrigin: `${q2(endS.x + 16)}px ${q2(endS.y - 16)}px` }}>
          <Check x={q2(endS.x + 16)} y={q2(endS.y - 16)} size={16} color={GREEN} />
        </motion.g>
      ) : null}
    </motion.g>
  );
}
