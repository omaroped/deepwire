"use client";

/* ============================================================
   Rb-kinematics guided scene (960×540)
   The through-line: an arm is joints + stiff links, and its math
   has one easy direction.
   1. meet the arm — base, three bearings, two links, gripper
      (blueprint callouts measure the chain)
   2. count DOF — freeze all, move one joint: one arc each;
      the counter ticks 1→2→3 on the player clock (deterministic)
   3. forward kinematics — θ sliders slide in from the left, the
      arm eases to the set angles, the tip position reads out right
   4. workspace — the swaying tip paints its dotted reach dome,
      fading in with stepT; a dimension line fixes the radius
   5. why six — industrial silhouette; x/y/z arrows and R/P/Y
      arcs light in pairs; the counter climbs 3→6
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Bearing, DimLine, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* ---------- planar 3R arm — pure deterministic FK ---------- */
const L1 = 96;
const L2 = 78;
const L3 = 52;
const REST: [number, number, number] = [-78, 42, 36];
const TARGET: [number, number, number] = [-72, 48, 28];
const RAD = Math.PI / 180;
/* quantize — Node/browser trig differ in the last ULP (hydration law) */
const q2 = (v: number) => Math.round(v * 100) / 100;

function fk(base: { x: number; y: number }, pose: [number, number, number]) {
  const a1 = pose[0] * RAD;
  const a2 = a1 + pose[1] * RAD;
  const a3 = a2 + pose[2] * RAD;
  const j2 = { x: q2(base.x + L1 * Math.cos(a1)), y: q2(base.y + L1 * Math.sin(a1)) };
  const j3 = { x: q2(j2.x + L2 * Math.cos(a2)), y: q2(j2.y + L2 * Math.sin(a2)) };
  const tip = { x: q2(j3.x + L3 * Math.cos(a3)), y: q2(j3.y + L3 * Math.sin(a3)) };
  return { j2, j3, tip, a3 };
}

const smooth = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

function ArmGlyph({ base, pose, glow = false }: { base: { x: number; y: number }; pose: [number, number, number]; glow?: boolean }) {
  const { j2, j3, tip, a3 } = fk(base, pose);
  const fx = Math.cos(a3);
  const fy = Math.sin(a3);
  return (
    <g>
      <rect x={base.x - 35} y={base.y} width={70} height={16} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <line x1={base.x} y1={base.y} x2={j2.x} y2={j2.y} stroke={ACC} strokeWidth={12} strokeLinecap="round" />
      <line x1={base.x} y1={base.y} x2={j2.x} y2={j2.y} stroke="var(--card)" strokeWidth={6.5} strokeLinecap="round" />
      <line x1={j2.x} y1={j2.y} x2={j3.x} y2={j3.y} stroke={ACC} strokeWidth={10} strokeLinecap="round" />
      <line x1={j2.x} y1={j2.y} x2={j3.x} y2={j3.y} stroke="var(--card)" strokeWidth={5} strokeLinecap="round" />
      <line x1={j3.x} y1={j3.y} x2={tip.x} y2={tip.y} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
      <line x1={tip.x} y1={tip.y} x2={tip.x + (fx * 0.5 - fy * 0.87) * 17} y2={tip.y + (fy * 0.5 + fx * 0.87) * 17} stroke="var(--ink-2)" strokeWidth={3} strokeLinecap="round" />
      <line x1={tip.x} y1={tip.y} x2={tip.x + (fx * 0.5 + fy * 0.87) * 17} y2={tip.y + (fy * 0.5 - fx * 0.87) * 17} stroke="var(--ink-2)" strokeWidth={3} strokeLinecap="round" />
      <Bearing x={base.x} y={base.y} n={1} />
      <Bearing x={j2.x} y={j2.y} n={2} />
      <Bearing x={j3.x} y={j3.y} n={3} />
      {glow ? <Aura x={tip.x} y={tip.y} r={26} color={ACC} pulse={false} peak={0.7} /> : null}
    </g>
  );
}

export function RbKinematicsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbKinematicsLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-07 · DOF FK" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepMeet labels={L} /> : null}
      {step === 1 ? <StepDof labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepFk labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepWorkspace labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepWhy labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: meet the chain ---------- */

function StepMeet({ labels: L }: { labels: RbKinematicsLabels }) {
  const base = { x: 250, y: 418 };
  const callouts = [
    { y: 210, label: L.joint, to: fk(base, REST).j3 },
    { y: 290, label: L.link, to: fk(base, REST).j2 },
    { y: 370, label: L.gripper, to: fk(base, REST).tip },
    { y: 448, label: L.basePlate, to: { x: base.x + 20, y: base.y + 8 } },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: "250px 400px" }}>
        <line x1={120} y1={434} x2={470} y2={434} stroke="var(--ink-3)" strokeWidth={1.6} />
        <ArmGlyph base={base} pose={REST} />
        <DimLine x1={218} y1={418} x2={218} y2={fk(base, REST).j2.y} label="96 mm" color={CYAN} />
      </motion.g>
      {callouts.map((c, i) => (
        <motion.g key={c.label} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
          <line x1={560} y1={c.y} x2={c.to.x + 16} y2={c.to.y} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 5" opacity={0.8} />
          <Chip x={632} y={c.y} label={c.label} color={ACC} fontSize={12.5} h={28} />
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 2: count the degrees of freedom ---------- */

function StepDof({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const base = { x: 250, y: 418 };
  const { j2, j3 } = fk(base, REST);
  const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;
  const arcs = [
    { cx: base.x, cy: base.y, r: 30, a0: -115, a1: -45 },
    { cx: j2.x, cy: j2.y, r: 26, a0: -100, a1: -20 },
    { cx: j3.x, cy: j3.y, r: 22, a0: -90, a1: 0 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <line x1={120} y1={434} x2={470} y2={434} stroke="var(--ink-3)" strokeWidth={1.6} />
      <ArmGlyph base={base} pose={REST} />
      {arcs.map((a, i) => {
        const on = stepT > i / 3;
        const p0 = { x: q2(a.cx + a.r * Math.cos(a.a0 * RAD)), y: q2(a.cy + a.r * Math.sin(a.a0 * RAD)) };
        const p1 = { x: q2(a.cx + a.r * Math.cos(a.a1 * RAD)), y: q2(a.cy + a.r * Math.sin(a.a1 * RAD)) };
        return (
          <g key={i} opacity={on ? 1 : 0.15}>
            <path d={`M ${p0.x} ${p0.y} A ${a.r} ${a.r} 0 0 1 ${p1.x} ${p1.y}`} fill="none" stroke={on ? AMBER : "var(--ink-3)"} strokeWidth={3} strokeLinecap="round" />
            <circle cx={p1.x} cy={p1.y} r={2.6} fill={on ? AMBER : "var(--ink-3)"} />
          </g>
        );
      })}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={720} y={210} label="DOF" color={ACC} fontSize={13} h={30} w={80} />
        <Lbl x={720} y={288} size={44} weight={800} fill={ACC}>
          {`${dof}`}
        </Lbl>
        <Lbl x={720} y={336} size={12.5} fill="var(--ink-2)">
          {L.dofCount}
        </Lbl>
        <Lbl x={720} y={382} size={12} fill={AMBER}>
          {L.oneArc}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: angles in, position out ---------- */

function StepFk({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const base = { x: 520, y: 418 };
  const k = smooth(stepT * 1.15);
  const cur = TARGET.map((t, i) => REST[i] + (t - REST[i]) * k) as [number, number, number];
  const { tip } = fk(base, cur);
  const out = `(${Math.round(tip.x)}, ${Math.round(tip.y)})`;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={60} y={150} width={230} height={280} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {REST.map((_, i) => {
          const y = 205 + i * 78;
          const knob = 104 + ((cur[i] + 90) / 180) * 142;
          return (
            <g key={i}>
              <Lbl x={88} y={y - 12} size={13} weight={700} anchor="start" fill={CYAN}>{`θ${i + 1}`}</Lbl>
              <Lbl x={266} y={y - 12} size={13} anchor="end" fill="var(--ink-2)">{`${Math.round(cur[i])}°`}</Lbl>
              <line x1={96} y1={y + 14} x2={254} y2={y + 14} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((t) => (
                <line key={t} x1={100 + t * 35.5} y1={y + 9} x2={100 + t * 35.5} y2={y + 19} stroke="var(--ink-3)" strokeWidth={1.2} />
              ))}
              <circle cx={knob} cy={y + 14} r={7} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
            </g>
          );
        })}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <line x1={120} y1={434} x2={780} y2={434} stroke="var(--ink-3)" strokeWidth={1.6} />
        <ArmGlyph base={base} pose={cur} glow />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <line x1={298} y1={296} x2={452} y2={352} stroke={CYAN} strokeWidth={2} />
        <path d={`M 452 352 L 438 344 L 444 356 Z`} fill={CYAN} />
        <Chip x={352} y={252} label={L.anglesIn} color={CYAN} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={700} y={170} width={200} height={170} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={800} y={202} size={12.5} fill="var(--ink-2)">{"x , y"}</Lbl>
        <Lbl x={800} y={248} size={21} weight={800} fill={ACC}>
          {out}
        </Lbl>
        <Chip x={800} y={298} label={L.positionOut} color={GREEN} fontSize={12} h={26} />
        <line x1={688} y1={292} x2={716} y2={256} stroke={GREEN} strokeWidth={2} />
        <path d={`M 716 256 L 702 260 L 712 270 Z`} fill={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <Check x={tip.x} y={tip.y - 26} size={15} color={GREEN} />
        <Lbl x={480} y={478} size={13} fill="var(--ink-2)">
          {L.oneAnswer}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the workspace ring ---------- */

function StepWorkspace({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const base = { x: 280, y: 418 };
  const R = 226;
  const pose: [number, number, number] = [
    -55 + 48 * Math.sin(2 * Math.PI * stepT),
    26 + 20 * Math.sin(2 * Math.PI * stepT + 1.1),
    22 + 16 * Math.sin(2 * Math.PI * stepT + 2.3),
  ];
  const { tip } = fk(base, pose);
  const fade = 0.15 + 0.65 * smooth(stepT * 1.3);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>
      <g opacity={fade}>
        <path d={`M ${base.x - R} ${base.y} A ${R} ${R} 0 0 1 ${base.x + R} ${base.y}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="7 9" />
        <path d={`M ${base.x - 150} ${base.y} A 150 150 0 0 1 ${base.x + 150} ${base.y}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 8" />
      </g>
      <line x1={base.x - R} y1={base.y} x2={base.x + R} y2={base.y} stroke="var(--ink-3)" strokeWidth={1.6} />
      <ArmGlyph base={base} pose={pose} glow />
      <DimLine x1={base.x} y1={452} x2={base.x + R} y2={452} label="R 226" color={GREEN} />
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Chip x={724} y={210} label={L.reachRing} color={GREEN} fontSize={12.5} h={28} />
        <Lbl x={724} y={266} size={12.5} fill={GREEN}>
          {L.insideReach}
        </Lbl>
        <Lbl x={724} y={300} size={12.5} fill="var(--danger)">
          {L.beyond}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: why six joints ---------- */

function StepWhy({ labels: L }: { labels: RbKinematicsLabels }) {
  const pairs = [
    { t: "x", r: "R", delay: 0.4 },
    { t: "y", r: "P", delay: 0.9 },
    { t: "z", r: "Y", delay: 1.4 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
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
          <circle key={i} cx={x} cy={y} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
        ))}
        <circle cx={300} cy={424} r={17} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
        <circle cx={465} cy={264} r={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      </motion.g>
      {pairs.map((p, i) => (
        <motion.g key={p.t} initial={{ opacity: 0.2 }} animate={{ opacity: 1 }} transition={{ delay: p.delay, duration: 0.45 }}>
          <Aura x={170} y={205 + i * 62} r={30} color={GREEN} pulse={false} peak={0.4} />
          <Chip x={170} y={205 + i * 62} label={p.t} color={GREEN} fontSize={13} h={30} w={52} />
          <Aura x={790} y={205 + i * 62} r={30} color={VIOLET} pulse={false} peak={0.4} />
          <Chip x={790} y={205 + i * 62} label={p.r} color={VIOLET} fontSize={13} h={30} w={52} />
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, ...EASE }}>
        <Lbl x={545} y={158} size={12} fill="var(--ink-2)">{"DOF"}</Lbl>
        <Lbl x={545} y={198} size={26} weight={800} fill={ACC}>{"3 → 6"}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, ...EASE }}>
        <Chip x={480} y={478} label={L.verdict} color={GREEN} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}
