"use client";

/* ============================================================
   M59 — rb-scaling guided scene (960×540)
   1. one robot: everything works — 1 robot, 2 nodes, few msgs
   2. then came the thousand — robot count climbs; message count
      grows QUADRATICALLY (exact N(N−1) numbers on the meter)
   3. bottleneck one: discovery — hello-call storm fills the sky
   4. bottleneck two: bandwidth — raw clouds vs compressed
   5. bottleneck three: the coordinator — the queue grows
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbScalingLabels } from "./rb-scaling-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* quantized deterministic robot positions in a grid */
function gridDots(cols: number, rows: number, x0: number, y0: number, step: number) {
  const out: Array<{ x: number; y: number }> = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push({ x: x0 + c * step, y: y0 + r * step });
  return out;
}

export function RbScalingScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbScalingLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-14 · SCALING" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepOne labels={L} /> : null}
      {step === 1 ? <StepThousand labels={L} /> : null}
      {step === 2 ? <StepDiscovery labels={L} /> : null}
      {step === 3 ? <StepBandwidth labels={L} /> : null}
      {step === 4 ? <StepCoordinator labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: one robot, everything works ---------- */

function StepOne({ labels: L }: { labels: RbScalingLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the serene setup */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={170} width={680} height={290} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        {/* the robot */}
        <g>
          <rect x={366} y={280} width={48} height={32} rx={9} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
          <circle cx={381} cy={316} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
          <circle cx={399} cy={316} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
          <circle cx={378} cy={294} r={2.6} fill={CYAN} />
          <circle cx={402} cy={294} r={2.6} fill={CYAN} />
        </g>
        {/* two nodes on the computer */}
        <rect x={540} y={262} width={190} height={86} rx={12} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <rect x={560} y={278} width={70} height={52} rx={8} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <text x={595} y={306} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
          node A
        </text>
        <rect x={644} y={278} width={70} height={52} rx={8} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
        <text x={679} y={306} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          node B
        </text>
        {/* calm message dots */}
        <circle r={4} fill={GREEN}>
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M 420 300 C 480 300 510 292 556 296" />
        </circle>
        <circle r={4} fill={GREEN}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M 560 318 C 500 322 470 316 420 308" />
        </circle>
        <Chip x={250} y={200} label={L.oneRobotChip} color={GREEN} fontSize={11.5} h={26} w={110} />
        <Lbl x={635} y={252} size={10.5} fill="var(--ink-2)">
          {L.twoNodes}
        </Lbl>
        <Lbl x={480} y={414} size={12} fill={GREEN}>
          {L.calmTraffic}
        </Lbl>
      </motion.g>

      <Lbl x={480} y={498} size={12} fill="var(--ink-2)">
        msgs/sec: 12
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: then came the thousand ---------- */

function StepThousand({ labels: L }: { labels: RbScalingLabels }) {
  /* the meter: robots vs messages — quadratic exact values */
  const stages = [
    { n: 10, msgs: 90 },
    { n: 50, msgs: 2450 },
    { n: 200, msgs: 39800 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the swarm grid growing */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={120} y={160} width={430} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {gridDots(12, 7, 160, 196, 30).map((d, i) => (
          <motion.circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={5}
            fill={i < 84 ? ACC : "var(--ink-3)"}
            initial={{ opacity: 0 }}
            animate={{ opacity: i < 84 ? 0.9 : 0.35 }}
            transition={{ delay: 0.4 + (i / 84) * 1.4, duration: 0.18 }}
          />
        ))}
        <Chip x={240} y={428} label={`${L.robotsCount}: 84`} color={ACC} fontSize={10.5} h={24} w={130} />
      </motion.g>

      {/* the quadratic meter */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={580} y={160} width={290} height={300} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <Lbl x={725} y={188} size={11.5} fill="var(--ink-2)">
          {L.messagesCount}
        </Lbl>
        {stages.map((s, i) => (
          <motion.g key={s.n} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.35, ...EASE }}>
            <Lbl x={628} y={228 + i * 76} size={11} fill="var(--ink-2)" anchor="start">
              N={s.n}
            </Lbl>
            <rect x={628} y={240 + i * 76} width={200} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
            <motion.rect
              x={630}
              y={242}
              height={12}
              rx={6}
              fill={i === 2 ? DANGER : AMBER}
              initial={{ width: 0 }}
              animate={{ width: [18, 52, 128][i] }}
              transition={{ delay: 1.2 + i * 0.35, duration: 0.8, ease: "easeOut" }}
            />
            <Lbl x={838} y={248 + i * 76} size={11} weight={700} fill={i === 2 ? DANGER : AMBER} anchor="end">
              {s.msgs.toLocaleString("en-US")}
            </Lbl>
          </motion.g>
        ))}
        <Lbl x={725} y={436} size={11} fill={DANGER}>
          {L.quadraticGrowth} · N(N−1)
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: bottleneck one — discovery ---------- */

function StepDiscovery({ labels: L }: { labels: RbScalingLabels }) {
  /* every dot scatters hello rays — the storm */
  const dots = gridDots(8, 5, 200, 200, 64);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={160} width={700} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the hello rays — outward bursts from each robot (static rays, staggered reveal) */}
        {dots.map((d, i) =>
          [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
            const a = (k * Math.PI) / 4 + (i % 3) * 0.22;
            return (
              <motion.line
                key={`${i}-${k}`}
                x1={d.x + Math.cos(a) * 10}
                y1={d.y + Math.sin(a) * 10}
                x2={d.x + Math.cos(a) * 44}
                y2={d.y + Math.sin(a) * 44}
                stroke={AMBER}
                strokeWidth={1}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0.12] }}
                transition={{ delay: 0.5 + (i % 8) * 0.09, duration: 1.1, times: [0, 0.4, 1] }}
              />
            );
          })
        )}
        {/* the robots */}
        {dots.map((d, i) => (
          <circle key={`r${i}`} cx={d.x} cy={d.y} r={6} fill={ACC} />
        ))}
        <Chip x={480} y={196} label={L.discoveryStorm} color={AMBER} fontSize={11} h={26} w={170} />
        <Lbl x={480} y={440} size={11.5} fill="var(--ink-2)">
          {L.helloCalls} · 84 × 83
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: bottleneck two — bandwidth ---------- */

function StepBandwidth({ labels: L }: { labels: RbScalingLabels }) {
  /* fat raw columns vs slim compressed ones through a pipe */
  const cols = [
    { x: 200, w: 56, raw: true },
    { x: 300, w: 56, raw: true },
    { x: 400, w: 56, raw: true },
    { x: 560, w: 14, raw: false },
    { x: 620, w: 14, raw: false },
    { x: 680, w: 14, raw: false },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* raw clouds (left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={170} width={330} height={290} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <Lbl x={295} y={196} size={11.5} fill={DANGER}>
          {L.rawClouds}
        </Lbl>
        {cols.slice(0, 3).map((c, i) => (
          <motion.g key={c.x} initial={{ opacity: 0, scaleY: 0.5 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ delay: 0.5 + i * 0.2, ...EASE }} style={{ transformOrigin: `${c.x}px 420px` }}>
            <rect x={c.x - c.w / 2} y={420 - (150 + i * 30)} width={c.w} height={150 + i * 30} rx={6} fill={DANGER} opacity={0.18} stroke={DANGER} strokeWidth={1.6} />
            <text x={c.x} y={436} className="svg-lbl" fontSize={9.5} textAnchor="middle" fill="var(--ink-2)">
              {`${(1.2 + i * 0.4).toFixed(1)} MB`}
            </text>
          </motion.g>
        ))}
        <line x1={150} y1={420} x2={440} y2={420} stroke="var(--ink-3)" strokeWidth={2} />
      </motion.g>

      {/* the pipe (middle) — choking */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
        <path d="M 460 330 L 520 330" stroke="var(--ink-3)" strokeWidth={22} strokeLinecap="round" opacity={0.25} />
        <path d="M 460 330 L 520 330" stroke={DANGER} strokeWidth={4} strokeLinecap="round" strokeDasharray="3 12" />
        <Lbl x={490} y={372} size={10.5} fill={DANGER}>
          {L.bandwidthChoke}
        </Lbl>
      </motion.g>

      {/* compressed (right) */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <rect x={540} y={170} width={330} height={290} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={705} y={196} size={11.5} fill={GREEN}>
          {L.compressed}
        </Lbl>
        {cols.slice(3).map((c, i) => (
          <motion.g key={c.x} initial={{ opacity: 0, scaleY: 0.5 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ delay: 1.3 + i * 0.2, ...EASE }} style={{ transformOrigin: `${c.x}px 420px` }}>
            <rect x={c.x - c.w / 2} y={420 - (44 + i * 10)} width={c.w} height={44 + i * 10} rx={5} fill={GREEN} opacity={0.25} stroke={GREEN} strokeWidth={1.6} />
            <text x={c.x} y={436} className="svg-lbl" fontSize={9.5} textAnchor="middle" fill="var(--ink-2)">
              {`${28 + i * 8} KB`}
            </text>
          </motion.g>
        ))}
        <line x1={560} y1={420} x2={850} y2={420} stroke="var(--ink-3)" strokeWidth={2} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: bottleneck three — the coordinator ---------- */

function StepCoordinator({ labels: L }: { labels: RbScalingLabels }) {
  const bots = gridDots(7, 2, 200, 230, 90);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the coordinator in the center */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "480px 330px" }}>
        <rect x={410} y={296} width={140} height={68} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2.4} />
        <g stroke={VIOLET} strokeWidth={1.8} fill="none">
          <circle cx={452} cy={330} r={16} />
          <line x1={452} y1={330} x2={452} y2={318} />
          <line x1={452} y1={330} x2={462} y2={336} />
        </g>
        <Lbl x={512} y={324} size={11} weight={700} fill={VIOLET}>
          {L.coordinator}
        </Lbl>
        <Lbl x={512} y={344} size={9.5} fill="var(--ink-2)">
          1 × {L.bottleneck}
        </Lbl>
      </motion.g>

      {/* the request queue forming */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.rect
            key={i}
            x={330 - i * 34}
            y={322}
            width={26}
            height={16}
            rx={4}
            fill={i < 3 ? AMBER : DANGER}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 0.9, x: 0 }}
            transition={{ delay: 1.0 + i * 0.22, ...EASE }}
          />
        ))}
        <Lbl x={300} y={362} size={10.5} fill={DANGER}>
          {L.queueGrows}
        </Lbl>
      </motion.g>

      {/* the requesting robots */}
      {bots.map((b, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + (i % 7) * 0.08, duration: 0.4 }}>
          <circle cx={b.x} cy={b.y} r={7} fill={ACC} />
          <line x1={b.x} y1={b.y} x2={480} y2={314} stroke="var(--ink-3)" strokeWidth={0.9} opacity={0.35} />
        </motion.g>
      ))}

      {/* waiting time badges */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.5 }}>
        <Chip x={740} y={200} label={`${L.queueGrows}: 3.2s`} color={AMBER} fontSize={10.5} h={24} w={150} />
        <Chip x={740} y={236} label={`${L.queueGrows}: 9.8s`} color={DANGER} fontSize={10.5} h={24} w={150} />
      </motion.g>

      <Note x={180} y={180} w={200} title={L.bottleneck} lines={[L.s5Hint]} color={VIOLET} />
    </motion.g>
  );
}
