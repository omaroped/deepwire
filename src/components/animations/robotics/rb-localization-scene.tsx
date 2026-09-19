"use client";

/* ============================================================
   M54 — rb-localization guided scene (960×540)
   1. where am I? — known map above, unknown corridor below
   2. counting from the gate — encoders accumulate; drift grows
      (trail diverges from truth, deterministic)
   3. why GPS fails indoors — satellites fix outdoors; the roof
      blocks them and the error explodes indoors
   4. the particle cloud — motion scatters, lidar reweights;
      convergence driven by the player clock (stepT)
   5. AMCL in the navigation stack — map + scan in → live pose
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbLocalizationLabels } from "./rb-localization-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* quantized deterministic scatter (hydration-safe, M53 lesson) */
function qj(i: number, seed: number, spread: number): [number, number] {
  const a = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  const b = Math.sin(i * 39.3468 + seed * 12.759) * 24634.6345;
  const q = (v: number) => Math.round((((v - Math.floor(v)) - 0.5) * spread) * 100) / 100;
  return [q(a), q(b)];
}

export function RbLocalizationScene({ step, stepT = 0, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbLocalizationLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-09 · LOCALIZATION" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepQuestion labels={L} /> : null}
      {step === 1 ? <StepOdometry labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepGps labels={L} /> : null}
      {step === 3 ? <StepParticles labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepAmcl labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: where am I? ---------- */

function StepQuestion({ labels: L }: { labels: RbLocalizationLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the known map (above) */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={280} y={150} width={400} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={480} y={172} size={11} fill="var(--ink-2)">
          {L.knownMap}
        </Lbl>
        <g stroke="var(--ink-3)" strokeWidth={2.2} fill="none" opacity={0.6}>
          <path d="M 320 200 L 560 200 L 560 240 L 640 240 M 320 270 L 460 270 L 460 220" />
        </g>
        {[380, 470, 600].map((dx) => (
          <line key={dx} x1={dx} y1={194} x2={dx + 26} y2={194} stroke={GREEN} strokeWidth={2.6} />
        ))}
      </motion.g>

      {/* the unknown corridor (below) */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={280} y={340} width={400} height={150} rx={12} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <Lbl x={480} y={362} size={11} fill="var(--ink-2)">
          {L.unknownCorridor}
        </Lbl>
        {/* the physical robot, small, uncertain */}
        <g>
          <rect x={462} y={396} width={36} height={24} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={472} cy={424} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={488} cy={424} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={474} cy={408} r={2.4} fill={CYAN} />
          <circle cx={486} cy={408} r={2.4} fill={CYAN} />
        </g>
        {/* uncertainty halo */}
        <circle cx={480} cy={408} r={44} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="5 5" opacity={0.7} />
      </motion.g>

      {/* the linking question */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <line x1={480} y1={300} x2={480} y2={340} stroke={ACC} strokeWidth={2} strokeDasharray="4 6" />
        <text x={530} y={320} className="svg-lbl" fontSize={26} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          ?
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: counting from the gate ---------- */

function StepOdometry({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* deterministic: as stepT advances the robot travels and drift grows */
  const travel = stepT * 300;
  const drift = stepT * 52;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={170} width={680} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the true path (straight) */}
        <line x1={200} y1={400} x2={780} y2={400} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="3 7" opacity={0.6} />
        {/* the odometry trail — diverging */}
        <path d={`M 200 400 C ${300 + travel * 0.2} ${400 - drift * 0.4} ${520 + travel * 0.35} ${380 - drift} ${200 + travel} ${400 - drift}`} fill="none" stroke={CYAN} strokeWidth={2.6} />
        {/* the robot at the trail end */}
        <g transform={`translate(${200 + travel} ${400 - drift})`}>
          <rect x={-17} y={-11} width={34} height={22} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={-8} cy={15} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={8} cy={15} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          {/* encoder ticks on the wheels */}
          {[0, 1, 2].map((k) => (
            <line key={k} x1={-8 + Math.cos(k * 2.1) * 4} y1={15 + Math.sin(k * 2.1) * 4} x2={-8 + Math.cos(k * 2.1) * 6.5} y2={15 + Math.sin(k * 2.1) * 6.5} stroke={AMBER} strokeWidth={1.4} />
          ))}
        </g>
        {/* the start gate */}
        <line x1={196} y1={370} x2={196} y2={430} stroke={GREEN} strokeWidth={3} />
        <Lbl x={214} y={442} size={10.5} fill={GREEN}>
          {L.encoders}
        </Lbl>
        <Lbl x={560} y={356} size={10.5} fill={CYAN}>
          {L.odometryTrail}
        </Lbl>
        {/* drift gauge — the growing gap (leader to a fixed chip below) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
          <line x1={200 + travel} y1={400 - drift} x2={200 + travel} y2={400} stroke={DANGER} strokeWidth={1.6} strokeDasharray="3 3" />
          <line x1={200 + travel} y1={404} x2={200 + travel} y2={444} stroke={DANGER} strokeWidth={1} strokeDasharray="2 4" opacity={0.6} />
        </motion.g>
      </motion.g>

      <Note x={610} y={190} w={190} title={L.encoders} lines={["360° · tick", "±0.1% / m"]} color={AMBER} />
      <Chip x={660} y={478} label={L.drift} color={DANGER} fontSize={10.5} h={24} w={150} />
      {/* leader from the note down to the wheel zone */}
      <line x1={640} y1={280} x2={520} y2={392} stroke={AMBER} strokeWidth={1} strokeDasharray="2 4" opacity={0.5} />
    </motion.g>
  );
}

/* ---------- Step 3: why GPS fails indoors ---------- */

function StepGps({ labels: L }: { labels: RbLocalizationLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* outdoors (left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={110} y={160} width={360} height={310} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={290} y={186} size={12} weight={600} fill={GREEN}>
          {L.outdoors}
        </Lbl>
        {/* satellites */}
        {[
          [180, 226, 0],
          [290, 210, 1],
          [400, 228, 2],
        ].map(([sx, sy, k]) => (
          <g key={k}>
            <rect x={sx - 10} y={sy - 7} width={20} height={14} rx={2} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
            <line x1={sx - 14} y1={sy - 4} x2={sx - 10} y2={sy - 4} stroke={GREEN} strokeWidth={1.4} />
            <line x1={sx + 10} y1={sy - 4} x2={sx + 14} y2={sy - 4} stroke={GREEN} strokeWidth={1.4} />
            <line x1={sx} y1={sy + 7} x2={290} y2={392} stroke={GREEN} strokeWidth={1} strokeDasharray="3 4" opacity={0.6} />
          </g>
        ))}
        {/* the robot with a clean fix */}
        <g>
          <rect x={262} y={380} width={36} height={24} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={272} cy={408} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={288} cy={408} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
        </g>
        <circle cx={280} cy={392} r={22} fill="none" stroke={GREEN} strokeWidth={1.4} strokeDasharray="3 4" />
        <Check x={420} y={250} size={19} color={GREEN} />
        <Lbl x={420} y={284} size={10.5} fill={GREEN}>
          ±3 m
        </Lbl>
      </motion.g>

      {/* indoors (right) */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={510} y={160} width={340} height={310} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={680} y={186} size={12} weight={600} fill={DANGER}>
          {L.indoors}
        </Lbl>
        {/* the roof */}
        <rect x={530} y={216} width={300} height={14} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={548 + i * 52} y1={212} x2={556 + i * 52} y2={204} stroke="var(--ink-3)" strokeWidth={1.6} />
        ))}
        <Lbl x={680} y={248} size={10.5} fill={DANGER}>
          {L.roofBlocks}
        </Lbl>
        {/* blocked satellite signals — dying at the roof */}
        {[600, 680, 760].map((sx) => (
          <g key={sx}>
            <line x1={sx} y1={204} x2={sx} y2={230} stroke={DANGER} strokeWidth={1.6} strokeDasharray="2 4" />
            <Cross x={sx} y={238} size={12} />
          </g>
        ))}
        {/* the robot lost inside */}
        <g>
          <rect x={642} y={380} width={36} height={24} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={652} cy={408} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={668} cy={408} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
        </g>
        <circle cx={660} cy={392} r={80} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.7} />
        <Lbl x={660} y={452} size={10.5} fill={DANGER}>
          {L.errorExplodes}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the particle cloud ---------- */

function StepParticles({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* convergence factor shrinks with the player clock */
  const conv = Math.max(0.12, 1 - stepT * 1.6);
  const TRUTH = { x: 560, y: 330 };
  const parts = Array.from({ length: 26 }).map((_, i) => {
    const [jx, jy] = qj(i, 5, 1);
    const a = (i / 26) * Math.PI * 2;
    const r = (28 + Math.abs(jx) * 60 + Math.abs(jy) * 40) * conv;
    return { x: TRUTH.x + Math.cos(a) * r + jx * 6 * conv, y: TRUTH.y + Math.sin(a) * r * 0.7 + jy * 6 * conv, w: i % 5 === 0 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={160} width={680} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* corridor skeleton */}
        <g stroke="var(--ink-3)" strokeWidth={2} fill="none" opacity={0.4}>
          <path d="M 180 200 L 780 200 M 180 420 L 780 420 M 420 200 L 420 300" />
        </g>
        {/* the particle cloud — weighted dots */}
        {parts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.w ? 5 : 3.4} fill={p.w ? VIOLET : CYAN} opacity={p.w ? 0.95 : 0.6} />
        ))}
        {/* the true pose */}
        <g>
          <rect x={TRUTH.x - 15} y={TRUTH.y - 10} width={30} height={20} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={TRUTH.x - 6} cy={TRUTH.y + 13} r={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={TRUTH.x + 6} cy={TRUTH.y + 13} r={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        </g>
        {/* the lidar sweep ring */}
        <circle cx={TRUTH.x} cy={TRUTH.y} r={90} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="2 8" opacity={0.6} />
        <Chip x={260} y={196} label={L.hypotheses} color={VIOLET} fontSize={10.5} h={24} w={150} />
      </motion.g>

      {/* the two forces */}
      <Chip x={290} y={492} label={L.motionScatters} color={AMBER} fontSize={10.5} h={24} w={160} />
      <Chip x={670} y={492} label={L.sensingWeighs} color={GREEN} fontSize={10.5} h={24} w={160} />
      <line x1={470} y1={492} x2={490} y2={492} stroke="var(--ink-3)" strokeWidth={1.6} />
    </motion.g>
  );
}

/* ---------- Step 5: AMCL in the navigation stack ---------- */

function StepAmcl({ labels: L }: { labels: RbLocalizationLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* inputs (left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={120} y={170} width={200} height={120} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <g stroke="var(--ink-3)" strokeWidth={1.8} fill="none" opacity={0.55}>
          <path d="M 150 220 L 260 220 M 150 260 L 260 260 M 210 220 L 210 260" />
        </g>
        <Lbl x={220} y={200} size={11} fill={VIOLET}>
          {L.mapIn}
        </Lbl>
        <rect x={120} y={320} width={200} height={120} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        {Array.from({ length: 16 }).map((_, i) => {
          const [jx, jy] = qj(i, 9, 1);
          return <circle key={i} cx={150 + (i % 8) * 18 + jx * 3} cy={360 + Math.floor(i / 8) * 50 + jy * 3} r={2.4} fill={GREEN} />;
        })}
        <Lbl x={220} y={424} size={11} fill={GREEN}>
          {L.scanIn}
        </Lbl>
      </motion.g>

      {/* the AMCL node (center) */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, ...EASE }} style={{ transformOrigin: "480px 310px" }}>
        <rect x={390} y={240} width={180} height={140} rx={16} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <Chip x={480} y={276} label={L.amclChip} color={ACC} fontSize={15} h={32} w={110} />
        {/* the live estimate readout — a pose triple */}
        <rect x={410} y={300} width={140} height={54} rx={8} fill="var(--panel)" />
        <text x={480} y={318} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          {L.liveEstimate}
        </text>
        <text x={480} y={340} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN} style={{ fontVariantNumeric: "tabular-nums" }}>
          x 4.2 · y 7.8 · θ 12°
        </text>
      </motion.g>

      {/* the flows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <path d="M 320 230 C 360 240 370 260 388 280" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" />
        <path d="M 320 380 C 360 370 370 350 388 330" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="6 5" />
        <path d="M 570 310 L 660 310" fill="none" stroke={CYAN} strokeWidth={2.4} />
        <path d="M 672 310 L 658 303 L 658 317 Z" fill={CYAN} />
      </motion.g>

      {/* the output consumer */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <rect x={680} y={250} width={180} height={120} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        {/* a mini map with the pose pinned */}
        <g stroke="var(--ink-3)" strokeWidth={1.6} fill="none" opacity={0.5}>
          <path d="M 704 284 L 836 284 M 704 336 L 836 336 M 770 284 L 770 336" />
        </g>
        <circle cx={740} cy={310} r={5.5} fill={CYAN} />
        <line x1={740} y1={310} x2={758} y2={302} stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={770} y={356} size={10.5} fill={CYAN}>
          {L.poseOut}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
