"use client";

/* ============================================================
   Rb-kinematics STEPS — the two step components that need no
   morph machinery of their own (file-size ratchet split; W6-P6.1
   barrel pattern). REBUILT per Director §5 D5 on the rb-kit law:
   the persistent arm is drawn by the scene (one ArmGlyph on the
   kit VIEW); StepMeet owns the blueprint callouts — every target
   is a fk()-computed joint in metres mapped through the view,
   and the link dimension reads in metres (never px). StepWhy is
   the 6-DOF silhouette closer. Prose only from the labels
   module; the .tsx carries geometry + Latin math tokens.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { ACC, CYAN, GREEN, STAMP, VIOLET, VIEW, fk, fmtM, intNum } from "./rb-kinematics-kit";
import { LINKS, REST_Q } from "./rb-kinematics-poses";
import { Aura, Chip, Check, DimLine, Lbl, clamp01m } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

/* ---------- Step 0 (idx 0): meet the chain — the blueprint callouts ----------
   The persistent arm stands at REST_Q; the callouts land on the
   REAL joints (lanes ordered by target height — no crossings),
   and l1 is dimensioned in metres. */

export function StepMeet({ labels: L }: { labels: RbKinematicsLabels }) {
  const joints = fk(REST_Q, LINKS).joints;
  const tip = VIEW.toScreen(joints[3]);
  const wrist = VIEW.toScreen(joints[2]);
  const mid1 = VIEW.toScreen({ x: joints[1].x / 2, y: joints[1].y / 2 });
  /* LABELX (w6d, the 6d798b18 census s1 row): the «link» callout used to
     target link 1's midpoint — its lane line passed through the joint-2
     number badge's digit em box (the badge rides out beside the elbow).
     The callout now targets LINK 2's midpoint (the same teaching — a
     stiff rod, it never bends) and its lane passes clear above the
     badge box. */
  const mid2 = VIEW.toScreen({ x: (joints[1].x + joints[2].x) / 2, y: (joints[1].y + joints[2].y) / 2 });
  const plate = { x: VIEW.toScreen({ x: 0, y: 0 }).x + 24, y: VIEW.toScreen({ x: 0, y: 0 }).y + 16 };
  /* the l1 dimension: offset along the link's outward normal (metres) */
  const n = { x: -Math.sin(REST_Q[0]), y: Math.cos(REST_Q[0]) };
  const o = 0.09;
  const da = VIEW.toScreen({ x: n.x * o, y: n.y * o });
  const db = VIEW.toScreen({ x: joints[1].x + n.x * o, y: joints[1].y + n.y * o });
  /* right-edge lanes, ordered by target height so lines never cross */
  const callouts = [
    { y: 210, label: L.gripper, to: tip },
    { y: 262, label: L.joint, to: wrist },
    { y: 314, label: L.link, to: mid2 },
    { y: 366, label: L.basePlate, to: plate },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <DimLine x1={da.x} y1={da.y} x2={db.x} y2={db.y} color={CYAN} />
        {/* LABELX: the metre text rides the SCENE, 20 u further along the
            link's outward normal — the DimLine's own mid-offset box
            grazed the line's samples (the census l1 class). ROUND 2
            (the tip re-probe on 52a2a6e6): 20 -> 32 — the wide em box's
            upper-right corner still grazed the diagonal run + the db
            end tick + (en) the joint-1 badge digit's box. 32 u clears
            the run, the tick and the badge (re-probed GREEN). */}
        <Lbl x={(da.x + db.x) / 2 + n.x * 32} y={(da.y + db.y) / 2 - n.y * 32} size={12.5} weight={700} fill={CYAN}>{`l1 = ${fmtM(LINKS[0], L.lang, L.unitM)}`}</Lbl>
      </motion.g>
      {/* the story lands on the computed tip */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <Aura x={tip.x} y={tip.y} r={24} color={ACC} pulse={false} peak={0.55} />
      </motion.g>
      {callouts.map((c, i) => (
        <g key={c.label}>
          <motion.line
            x1={652} y1={c.y} x2={c.to.x + 16} y2={c.to.y}
            stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.7}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5 + i * 0.18, duration: 0.45, ease: "linear" }}
          />
          <motion.g
            initial={{ opacity: 0, scale: STAMP.scale[0] }}
            animate={{ opacity: STAMP.opacity, scale: STAMP.scale }}
            transition={{ delay: 0.6 + i * 0.18, duration: 0.38, times: STAMP.times, ease: "easeOut" }}
            style={{ transformOrigin: `790px ${c.y}px` }}
          >
            <Chip x={790} y={c.y} label={c.label} color={ACC} fontSize={12.5} h={28} />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 5 (idx 5): why six joints — pairs light, counter climbs ---------- */

function PairChip({ x, y, label, color, on }: { x: number; y: number; label: string; color: string; on: boolean }) {
  if (!on) {
    return (
      <g opacity={0.22}>
        <Chip x={x} y={y} label={label} color={color} fontSize={13} h={30} w={52} />
      </g>
    );
  }
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: [0.6, 1.15, 1] }} transition={{ duration: 0.4, times: [0, 0.55, 1], ease: "easeOut" }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <Aura x={x} y={y} r={30} color={color} pulse={false} peak={0.4} />
      <Chip x={x} y={y} label={label} color={color} fontSize={13} h={30} w={52} />
    </motion.g>
  );
}

export function StepWhy({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const u = clamp01m(stepT);
  const lit = u > 0.65 ? 3 : u > 0.45 ? 2 : u > 0.25 ? 1 : 0;
  const dof6 = 3 + lit;
  const pairs = [
    { t: "x", r: "R" },
    { t: "y", r: "P" },
    { t: "z", r: "Y" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.6 }}>
        <line x1={150} y1={442} x2={500} y2={442} stroke="var(--ink-3)" strokeWidth={1.6} />
        <rect x={268} y={426} width={64} height={16} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
        <line x1={300} y1={426} x2={322} y2={332} stroke={ACC} strokeWidth={12} strokeLinecap="round" />
        <line x1={322} y1={332} x2={400} y2={292} stroke={ACC} strokeWidth={10} strokeLinecap="round" />
        <line x1={400} y1={292} x2={455} y2={270} stroke={ACC} strokeWidth={8} strokeLinecap="round" />
        <line x1={455} y1={270} x2={488} y2={258} stroke={ACC} strokeWidth={6} strokeLinecap="round" />
        {[
          [300, 424],
          [322, 332],
          [400, 292],
          [430, 280],
          [455, 270],
          [478, 261],
        ].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 + i * 0.12, duration: 0.3, ease: "easeOut" }} style={{ transformOrigin: `${x}px ${y}px` }} />
        ))}
        <circle cx={300} cy={424} r={17} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
        <circle cx={465} cy={264} r={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      </motion.g>
      {pairs.map((p, i) => (
        <g key={p.t}>
          <PairChip x={170} y={205 + i * 62} label={p.t} color={GREEN} on={lit > i} />
          <PairChip x={790} y={205 + i * 62} label={p.r} color={VIOLET} on={lit > i} />
        </g>
      ))}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Lbl x={545} y={158} size={12} fill="var(--ink-2)">{"DOF"}</Lbl>
        <motion.g key={dof6} initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: [1.4, 0.95, 1] }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "545px 198px" }}>
          <Lbl x={545} y={198} size={26} weight={800} fill={ACC}>{intNum(dof6, L.lang)}</Lbl>
        </motion.g>
        <Lbl x={545} y={240} size={12} fill="var(--ink-2)">{L.dofFromTo}</Lbl>
      </motion.g>
      {u > 0.88 ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: [0, 1, 1], y: [12, -3, 0] }} transition={{ duration: 0.5, times: [0, 0.6, 1], ease: "easeOut" }}>
            <Chip x={480} y={478} label={L.verdict} color={GREEN} fontSize={12.5} h={28} />
          </motion.g>
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.3, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "660px 478px" }}>
            <Check x={660} y={478} size={16} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
    </motion.g>
  );
}
