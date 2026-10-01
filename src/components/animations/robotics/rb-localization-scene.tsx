"use client";

/* ============================================================
   M54 — rb-localization guided scene (960×540)
   1. where am I? — known map above, unknown corridor below,
      joined by the missing-link medallion
   2. counting from the gate — the robot glides (smoothstep)
      while drift accumulates quadratically; the trail label
      and the note leader TRACK the robot (label-yield law:
      nothing fixed ever enters the mover's corridor)
   3. why GPS fails indoors — satellites fix outdoors; the roof
      blocks them and the error radius grows with the clock
   4. the particle cloud — a two-phase player-clock timeline:
      motion SCATTERS the cloud (0→0.35), sensing WEIGHS it
      down onto the truth (0.35→1); low-weight particles fade
      as the cluster collapses; the lidar beam sweeps with stepT
   5. AMCL in the navigation stack — map + scan dots FLOW into
      the node, a live pose flows out (dots ride stepT)

   Determinism law: every continuous pose is a pure function of
   (step, stepT) — quantized scatter (qj), no Math.random, no
   clock reads. Framer only stages entrances.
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

/* ---------- pure player-clock easings (deterministic) ---------- */

/** smoothstep — ease-out glide for the travel beat */
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOutCubic = (u: number) => 1 - Math.pow(1 - u, 3);
const easeInOutCubic = (u: number) =>
  u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
/** fract with negative-safe wrap (flow dots ride stepT around the clock) */
const frac = (x: number) => x - Math.floor(x);

/* quantized deterministic scatter (hydration-safe, M53 lesson) */
function qj(i: number, seed: number): [number, number] {
  const a = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  const b = Math.sin(i * 39.3468 + seed * 12.759) * 24634.6345;
  const q = (v: number) => Math.round(((v - Math.floor(v)) - 0.5) * 100) / 100;
  return [q(a), q(b)];
}

/* cubic bezier point at parameter b (flow dots on the AMCL curves) */
function cubicAt(
  p0: [number, number], c1: [number, number], c2: [number, number], p3: [number, number], b: number
): [number, number] {
  const u = 1 - b;
  const w0 = u * u * u, w1 = 3 * u * u * b, w2 = 3 * u * b * b, w3 = b * b * b;
  return [
    w0 * p0[0] + w1 * c1[0] + w2 * c2[0] + w3 * p3[0],
    w0 * p0[1] + w1 * c1[1] + w2 * c2[1] + w3 * p3[1],
  ];
}

export function RbLocalizationScene({ step, stepT = 0, labels }: GuidedSceneProps<RbLocalizationLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-09 · LOCALIZATION" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepQuestion labels={L} /> : null}
      {step === 1 ? <StepOdometry labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepGps labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepParticles labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepAmcl labels={L} stepT={stepT} /> : null}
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

      {/* the known map (above) — green segments sit ON the drawn walls */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={280} y={150} width={400} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={480} y={174} size={14} fill="var(--ink-2)">
          {L.knownMap}
        </Lbl>
        <g stroke="var(--ink-3)" strokeWidth={2.2} fill="none" opacity={0.6}>
          <path d="M 320 200 L 560 200 L 560 240 L 640 240 M 320 270 L 460 270 L 460 220" />
        </g>
        {[
          [350, 392],
          [440, 482],
        ].map(([x1, x2]) => (
          <line key={`t${x1}`} x1={x1} y1={200} x2={x2} y2={200} stroke={GREEN} strokeWidth={3} />
        ))}
        <line x1={380} y1={270} x2={422} y2={270} stroke={GREEN} strokeWidth={3} />
      </motion.g>

      {/* the unknown corridor (below) */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={280} y={340} width={400} height={150} rx={12} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <Lbl x={480} y={364} size={14} fill="var(--ink-2)">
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

      {/* the linking question — a medallion that interrupts the connector */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, ...EASE }} style={{ transformOrigin: "480px 320px" }}>
        <line x1={480} y1={300} x2={480} y2={305} stroke={ACC} strokeWidth={2} strokeDasharray="4 6" />
        <line x1={480} y1={335} x2={480} y2={340} stroke={ACC} strokeWidth={2} strokeDasharray="4 6" />
        <circle cx={480} cy={320} r={14} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={480} y={321} size={16} weight={800} fill={ACC}>
          ?
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: counting from the gate ---------- */

function StepOdometry({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* player-clock truth: the robot GLIDES (smoothstep) while encoder
     drift accumulates QUADRATICALLY — the gap grows slowly, then visibly */
  const travel = 300 * smooth(stepT);
  const drift = 52 * stepT * stepT;
  const robotX = 200 + travel;
  const robotY = 400 - drift;
  /* the trail label RIDES the robot's corridor, clear of chassis + curve */
  const trailLblX = robotX + 68;
  const trailLblY = robotY - 34;
  /* the note leader TRACKS its target: the encoder ticks on the wheels */
  const leaderEndX = robotX - 8;
  const leaderEndY = robotY + 24;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={170} width={680} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the true path (straight) */}
        <line x1={200} y1={400} x2={780} y2={400} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="3 7" opacity={0.6} />
        <Lbl x={720} y={388} size={14} fill="var(--ink-2)">
          {L.truthPath}
        </Lbl>
        {/* the odometry trail — diverging */}
        <path
          d={`M 200 400 C ${300 + travel * 0.2} ${400 - drift * 0.4} ${520 + travel * 0.35} ${380 - drift} ${robotX} ${robotY}`}
          fill="none"
          stroke={CYAN}
          strokeWidth={2.6}
        />
        {/* the robot at the trail end — wheels spin with the clock */}
        <g transform={`translate(${robotX} ${robotY})`}>
          <rect x={-17} y={-11} width={34} height={22} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          {[-8, 8].map((wx) => (
            <g key={wx}>
              <circle cx={wx} cy={15} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
              {[0, 1, 2].map((k) => {
                const a = k * 2.1 + stepT * 12.6;
                return (
                  <line
                    key={k}
                    x1={wx + Math.cos(a) * 4}
                    y1={15 + Math.sin(a) * 4}
                    x2={wx + Math.cos(a) * 6.5}
                    y2={15 + Math.sin(a) * 6.5}
                    stroke={AMBER}
                    strokeWidth={1.4}
                  />
                );
              })}
            </g>
          ))}
        </g>
        {/* the start gate */}
        <line x1={196} y1={370} x2={196} y2={430} stroke={GREEN} strokeWidth={3} />
        <Lbl x={216} y={440} size={14} fill={GREEN}>
          {L.gate}
        </Lbl>
        {/* drift gauge — the growing gap between estimate and truth */}
        <line x1={robotX} y1={robotY} x2={robotX} y2={400} stroke={DANGER} strokeWidth={1.6} strokeDasharray="3 3" />
        <line x1={robotX - 6} y1={400} x2={robotX + 6} y2={400} stroke={DANGER} strokeWidth={2} />
      </motion.g>

      {/* the encoders note — its leader tracks the moving wheels */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Note x={610} y={190} w={190} title={L.encoders} lines={[L.encoderTick, L.encoderAcc]} color={AMBER} size={14} />
        <line
          x1={630}
          y1={296}
          x2={leaderEndX}
          y2={leaderEndY}
          stroke={AMBER}
          strokeWidth={1}
          strokeDasharray="2 4"
          opacity={0.55}
        />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <Chip x={660} y={478} label={L.drift} color={DANGER} fontSize={14} h={28} />
      </motion.g>
      {/* the trail label rides the corridor, above the curve crest */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <Lbl x={trailLblX} y={trailLblY} size={14} fill={CYAN}>
          {L.odometryTrail}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: why GPS fails indoors ---------- */

function StepGps({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* the indoor error radius grows with the player clock — capped
     inside the card (r ≤ 70 → y 322..462) */
  const errR = 54 + 16 * stepT;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* outdoors (left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={110} y={160} width={360} height={310} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={290} y={188} size={14} weight={600} fill={GREEN}>
          {L.outdoors}
        </Lbl>
        {/* satellites — signals converge on the robot's true center */}
        {[
          [180, 226, 0],
          [290, 210, 1],
          [400, 228, 2],
        ].map(([sx, sy, k]) => (
          <g key={k}>
            <rect x={sx - 10} y={sy - 7} width={20} height={14} rx={2} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
            <line x1={sx - 14} y1={sy - 4} x2={sx - 10} y2={sy - 4} stroke={GREEN} strokeWidth={1.4} />
            <line x1={sx + 10} y1={sy - 4} x2={sx + 14} y2={sy - 4} stroke={GREEN} strokeWidth={1.4} />
            <line x1={sx} y1={sy + 7} x2={280} y2={392} stroke={GREEN} strokeWidth={1} strokeDasharray="3 4" opacity={0.6} />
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
        <Lbl x={420} y={286} size={14} fill={GREEN}>
          {L.gpsAccuracy}
        </Lbl>
      </motion.g>

      {/* indoors (right) */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={510} y={160} width={340} height={310} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={680} y={188} size={14} weight={600} fill={DANGER}>
          {L.indoors}
        </Lbl>
        {/* the roof */}
        <rect x={530} y={216} width={300} height={14} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={548 + i * 52} y1={212} x2={556 + i * 52} y2={204} stroke="var(--ink-3)" strokeWidth={1.6} />
        ))}
        <Lbl x={680} y={254} size={14} fill={DANGER}>
          {L.roofBlocks}
        </Lbl>
        {/* blocked satellite signals — dying at the roof */}
        {[600, 680, 760].map((sx) => (
          <g key={sx}>
            <line x1={sx} y1={204} x2={sx} y2={230} stroke={DANGER} strokeWidth={1.6} strokeDasharray="2 4" />
            <Cross x={sx} y={238} size={12} />
          </g>
        ))}
        {/* the robot lost inside — the error balloon swells with the clock */}
        <g>
          <rect x={642} y={380} width={36} height={24} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={652} cy={408} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={668} cy={408} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
        </g>
        <circle cx={660} cy={392} r={errR} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.7} />
        <Lbl x={660} y={310} size={14} fill={DANGER}>
          {L.errorExplodes}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the particle cloud ---------- */

/* two-phase player-clock timeline:
   beat A (0→0.35)  motion SCATTERS — the cloud swells to ×1.45
   beat B (0.35→1)  sensing WEIGHS — it collapses onto the truth  */
const CLOUD_SPLIT = 0.35;
function cloudScale(stepT: number): number {
  if (stepT < CLOUD_SPLIT) return 1 + 0.45 * easeOutCubic(stepT / CLOUD_SPLIT);
  return 1.45 - 1.31 * easeInOutCubic((stepT - CLOUD_SPLIT) / (1 - CLOUD_SPLIT));
}

function StepParticles({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const k = cloudScale(stepT);
  /* improbable hypotheses die as the cluster collapses */
  const lowWeightOpacity = k < 0.7 ? Math.max(0.25, 0.6 * (k / 0.7)) : 0.6;
  const TRUTH = { x: 560, y: 330 };
  /* the lidar beam sweeps one full turn with the player clock */
  const beamA = -Math.PI / 2 + stepT * Math.PI * 2;
  const beamX = TRUTH.x + Math.cos(beamA) * 96;
  const beamY = TRUTH.y + Math.sin(beamA) * 96;
  const parts = Array.from({ length: 26 }).map((_, i) => {
    const [jx, jy] = qj(i, 5);
    const a = (i / 26) * Math.PI * 2;
    const r = (28 + Math.abs(jx) * 60 + Math.abs(jy) * 40) * k;
    return { x: TRUTH.x + Math.cos(a) * r + jx * 6 * k, y: TRUTH.y + Math.sin(a) * r * 0.7 + jy * 6 * k, w: i % 5 === 0 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={160} width={680} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* corridor walls + landmark notches (what the lidar sees) */}
        <g stroke="var(--ink-3)" strokeWidth={2} fill="none" opacity={0.4}>
          <path d="M 180 200 L 780 200 M 180 420 L 780 420" />
        </g>
        <g stroke="var(--ink-3)" strokeWidth={2} opacity={0.55}>
          <line x1={300} y1={200} x2={300} y2={190} />
          <line x1={680} y1={200} x2={680} y2={190} />
          <line x1={300} y1={420} x2={300} y2={430} />
          <line x1={680} y1={420} x2={680} y2={430} />
        </g>
        {/* the particle cloud — weighted dots; the weak fade as sensing wins */}
        {parts.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.w ? 5 : 3.4}
            fill={p.w ? VIOLET : CYAN}
            opacity={p.w ? 0.95 : lowWeightOpacity}
            initial={{ opacity: 0 }}
            animate={{ opacity: p.w ? 0.95 : lowWeightOpacity }}
            transition={{ delay: 0.15 + i * 0.012, duration: 0.3 }}
          />
        ))}
        {/* the true pose — bigger chassis, lidar puck on top */}
        <g>
          <rect x={TRUTH.x - 20} y={TRUTH.y - 13} width={40} height={26} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={TRUTH.x - 10} cy={TRUTH.y + 17} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={TRUTH.x + 10} cy={TRUTH.y + 17} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={TRUTH.x} cy={TRUTH.y - 6} r={3.2} fill={GREEN} />
        </g>
        {/* the lidar sweep ring + the beam that turns with the clock */}
        <circle cx={TRUTH.x} cy={TRUTH.y} r={96} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="2 8" opacity={0.6} />
        <line x1={TRUTH.x} y1={TRUTH.y} x2={beamX} y2={beamY} stroke={GREEN} strokeWidth={1.6} opacity={0.7} />
      </motion.g>

      {/* the two forces — raised clear of the DWG title block */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <Chip x={290} y={478} label={L.motionScatters} color={AMBER} fontSize={14} h={28} />
        <Chip x={670} y={478} label={L.sensingWeighs} color={GREEN} fontSize={14} h={28} />
        <line x1={455} y1={478} x2={495} y2={478} stroke="var(--ink-3)" strokeWidth={1.6} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <Chip x={260} y={236} label={L.hypotheses} color={VIOLET} fontSize={14} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: AMCL in the navigation stack ---------- */

/* the three flows: map in (violet), scan in (green), pose out (cyan) */
const FLOW_IN_MAP = {
  p0: [320, 230] as [number, number],
  c1: [360, 240] as [number, number],
  c2: [370, 260] as [number, number],
  p3: [388, 280] as [number, number],
};
const FLOW_IN_SCAN = {
  p0: [320, 380] as [number, number],
  c1: [360, 370] as [number, number],
  c2: [370, 350] as [number, number],
  p3: [388, 330] as [number, number],
};
const FLOW_OUT: Array<[number, number]> = [
  [570, 310],
  [660, 310],
];

function StepAmcl({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* flow dots ride the player clock around each path (2 per path,
     phase-offset so the three streams never pulse in unison) */
  const streamB = (phase: number) => [0, 0.5].map((o) => frac(stepT * 0.9 + phase + o));
  const mapDots = streamB(0).map((b) => cubicAt(FLOW_IN_MAP.p0, FLOW_IN_MAP.c1, FLOW_IN_MAP.c2, FLOW_IN_MAP.p3, b));
  const scanDots = streamB(0.33).map((b) => cubicAt(FLOW_IN_SCAN.p0, FLOW_IN_SCAN.c1, FLOW_IN_SCAN.c2, FLOW_IN_SCAN.p3, b));
  const outDots = streamB(0.66).map((b) => {
    const x = FLOW_OUT[0][0] + (FLOW_OUT[1][0] - FLOW_OUT[0][0]) * b;
    return [x, FLOW_OUT[0][1]] as [number, number];
  });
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
        <Lbl x={220} y={200} size={14} fill={VIOLET}>
          {L.mapIn}
        </Lbl>
        <rect x={120} y={320} width={200} height={120} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        {Array.from({ length: 16 }).map((_, i) => {
          const [jx, jy] = qj(i, 9);
          return <circle key={i} cx={150 + (i % 8) * 18 + jx * 3} cy={356 + Math.floor(i / 8) * 46 + jy * 3} r={2.4} fill={GREEN} />;
        })}
        <Lbl x={220} y={424} size={14} fill={GREEN}>
          {L.scanIn}
        </Lbl>
      </motion.g>

      {/* the AMCL node (center) */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, ...EASE }} style={{ transformOrigin: "480px 310px" }}>
        <rect x={390} y={240} width={180} height={140} rx={16} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <Chip x={480} y={276} label={L.amclChip} color={ACC} fontSize={15} h={32} w={110} />
        {/* the live estimate readout — a pose triple */}
        <rect x={400} y={300} width={160} height={54} rx={8} fill="var(--panel)" />
        <Lbl x={480} y={317} size={14} anchor="middle" fill="var(--ink-2)">
          {L.liveEstimate}
        </Lbl>
        <text x={480} y={341} className="svg-lbl" fontSize={14} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN} style={{ fontVariantNumeric: "tabular-nums" }}>
          {L.poseReadout}
        </text>
      </motion.g>

      {/* the flows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <path d="M 320 230 C 360 240 370 260 388 280" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" />
        <path d="M 320 380 C 360 370 370 350 388 330" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="6 5" />
        <path d="M 570 310 L 660 310" fill="none" stroke={CYAN} strokeWidth={2.4} />
        <path d="M 672 310 L 658 303 L 658 317 Z" fill={CYAN} />
        {/* payload dots riding each flow with the player clock */}
        {mapDots.map(([x, y], i) => (
          <circle key={`m${i}`} cx={x} cy={y} r={3} fill={VIOLET} opacity={0.9} />
        ))}
        {scanDots.map(([x, y], i) => (
          <circle key={`s${i}`} cx={x} cy={y} r={3} fill={GREEN} opacity={0.9} />
        ))}
        {outDots.map(([x, y], i) => (
          <circle key={`o${i}`} cx={x} cy={y} r={3} fill={CYAN} opacity={0.9} />
        ))}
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
        <Lbl x={770} y={356} size={14} fill={CYAN}>
          {L.poseOut}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
