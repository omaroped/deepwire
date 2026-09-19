"use client";

/* ============================================================
   M56 — rb-middleware guided scene (960×540)
   1. an orchestra without a conductor — 4 nodes, direct wires
      crossed out (the chaos before ROS)
   2. one unified fabric — the ROS bus between all nodes
   3. topics and messages — named channels, typed messages,
      pub → topic → sub (state-synced message chips)
   4. the service — request/reply, the caller waits
   5. swapping a node — real lidar out, simulator in, on the
      same topic; subscribers unaffected
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbMiddlewareLabels } from "./rb-middleware-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

const NODES = [
  { x: 200, y: 240, t: "sensors", c: CYAN },
  { x: 720, y: 240, t: "perception", c: GREEN },
  { x: 200, y: 420, t: "planning", c: VIOLET },
  { x: 720, y: 420, t: "control", c: AMBER },
];

function NodeBox({ x, y, t, c, label }: { x: number; y: number; t: string; c: string; label: string }) {
  return (
    <g>
      <rect x={x - 62} y={y - 30} width={124} height={60} rx={12} fill="var(--card)" stroke={c} strokeWidth={2.2} />
      <text x={x} y={y + 1} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={c}>
        {label}
      </text>
    </g>
  );
}

export function RbMiddlewareScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbMiddlewareLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-11 · ROS MIDDLEWARE" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepChaos labels={L} /> : null}
      {step === 1 ? <StepFabric labels={L} /> : null}
      {step === 2 ? <StepTopics labels={L} /> : null}
      {step === 3 ? <StepService labels={L} /> : null}
      {step === 4 ? <StepSwap labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: an orchestra without a conductor ---------- */

function StepChaos({ labels: L }: { labels: RbMiddlewareLabels }) {
  const [A, B, C, D] = NODES;
  const labelsMap = [L.sensorsNode, L.perceptionNode, L.planningNode, L.controlNode];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the direct-wire chaos — every node wired to every other */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 0.3, duration: 0.6 }}>
        <line x1={A.x + 62} y1={A.y} x2={B.x - 62} y2={B.y} stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={A.x} y1={A.y + 30} x2={C.x} y2={C.y - 30} stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={B.x} y1={B.y + 30} x2={D.x} y2={D.y - 30} stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={C.x + 62} y1={C.y} x2={D.x - 62} y2={D.y} stroke="var(--ink-3)" strokeWidth={1.6} />
        <path d={`M ${A.x + 62} ${A.y - 8} C 420 160 560 160 ${B.x - 62} ${B.y - 12}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
        <path d={`M ${C.x + 62} ${C.y + 8} C 420 500 560 500 ${D.x - 62} ${D.y + 12}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      </motion.g>

      {/* the X over the chaos */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 0.3 }} style={{ transformOrigin: "480px 330px" }}>
        <circle cx={480} cy={330} r={30} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} />
        <line x1={468} y1={318} x2={492} y2={342} stroke={DANGER} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={492} y1={318} x2={468} y2={342} stroke={DANGER} strokeWidth={2.6} strokeLinecap="round" />
      </motion.g>

      {NODES.map((n, i) => (
        <motion.g key={n.t} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35 + i * 0.18, ...EASE }} style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
          <NodeBox x={n.x} y={n.y} t={n.t} c={n.c} label={labelsMap[i]} />
        </motion.g>
      ))}

      <Lbl x={480} y={502} size={12} fill="var(--ink-2)">
        {L.fourLangs}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: one unified fabric ---------- */

function StepFabric({ labels: L }: { labels: RbMiddlewareLabels }) {
  const labelsMap = [L.sensorsNode, L.perceptionNode, L.planningNode, L.controlNode];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the fabric — a soft horizontal band */}
      <motion.g initial={{ opacity: 0, scaleX: 0.4 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }} style={{ transformOrigin: "480px 330px" }}>
        <rect x={140} y={296} width={680} height={68} rx={20} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <rect key={i} x={162 + i * 50} y={310} width={26} height={40} rx={5} fill={ACC} opacity={0.14} />
        ))}
        <Chip x={480} y={330} label={L.rosFabric} color={ACC} fontSize={13} h={30} w={170} />
      </motion.g>

      {/* each node plugs into the fabric with a short line */}
      {NODES.map((n, i) => (
        <motion.g key={n.t} initial={{ opacity: 0, y: i < 2 ? -14 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.15, ...EASE }}>
          <line x1={n.x} y1={n.y + (i < 2 ? 30 : -30)} x2={n.x} y2={i < 2 ? 296 : 364} stroke={n.c} strokeWidth={2.2} />
          <NodeBox x={n.x} y={n.y} t={n.t} c={n.c} label={labelsMap[i]} />
          <circle cx={n.x} cy={i < 2 ? 296 : 364} r={4.5} fill={n.c} />
        </motion.g>
      ))}

      <Lbl x={480} y={502} size={12} fill={GREEN}>
        {L.noDirectWires}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: topics and messages ---------- */

function StepTopics({ labels: L }: { labels: RbMiddlewareLabels }) {
  /* three topic channels: lidar (top), map (middle), cmd_vel (bottom) */
  const channels = [
    { y: 200, name: L.topicLidar, c: CYAN, pub: L.sensorsNode, pubC: CYAN, subs: [{ t: L.perceptionNode, c: GREEN }] },
    { y: 320, name: L.topicMap, c: GREEN, pub: L.perceptionNode, pubC: GREEN, subs: [{ t: L.planningNode, c: VIOLET }] },
    { y: 440, name: L.topicCmd, c: AMBER, pub: L.planningNode, pubC: VIOLET, subs: [{ t: L.controlNode, c: AMBER }] },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {channels.map((ch, i) => (
        <motion.g key={ch.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.3, ...EASE }}>
          {/* the topic bus line */}
          <line x1={280} y1={ch.y} x2={760} y2={ch.y} stroke={ch.c} strokeWidth={2.2} />
          <Chip x={200} y={ch.y} label={ch.name} color={ch.c} fontSize={12.5} h={28} w={110} />
          {/* publisher on the left above */}
          <g>
            <rect x={330} y={ch.y - 78} width={130} height={44} rx={10} fill="var(--card)" stroke={ch.pubC} strokeWidth={2} />
            <text x={395} y={ch.y - 56} className="svg-lbl" fontSize={11.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={ch.pubC}>
              {ch.pub}
            </text>
            <path d={`M 395 ${ch.y - 34} L 395 ${ch.y - 14}`} stroke={ch.pubC} strokeWidth={1.8} strokeDasharray="4 4" />
            <path d={`M 389 ${ch.y - 18} L 395 ${ch.y - 8} L 401 ${ch.y - 18}`} fill="none" stroke={ch.pubC} strokeWidth={1.8} />
            <Lbl x={452} y={ch.y - 56} size={9.5} fill={ch.pubC}>
              {L.publish}
            </Lbl>
          </g>
          {/* subscribers on the right below (role label inside the box) */}
          {ch.subs.map((s) => (
            <g key={s.t}>
              <rect x={620} y={ch.y + 22} width={130} height={54} rx={10} fill="var(--card)" stroke={s.c} strokeWidth={2} />
              <text x={685} y={ch.y + 42} className="svg-lbl" fontSize={11.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={s.c}>
                {s.t}
              </text>
              <text x={685} y={ch.y + 62} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
                {L.subscribe}
              </text>
              <path d={`M 685 ${ch.y + 22} L 685 ${ch.y + 6}`} stroke={s.c} strokeWidth={1.8} strokeDasharray="4 4" />
            </g>
          ))}
          {/* a typed message chip riding the bus */}
          <motion.g initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0 + i * 0.3, duration: 0.9, ease: "linear" }}>
            <rect x={492} y={ch.y - 15} width={116} height={30} rx={8} fill="var(--card)" stroke={ch.c} strokeWidth={1.6} />
            <text x={550} y={ch.y + 1} className="svg-lbl" fontSize={10.5} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill={ch.c}>
              {ch.name === L.topicLidar ? "LaserScan" : ch.name === L.topicMap ? "OccupancyGrid" : "Twist"}
            </text>
          </motion.g>
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 4: the service ---------- */

function StepService({ labels: L }: { labels: RbMiddlewareLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the navigation node (caller) */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={270} width={220} height={120} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
        <text x={240} y={304} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          {L.navNode}
        </text>
        {/* the waiting clock */}
        <circle cx={240} cy={352} r={18} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={240} y1={352} x2={240} y2={340} stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
        <line x1={240} y1={352} x2={249} y2={352} stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
      </motion.g>

      {/* the request — a one-shot chip on a solid line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}>
        <path d="M 350 300 L 405 300" stroke={CYAN} strokeWidth={2.4} />
        <path d="M 565 300 L 610 300" stroke={CYAN} strokeWidth={2.4} />
        <path d="M 622 300 L 608 293 L 608 307 Z" fill={CYAN} />
        <motion.g initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 1.0, ease: "linear" }}>
          <rect x={410} y={278} width={150} height={44} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} className="dw-glow-net" />
          <text x={485} y={300} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
            {L.request}
          </text>
        </motion.g>
        <Lbl x={485} y={262} size={10} fill={CYAN}>
          /get_nearest_dock
        </Lbl>
      </motion.g>

      {/* the reply — returns below */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.5 }}>
        <path d="M 610 360 L 565 360" stroke={GREEN} strokeWidth={2.4} strokeDasharray="7 5" />
        <path d="M 405 360 L 350 360" stroke={GREEN} strokeWidth={2.4} strokeDasharray="7 5" />
        <path d="M 338 360 L 352 353 L 352 367 Z" fill={GREEN} />
        <motion.g initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.8, duration: 1.0, ease: "linear" }}>
          <rect x={410} y={338} width={150} height={44} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} className="dw-glow-green" />
          <text x={485} y={360} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            {L.reply}
          </text>
        </motion.g>
        <Check x={485} y={408} size={17} color={GREEN} />
      </motion.g>

      {/* the service server */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <rect x={630} y={270} width={220} height={120} rx={14} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
        <text x={740} y={304} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
          {L.serviceNode}
        </text>
        {/* the dock it knows */}
        <g>
          <rect x={700} y={326} width={80} height={34} rx={6} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
          <line x1={712} y1={332} x2={712} y2={354} stroke={GREEN} strokeWidth={1.6} />
          <line x1={768} y1={332} x2={768} y2={354} stroke={GREEN} strokeWidth={1.6} />
          <text x={740} y={343} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            dock
          </text>
        </g>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: swapping a node, painlessly ---------- */

function StepSwap({ labels: L }: { labels: RbMiddlewareLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the topic bus (center) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <line x1={280} y1={300} x2={760} y2={300} stroke={CYAN} strokeWidth={2.6} />
        <Chip x={200} y={300} label={L.topicLidar} color={CYAN} fontSize={12.5} h={28} w={110} />
      </motion.g>

      {/* the real lidar — sliding OUT (up, dimmed) */}
      <motion.g initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0.28, y: -34 }} transition={{ delay: 0.7, duration: 0.8, ease: "easeIn" }}>
        <rect x={330} y={210} width={180} height={58} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} strokeDasharray="6 5" />
        <text x={420} y={239} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
          {L.realLidar}
        </text>
        {/* the lidar glyph */}
        <circle cx={480} cy={239} r={9} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} />
        <line x1={480} y1={239} x2={492} y2={231} stroke={CYAN} strokeWidth={1.4} />
      </motion.g>

      {/* the simulator — sliding IN */}
      <motion.g initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}>
        <rect x={330} y={252} width={180} height={58} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.4} />
        <text x={398} y={281} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
          {L.simLidar}
        </text>
        {/* the sim glyph: a screen with waves */}
        <rect x={456} y={266} width={40} height={30} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} />
        <path d="M 462 284 q 7 -9 14 0 q 7 9 14 0" fill="none" stroke={AMBER} strokeWidth={1.4} />
      </motion.g>

      {/* both plug the same bus */}
      <line x1={420} y1={268} x2={420} y2={300} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 4" opacity={0.6} />
      <motion.circle cx={420} cy={300} r={5} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.3 }} />

      {/* the subscribers — untouched */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        {[{ x: 380, t: L.perceptionNode, c: GREEN }, { x: 660, t: L.planningNode, c: VIOLET }].map((s) => (
          <g key={s.t}>
            <rect x={s.x - 85} y={380} width={170} height={54} rx={12} fill="var(--card)" stroke={s.c} strokeWidth={2} />
            <text x={s.x} y={407} className="svg-lbl" fontSize={11.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={s.c}>
              {s.t}
            </text>
            <line x1={s.x} y1={380} x2={s.x} y2={300} stroke={s.c} strokeWidth={1.8} strokeDasharray="4 5" opacity={0.7} />
            <circle cx={s.x} cy={300} r={4} fill={s.c} />
            <Check x={s.x + 70} y={372} size={15} color={GREEN} />
          </g>
        ))}
      </motion.g>

      <Chip x={760} y={220} label={L.swapChip} color={AMBER} fontSize={11.5} h={27} w={140} />
      <Lbl x={480} y={478} size={12.5} fill={GREEN}>
        {L.unaffected}
      </Lbl>
    </motion.g>
  );
}
