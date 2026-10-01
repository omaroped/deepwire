"use client";

/* ============================================================
   M53 — rb-perception guided scene (960×540) · P01-AG04 rewrite
   1. five eyes on one world — camera / lidar / sonar / encoders
      / IMU panels, each rendering the same scene its own way,
      sight lines dropping to the one world beneath
   2. each eye's power and blindness — the FULL five-eye table
      (was 3 of 5), Check/Cross verdict marks, one closing line
   3. every measurement's poison — the same wall measured twice;
      two point clouds almost coincide, the difference dances;
      the noise note carries its own line (hint no longer repeated)
   4. fusion — Kalman blend: three testimonies → filter → one
      estimate; the uncertainty halo NOW actually shrinks
      (motion-tweened with the gauge bar, same clock), and the
      fused wall moved out of the funnel's corridor (was: the
      point line pierced the Kalman box label)
   5. from points to landmarks — golden features extracted from
      the cloud: wall line, room corner, door edge (the door gap
      is authored, not painted over)

   Layout laws: all text ≥14px from the label tree only; colors
   via CSS variables; geometry LTR; framer one-shot tweens that
   hold their end state (audit-freezable, no SMIL).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Device, Check, Cross } from "../shared";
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

export function RbPerceptionScene({ step, labels }: GuidedSceneProps<RbPerceptionLabels>) {
  const L = labels;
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

const PANEL_Y = 150;
const PANEL_W = 160;
const PANEL_H = 150;
/* symmetric row: 5 × 160 + 4 × 18 gutters, 44px side margins */
const PANEL_XS = [44, 222, 400, 578, 756];

function SensorPanel({ x, label, color, children }: { x: number; label: string; color: string; children: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={PANEL_Y} width={PANEL_W} height={PANEL_H} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
      <Lbl x={x + PANEL_W / 2} y={PANEL_Y + 132} size={14} weight={700} anchor="middle" fill={color}>
        {label}
      </Lbl>
    </g>
  );
}

/* faint sight line: the eye samples the one world beneath */
function Sight({ x1, y1, x2, y2, color, delay }: { x1: number; y1: number; x2: number; y2: number; color: string; delay: number }) {
  return (
    <motion.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={1.2}
      strokeDasharray="3 4"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.45 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
    />
  );
}

function StepFiveEyes({ labels: L }: { labels: RbPerceptionLabels }) {
  const [px0, px1, px2, px3, px4] = PANEL_XS;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* camera panel: the colorful scene */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <SensorPanel x={px0} label={L.camera} color={PINK}>
          <rect x={px0 + 16} y={PANEL_Y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <rect x={px0 + 28} y={PANEL_Y + 66} width={34} height={34} rx={3} fill={PINK} opacity={0.55} />
          <circle cx={px0 + 100} cy={PANEL_Y + 42} r={15} fill={AMBER} opacity={0.6} className="dw-glow-amber" />
          <rect x={px0 + 76} y={PANEL_Y + 70} width={52} height={30} rx={3} fill={GREEN} opacity={0.5} />
        </SensorPanel>
      </motion.g>

      {/* lidar panel: the point cloud */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34, ...EASE }}>
        <SensorPanel x={px1} label={L.lidar} color={GREEN}>
          <rect x={px1 + 16} y={PANEL_Y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          {Array.from({ length: 26 }).map((_, i) => {
            const [jx, jy] = jitter(i, 1);
            const row = Math.floor(i / 13);
            return <circle key={i} cx={px1 + 30 + (i % 13) * 9 + jx * 0.4} cy={PANEL_Y + (row === 0 ? 40 : 84) + jy * 0.3} r={1.6} fill={GREEN} />;
          })}
          <circle cx={px1 + 80} cy={PANEL_Y + 62} r={4} fill="none" stroke={GREEN} strokeWidth={1.2} className="dw-glow-green" />
          <line x1={px1 + 80} y1={PANEL_Y + 62} x2={px1 + 96} y2={PANEL_Y + 48} stroke={GREEN} strokeWidth={1} />
        </SensorPanel>
      </motion.g>

      {/* sonar panel: arc echoes widening from the emitter */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48, ...EASE }}>
        <SensorPanel x={px2} label={L.sonar} color={CYAN}>
          <rect x={px2 + 16} y={PANEL_Y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <g fill="none" stroke={CYAN} strokeWidth={1.4}>
            <path d={`M ${px2 + 44} ${PANEL_Y + 96} A 14 14 0 0 1 ${px2 + 44} ${PANEL_Y + 68}`} opacity={0.35} />
            <path d={`M ${px2 + 44} ${PANEL_Y + 96} A 26 26 0 0 1 ${px2 + 44} ${PANEL_Y + 44}`} opacity={0.6} />
            <path d={`M ${px2 + 44} ${PANEL_Y + 96} A 38 38 0 0 1 ${px2 + 44} ${PANEL_Y + 20}`} />
          </g>
          <circle cx={px2 + 44} cy={PANEL_Y + 96} r={4} fill={CYAN} className="dw-glow-net" />
          {/* the echo the middle arc came back from */}
          <circle cx={px2 + 70} cy={PANEL_Y + 70} r={2.6} fill={CYAN} opacity={0.8} />
        </SensorPanel>
      </motion.g>

      {/* encoders panel: ticked wheel + rotation arrow */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62, ...EASE }}>
        <SensorPanel x={px3} label={L.encoders} color={AMBER}>
          <rect x={px3 + 16} y={PANEL_Y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <circle cx={px3 + 80} cy={PANEL_Y + 62} r={28} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} className="dw-glow-amber" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <line key={i} x1={px3 + 80 + Math.cos(a) * 20} y1={PANEL_Y + 62 + Math.sin(a) * 20} x2={px3 + 80 + Math.cos(a) * 27} y2={PANEL_Y + 62 + Math.sin(a) * 27} stroke={AMBER} strokeWidth={1.6} />;
          })}
          {/* one curved rotation arrow hugging the wheel (was a stray diagonal) */}
          <path d={`M ${px3 + 101.9} ${PANEL_Y + 35.9} A 34 34 0 1 1 ${px3 + 97} ${PANEL_Y + 91.4}`} fill="none" stroke={AMBER} strokeWidth={1.4} opacity={0.85} />
          <path d={`M ${px3 + 103.97} ${PANEL_Y + 90.79} L ${px3 + 97} ${PANEL_Y + 91.4} L ${px3 + 101.02} ${PANEL_Y + 85.67}`} fill="none" stroke={AMBER} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </SensorPanel>
      </motion.g>

      {/* IMU panel: accel/gyro curves */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.76, ...EASE }}>
        <SensorPanel x={px4} label={L.imu} color={VIOLET}>
          <rect x={px4 + 16} y={PANEL_Y + 16} width={128} height={94} rx={6} fill="var(--panel)" />
          <path d={`M ${px4 + 24} ${PANEL_Y + 60} C ${px4 + 44} ${PANEL_Y + 34} ${px4 + 60} ${PANEL_Y + 84} ${px4 + 80} ${PANEL_Y + 56} C ${px4 + 100} ${PANEL_Y + 30} ${px4 + 116} ${PANEL_Y + 74} ${px4 + 136} ${PANEL_Y + 50}`} fill="none" stroke={VIOLET} strokeWidth={1.8} />
          <path d={`M ${px4 + 24} ${PANEL_Y + 78} C ${px4 + 48} ${PANEL_Y + 70} ${px4 + 72} ${PANEL_Y + 92} ${px4 + 96} ${PANEL_Y + 76} C ${px4 + 112} ${PANEL_Y + 66} ${px4 + 124} ${PANEL_Y + 84} ${px4 + 136} ${PANEL_Y + 78}`} fill="none" stroke={CYAN} strokeWidth={1.4} opacity={0.7} />
        </SensorPanel>
      </motion.g>

      {/* the one world beneath: wall, robot, crate on one ground line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 0.5 }}>
        <line x1={140} y1={452} x2={820} y2={452} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={140} y1={446} x2={140} y2={458} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={820} y1={446} x2={820} y2={458} stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={300} y={414} width={54} height={38} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <Device x={480} y={436} kind="robot" color={ACC} scale={1.15} keyGlyph />
        <rect x={610} y={430} width={44} height={22} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <Lbl x={480} y={500} size={14} fill="var(--ink-2)">
          {L.oneWorld}
        </Lbl>
      </motion.g>

      {/* sight lines: two eyes read the wall, three read the robot's own motion */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.3 }}>
        <Sight x1={px0 + 80} y1={PANEL_Y + PANEL_H + 6} x2={318} y2={412} color={PINK} delay={1.2} />
        <Sight x1={px1 + 80} y1={PANEL_Y + PANEL_H + 6} x2={330} y2={410} color={GREEN} delay={1.28} />
        <Sight x1={px2 + 80} y1={PANEL_Y + PANEL_H + 6} x2={348} y2={414} color={CYAN} delay={1.36} />
        <Sight x1={px3 + 80} y1={PANEL_Y + PANEL_H + 6} x2={500} y2={428} color={AMBER} delay={1.44} />
        <Sight x1={px4 + 80} y1={PANEL_Y + PANEL_H + 6} x2={632} y2={428} color={VIOLET} delay={1.52} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: each eye's power and blindness (all five) ---------- */

const ROW_Y = [178, 240, 302, 364, 426];

function StepBlindness({ labels: L }: { labels: RbPerceptionLabels }) {
  const rows = [
    { y: ROW_Y[0], eye: L.camera, c: PINK, power: L.camPower, blind: L.camBlind },
    { y: ROW_Y[1], eye: L.lidar, c: GREEN, power: L.lidarPower, blind: L.lidarBlind },
    { y: ROW_Y[2], eye: L.sonar, c: CYAN, power: L.sonarPower, blind: L.sonarBlind },
    { y: ROW_Y[3], eye: L.encoders, c: AMBER, power: L.encPower, blind: L.encBlind },
    { y: ROW_Y[4], eye: L.imu, c: VIOLET, power: L.imuPower, blind: L.imuBlind },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* column headers over the actual columns */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.4 }}>
        <Lbl x={200} y={140} size={14} weight={700} fill="var(--ink-2)">
          {L.eyeCol}
        </Lbl>
        <Lbl x={470} y={140} size={14} weight={700} fill={GREEN}>
          {L.power}
        </Lbl>
        <Lbl x={755} y={140} size={14} weight={700} fill="var(--danger)">
          {L.blindness}
        </Lbl>
      </motion.g>

      {rows.map((r, i) => (
        <motion.g key={r.eye} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.15, ...EASE }}>
          <rect x={110} y={r.y - 26} width={740} height={52} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Chip x={200} y={r.y} label={r.eye} color={r.c} fontSize={14} h={28} />
          <Check x={312} y={r.y} size={16} color={GREEN} />
          <Lbl x={470} y={r.y + 1} size={14} anchor="middle" fill="var(--ink-2)">
            {r.power}
          </Lbl>
          <Cross x={622} y={r.y} size={16} color="var(--danger)" />
          <Lbl x={755} y={r.y + 1} size={14} anchor="middle" fill="var(--ink-2)">
            {r.blind}
          </Lbl>
        </motion.g>
      ))}

      {/* the verdict — its own line, not a repeat of the hint */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <Lbl x={480} y={486} size={14} weight={700} fill={ACC}>
          {L.s2Verdict}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: every measurement's poison ---------- */

function StepNoise({ labels: L }: { labels: RbPerceptionLabels }) {
  /* the true wall: vertical line at x=430 */
  const WX = 430;
  const pts1 = Array.from({ length: 16 }).map((_, i) => {
    const [jx, jy] = jitter(i, 3);
    return { x: WX - 44 + jx, y: 195 + i * 16 + jy * 0.5 };
  });
  const pts2 = Array.from({ length: 16 }).map((_, i) => {
    const [jx, jy] = jitter(i, 7);
    return { x: WX + 44 + jx, y: 195 + i * 16 + jy * 0.5 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the true wall */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <line x1={WX} y1={170} x2={WX} y2={460} stroke="var(--ink-2)" strokeWidth={3} />
        <Lbl x={WX} y={154} size={14} fill="var(--ink-2)">
          {L.sameWall}
        </Lbl>
      </motion.g>

      {/* measurement 1 */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        {pts1.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={CYAN} opacity={0.85} />
        ))}
        <Chip x={240} y={196} label={L.firstMeasure} color={CYAN} fontSize={14} h={28} />
        <line x1={302} y1={206} x2={368} y2={228} stroke={CYAN} strokeWidth={1.2} strokeDasharray="3 3" />
      </motion.g>

      {/* measurement 2 */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, ...EASE }}>
        {pts2.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={PINK} opacity={0.85} />
        ))}
        <Chip x={620} y={196} label={L.secondMeasure} color={PINK} fontSize={14} h={28} />
        <line x1={558} y1={206} x2={492} y2={228} stroke={PINK} strokeWidth={1.2} strokeDasharray="3 3" />
      </motion.g>

      {/* the dancing difference */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 1.1, duration: 0.5 }}>
        {pts1.slice(0, 10).map((p, i) => (
          <line key={i} x1={p.x} y1={p.y} x2={pts2[i].x} y2={pts2[i].y} stroke={AMBER} strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
        ))}
      </motion.g>

      {/* the teaching note — its own line (the hint stays at the top) */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, ...EASE }}>
        <Note x={620} y={296} w={270} title={L.noise} lines={[L.noiseNote]} color={AMBER} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: fusion — funnel → filter → one wall ---------- */

function StepFusion({ labels: L }: { labels: RbPerceptionLabels }) {
  /* fused wall: clear of the funnel corridor; halo + gauge shrink
     on the SAME tween clock (delay 1.35 / 1.55, 1.2s ease-out) */
  const WX = 580;
  const before = Array.from({ length: 12 }).map((_, i) => {
    const [jx, jy] = jitter(i, 11);
    return { x: 300 + (i % 6) * 28 + jx * 1.4, y: 392 + Math.floor(i / 6) * 40 + jy * 0.6 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the Kalman funnel: three testimonies merging */}
      {[CYAN, PINK, VIOLET].map((c, i) => (
        <motion.g key={c} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 + i * 0.18, duration: 0.45 }}>
          <circle cx={140} cy={190 + i * 110} r={15} fill="var(--card)" stroke={c} strokeWidth={2} />
          <motion.path
            d={i === 1 ? `M 158 300 L 281 300` : `M 158 ${190 + i * 110} C 230 ${190 + i * 110} 240 300 281 300`}
            fill="none"
            stroke={c}
            strokeWidth={1.8}
            strokeDasharray="5 5"
            opacity={0.7}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.35 + i * 0.18, duration: 0.55, ease: "easeOut" }}
          />
        </motion.g>
      ))}

      {/* the Kalman box */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.85, ...EASE }} style={{ transformOrigin: "348px 300px" }}>
        <rect x={283} y={270} width={130} height={60} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} className="dw-elev" />
        <Lbl x={348} y={300} size={14.5} weight={800} anchor="middle" fill={GREEN}>
          {L.kalman}
        </Lbl>
      </motion.g>

      {/* the fused estimate flows out of the filter */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.4 }}>
        <line x1={413} y1={300} x2={522} y2={300} stroke={GREEN} strokeWidth={2} strokeDasharray="6 5" />
        <path d="M 522 293 L 536 300 L 522 307 Z" fill={GREEN} />
      </motion.g>

      {/* the raw cloud waiting beneath the filter */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, ...EASE }}>
        <Lbl x={372} y={372} size={14} fill="var(--ink-2)">
          {L.rawCloud}
        </Lbl>
        {before.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill={i % 3 === 0 ? PINK : i % 3 === 1 ? CYAN : VIOLET} opacity={0.7} />
        ))}
      </motion.g>

      {/* the fused wall — tight colored points on the line */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.15, ...EASE }}>
        <line x1={WX} y1={180} x2={WX} y2={460} stroke="var(--ink-2)" strokeWidth={3} />
        {Array.from({ length: 16 }).map((_, i) => {
          const [jx] = jitter(i, 13);
          return <circle key={i} cx={WX + jx * 0.35} cy={192 + i * 16} r={3.2} fill={i % 2 ? GREEN : CYAN} />;
        })}
        {/* the shrinking uncertainty halo — x and width tweened together
            so the ring stays centered on the estimate (580) */}
        <motion.rect
          y={180}
          height={280}
          rx={17}
          fill={GREEN}
          opacity={0.12}
          initial={{ x: WX - 55, width: 110 }}
          animate={{ x: WX - 17, width: 34 }}
          transition={{ delay: 1.35, duration: 1.2, ease: "easeOut" }}
        />
        <Chip x={WX} y={490} label={L.fusedEstimate} color={GREEN} fontSize={14} h={28} />
      </motion.g>

      {/* uncertainty gauge */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <rect x={690} y={180} width={190} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={785} y={214} size={14} fill="var(--ink-2)">
          {L.uncertainty}
        </Lbl>
        <rect x={712} y={234} width={146} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <motion.rect x={714} y={236} height={12} rx={6} fill={GREEN} initial={{ width: 142 }} animate={{ width: 30 }} transition={{ delay: 1.55, duration: 1.2, ease: "easeOut" }} />
        <Lbl x={785} y={288} size={14} weight={600} fill={GREEN}>
          {L.tighter}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: from points to landmarks ---------- */

function StepLandmarks({ labels: L }: { labels: RbPerceptionLabels }) {
  /* a room outline: two walls + corner + door gap (authored —
     the door ys are skipped, not painted over) */
  const DOOR_TOP = 298;
  const DOOR_BOT = 354;
  const roomPts = Array.from({ length: 90 }).map((_, i): { x: number; y: number } | null => {
    const [jx, jy] = jitter(i, 17);
    if (i < 26) return { x: 160 + i * 9 + jx * 0.3, y: 232 + jy * 0.3 }; /* top wall */
    if (i < 52) return { x: 160 + (i - 26) * 9 + jx * 0.3, y: 424 + jy * 0.3 }; /* bottom wall */
    if (i < 66) return { x: 160 + jx * 0.3, y: 232 + (i - 52) * 12 + jy * 0.3 }; /* left wall */
    const y = 232 + (i - 66) * 8; /* right wall, door gap skipped */
    if (y > DOOR_TOP && y < DOOR_BOT) return null;
    return { x: 424 + jx * 0.3, y: Math.min(y, 412) + jy * 0.3 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* left: the raw cloud room */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={110} y={160} width={340} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={280} y={188} size={14} fill="var(--ink-2)">
          {L.rawCloud}
        </Lbl>
        {roomPts.map((p, i) =>
          p ? <circle key={i} cx={p.x} cy={p.y} r={1.9} fill={CYAN} opacity={0.8} /> : null
        )}
      </motion.g>

      {/* the extraction arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
        <path d="M 462 315 L 520 315" stroke={ACC} strokeWidth={2.4} />
        <path d="M 532 315 L 518 308 L 518 322 Z" fill={ACC} />
        <Lbl x={494} y={294} size={14} weight={700} fill={AMBER}>
          {L.features}
        </Lbl>
      </motion.g>

      {/* right: the feature map */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <rect x={530} y={160} width={330} height={310} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        {/* golden features */}
        <line x1={570} y1={230} x2={790} y2={230} stroke={AMBER} strokeWidth={3} />
        <line x1={570} y1={230} x2={570} y2={420} stroke={AMBER} strokeWidth={3} />
        <circle cx={570} cy={230} r={7} fill="none" stroke={AMBER} strokeWidth={2.4} />
        <Chip x={688} y={260} label={L.wallLine} color={AMBER} fontSize={14} h={26} />
        <line x1={578} y1={238} x2={620} y2={288} stroke={AMBER} strokeWidth={1.2} strokeDasharray="3 3" />
        <Chip x={664} y={300} label={L.corner} color={AMBER} fontSize={14} h={26} />
        {/* the door edge */}
        <line x1={820} y1={300} x2={820} y2={356} stroke={AMBER} strokeWidth={3} />
        <line x1={806} y1={300} x2={834} y2={300} stroke={AMBER} strokeWidth={2} />
        <line x1={806} y1={356} x2={834} y2={356} stroke={AMBER} strokeWidth={2} />
        <line x1={820} y1={364} x2={788} y2={382} stroke={AMBER} strokeWidth={1.2} strokeDasharray="3 3" />
        <Chip x={760} y={392} label={L.doorEdge} color={AMBER} fontSize={14} h={26} />
        <Lbl x={695} y={446} size={14} fill="var(--ink-2)">
          {L.compactWorld}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
