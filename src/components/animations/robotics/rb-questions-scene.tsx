"use client";

/* ============================================================
   M51 — rb-questions guided scene (960×540)
   The three questions of autonomy:
   1. Where am I? — robot at a junction under the building map,
      pose estimate swinging inside an uncertainty halo
   2. What is around me? — lidar pulses drawing walls, doors and
      a stray box, the map assembling pulse by pulse
   3. What should I do? — candidate path glowing: avoid the box,
      turn at the corner, arrive at the door
   4. One rope, three strands — position ↔ map → plan interlocked
      cycle with circulating arrows
   5. From Arizona to Mars — Waymo crossing + Perseverance
      roving, the same questions spinning in both
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbQuestionsLabels } from "./rb-questions-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function RbQuestionsScene({ step, stepT = 0, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbQuestionsLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-06 · THREE QUESTIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepWhere labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepAround labels={L} /> : null}
      {step === 2 ? <StepPlan labels={L} /> : null}
      {step === 3 ? <StepRope labels={L} /> : null}
      {step === 4 ? <StepMars labels={L} /> : null}
    </Scene>
  );
}

/* ---------- the building map (shared furniture) ---------- */

function RobotGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 13} y={y - 9} width={26} height={19} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <circle cx={x - 4.5} cy={y - 1} r={2.4} fill={CYAN} />
      <circle cx={x + 4.5} cy={y - 1} r={2.4} fill={CYAN} />
      <line x1={x - 8} y1={y + 10} x2={x - 8} y2={y + 16} stroke={ACC} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 8} y1={y + 10} x2={x + 8} y2={y + 16} stroke={ACC} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/* ---------- Step 1: Where am I? ---------- */

function StepWhere({ labels: L, stepT }: { labels: RbQuestionsLabels; stepT: number }) {
  /* the pose estimate swings on the player clock — deterministic */
  const swing = Math.sin(stepT * Math.PI * 4) * 26;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <Chip x={190} y={170} label={L.q1} color={CYAN} fontSize={14} h={32} w={170} />

      {/* the building map */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={330} y={140} width={540} height={280} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={600} y={162} size={11.5} fill="var(--ink-2)">
          {L.corridorMap}
        </Lbl>
        {/* corridor walls (map skeleton) */}
        <g stroke="var(--ink-3)" strokeWidth={2.4} fill="none">
          <path d="M 380 220 L 620 220 L 620 300 L 760 300" />
          <path d="M 380 340 L 540 340 L 540 260 L 460 260" />
          <path d="M 660 220 L 660 380 L 820 380" />
        </g>
        {/* doors */}
        {[430, 500, 700, 780].map((dx) => (
          <line key={dx} x1={dx} y1={214} x2={dx + 26} y2={214} stroke={GREEN} strokeWidth={3} />
        ))}
        {/* the swinging pose estimate */}
        <circle cx={600 + swing} cy={300} r={30} fill={CYAN} opacity={0.12} />
        <circle cx={600 + swing} cy={300} r={30} fill="none" stroke={CYAN} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.7} />
        <circle cx={600 + swing} cy={300} r={5.5} fill={CYAN} />
        {/* the true pose, faint */}
        <circle cx={600} cy={300} r={3} fill="var(--ink-2)" />
        <Chip x={600} y={396} label={L.estimate} color={CYAN} fontSize={10.5} h={24} w={200} />
      </motion.g>

      {/* the physical robot at the junction below */}
      <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, ...EASE }}>
        <RobotGlyph x={480} y={462} />
        <Lbl x={480} y={502} size={11} fill="var(--ink-2)">
          {L.junction}
        </Lbl>
        {/* the question mark linking robot to map */}
        <text x={330} y={470} className="svg-lbl" fontSize={30} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          ?
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: What is around me? ---------- */

function StepAround({ labels: L }: { labels: RbQuestionsLabels }) {
  /* deterministic lidar points along walls + the box */
  const wallPts: Array<[number, number]> = [];
  for (let i = 0; i <= 14; i++) wallPts.push([300 + i * 26, 210]);
  for (let i = 0; i <= 7; i++) wallPts.push([660, 214 + i * 22]);
  for (let i = 0; i <= 12; i++) wallPts.push([660 - i * 26, 370]);
  for (let i = 0; i <= 6; i++) wallPts.push([344, 370 - i * 22]);
  const boxPts: Array<[number, number]> = [];
  for (let i = 0; i < 4; i++) {
    boxPts.push([470 + i * 16, 296]);
    boxPts.push([470 + i * 16, 328]);
  }
  boxPts.push([470, 300], [470, 312], [470, 324], [518, 300], [518, 312], [518, 324]);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <Chip x={190} y={170} label={L.q2} color={GREEN} fontSize={13} h={30} w={180} />

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={280} y={150} width={460} height={290} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* walls assembling as lidar points, staggered */}
        {wallPts.map((p, i) => (
          <motion.circle
            key={`w${i}`}
            cx={p[0]}
            cy={p[1]}
            r={2.4}
            fill={GREEN}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.5 + i * 0.022, duration: 0.2 }}
          />
        ))}
        {/* the box in the middle */}
        {boxPts.map((p, i) => (
          <motion.circle
            key={`b${i}`}
            cx={p[0]}
            cy={p[1]}
            r={2.6}
            fill={AMBER}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            transition={{ delay: 0.9 + i * 0.03, duration: 0.2 }}
          />
        ))}
        {/* the robot + scan beams */}
        <RobotGlyph x={560} y={252} />
        {[0, 1, 2, 3].map((k) => {
          const a = -0.9 + k * 0.6;
          return (
            <motion.line
              key={k}
              x1={560}
              y1={252}
              x2={560 + Math.cos(a) * 120}
              y2={252 + Math.sin(a) * 120}
              stroke={GREEN}
              strokeWidth={1.2}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ delay: 0.4 + k * 0.18, duration: 0.9 }}
            />
          );
        })}
        <Chip x={380} y={412} label={L.wallsForming} color={GREEN} fontSize={10.5} h={24} w={210} />
        <Chip x={620} y={340} label={L.boxDetected} color={AMBER} fontSize={10} h={23} w={140} />
        <Lbl x={560} y={196} size={10.5} fill={GREEN}>
          {L.lidarScan}
        </Lbl>
      </motion.g>

      <Note x={770} y={180} w={150} title={L.lidarScan} lines={["360°", "±2 cm"]} color={GREEN} />
    </motion.g>
  );
}

/* ---------- Step 3: What should I do? ---------- */

function StepPlan({ labels: L }: { labels: RbQuestionsLabels }) {
  const path = "M 380 400 C 440 400 460 350 500 350 C 560 350 560 260 620 260 C 680 260 700 220 760 220";
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <Chip x={160} y={170} label={L.q3} color={VIOLET} fontSize={13} h={30} w={190} />

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={280} y={150} width={540} height={300} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* obstacles: walls + the box */}
        <g stroke="var(--ink-3)" strokeWidth={2.2} fill="none" opacity={0.55}>
          <path d="M 320 180 L 320 420 M 800 180 L 800 420" />
        </g>
        <rect x={470} y={300} width={48} height={34} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
        <Chip x={494} y={356} label={L.avoidBox} color={AMBER} fontSize={10} h={22} w={80} />
        {/* the goal at the corner */}
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, ...EASE }} style={{ transformOrigin: "740px 210px" }}>
          <circle cx={740} cy={210} r={17} fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="4 4" />
          <circle cx={740} cy={210} r={8} fill={GREEN} />
        </motion.g>
        <Lbl x={740} y={176} size={11} fill={GREEN}>
          {L.goal}
        </Lbl>
        {/* the robot */}
        <RobotGlyph x={380} y={400} />
        {/* the candidate path — drawn */}
        <motion.path
          d={path}
          fill="none"
          stroke={VIOLET}
          strokeWidth={3}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 1.8, ease: "easeInOut" }}
        />
        {/* waypoints along the drawn path (positions match the Bézier) */}
        {[
          [500, 350],
          [590, 292],
          [690, 226],
        ].map((wp, i) => (
          <motion.circle key={i} cx={wp[0]} cy={wp[1]} r={4.4} fill={VIOLET} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 + i * 0.4, duration: 0.3 }} />
        ))}
        <Chip x={560} y={440} label={L.candidatePath} color={VIOLET} fontSize={11} h={25} w={160} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: one rope, three strands ---------- */

function StepRope({ labels: L }: { labels: RbQuestionsLabels }) {
  const panels = [
    { x: 480, y: 200, t: L.strandLocation, c: CYAN, icon: "pin" },
    { x: 300, y: 400, t: L.strandMap, c: GREEN, icon: "map" },
    { x: 660, y: 400, t: L.strandPlan, c: VIOLET, icon: "path" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the circulating arrows between panels */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }}>
        <path d="M 420 240 C 370 290 340 320 316 356" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="6 6" />
        <path d="M 380 428 C 460 470 560 470 640 428" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="6 6" />
        <path d="M 628 356 C 600 320 570 290 540 246" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="6 6" />
      </motion.g>

      {panels.map((p, i) => (
        <motion.g key={p.t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
          <rect x={p.x - 85} y={p.y - 44} width={170} height={88} rx={12} fill="var(--card)" stroke={p.c} strokeWidth={2} />
          {p.icon === "pin" ? (
            <g stroke={p.c} strokeWidth={1.8} fill="none">
              <circle cx={p.x} cy={p.y - 14} r={8} />
              <line x1={p.x} y1={p.y - 6} x2={p.x} y2={p.y + 8} />
            </g>
          ) : null}
          {p.icon === "map" ? (
            <g stroke={p.c} strokeWidth={1.6} fill="none">
              <path d={`M ${p.x - 16} ${p.y - 12} L ${p.x + 16} ${p.y - 18} L ${p.x + 16} ${p.y + 8} L ${p.x - 16} ${p.y + 14} Z`} />
              <path d={`M ${p.x - 16} ${p.y - 12} L ${p.x - 16} ${p.y + 14} M ${p.x + 16} ${p.y - 18} L ${p.x + 16} ${p.y + 8}`} />
              <line x1={p.x - 5} y1={p.y - 10} x2={p.x + 8} y2={p.y - 2} />
            </g>
          ) : null}
          {p.icon === "path" ? (
            <g stroke={p.c} strokeWidth={1.8} fill="none">
              <path d={`M ${p.x - 16} ${p.y + 12} C ${p.x - 4} ${p.y + 12} ${p.x - 8} ${p.y - 14} ${p.x + 4} ${p.y - 14} C ${p.x + 12} ${p.y - 14} ${p.x + 12} ${p.y} ${p.x + 18} ${p.y}`} />
              <circle cx={p.x - 16} cy={p.y + 12} r={2.6} fill={p.c} stroke="none" />
            </g>
          ) : null}
          <text x={p.x} y={p.y + 32} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={p.c}>
            {p.t}
          </text>
        </motion.g>
      ))}

      {/* arrowheads on the circulation */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <path d="M 330 326 L 318 362 L 352 352 Z" fill="var(--ink-2)" />
        <path d="M 614 448 L 648 434 L 618 414 Z" fill="var(--ink-2)" />
        <path d="M 540 246 L 572 262 L 534 276 Z" fill="var(--ink-2)" />
      </motion.g>

      <Chip x={480} y={498} label={L.interlocked} color={ACC} fontSize={11.5} h={26} w={190} />
    </motion.g>
  );
}

/* ---------- Step 5: from Arizona to Mars ---------- */

function StepMars({ labels: L }: { labels: RbQuestionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* Earth panel — Waymo at an intersection */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={100} y={160} width={380} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* intersection */}
        <rect x={240} y={260} width={100} height={140} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <line x1={130} y1={320} x2={450} y2={320} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.5} />
        <line x1={290} y1={180} x2={290} y2={440} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.5} />
        {/* the Waymo car */}
        <g>
          <rect x={186} y={296} width={62} height={26} rx={7} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
          <rect x={200} y={302} width={22} height={14} rx={4} fill={CYAN} opacity={0.25} />
          <circle cx={200} cy={324} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={234} cy={324} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          {/* the spinning lidar dome */}
          <circle cx={217} cy={292} r={7} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} />
          <circle cx={217} cy={292} r={2.6} fill={CYAN} />
        </g>
        {/* traffic light */}
        <rect x={348} y={196} width={14} height={30} rx={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <circle cx={355} cy={204} r={3} fill={GREEN} />
        <circle cx={355} cy={212} r={3} fill="var(--ink-2)" opacity={0.3} />
        <circle cx={355} cy={220} r={3} fill="var(--ink-2)" opacity={0.3} />
        <Lbl x={290} y={440} size={11.5} fill={CYAN}>
          {L.waymo}
        </Lbl>
      </motion.g>

      {/* Mars panel — Perseverance */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={520} y={160} width={340} height={300} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        {/* red ground */}
        <path d="M 540 380 C 600 366 660 390 720 376 C 770 366 810 384 840 376 L 840 440 L 540 440 Z" fill={DANGER} opacity={0.1} />
        {[
          [580, 366, 14],
          [660, 380, 20],
          [760, 370, 12],
        ].map((r, i) => (
          <ellipse key={i} cx={r[0]} cy={r[1]} rx={r[2]} ry={r[2] * 0.55} fill="var(--panel)" stroke={DANGER} strokeWidth={1.4} opacity={0.7} />
        ))}
        {/* the rover */}
        <g>
          <rect x={620} y={310} width={70} height={26} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <rect x={632} y={296} width={26} height={16} rx={4} fill="var(--panel)" stroke={ACC} strokeWidth={1.5} />
          {/* mast cam */}
          <line x1={682} y1={304} x2={694} y2={292} stroke={ACC} strokeWidth={2} />
          <circle cx={696} cy={290} r={3.4} fill={CYAN} />
          {/* six wheels */}
          {[628, 650, 672].map((wx) => (
            <g key={wx}>
              <circle cx={wx} cy={342} r={8} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
              <circle cx={wx} cy={342} r={3} fill={ACC} />
            </g>
          ))}
        </g>
        {/* wheel tracks behind */}
        <path d="M 560 346 C 580 340 600 342 616 344" fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 6" opacity={0.7} />
        <Lbl x={690} y={440} size={11.5} fill={ACC}>
          {L.perseverance}
        </Lbl>
        <Chip x={650} y={196} label={L.latency} color={DANGER} fontSize={10.5} h={24} w={200} />
      </motion.g>

      {/* the shared question ring above both */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <Lbl x={480} y={496} size={12} fill="var(--ink-2)">
          {L.sameQuestions}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
