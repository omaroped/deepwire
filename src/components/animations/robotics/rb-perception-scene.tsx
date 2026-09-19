"use client";

/* ============================================================
   M53 — rb-perception guided scene (960×540)
   1. five eyes on one world — camera / lidar / sonar / encoders
      / IMU panels, each rendering the same scene its own way
   2. each eye's power and blindness — a comparison table
   3. every measurement's poison — the same wall measured twice;
      two point clouds almost coincide, the difference dances
   4. fusion — Kalman blend: colored lidar points + IMU support
      → one estimate with a shrinking uncertainty halo
   5. from points to landmarks — golden features extracted from
      the cloud: wall line, room corner, door edge
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbPerceptionLabels } from "./rb-perception-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const PINK = "var(--net-pink)";

/* deterministic pseudo-scatter for point clouds (fixed seeds).
   Quantized to 2 decimals: Math.sin differs in the final ULP between
   the SSR engine and the browser, which once caused a hydration
   mismatch (cx 381.33...087 vs 381.33...493). Quantization makes the
   rendered attribute strings byte-identical on both sides. */
function jitter(i: number, seed: number): [number, number] {
  const a = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  const b = Math.sin(i * 39.3468 + seed * 12.759) * 24634.6345;
  const q = (v: number) => Math.round((((v - Math.floor(v)) - 0.5) * 9) * 100) / 100;
  return [q(a), q(b)];
}

export function RbPerceptionScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbPerceptionLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-08 · PERCEPTION" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFiveEyes labels={L} /> : null}
      {step === 1 ? <StepBlindness labels={L} /> : null}
      {step === 2 ? <StepNoise labels={L} /> : null}
      {step === 3 ? <StepFusion labels={L} /> : null}
      {step === 4 ? <StepLandmarks labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: five eyes on one world ---------- */

function SensorPanel({ x, y, label, color, children }: { x: number; y: number; label: string; color: string; children: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={160} height={150} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
      <text x={x + 80} y={y + 134} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color}>
        {label}
      </text>
    </g>
  );
}

function StepFiveEyes({ labels: L }: { labels: RbPerceptionLabels }) {
  const panels: Array<{ x: number; y: number; label: string; color: string }> = [
    { x: 76, y: 150, label: L.camera, color: PINK },
    { x: 252, y: 150, label: L.lidar, color: GREEN },
    { x: 428, y: 150, label: L.sonar, color: CYAN },
    { x: 604, y: 150, label: L.encoders, color: AMBER },
    { x: 780, y: 150, label: L.imu, color: VIOLET },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* camera panel: colored scene */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <SensorPanel x={panels[0].x} y={150} label={panels[0].label} color={panels[0].color}>
          <rect x={panels[0].x + 16} y={panels[0].y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <rect x={panels[0].x + 28} y={panels[0].y + 66} width={34} height={34} rx={3} fill={PINK} opacity={0.55} />
          <circle cx={panels[0].x + 100} cy={panels[0].y + 42} r={15} fill={AMBER} opacity={0.6} className="dw-glow-amber" />
          <rect x={panels[0].x + 76} y={panels[0].y + 70} width={52} height={30} rx={3} fill={GREEN} opacity={0.5} />
        </SensorPanel>
      </motion.g>

      {/* lidar panel: point cloud */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <SensorPanel x={panels[1].x} y={150} label={panels[1].label} color={panels[1].color}>
          <rect x={panels[1].x + 16} y={panels[1].y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          {Array.from({ length: 26 }).map((_, i) => {
            const [jx, jy] = jitter(i, 1);
            const row = Math.floor(i / 13);
            return <circle key={i} cx={panels[1].x + 30 + (i % 13) * 9 + jx * 0.4} cy={panels[1].y + (row === 0 ? 40 : 84) + jy * 0.3} r={1.6} fill={GREEN} />;
          })}
          <circle cx={panels[1].x + 80} cy={panels[1].y + 62} r={4} fill="none" stroke={GREEN} strokeWidth={1.2} className="dw-glow-green" />
          <line x1={panels[1].x + 80} y1={panels[1].y + 62} x2={panels[1].x + 96} y2={panels[1].y + 48} stroke={GREEN} strokeWidth={1} />
        </SensorPanel>
      </motion.g>

      {/* sonar panel: arc echo */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <SensorPanel x={panels[2].x} y={150} label={panels[2].label} color={panels[2].color}>
          <rect x={panels[2].x + 16} y={panels[2].y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <g fill="none" stroke={CYAN} strokeWidth={1.4}>
            <path d={`M ${panels[2].x + 44} ${panels[2].y + 96} A 44 44 0 0 1 ${panels[2].x + 44} ${panels[2].y + 26}`} opacity={0.35} />
            <path d={`M ${panels[2].x + 44} ${panels[2].y + 96} A 30 30 0 0 1 ${panels[2].x + 44} ${panels[2].y + 44}`} opacity={0.6} />
            <path d={`M ${panels[2].x + 44} ${panels[2].y + 96} A 16 16 0 0 1 ${panels[2].x + 44} ${panels[2].y + 62}`} />
          </g>
          <circle cx={panels[2].x + 44} cy={panels[2].y + 96} r={4} fill={CYAN} className="dw-glow-net" />
        </SensorPanel>
      </motion.g>

      {/* encoders panel: tick wheel */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, ...EASE }}>
        <SensorPanel x={panels[3].x} y={150} label={panels[3].label} color={panels[3].color}>
          <rect x={panels[3].x + 16} y={panels[3].y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <circle cx={panels[3].x + 80} cy={panels[3].y + 60} r={30} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} className="dw-glow-amber" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <line key={i} x1={panels[3].x + 80 + Math.cos(a) * 22} y1={panels[3].y + 60 + Math.sin(a) * 22} x2={panels[3].x + 80 + Math.cos(a) * 29} y2={panels[3].y + 60 + Math.sin(a) * 29} stroke={AMBER} strokeWidth={1.6} />;
          })}
          <path d={`M ${panels[3].x + 112} ${panels[3].y + 34} L ${panels[3].x + 126} ${panels[3].y + 22}`} stroke={AMBER} strokeWidth={1.4} />
        </SensorPanel>
      </motion.g>

      {/* IMU panel: accel/gyro curves */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <SensorPanel x={panels[4].x} y={150} label={panels[4].label} color={panels[4].color}>
          <rect x={panels[4].x + 16} y={panels[4].y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <path d={`M ${panels[4].x + 24} ${panels[4].y + 60} C ${panels[4].x + 44} ${panels[4].y + 34} ${panels[4].x + 60} ${panels[4].y + 84} ${panels[4].x + 80} ${panels[4].y + 56} C ${panels[4].x + 100} ${panels[4].y + 30} ${panels[4].x + 116} ${panels[4].y + 74} ${panels[4].x + 136} ${panels[4].y + 50}`} fill="none" stroke={VIOLET} strokeWidth={1.8} />
          <path d={`M ${panels[4].x + 24} ${panels[4].y + 78} C ${panels[4].x + 48} ${panels[4].y + 70} ${panels[4].x + 72} ${panels[4].y + 92} ${panels[4].x + 96} ${panels[4].y + 76} C ${panels[4].x + 112} ${panels[4].y + 66} ${panels[4].x + 124} ${panels[4].y + 84} ${panels[4].x + 136} ${panels[4].y + 78}`} fill="none" stroke={CYAN} strokeWidth={1.4} opacity={0.7} />
        </SensorPanel>
      </motion.g>

      {/* the one world beneath */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.5 }}>
        <line x1={200} y1={470} x2={632} y2={470} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={200} y1={464} x2={200} y2={476} stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={400} y={446} width={44} height={24} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={620} cy={458} r={12} fill={AMBER} opacity={0.5} />
        <Lbl x={320} y={456} size={9.5} fill="var(--ink-2)">
          {L.oneWorld}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: each eye's power and blindness ---------- */

function StepBlindness({ labels: L }: { labels: RbPerceptionLabels }) {
  const rows = [
    { y: 170, eye: L.camera, c: PINK, power: L.camPower, blind: L.camBlind },
    { y: 268, eye: L.lidar, c: GREEN, power: L.lidarPower, blind: L.lidarBlind },
    { y: 366, eye: L.sonar, c: CYAN, power: L.sonarPower, blind: L.sonarBlind },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* column headers */}
      <Lbl x={220} y={142} size={12} weight={700} fill="var(--ink-2)">
        {L.camera === "camera" ? "eye" : "العين"}
      </Lbl>
      <Lbl x={480} y={142} size={12} weight={700} fill={GREEN}>
        {L.power}
      </Lbl>
      <Lbl x={770} y={142} size={12} weight={700} fill="var(--danger)">
        {L.blindness}
      </Lbl>

      {rows.map((r, i) => (
        <motion.g key={r.eye} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.28, ...EASE }}>
          <rect x={100} y={r.y - 34} width={760} height={80} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          {/* eye name chip */}
          <Chip x={220} y={r.y + 6} label={r.eye} color={r.c} fontSize={11.5} h={26} w={130} />
          {/* power column */}
          <path d={`M 340 ${r.y + 6} l 14 -7 l 0 14 Z`} fill={GREEN} />
          <text x={368} y={r.y + 7} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill="var(--ink-2)">
            {r.power}
          </text>
          {/* blindness column */}
          <path d={`M 620 ${r.y + 6} l 14 -7 l 0 14 Z`} fill="var(--danger)" transform={`rotate(180 627 ${r.y + 6})`} />
          <text x={648} y={r.y + 7} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill="var(--ink-2)">
            {r.blind}
          </text>
        </motion.g>
      ))}

      {/* the verdict */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <Lbl x={480} y={496} size={12.5} fill="var(--ink-2)">
          {L.s2Hint}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: every measurement's poison ---------- */

function StepNoise({ labels: L }: { labels: RbPerceptionLabels }) {
  /* the true wall: vertical line at x=430 */
  const WX = 430;
  const pts1 = Array.from({ length: 18 }).map((_, i) => {
    const [jx, jy] = jitter(i, 3);
    return { x: WX - 44 + jx, y: 190 + i * 15 + jy * 0.5 };
  });
  const pts2 = Array.from({ length: 18 }).map((_, i) => {
    const [jx, jy] = jitter(i, 7);
    return { x: WX + 44 + jx, y: 190 + i * 15 + jy * 0.5 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the true wall */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <line x1={WX} y1={170} x2={WX} y2={460} stroke="var(--ink-2)" strokeWidth={3} />
        <Lbl x={WX} y={156} size={11} fill="var(--ink-2)">
          {L.sameWall}
        </Lbl>
      </motion.g>

      {/* measurement 1 */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        {pts1.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={CYAN} opacity={0.85} />
        ))}
        <Chip x={280} y={200} label={L.firstMeasure} color={CYAN} fontSize={10.5} h={24} w={140} />
        <line x1={344} y1={214} x2={372} y2={236} stroke={CYAN} strokeWidth={1.2} strokeDasharray="3 3" />
      </motion.g>

      {/* measurement 2 */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.85, ...EASE }}>
        {pts2.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={PINK} opacity={0.85} />
        ))}
        <Chip x={590} y={200} label={L.secondMeasure} color={PINK} fontSize={10.5} h={24} w={140} />
        <line x1={526} y1={214} x2={498} y2={236} stroke={PINK} strokeWidth={1.2} strokeDasharray="3 3" />
      </motion.g>

      {/* the dancing difference */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 1.15, duration: 0.5 }}>
        {pts1.slice(0, 9).map((p, i) => (
          <line key={i} x1={p.x} y1={p.y} x2={pts2[i].x} y2={pts2[i].y} stroke={AMBER} strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
        ))}
      </motion.g>

      <Note x={640} y={330} w={240} title={L.noise} lines={[L.s3Hint]} color={AMBER} />
    </motion.g>
  );
}

/* ---------- Step 4: fusion ---------- */

function StepFusion({ labels: L }: { labels: RbPerceptionLabels }) {
  /* fused wall: points converge, uncertainty halo shrinks around the true wall */
  const WX = 480;
  const before = Array.from({ length: 20 }).map((_, i) => {
    const [jx, jy] = jitter(i, 11);
    return { x: WX - 70 + (i % 5) * 12 + jx * 1.4, y: 210 + Math.floor(i / 5) * 52 + jy * 0.6 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the Kalman funnel: inputs merging */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
        {[CYAN, PINK, VIOLET].map((c, i) => (
          <g key={c}>
            <circle cx={200 + i * 30} cy={200 + i * 96} r={13} fill="var(--card)" stroke={c} strokeWidth={2} />
            <path d={`M ${213 + i * 30} ${200 + i * 96} C ${320} ${210 + i * 70} ${380} ${280} ${440} ${300}`} fill="none" stroke={c} strokeWidth={1.8} strokeDasharray="5 5" opacity={0.7} />
          </g>
        ))}
        {/* the Kalman box */}
        <rect x={440} y={270} width={130} height={60} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <text x={505} y={302} className="svg-lbl" fontSize={12.5} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
          {L.kalman}
        </text>
      </motion.g>

      {/* scattered pre-fusion points (left of the wall) */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        {before.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={i % 3 === 0 ? PINK : i % 3 === 1 ? CYAN : VIOLET} opacity={0.7} />
        ))}
        <Lbl x={280} y={180} size={10.5} fill="var(--ink-2)">
          {L.rawCloud}
        </Lbl>
      </motion.g>

      {/* the fused wall — tight colored points on the line */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.05, ...EASE }}>
        <line x1={WX} y1={180} x2={WX} y2={450} stroke="var(--ink-2)" strokeWidth={3} />
        {Array.from({ length: 16 }).map((_, i) => {
          const [jx] = jitter(i, 13);
          return <circle key={i} cx={WX + jx * 0.35} cy={195 + i * 16} r={3.4} fill={i % 2 ? GREEN : CYAN} />;
        })}
        {/* the shrinking uncertainty halo */}
        <rect x={WX - 18} y={180} width={36} height={270} rx={18} fill={GREEN} opacity={0.1} />
        <Chip x={WX} y={480} label={L.fusedEstimate} color={GREEN} fontSize={11} h={26} w={170} />
      </motion.g>

      {/* uncertainty gauge */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <rect x={660} y={200} width={200} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={760} y={228} size={11.5} fill="var(--ink-2)">
          {L.uncertainty}
        </Lbl>
        <rect x={690} y={244} width={140} height={14} rx={7} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <motion.rect initial={{ width: 132 }} animate={{ width: 28 }} transition={{ delay: 1.5, duration: 1.1, ease: "easeOut" }} x={692} y={246} height={10} rx={5} fill={GREEN} />
        <Lbl x={760} y={296} size={10.5} fill={GREEN}>
          {L.kalman}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: from points to landmarks ---------- */

function StepLandmarks({ labels: L }: { labels: RbPerceptionLabels }) {
  /* a room outline: two walls + corner + door gap */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* left: the raw cloud room */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={120} y={160} width={340} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={290} y={184} size={11} fill="var(--ink-2)">
          {L.rawCloud}
        </Lbl>
        {/* scattered points forming walls + corner + door */}
        {Array.from({ length: 90 }).map((_, i) => {
          const [jx, jy] = jitter(i, 17);
          if (i < 26) return { x: 160 + i * 9 + jx * 0.3, y: 230 + jy * 0.3 }; /* top wall */
          if (i < 52) return { x: 160 + (i - 26) * 9 + jx * 0.3, y: 420 + jy * 0.3 }; /* bottom wall */
          if (i < 66) return { x: 160 + jx * 0.3, y: 230 + (i - 52) * 12 + jy * 0.3 }; /* left wall */
          return { x: 424 + jx * 0.3, y: 230 + Math.min((i - 66) * 8, 180) + jy * 0.3 }; /* right wall w/ door gap */
        }).map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={1.7} fill={CYAN} opacity={0.8} />
        ))}
        {/* door gap in right wall (points missing) */}
        <rect x={418} y={296} width={14} height={58} fill="var(--card)" />
      </motion.g>

      {/* the extraction arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
        <path d="M 470 315 L 510 315" stroke={ACC} strokeWidth={2.4} />
        <path d="M 522 315 L 508 308 L 508 322 Z" fill={ACC} />
        <Lbl x={496} y={298} size={10} fill={AMBER}>
          {L.features}
        </Lbl>
      </motion.g>

      {/* right: the feature map */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <rect x={530} y={160} width={330} height={310} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        {/* golden features */}
        <line x1={570} y1={230} x2={790} y2={230} stroke={AMBER} strokeWidth={3} />
        <Chip x={680} y={252} label={L.wallLine} color={AMBER} fontSize={10} h={22} w={110} />
        <line x1={570} y1={230} x2={570} y2={420} stroke={AMBER} strokeWidth={3} />
        <circle cx={570} cy={230} r={7} fill="none" stroke={AMBER} strokeWidth={2.4} />
        <Chip x={618} y={330} label={L.corner} color={AMBER} fontSize={10} h={22} w={95} />
        {/* the door edge */}
        <line x1={820} y1={296} x2={820} y2={354} stroke={AMBER} strokeWidth={3} />
        <line x1={806} y1={296} x2={834} y2={296} stroke={AMBER} strokeWidth={2} />
        <line x1={806} y1={354} x2={834} y2={354} stroke={AMBER} strokeWidth={2} />
        <Chip x={770} y={382} label={L.doorEdge} color={AMBER} fontSize={10} h={22} w={110} />
        <Lbl x={695} y={446} size={11.5} fill="var(--ink-2)">
          {L.compactWorld}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
