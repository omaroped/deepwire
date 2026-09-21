"use client";

/* ============================================================
   M57 — rb-distributed guided scene (960×540)
   1. a task bigger than one robot — wide field, one robot, timer
   2. the fragile channel — links + message dots; a link breaks
   3. when one server leads — centralized star; server dies → all
      frozen (single point of failure)
   4. the leaderless swarm — boids: 3 local rules, neighbors only
   5. reaching consensus — votes converge on a leader
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbDistributedLabels } from "./rb-distributed-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

function MiniRobot({ x, y, dead }: { x: number; y: number; dead?: boolean }) {
  const c = dead ? "var(--ink-3)" : ACC;
  return (
    <g opacity={dead ? 0.45 : 1}>
      <rect x={x - 11} y={y - 8} width={22} height={16} rx={5} fill="var(--card)" stroke={c} strokeWidth={1.8} />
      <circle cx={x - 4} cy={y} r={1.8} fill={dead ? "var(--ink-3)" : CYAN} />
      <circle cx={x + 4} cy={y} r={1.8} fill={dead ? "var(--ink-3)" : CYAN} />
      <line x1={x - 7} y1={y + 8} x2={x - 7} y2={y + 13} stroke={c} strokeWidth={1.8} strokeLinecap="round" />
      <line x1={x + 7} y1={y + 8} x2={x + 7} y2={y + 13} stroke={c} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

export function RbDistributedScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbDistributedLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-12 · DISTRIBUTED" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepTooBig labels={L} /> : null}
      {step === 1 ? <StepChannel labels={L} /> : null}
      {step === 2 ? <StepCentral labels={L} /> : null}
      {step === 3 ? <StepSwarm labels={L} /> : null}
      {step === 4 ? <StepConsensus labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: a task bigger than one robot ---------- */

function StepTooBig({ labels: L }: { labels: RbDistributedLabels }) {
  /* quantized deterministic target scatter */
  const targets = Array.from({ length: 16 }).map((_, i) => {
    const a = Math.sin(i * 12.9898 + 5 * 78.233) * 43758.5453;
    const b = Math.sin(i * 39.3468 + 5 * 12.759) * 24634.6345;
    const q = (v: number) => Math.round(((v - Math.floor(v)) - 0.5) * 100) / 100;
    return { x: 620 + q(a) * 28, y: 190 + i * 18 + q(b) * 8 };
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={160} width={680} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={480} y={186} size={11} fill="var(--ink-2)">
          {L.searchField}
        </Lbl>
        {/* the glittering targets — one-shot → hold (motion law: guided quiescence, D-022) */}
        {targets.map((t, i) => (
          <motion.circle key={i} cx={t.x} cy={t.y} r={4.6} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35] }} transition={{ duration: 1.8, delay: i * 0.12, ease: "easeInOut" }} />
        ))}
        {/* visited targets (checked) */}
        {[0, 1, 2].map((i) => (
          <Check key={i} x={targets[i].x} y={targets[i].y} size={13} color={GREEN} />
        ))}
        {/* the lone robot with its sparse trail */}
        <path d="M 200 420 C 280 400 340 330 400 260" fill="none" stroke={CYAN} strokeWidth={1.6} strokeDasharray="4 6" opacity={0.7} />
        <MiniRobot x={400} y={260} />
        <Lbl x={400} y={296} size={10.5} fill="var(--ink-2)">
          {L.oneRobot}
        </Lbl>
      </motion.g>

      {/* the merciless timer — anchored inside the field's top-left */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <rect x={170} y={184} width={150} height={112} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <Lbl x={245} y={208} size={11} fill="var(--ink-2)">
          timer
        </Lbl>
        <text x={245} y={244} className="svg-lbl" fontSize={26} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
          00:00
        </text>
        <Lbl x={245} y={276} size={9.5} fill={DANGER}>
          {L.timerOut}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the fragile channel ---------- */

function StepChannel({ labels: L }: { labels: RbDistributedLabels }) {
  const R1 = { x: 240, y: 250 };
  const R2 = { x: 560, y: 200 };
  const R3 = { x: 420, y: 400 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the links */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
        <line x1={R1.x} y1={R1.y} x2={R2.x} y2={R2.y} stroke={CYAN} strokeWidth={2} />
        <line x1={R1.x} y1={R1.y} x2={R3.x} y2={R3.y} stroke={CYAN} strokeWidth={2} />
        {/* the doomed link — fades once and STAYS dead (motion law: guided quiescence, D-022) */}
        <motion.line x1={R2.x} y1={R2.y} x2={R3.x} y2={R3.y} stroke={DANGER} strokeWidth={2} initial={{ opacity: 1 }} animate={{ opacity: [1, 0.25] }} transition={{ duration: 1.4, ease: "easeInOut" }} />
      </motion.g>

      {/* message dots on the healthy links */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <circle r={4} fill={VIOLET}>
          <animateMotion dur="3s" repeatCount="indefinite" path={`M ${R1.x} ${R1.y} L ${R2.x} ${R2.y}`} />
        </circle>
        <circle r={4} fill={VIOLET}>
          <animateMotion dur="3.6s" repeatCount="indefinite" path={`M ${R1.x} ${R1.y} L ${R3.x} ${R3.y}`} />
        </circle>
        {/* the message on the doomed link — travels then vanishes mid-way */}
        <g>
          <circle r={4.6} fill={DANGER}>
            <animateMotion dur="3s" repeatCount="indefinite" path={`M ${R2.x} ${R2.y} L ${R3.x} ${R3.y}`} keyPoints="0;0.5;0.5;1" keyTimes="0;0.45;0.55;1" calcMode="linear" />
            <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.45;0.5;0.9;1" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
      </motion.g>

      {/* the robots */}
      {[R1, R2, R3].map((r, i) => (
        <motion.g key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.15, ...EASE }} style={{ transformOrigin: `${r.x}px ${r.y}px` }}>
          <MiniRobot x={r.x} y={r.y} />
        </motion.g>
      ))}

      {/* the break marker */}
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.3 }} style={{ transformOrigin: "490px 300px" }}>
        <line x1={486} y1={292} x2={506} y2={308} stroke={DANGER} strokeWidth={3} strokeLinecap="round" />
        <line x1={506} y1={292} x2={486} y2={308} stroke={DANGER} strokeWidth={3} strokeLinecap="round" />
        <Lbl x={496} y={330} size={10.5} fill={DANGER}>
          {L.linkBreaks}
        </Lbl>
      </motion.g>

      <Chip x={760} y={430} label={L.messageLost} color={DANGER} fontSize={10.5} h={24} w={140} />
      <Note x={640} y={180} w={220} title={L.message} lines={[L.s2Hint]} color={VIOLET} />
    </motion.g>
  );
}

/* ---------- Step 3: when one server leads ---------- */

function StepCentral({ labels: L }: { labels: RbDistributedLabels }) {
  const HUB = { x: 480, y: 320 };
  const bots = [
    { x: 200, y: 200 },
    { x: 760, y: 200 },
    { x: 200, y: 440 },
    { x: 760, y: 440 },
    { x: 480, y: 180 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* star links */}
      {bots.map((b, i) => (
        <motion.line key={i} x1={HUB.x} y1={HUB.y} x2={b.x} y2={b.y} stroke={CYAN} strokeWidth={1.8} initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 0.35 + i * 0.1, duration: 0.4 }} />
      ))}

      {/* the hub */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}>
        <rect x={HUB.x - 60} y={HUB.y - 36} width={120} height={72} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2.4} />
        <g stroke={VIOLET} strokeWidth={1.8} fill="none">
          <rect x={HUB.x - 22} y={HUB.y - 16} width={44} height={32} rx={4} />
          <line x1={HUB.x - 22} y1={HUB.y - 5} x2={HUB.x + 22} y2={HUB.y - 5} />
          <line x1={HUB.x - 22} y1={HUB.y + 5} x2={HUB.x + 22} y2={HUB.y + 5} />
        </g>
        <Lbl x={HUB.x} y={HUB.y + 56} size={11.5} fill={VIOLET}>
          {L.serverHub}
        </Lbl>
      </motion.g>

      {/* task chips flowing out on two links */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
        <circle r={5} fill={GREEN}>
          <animateMotion dur="2.6s" repeatCount="indefinite" path={`M ${HUB.x} ${HUB.y} L ${bots[0].x} ${bots[0].y}`} />
        </circle>
        <circle r={5} fill={GREEN}>
          <animateMotion dur="2.9s" repeatCount="indefinite" path={`M ${HUB.x} ${HUB.y} L ${bots[1].x} ${bots[1].y}`} />
        </circle>
        <circle r={5} fill={GREEN}>
          <animateMotion dur="3.2s" repeatCount="indefinite" path={`M ${HUB.x} ${HUB.y} L ${bots[3].x} ${bots[3].y}`} />
        </circle>
      </motion.g>

      {/* the worker robots */}
      {bots.map((b, i) => (
        <motion.g key={`b${i}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.12, ...EASE }} style={{ transformOrigin: `${b.x}px ${b.y}px` }}>
          <MiniRobot x={b.x} y={b.y} />
        </motion.g>
      ))}

      {/* the collapse */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.4 }}>
        <Cross x={HUB.x} y={HUB.y - 46} size={22} />
        <Lbl x={620} y={150} size={12} weight={700} fill={DANGER}>
          {L.serverDies}
        </Lbl>
        <Lbl x={480} y={498} size={12} fill={DANGER}>
          {L.allFrozen} · {L.singlePoint}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the leaderless swarm ---------- */

function StepSwarm({ labels: L }: { labels: RbDistributedLabels }) {
  /* a boid flock — deterministic positions */
  const flock = [
    { x: 380, y: 280 },
    { x: 440, y: 250 },
    { x: 500, y: 290 },
    { x: 410, y: 330 },
    { x: 470, y: 340 },
    { x: 540, y: 250 },
    { x: 560, y: 320 },
  ];
  const rules = [
    { y: 200, t: L.ruleCohesion, c: CYAN, icon: "in" },
    { y: 300, t: L.ruleSeparation, c: DANGER, icon: "out" },
    { y: 400, t: L.ruleAlignment, c: GREEN, icon: "align" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the three rules (left column) */}
      {rules.map((r, i) => (
        <motion.g key={r.t} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.25, ...EASE }}>
          <rect x={110} y={r.y - 30} width={240} height={60} rx={12} fill="var(--card)" stroke={r.c} strokeWidth={2} />
          {/* rule glyph */}
          {r.icon === "in" ? (
            <g stroke={r.c} strokeWidth={1.8} fill="none">
              <path d={`M 138 ${r.y - 8} L 158 ${r.y} L 138 ${r.y + 8}`} />
              <path d={`M 150 ${r.y - 8} L 170 ${r.y} L 150 ${r.y + 8}`} opacity={0.5} />
            </g>
          ) : null}
          {r.icon === "out" ? (
            <g stroke={r.c} strokeWidth={1.8} fill="none">
              <path d={`M 170 ${r.y - 8} L 150 ${r.y} L 170 ${r.y + 8}`} />
              <path d={`M 158 ${r.y - 8} L 138 ${r.y} L 158 ${r.y + 8}`} opacity={0.5} />
            </g>
          ) : null}
          {r.icon === "align" ? (
            <g stroke={r.c} strokeWidth={1.8} fill="none">
              <line x1={136} y1={r.y - 6} x2={172} y2={r.y - 6} />
              <line x1={136} y1={r.y + 6} x2={172} y2={r.y + 6} />
              <path d={`M 166 ${r.y - 10} L 174 ${r.y - 6} L 166 ${r.y - 2}`} />
              <path d={`M 166 ${r.y + 2} L 174 ${r.y + 6} L 166 ${r.y + 10}`} />
            </g>
          ) : null}
          <text x={250} y={r.y + 1} className="svg-lbl" fontSize={12} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill={r.c}>
            {r.t}
          </text>
        </motion.g>
      ))}

      {/* the swarm (right) with neighbor links */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={400} y={170} width={460} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* neighbor links (short-range only) */}
        <g stroke={CYAN} strokeWidth={1.2} opacity={0.4}>
          <line x1={380} y1={280} x2={440} y2={250} />
          <line x1={440} y1={250} x2={500} y2={290} />
          <line x1={380} y1={280} x2={410} y2={330} />
          <line x1={410} y1={330} x2={470} y2={340} />
          <line x1={500} y1={290} x2={470} y2={340} />
          <line x1={500} y1={290} x2={560} y2={320} />
          <line x1={540} y1={250} x2={500} y2={290} />
        </g>
        {/* heading arrows above each robot */}
        {flock.map((f, i) => (
          <g key={i}>
            <MiniRobot x={f.x} y={f.y} />
            <line x1={f.x} y1={f.y - 14} x2={f.x + 10} y2={f.y - 20} stroke={GREEN} strokeWidth={1.6} />
            <path d={`M ${f.x + 10} ${f.y - 20} l -4 -1 l 1 4 z`} fill={GREEN} />
          </g>
        ))}
        <Lbl x={630} y={452} size={11} fill="var(--ink-2)">
          {L.neighborsOnly}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: reaching consensus ---------- */

function StepConsensus({ labels: L }: { labels: RbDistributedLabels }) {
  const bots = [
    { x: 220, y: 240, v: "C" },
    { x: 480, y: 190, v: "A" },
    { x: 740, y: 240, v: "B" },
    { x: 350, y: 410, v: "B" },
    { x: 610, y: 410, v: "A" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the vote tokens riding the links */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}>
        <circle r={7} fill={VIOLET} opacity={0.9}>
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M 220 240 L 480 190" />
        </circle>
        <circle r={7} fill={VIOLET} opacity={0.9}>
          <animateMotion dur="3.1s" repeatCount="indefinite" path="M 740 240 L 480 190" />
        </circle>
        <circle r={7} fill={VIOLET} opacity={0.9}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M 350 410 L 480 190" />
        </circle>
        <circle r={7} fill={VIOLET} opacity={0.9}>
          <animateMotion dur="3.0s" repeatCount="indefinite" path="M 610 410 L 480 190" />
        </circle>
        <Lbl x={480} y={130} size={11} fill={VIOLET}>
          {L.votesTravel}
        </Lbl>
      </motion.g>

      {/* the robots with their initial votes */}
      {bots.map((b, i) => (
        <motion.g key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.13, ...EASE }} style={{ transformOrigin: `${b.x}px ${b.y}px` }}>
          <MiniRobot x={b.x} y={b.y} />
          {/* the vote bubble */}
          <motion.g
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{ delay: 1.4 + i * 0.1, duration: 1.2, times: [0, 0.5, 1] }}
          >
            <circle cx={b.x + 24} cy={b.y - 22} r={11} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
            <text x={b.x + 24} y={b.y - 21} className="svg-lbl" fontSize={11} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
              {b.v}
            </text>
          </motion.g>
        </motion.g>
      ))}

      {/* consensus reached — the winner crowned */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.6, ...EASE }} style={{ transformOrigin: "480px 190px" }}>
        <circle cx={480} cy={190} r={30} fill="none" stroke={GREEN} strokeWidth={2.2} strokeDasharray="5 4" />
        <Chip x={480} y={130} label={L.consensus} color={GREEN} fontSize={11.5} h={26} w={120} />
        {/* the crown */}
        <path d="M 466 162 L 473 172 L 480 160 L 487 172 L 494 162 L 492 178 L 468 178 Z" fill={AMBER} stroke="var(--stage-ink)" strokeWidth={1} />
      </motion.g>

      <Lbl x={480} y={498} size={12} fill="var(--ink-2)">
        {L.newLeader}
      </Lbl>
    </motion.g>
  );
}
