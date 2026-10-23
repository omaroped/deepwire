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
   Choreography pass: the chain DRAWS itself link by link (pathLength),
   the DOF arcs draw on the moment their joint wakes (the awake bearing
   breathes), the FK step self-draws its planned tip trajectory and a
   tool-tip dot + comet trail ride it (pure function of stepT), the
   reach dome paints its sample dots on with stepT, and every step
   lands on a Check/Aura verdict. Glyph math lives in
   rb-kinematics-kit.tsx (q2 hydration law on all trig coords).
   ============================================================ */

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { LEAVE_END, Scene, Lbl, Chip, Check, DimLine, Aura, clamp01m, lerp, useStepMorph } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ArmGlyph, armSegs, clamp01, domeDots, fk, lerpPose, pointAt, q2, REST, STAMP, sweep, trajPath } from "./rb-kinematics-kit";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const RAD = Math.PI / 180;

/* module-level pure geometry — the FK sweep plan + the dome samples */
const FK_BASE = { x: 520, y: 418 };
const TRAJ = trajPath(FK_BASE, 30);
const DOME = domeDots(280, 418, 226, 25);

/* ---------- §7 D3: the step-morph adoption ----------
   T1: the arm is ONE persistent object across steps 1–3 — a single
   ArmGlyph lives at the Scene level, tweened by the morph clock
   (base + pose lerp from the live pose at press time to the next
   step's anchor). T2: the leaving step subtree fades out across the
   first 200 ms; the entering subtree mounts after the morph settles
   and plays its own staggered intro. T5: back = the same tween
   reversed (the interpolation runs between the anchors whatever the
   direction). No focus rects on this scene → T3 camera is N/A;
   T4 (caption after morph) lives in NarrationPanel. */

type ArmAnchor = { base: { x: number; y: number }; pose: [number, number, number] };

const STEP1_BASE = { x: 250, y: 418 };
const STEP3_BASE = { x: 280, y: 418 };

/* step 4's sway (was inline in StepWorkspace) — pure fn of stepT */
function swayPose(stepT: number): [number, number, number] {
  return [
    -55 + 48 * Math.sin(2 * Math.PI * stepT),
    26 + 14 * Math.sin(2 * Math.PI * stepT + 1.1),
    22 + 10 * Math.sin(2 * Math.PI * stepT + 2.3),
  ];
}

/* the arm's live state per step — the morph's anchors come from here */
function liveArm(step: number, stepT: number): ArmAnchor {
  if (step === 2) return { base: FK_BASE, pose: lerpPose(sweep(stepT)) };
  if (step === 3) return { base: STEP3_BASE, pose: swayPose(stepT) };
  return { base: STEP1_BASE, pose: REST }; /* steps 0 and 1 hold REST */
}

const hasArmStep = (s: number) => s >= 1 && s <= 3;

export function RbKinematicsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbKinematicsLabels>) {
  const L = labels;
  /* the arm's live pose, stashed AFTER the morph hook's effect — so on
     a step-change commit the hook still reads the pre-change pose */
  const liveRef = useRef<ArmAnchor | null>(null);
  const m = useStepMorph(step, () => liveRef.current);
  useEffect(() => {
    liveRef.current = liveArm(step, stepT);
  });

  /* the persistent arm: tweened during a morph, live otherwise (T1) */
  let arm: ArmAnchor = liveArm(step, stepT);
  let armOpacity = 1;
  if (m.active) {
    const fromA = (m.snap as ArmAnchor | null) ?? liveArm(m.from, 1);
    if (hasArmStep(m.to) && hasArmStep(m.from)) {
      const toA = liveArm(m.to, 0);
      arm = {
        base: { x: lerp(fromA.base.x, toA.base.x, m.t), y: lerp(fromA.base.y, toA.base.y, m.t) },
        pose: [
          lerp(fromA.pose[0], toA.pose[0], m.t),
          lerp(fromA.pose[1], toA.pose[1], m.t),
          lerp(fromA.pose[2], toA.pose[2], m.t),
        ],
      };
    } else if (hasArmStep(m.from)) {
      arm = fromA; /* the arm leaves where it stands, fading out (T2) */
      armOpacity = 1 - clamp01m(m.u / LEAVE_END);
    } else {
      arm = liveArm(m.to, 0); /* the arm enters at the new anchor */
      armOpacity = clamp01m(m.u / LEAVE_END);
    }
  }
  const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;

  const stepContent = (s: number, liveT = 1) => {
    switch (s) {
      case 0: return <StepMeet labels={L} />;
      case 1: return <StepDof labels={L} stepT={liveT} />;
      case 2: return <StepFk labels={L} stepT={liveT} />;
      case 3: return <StepWorkspace labels={L} stepT={liveT} />;
      case 4: return <StepWhy labels={L} stepT={liveT} />;
      default: return null;
    }
  };

  return (
    <Scene title={L.title} dwg="DWG RBT-07 · DOF FK" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {/* T2 leave: the outgoing step fades across the first 200 ms */}
      {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{stepContent(m.from)}</g> : null}
      {/* T1: the persistent arm — one glyph, tweened by the clock */}
      {hasArmStep(step) || (m.active && hasArmStep(m.from)) ? (
        <g opacity={armOpacity}>
          <ArmGlyph base={arm.base} pose={arm.pose} glow={step === 2 || step === 3} activeJoint={step === 1 ? dof : 0} />
        </g>
      ) : null}
      {/* T2 enter: the incoming step mounts after the morph settles */}
      {!m.active ? (step === 0 ? <StepMeet labels={L} /> : stepContent(step, stepT)) : null}
    </Scene>
  );
}

/* ---------- Step 1: meet the chain — it assembles itself ---------- */

function StepMeet({ labels: L }: { labels: RbKinematicsLabels }) {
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
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <line x1={120} y1={434} x2={470} y2={434} stroke="var(--ink-3)" strokeWidth={1.6} />
      {/* each arc draws itself the moment its joint wakes */}
      {arcs.map((a, i) => {
        const on = stepT > i / 3;
        const p0 = { x: q2(a.cx + a.r * Math.cos(a.a0 * RAD)), y: q2(a.cy + a.r * Math.sin(a.a0 * RAD)) };
        const p1 = { x: q2(a.cx + a.r * Math.cos(a.a1 * RAD)), y: q2(a.cy + a.r * Math.sin(a.a1 * RAD)) };
        const d = `M ${p0.x} ${p0.y} A ${a.r} ${a.r} 0 0 1 ${p1.x} ${p1.y}`;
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
              <motion.circle cx={p1.x} cy={p1.y} r={2.6} fill={AMBER} initial={{ scale: 0 }} animate={{ scale: [0, 1.7, 1] }} transition={{ duration: 0.35, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${p1.x}px ${p1.y}px` }} />
            ) : null}
          </g>
        );
      })}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={720} y={210} label="DOF" color={ACC} fontSize={13} h={30} w={80} />
        <motion.g key={dof} initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "720px 288px" }}>
          <Lbl x={720} y={288} size={44} weight={800} fill={ACC}>
            {`${dof}`}
          </Lbl>
        </motion.g>
        <Lbl x={720} y={336} size={12.5} fill="var(--ink-2)">{L.dofCount}</Lbl>
        <Lbl x={720} y={382} size={12} fill={AMBER}>{L.oneArc}</Lbl>
        {stepT > 0.9 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "782px 276px" }}>
            <Check x={782} y={276} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: angles in, position out — the stepT FK sweep ---------- */

function StepFk({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const k = sweep(stepT);
  const cur = lerpPose(k);
  const { tip } = fk(FK_BASE, cur);
  const out = `(${Math.round(tip.x)}, ${Math.round(tip.y)})`;
  /* comet trail — pure function of stepT along the sampled plan */
  const trail = [0.05, 0.1, 0.15].map((d) => pointAt(TRAJ.pts, k - d));
  const trailOp = Math.min(1, k * 6);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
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
        {/* the planned tip trajectory draws itself … */}
        <motion.path
          d={TRAJ.d} fill="none" stroke={CYAN} strokeWidth={2} strokeLinecap="round" opacity={0.45}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.85, duration: 1.2, ease: "linear" }}
        />
        {/* … the tool-tip dot rides it while stepT runs (pure fn) */}
        {trail.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={CYAN} opacity={0.32 * trailOp * (1 - i * 0.3)} />
        ))}
        <circle cx={tip.x} cy={tip.y} r={7.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={tip.x} cy={tip.y} r={3} fill={CYAN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <line x1={298} y1={296} x2={452} y2={352} stroke={CYAN} strokeWidth={2} />
        <path d={`M 452 352 L 438 344 L 444 356 Z`} fill={CYAN} />
        <Chip x={352} y={252} label={L.anglesIn} color={CYAN} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: [1.15, 0.96, 1] }}
        transition={{ delay: 0.95, duration: 0.38, times: STAMP.times, ease: "easeOut" }}
        style={{ transformOrigin: "800px 255px" }}
      >
        <rect x={700} y={170} width={200} height={170} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={800} y={202} size={12.5} fill="var(--ink-2)">{"x , y"}</Lbl>
        <Lbl x={800} y={248} size={21} weight={800} fill={ACC}>
          {out}
        </Lbl>
        <Chip x={800} y={298} label={L.positionOut} color={GREEN} fontSize={12} h={26} />
        <line x1={688} y1={292} x2={716} y2={256} stroke={GREEN} strokeWidth={2} />
        <path d={`M 716 256 L 702 260 L 712 270 Z`} fill={GREEN} />
        {stepT > 0.985 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "868px 202px" }}>
            <Check x={868} y={202} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <Lbl x={480} y={478} size={13} fill="var(--ink-2)">{L.oneAnswer}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the workspace dome paints itself ---------- */

function StepWorkspace({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const base = { x: 280, y: 418 };
  const R = 226;
  const fade = 0.15 + 0.65 * clamp01(stepT * 1.3);
  const paint = Math.floor(clamp01(stepT * 1.25) * (DOME.length - 1) + 0.0001);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      {/* the dome envelope draws itself … */}
      <motion.path
        d={`M ${base.x - R} ${base.y} A ${R} ${R} 0 0 1 ${base.x + R} ${base.y}`}
        fill="none" stroke="var(--ink-3)" strokeWidth={1.8} opacity={0.8}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 1.6, ease: "linear" }}
      />
      <g opacity={fade}>
        <path d={`M ${base.x - 150} ${base.y} A 150 150 0 0 1 ${base.x + 150} ${base.y}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 8" />
      </g>
      {/* … and the swaying tip paints the reach samples (stepT pure fn) */}
      {DOME.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.4} fill={ACC} opacity={i <= paint ? 0.6 : 0} />
      ))}
      <line x1={base.x - R} y1={base.y} x2={base.x + R} y2={base.y} stroke="var(--ink-3)" strokeWidth={1.6} />
      <DimLine x1={base.x} y1={452} x2={base.x + R} y2={452} label="R 226" color={GREEN} />
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Chip x={724} y={210} label={L.reachRing} color={GREEN} fontSize={12.5} h={28} />
        <Lbl x={724} y={266} size={12.5} fill={GREEN}>{L.insideReach}</Lbl>
        <Lbl x={724} y={300} size={12.5} fill="var(--danger)">{L.beyond}</Lbl>
      </motion.g>
      {stepT > 0.92 ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Aura x={280} y={196} r={36} color={GREEN} pulse={false} peak={0.55} />
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "316px 170px" }}>
            <Check x={316} y={170} size={16} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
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

function StepWhy({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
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
