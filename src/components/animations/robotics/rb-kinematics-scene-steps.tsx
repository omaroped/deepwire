"use client";

/* ============================================================
   Rb-kinematics scene STEP SUBTREES (desktop view) — file-size
   ratchet split (W6-P6.1 barrel pattern): StepDof, StepFk and
   StepWorkspace moved VERBATIM out of rb-kinematics-scene.tsx
   (466 L > 400 budget). Pure stepT functions — no morph
   machinery here; the morph clock stays with the scene.
   StepChain deliberately REMAINS in the scene file: its
   chain-term flash carries the data-motion-map claim the gate
   scans on {id}-scene.tsx. One importer:
   rb-kinematics-scene.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, DimLine, Aura, clamp01m } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  ACC, AMBER, CYAN, GREEN,
  STAMP, VIEW, arcPathW, deg, fmtM, fmtPt, fk, intNum, poseArcs,
} from "./rb-kinematics-kit";
import { ANCHORS, DEG, DOME, LINKS, REACH, TRAJ, pointAt, poseAt, sweep } from "./rb-kinematics-poses";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

/* ---------- Step 1 (idx 1): count the degrees of freedom ---------- */

export function StepDof({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  /* arcs FROM the previous link's direction — the deg() readout and
     the drawn sweep share fk(REST_Q) (poseArcs), so they agree */
  const arcs = poseArcs(ANCHORS[1]);
  const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      {/* each arc draws itself the moment its joint wakes */}
      {arcs.map((a, i) => {
        const on = stepT > i / 3;
        const d = arcPathW(a.c, a.r, a.a0, a.a1);
        const mid = (a.a0 + a.a1) / 2;
        /* radial offset 0.135 m: the joint BADGES (ArmGlyph: r 14 at
           jointR + 18 px ≈ 0.17 m from the joint) ride this same band —
           0.055 m parked the value labels on the badge rims (measured
           clearances 4.2 / 7.2 px, ORDERS 16:00 "move the arc labels off
           the joint badges"). 0.135 m clears the ring with pad on both
           langs (re-measured ≥ 13 px post-fix). */
        const lp = VIEW.toScreen({ x: a.c.x + (a.r + 0.135) * Math.cos(mid), y: a.c.y + (a.r + 0.135) * Math.sin(mid) });
        const end = VIEW.toScreen({ x: a.c.x + a.r * Math.cos(a.a1), y: a.c.y + a.r * Math.sin(a.a1) });
        /* a negative sweep (folded wrist) reads to the LEFT of the
           bisector point, so the value never chases the link capsule */
        const anchor = a.a1 < a.a0 ? "end" : "middle";
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" opacity={0.18} />
            <motion.path
              d={d} fill="none" stroke={AMBER} strokeWidth={3} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.45, ease: "linear", opacity: { duration: 0.15 } }}
            />
            {on ? (
              <g>
                <motion.circle cx={end.x} cy={end.y} r={2.6} fill={AMBER} initial={{ scale: 0 }} animate={{ scale: [0, 1.7, 1] }} transition={{ duration: 0.35, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${end.x}px ${end.y}px` }} />
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}>
                  <Lbl x={lp.x} y={lp.y} size={11} fill={AMBER} anchor={anchor}>{deg(ANCHORS[1][i], L.lang)}</Lbl>
                </motion.g>
              </g>
            ) : null}
          </g>
        );
      })}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Chip x={760} y={210} label="DOF" color={ACC} fontSize={13} h={30} w={80} />
        <motion.g key={dof} initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "760px 288px" }}>
          <Lbl x={760} y={288} size={44} weight={800} fill={ACC}>{intNum(dof, L.lang)}</Lbl>
        </motion.g>
        <Lbl x={760} y={336} size={12.5} fill="var(--ink-2)">{L.dofCount}</Lbl>
        <Lbl x={760} y={382} size={12} fill={AMBER}>{L.oneArc}</Lbl>
        {stepT > 0.9 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "822px 276px" }}>
            <Check x={822} y={276} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2 (idx 2): angles in, position out — the metre readout ---------- */

export function StepFk({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const k = sweep(stepT);
  const cur = poseAt(stepT);
  /* the tool position in METRES from the base frame — fk(), never pixels */
  const tip = fk(cur, LINKS).joints[3];
  const tp = VIEW.toScreen(tip);
  const out = fmtPt(tip, L.lang, L.unitM);
  /* comet trail — pure function of stepT along the sampled fk plan */
  const trail = [0.05, 0.1, 0.15].map((d) => VIEW.toScreen(pointAt(TRAJ, k - d)));
  const trailOp = Math.min(1, k * 6);
  const trajD = TRAJ.map((p, i) => {
    const s = VIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {/* the θ panel: the three sliders slide in from the left */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={60} y={150} width={230} height={280} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {[0, 1, 2].map((i) => {
          const y = 205 + i * 78;
          const knob = 104 + ((cur[i] * DEG + 90) / 180) * 142;
          return (
            <g key={i}>
              <Lbl x={88} y={y - 12} size={13} weight={700} anchor="start" fill={CYAN}>{`θ${i + 1}`}</Lbl>
              <Lbl x={266} y={y - 12} size={13} anchor="end" fill="var(--ink-2)">{deg(cur[i], L.lang)}</Lbl>
              <line x1={96} y1={y + 14} x2={254} y2={y + 14} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((t) => (
                <line key={t} x1={100 + t * 35.5} y1={y + 9} x2={100 + t * 35.5} y2={y + 19} stroke="var(--ink-3)" strokeWidth={1.2} />
              ))}
              <circle cx={knob} cy={y + 14} r={7} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
            </g>
          );
        })}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        {/* the planned tip trajectory draws itself (world metres → view) */}
        <motion.path
          d={trajD} fill="none" stroke={CYAN} strokeWidth={2} strokeLinecap="round" opacity={0.45}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 1.0, ease: "linear" }}
        />
        {/* … the tool-tip dot rides it while stepT runs (pure fn) */}
        {trail.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={CYAN} opacity={0.32 * trailOp * (1 - i * 0.3)} />
        ))}
        <circle cx={tp.x} cy={tp.y} r={7.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={tp.x} cy={tp.y} r={3} fill={CYAN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        {/* LABELX (w6d, the 52a2a6e6 tip re-probe): the leader used to end
            at (448,300) — the joint-1 badge digit's em box top-left corner
            (the badge rides out beside the joint; the em box pokes past
            the disc). The tip now stops 20 px short of that box on the
            same approach line; the arrowhead keeps its shape. The
            drawn-through-the-disc class is retired on both canvases. */}
        <line x1={298} y1={262} x2={430} y2={290} stroke={CYAN} strokeWidth={2} />
        <path d={`M 430 290 L 415 284 L 422 296 Z`} fill={CYAN} />
        <Chip x={352} y={236} label={L.anglesIn} color={CYAN} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: [1.15, 0.96, 1] }}
        transition={{ delay: 0.8, duration: 0.38, times: STAMP.times, ease: "easeOut" }}
        style={{ transformOrigin: "815px 255px" }}
      >
        <rect x={700} y={170} width={230} height={176} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={815} y={198} size={12.5} fill="var(--ink-2)">{L.toolXy}</Lbl>
        <Lbl x={815} y={242} size={20} weight={800} fill={ACC}>{out}</Lbl>
        <Lbl x={815} y={270} size={11.5} fill="var(--ink-3)">{L.toolPosM}</Lbl>
        <Chip x={815} y={308} label={L.positionOut} color={GREEN} fontSize={12} h={26} />
        <line x1={688} y1={300} x2={714} y2={266} stroke={GREEN} strokeWidth={2} />
        <path d={`M 714 266 L 700 270 L 710 280 Z`} fill={GREEN} />
        {stepT > 0.985 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "896px 198px" }}>
            <Check x={896} y={198} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <Lbl x={480} y={478} size={13} fill="var(--ink-2)">{L.oneAnswer}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4 (idx 4): the workspace dome paints itself ---------- */

export function StepWorkspace({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const fade = 0.15 + 0.65 * clamp01m(stepT * 1.3);
  const paint = Math.floor(clamp01m(stepT * 1.25) * (DOME.length - 1) + 0.0001);
  const domeD = DOME.map((p, i) => {
    const s = VIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  const base = VIEW.toScreen({ x: 0, y: 0 });
  const rimL = VIEW.toScreen({ x: -REACH.outer, y: 0 });
  const rimR = VIEW.toScreen({ x: REACH.outer, y: 0 });
  const apex = VIEW.toScreen({ x: 0, y: REACH.outer });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      {/* the dome envelope draws itself along the REAL reach samples … */}
      <motion.path
        d={domeD}
        fill="none" stroke="var(--ink-3)" strokeWidth={1.8} opacity={0.8}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease: "linear" }}
      />
      {/* the ground chord of the reach */}
      <line x1={rimL.x} y1={base.y} x2={rimR.x} y2={base.y} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.9} />
      <g opacity={fade}>
        {/* … and the swaying tip paints the reach samples (stepT pure fn) */}
        {DOME.map((p, i) => {
          const s = VIEW.toScreen(p);
          return <circle key={i} cx={s.x} cy={s.y} r={2.4} fill={ACC} opacity={i <= paint ? 0.6 : 0} />;
        })}
      </g>
      {/* the radius, in metres (the reach comes from reachAnnulus) */}
      <DimLine x1={base.x} y1={base.y + 56} x2={rimR.x} y2={base.y + 56} label={`R = ${fmtM(REACH.outer, L.lang, L.unitM)}`} color={GREEN} />
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={780} y={210} label={L.reachRing} color={GREEN} fontSize={12.5} h={28} />
        <Lbl x={780} y={266} size={12.5} fill={GREEN}>{L.insideReach}</Lbl>
        <Lbl x={780} y={300} size={12.5} fill="var(--danger)">{L.beyond}</Lbl>
      </motion.g>
      {stepT > 0.92 ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Aura x={apex.x} y={apex.y} r={36} color={GREEN} pulse={false} peak={0.55} />
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${apex.x + 36}px ${apex.y - 26}px` }}>
            <Check x={apex.x + 36} y={apex.y - 26} size={16} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
    </motion.g>
  );
}
