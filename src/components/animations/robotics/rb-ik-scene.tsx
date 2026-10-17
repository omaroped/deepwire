"use client";

/* ============================================================
   Rb-ik guided scene (960×540)
   The through-line: flip the FK question and the easy math
   becomes a riddle.
   1. flip — θ chips → arm → tip; the arrows reverse and the tip
      becomes a glowing target: give me the target, I compute joints
   2. two answers — elbow-up and elbow-down ghosts touch the same
      target; on the player clock the solver picks one (deterministic)
   3. unreachable — the target slides past the dashed reach dome;
      the arm stretches full, never touches, then reaches (stepT slide)
   4. hard — four ghost poses converge, a solver dot hops between
      them; FK is one pass, IK iterates
   5. everywhere — pen, foot, scalpel: three tiles, three arrivals
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Bearing, DimLine, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbIkLabels } from "./rb-ik-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* ---------- 2R arm — deterministic FK/IK ---------- */
const RAD = Math.PI / 180;

type Pose2 = { a1: number; rel2: number };
type P2 = { x: number; y: number };

/* quantize — Node/browser trig differ in the last ULP (hydration law) */
const q2 = (v: number) => Math.round(v * 100) / 100;

function fk2(b: P2, p: Pose2, l1: number, l2: number) {
  const e = { x: q2(b.x + l1 * Math.cos(p.a1)), y: q2(b.y + l1 * Math.sin(p.a1)) };
  const a2 = p.a1 + p.rel2;
  const tip = { x: q2(e.x + l2 * Math.cos(a2)), y: q2(e.y + l2 * Math.sin(a2)) };
  return { e, tip, a2 };
}

function ik2(b: P2, t: P2, l1: number, l2: number, flip: boolean): Pose2 {
  const d = Math.min(Math.hypot(t.x - b.x, t.y - b.y), l1 + l2 - 0.5);
  const base = Math.atan2(t.y - b.y, t.x - b.x);
  const phi = Math.acos(Math.max(-1, Math.min(1, (d * d + l1 * l1 - l2 * l2) / (2 * d * l1))));
  const gam = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2))));
  const s = flip ? -1 : 1;
  return { a1: base + s * phi, rel2: s * (Math.PI - gam) };
}

function Arm2({ b, pose, l1, l2, color, opacity = 1, tag = true, n = 1 }: { b: P2; pose: Pose2; l1: number; l2: number; color: string; opacity?: number; tag?: boolean; n?: number }) {
  const { e, tip } = fk2(b, pose, l1, l2);
  return (
    <g opacity={opacity}>
      <line x1={b.x} y1={b.y} x2={e.x} y2={e.y} stroke={color} strokeWidth={11} strokeLinecap="round" />
      <line x1={b.x} y1={b.y} x2={e.x} y2={e.y} stroke="var(--card)" strokeWidth={6} strokeLinecap="round" />
      <line x1={e.x} y1={e.y} x2={tip.x} y2={tip.y} stroke={color} strokeWidth={8} strokeLinecap="round" />
      <line x1={e.x} y1={e.y} x2={tip.x} y2={tip.y} stroke="var(--card)" strokeWidth={4} strokeLinecap="round" />
      <Bearing x={b.x} y={b.y} n={tag ? n : undefined} />
      <circle cx={e.x} cy={e.y} r={6} fill="var(--card)" stroke={color} strokeWidth={2.2} />
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = q2(x2 - 11 * Math.cos(a));
  const hy = q2(y2 - 11 * Math.sin(a));
  return (
    <g stroke={color} fill={color}>
      <line x1={x1} y1={y1} x2={hx} y2={hy} strokeWidth={2} />
      <path d={`M ${x2} ${y2} L ${q2(x2 - 12 * Math.cos(a - 0.42))} ${q2(y2 - 12 * Math.sin(a - 0.42))} L ${q2(x2 - 12 * Math.cos(a + 0.42))} ${q2(y2 - 12 * Math.sin(a + 0.42))} Z`} stroke="none" />
    </g>
  );
}

export function RbIkScene({ step, stepT = 0, labels }: GuidedSceneProps<RbIkLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-08 · INVERSE KIN" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFlip labels={L} /> : null}
      {step === 1 ? <StepTwo labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepUnreachable labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepHard labels={L} /> : null}
      {step === 4 ? <StepEverywhere labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: flipping the question ---------- */

function StepFlip({ labels: L }: { labels: RbIkLabels }) {
  const mini = { x: 430, y: 400 };
  const pose: Pose2 = { a1: -60 * RAD, rel2: 35 * RAD };
  const { e, tip, a2 } = fk2(mini, pose, 70, 58);
  const a3 = a2 + 25 * RAD;
  const j3 = { x: q2(tip.x + 40 * Math.cos(a3)), y: q2(tip.y + 40 * Math.sin(a3)) };
  const cross = { x: 700, y: 262 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        {["θ1", "θ2", "θ3"].map((t, i) => (
          <Chip key={t} x={150} y={220 + i * 52} label={t} color={CYAN} fontSize={12.5} h={28} w={58} />
        ))}
        <line x1={mini.x} y1={mini.y} x2={e.x} y2={e.y} stroke={ACC} strokeWidth={9} strokeLinecap="round" />
        <line x1={e.x} y1={e.y} x2={tip.x} y2={tip.y} stroke={ACC} strokeWidth={7} strokeLinecap="round" />
        <line x1={tip.x} y1={tip.y} x2={j3.x} y2={j3.y} stroke={ACC} strokeWidth={5} strokeLinecap="round" />
        <Bearing x={mini.x} y={mini.y} />
        <circle cx={e.x} cy={e.y} r={5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      </motion.g>
      {/* phase A — forward: chips feed the arm, the arm yields a dot */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 2.4, times: [0, 0.42, 0.55, 1] }}>
        <Arrow x1={222} y1={272} x2={386} y2={316} color="var(--ink-2)" />
        <Arrow x1={562} y1={306} x2={676} y2={268} color="var(--ink-2)" />
        <circle cx={cross.x} cy={cross.y} r={7} fill={CYAN} />
        <Lbl x={480} y={150} size={13} fill="var(--ink-2)">
          {L.fkRow}
        </Lbl>
      </motion.g>
      {/* phase B — inverse: the same arrows flow the other way, violet */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2.4, times: [0, 0.45, 0.58, 1] }}>
        <Arrow x1={676} y1={268} x2={562} y2={306} color={VIOLET} />
        <Arrow x1={386} y1={316} x2={222} y2={272} color={VIOLET} />
        <Aura x={cross.x} y={cross.y} r={34} color={VIOLET} dur={2.4} />
        <circle cx={cross.x} cy={cross.y} r={7} fill={VIOLET} className="dw-glow-robotics" />
        <circle cx={cross.x} cy={cross.y} r={16} fill="none" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="3 4" />
        <Chip x={cross.x} y={cross.y + 44} label={L.target} color={VIOLET} fontSize={12} h={26} />
        <Lbl x={480} y={150} size={13} weight={700} fill={VIOLET}>
          {L.ikRow}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: two answers to one target ---------- */

function StepTwo({ labels: L, stepT }: { labels: RbIkLabels; stepT: number }) {
  const b = { x: 300, y: 430 };
  const t = { x: 505, y: 335 };
  const up = ik2(b, t, 118, 118, false);
  const dn = ik2(b, t, 118, 118, true);
  const picked = stepT >= 0.55;
  const { e: eu } = fk2(b, up, 118, 118);
  const { e: ed } = fk2(b, dn, 118, 118);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <line x1={160} y1={444} x2={450} y2={444} stroke="var(--ink-3)" strokeWidth={1.6} />
      <Arm2 b={b} pose={up} l1={118} l2={118} color={VIOLET} opacity={picked ? 0.85 : 0.8} />
      <Arm2 b={b} pose={dn} l1={118} l2={118} color={CYAN} opacity={picked ? 0.15 : 0.8} tag={false} />
      <g opacity={picked ? 1 : 0}>
        <Check x={eu.x} y={eu.y - 26} size={15} color={GREEN} />
      </g>
      <Aura x={t.x} y={t.y} r={30} color={AMBER} pulse={false} peak={0.75} />
      <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 40} label={L.target} color={AMBER} fontSize={12} h={26} />
      <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <g opacity={picked ? 1 : 0.55}>
          <Chip x={330} y={296} label={L.elbowUp} color={VIOLET} fontSize={12} h={26} />
        </g>
        <g opacity={picked ? 0.3 : 0.85}>
          <Chip x={352} y={366} label={L.elbowDown} color={CYAN} fontSize={12} h={26} />
        </g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <Chip x={480} y={478} label={L.solverPicks} color={VIOLET} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: when the solution vanishes (stepT slide) ---------- */

function StepUnreachable({ labels: L, stepT }: { labels: RbIkLabels; stepT: number }) {
  const b = { x: 300, y: 415 };
  const R = 236;
  const dirx = q2(Math.cos(-35 * RAD));
  const diry = q2(Math.sin(-35 * RAD));
  const slide = stepT < 0.45 ? stepT / 0.45 : stepT < 0.55 ? 1 : 1 - (stepT - 0.55) / 0.45;
  const dist = 150 + 140 * slide;
  const t = { x: b.x + dist * dirx, y: b.y + dist * diry };
  const out = dist > R;
  /* elbow-up (flip=true): the elbow-down branch dips past the stage
     bottom edge at this base height (bounds audit) — and an upward
     reach reads correctly for an up-right target */
  const pose: Pose2 = out ? { a1: -35 * RAD, rel2: 0 } : ik2(b, t, 118, 118, true);
  const { tip } = fk2(b, pose, 118, 118);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      {/* reach boundary — the circle's in-stage arcs only (R dips to
          y=651 at full circle; clipped where it leaves the 540 stage) */}
      <path d="M 97.4 536 A 236 236 0 0 0 300 179" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="7 9" />
      <path d="M 300 179 A 236 236 0 0 1 502.6 536" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="7 9" />
      <line x1={b.x - R} y1={b.y} x2={b.x + R} y2={b.y} stroke="var(--ink-3)" strokeWidth={1.6} />
      <Arm2 b={b} pose={pose} l1={118} l2={118} color={ACC} />
      <Aura x={t.x} y={t.y} r={26} color={AMBER} pulse={false} peak={out ? 0.5 : 0.75} />
      <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
      {out ? (
        <g opacity={1}>
          <Cross x={t.x} y={t.y} size={17} color={DANGER} />
          <DimLine x1={tip.x} y1={tip.y} x2={t.x} y2={t.y} color={DANGER} />
        </g>
      ) : (
        <Check x={t.x} y={t.y - 26} size={15} color={GREEN} />
      )}
      <line x1={462} y1={198} x2={424} y2={210} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 5" />
      <Chip x={516} y={190} label={L.boundary} color="var(--ink-2)" fontSize={12} h={26} />
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={670} y={200} width={210} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={775} y={236} size={12.5} fill={out ? DANGER : GREEN}>
          {out ? L.outOfReach : L.solved}
        </Lbl>
        <Lbl x={775} y={286} size={21} weight={800} fill={out ? DANGER : GREEN}>
          {`d = ${Math.round(dist)}`}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: why IK is hard — iterate ---------- */

function StepHard({ labels: L }: { labels: RbIkLabels }) {
  const b = { x: 280, y: 415 };
  const t = { x: 470, y: 300 };
  const sol = ik2(b, t, 118, 118, false);
  const guess: Pose2 = { a1: -5 * RAD, rel2: -95 * RAD };
  const ghosts = [0, 1, 2, 3].map((i) => ({
    a1: guess.a1 + (sol.a1 - guess.a1) * (i / 3),
    rel2: guess.rel2 + (sol.rel2 - guess.rel2) * (i / 3),
  }));
  const tips = ghosts.map((g) => fk2(b, g, 118, 118).tip);
  const xs = [...tips.map((p) => p.x), t.x];
  const ys = [...tips.map((p) => p.y), t.y];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>
      <line x1={140} y1={430} x2={560} y2={430} stroke="var(--ink-3)" strokeWidth={1.6} />
      {ghosts.map((g, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.25, duration: 0.4 }}>
          <Arm2 b={b} pose={g} l1={118} l2={118} color={VIOLET} opacity={0.16} tag={false} />
          <circle cx={tips[i].x} cy={tips[i].y} r={3.2} fill={VIOLET} opacity={0.5} />
        </motion.g>
      ))}
      <Aura x={t.x} y={t.y} r={28} color={GREEN} pulse={false} peak={0.7} />
      <circle cx={t.x} cy={t.y} r={6} fill={GREEN} />
      <motion.g
        initial={{ opacity: 0, x: xs[0], y: ys[0] }}
        animate={{ opacity: 1, x: xs, y: ys }}
        transition={{ duration: 2.6, delay: 0.7, times: [0, 0.2, 0.4, 0.6, 0.88, 1], ease: "linear", opacity: { duration: 0.2, delay: 0.7 } }}
      >
        <circle r={5.5} fill={AMBER} className="dw-glow-robotics" />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <Chip x={300} y={478} label={L.fkOnePass} color={CYAN} fontSize={12} h={27} />
        <Chip x={655} y={478} label={L.ikIterate} color={VIOLET} fontSize={12} h={27} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: everywhere ---------- */

function StepEverywhere({ labels: L }: { labels: RbIkLabels }) {
  const tiles = [
    { cx: 220, name: L.pen, color: CYAN },
    { cx: 480, name: L.foot, color: GREEN },
    { cx: 740, name: L.scalpel, color: VIOLET },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
      {tiles.map((tile, i) => {
        const b = { x: tile.cx - 55, y: 385 };
        const t = { x: tile.cx + 45, y: 262 };
        const pose = ik2(b, t, 85, 85, false);
        return (
          <motion.g key={tile.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.25, ...EASE }}>
            <rect x={tile.cx - 110} y={170} width={220} height={270} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Arm2 b={b} pose={pose} l1={85} l2={85} color={ACC} tag={false} />
            <motion.g initial={{ opacity: 0, x: tile.cx, y: t.y + 68 }} animate={{ opacity: 1, x: t.x, y: t.y }} transition={{ delay: 0.7 + i * 0.5, duration: 0.8, ease: "easeOut" }}>
              <circle r={5.5} fill={tile.color} className="dw-glow-robotics" />
            </motion.g>
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 + i * 0.5, duration: 0.25 }}>
              <Check x={t.x} y={t.y - 24} size={14} color={GREEN} />
            </motion.g>
            <Lbl x={tile.cx} y={420} size={12} fill="var(--ink-2)">
              {tile.name}
            </Lbl>
          </motion.g>
        );
      })}
    </motion.g>
  );
}
