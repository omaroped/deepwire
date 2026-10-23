"use client";

/* ============================================================
   Rb-kinematics STEPS — the two step components that need no
   morph machinery (file-size ratchet split; W6-P6.1 barrel
   pattern). StepMeet owns the arm's ENTERING choreography
   (self-draw); StepWhy is the 6-DOF silhouette closer.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { ArmGlyph, STAMP, armSegs, clamp01, fk, REST } from "./rb-kinematics-kit";
import { Aura, Chip, Check, DimLine, Lbl } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const RAD = Math.PI / 180;

/* ---------- Step 1: meet the chain — it assembles itself ---------- */

export function StepMeet({ labels: L }: { labels: RbKinematicsLabels }) {
  const base = { x: 250, y: 418 };
  const restFk = fk(base, REST);
  const callouts = [
    { y: 210, label: L.joint, to: restFk.j3 },
    { y: 290, label: L.link, to: restFk.j2 },
    { y: 370, label: L.gripper, to: restFk.tip },
    { y: 448, label: L.basePlate, to: { x: base.x + 20, y: base.y + 8 } },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: "250px 400px" }}>
        <line x1={120} y1={434} x2={470} y2={434} stroke="var(--ink-3)" strokeWidth={1.6} />
        {/* the chain draws itself link by link, then the details land */}
        {armSegs(base, REST).map((s, i) => (
          <motion.line
            key={i}
            x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]}
            stroke={ACC} strokeWidth={12} strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.35 + i * 0.45, duration: 0.5, ease: "linear" }}
          />
        ))}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.75, duration: 0.4 }}>
          <ArmGlyph base={base} pose={REST} />
          <DimLine x1={218} y1={418} x2={218} y2={restFk.j2.y} label="96 mm" color={CYAN} />
        </motion.g>
        {/* the story lands on the computed tip */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9, duration: 0.6 }}>
          <Aura x={restFk.tip.x} y={restFk.tip.y} r={24} color={ACC} pulse={false} peak={0.55} />
        </motion.g>
      </motion.g>
      {callouts.map((c, i) => (
        <g key={c.label}>
          <motion.line
            x1={560} y1={c.y} x2={c.to.x + 16} y2={c.to.y}
            stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.7}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 2.05 + i * 0.25, duration: 0.45, ease: "linear" }}
          />
          <motion.g
            initial={{ opacity: 0, scale: STAMP.scale[0] }}
            animate={{ opacity: STAMP.opacity, scale: STAMP.scale }}
            transition={{ delay: 2.25 + i * 0.25, duration: 0.38, times: STAMP.times, ease: "easeOut" }}
            style={{ transformOrigin: `632px ${c.y}px` }}
          >
            <Chip x={632} y={c.y} label={c.label} color={ACC} fontSize={12.5} h={28} />
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 5: why six joints — pairs light, counter climbs ---------- */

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
  const u = clamp01(stepT);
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
          <Lbl x={545} y={198} size={26} weight={800} fill={ACC}>{`${dof6}`}</Lbl>
        </motion.g>
        <Lbl x={545} y={240} size={12} fill="var(--ink-2)">{"3 → 6"}</Lbl>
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
