"use client";

/* ============================================================
   M60 — rb-architectures guided scene (960×540)
   1. where does the mind live? — the system across three places
   2. NOS — network style: three OSes, clear boundaries
   3. DOS — decentralized style: one logical OS, migrating process
   4. client & server — the robot's service board + handshake
   5. layers of subsumption — avoid / wander / explore stacked
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbArchitecturesLabels } from "./rb-architectures-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the three places (shared by steps 1–3) */
const PLACES = [
  { x: 190, y: 320, w: 200, label: "", c: CYAN },
  { x: 480, y: 320, w: 200, label: "", c: VIOLET },
  { x: 770, y: 320, w: 200, label: "", c: GREEN },
];

export function RbArchitecturesScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbArchitecturesLabels;
  const placeLabels = [L.robotBody, L.labComputer, L.controlRoom];
  return (
    <Scene title={L.title} dwg="DWG RBT-15 · ARCHITECTURES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepWhere labels={L} placeLabels={placeLabels} /> : null}
      {step === 1 ? <StepNOS labels={L} placeLabels={placeLabels} /> : null}
      {step === 2 ? <StepDOS labels={L} placeLabels={placeLabels} /> : null}
      {step === 3 ? <StepClientServer labels={L} /> : null}
      {step === 4 ? <StepSubsumption labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: where does the mind live? ---------- */

function StepWhere({ labels: L, placeLabels }: { labels: RbArchitecturesLabels; placeLabels: string[] }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {PLACES.map((p, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
          <rect x={p.x - p.w / 2} y={p.y - 90} width={p.w} height={180} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
          <Lbl x={p.x} y={p.y - 64} size={11.5} fill="var(--ink-2)">
            {placeLabels[i]}
          </Lbl>
          {/* each place's glyph */}
          {i === 0 ? (
            <g>
              <rect x={p.x - 34} y={p.y - 40} width={68} height={44} rx={10} fill="var(--panel)" stroke={p.c} strokeWidth={1.8} />
              <circle cx={p.x - 12} cy={p.y - 18} r={3} fill={p.c} />
              <circle cx={p.x + 12} cy={p.y - 18} r={3} fill={p.c} />
            </g>
          ) : null}
          {i === 1 ? (
            <g stroke={p.c} strokeWidth={1.8} fill="none">
              <rect x={p.x - 26} y={p.y - 44} width={52} height={40} rx={5} />
              <line x1={p.x - 26} y1={p.y - 30} x2={p.x + 26} y2={p.y - 30} />
              <line x1={p.x - 26} y1={p.y - 20} x2={p.x + 26} y2={p.y - 20} />
            </g>
          ) : null}
          {i === 2 ? (
            <g>
              <rect x={p.x - 30} y={p.y - 46} width={60} height={40} rx={6} fill="var(--panel)" stroke={p.c} strokeWidth={1.8} />
              <path d={`M ${p.x - 18} ${p.y - 26} l 10 -8 l 10 8`} fill="none" stroke={p.c} strokeWidth={1.8} />
              <circle cx={p.x + 12} cy={p.y - 34} r={2.4} fill={GREEN} />
            </g>
          ) : null}
          {/* the floating question above each */}
          <motion.text
            x={p.x}
            y={p.y + 40}
            className="svg-lbl"
            fontSize={22}
            fontWeight={800}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={ACC}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 1.6, delay: i * 0.5, ease: "easeInOut" }} /* one-shot → hold (motion law: guided quiescence, D-022) */
          >
            ?
          </motion.text>
        </motion.g>
      ))}

      {/* the network between places */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ delay: 0.9, duration: 0.6 }}>
        <line x1={290} y1={320} x2={380} y2={320} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
        <line x1={580} y1={320} x2={670} y2={320} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
      </motion.g>

      <Chip x={480} y={486} label={L.whereMind} color={ACC} fontSize={12} h={28} w={220} />
    </motion.g>
  );
}

/* ---------- Step 2: NOS — the network style ---------- */

function StepNOS({ labels: L, placeLabels }: { labels: RbArchitecturesLabels; placeLabels: string[] }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <Chip x={820} y={170} label={L.nosChip} color={VIOLET} fontSize={14} h={32} w={90} />

      {PLACES.map((p, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.2, ...EASE }}>
          <rect x={p.x - p.w / 2} y={p.y - 90} width={p.w} height={180} rx={14} fill="var(--card)" stroke={p.c} strokeWidth={2.2} />
          <Lbl x={p.x} y={p.y - 64} size={11} fill="var(--ink-2)">
            {placeLabels[i]}
          </Lbl>
          {/* the independent OS box, firmly bounded */}
          <rect x={p.x - 76} y={p.y - 42} width={152} height={72} rx={10} fill="var(--panel)" stroke={p.c} strokeWidth={2} />
          <text x={p.x} y={p.y - 14} className="svg-lbl" fontSize={12} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={p.c}>
            OS-{i + 1}
          </text>
          <text x={p.x} y={p.y + 8} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            {L.ownOS}
          </text>
        </motion.g>
      ))}

      {/* messages crossing machine boundaries — stopped at borders */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        {[0, 1].map((i) => (
          <g key={i}>
            <line x1={292 + i * 290} y1={320} x2={378 + i * 290} y2={320} stroke={AMBER} strokeWidth={1.8} strokeDasharray="4 5" />
            <circle r={4} fill={AMBER}>
              <animateMotion dur="2.6s" repeatCount="indefinite" path={`M ${300 + i * 290} 320 L ${370 + i * 290} 320`} />
            </circle>
          </g>
        ))}
      </motion.g>

      <Lbl x={480} y={486} size={12} fill="var(--ink-2)">
        {L.clearBoundaries}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: DOS — the decentralized style ---------- */

function StepDOS({ labels: L, placeLabels }: { labels: RbArchitecturesLabels; placeLabels: string[] }) {
  /* one big OS band across all three; a process migrates */
  const bandY = 278;
  const procPath = "M 190 314 L 480 314 L 770 314";
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <Chip x={820} y={170} label={L.dosChip} color={GREEN} fontSize={14} h={32} w={90} />

      {PLACES.map((p, i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.2, ...EASE }}>
          <rect x={p.x - p.w / 2} y={p.y - 90} width={p.w} height={180} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} strokeDasharray="6 5" />
          <Lbl x={p.x} y={p.y - 64} size={11} fill="var(--ink-2)">
            {placeLabels[i]}
          </Lbl>
        </motion.g>
      ))}

      {/* the single logical OS band across all */}
      <motion.g initial={{ opacity: 0, scaleX: 0.3 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }} style={{ transformOrigin: "480px 314px" }}>
        <rect x={90} y={bandY} width={780} height={72} rx={14} fill={GREEN} opacity={0.1} />
        <rect x={90} y={bandY} width={780} height={72} rx={14} fill="none" stroke={GREEN} strokeWidth={2.4} />
        <text x={480} y={bandY + 26} className="svg-lbl" fontSize={13} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
          {L.oneLogicalOS}
        </text>
      </motion.g>

      {/* a process migrating across machines */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <g>
          <rect x={-20} y={-11} width={40} height={22} rx={6} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
          <text x={0} y={1} className="svg-lbl" fontSize={9.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
            proc
          </text>
          <animateMotion dur="5s" repeatCount="indefinite" path={procPath} />
        </g>
        <Lbl x={480} y={382} size={10.5} fill={VIOLET}>
          {L.processesMigrate}
        </Lbl>
      </motion.g>

      <Lbl x={480} y={486} size={12} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: client & server ---------- */

function StepClientServer({ labels: L }: { labels: RbArchitecturesLabels }) {
  /* the robot server offers a service board; a client shakes hands */
  const services = [
    { y: 230, name: "read_sensor()", c: CYAN },
    { y: 284, name: "move_joint()", c: VIOLET },
    { y: 338, name: "capture()", c: AMBER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the robot server (left) with the service board */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={170} width={380} height={300} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <Chip x={220} y={240} label={L.serverChip} color={ACC} fontSize={12} h={28} w={110} />
        {/* the little robot */}
        <g>
          <rect x={192} y={266} width={54} height={34} rx={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
          <circle cx={208} cy={304} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={230} cy={304} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={205} cy={280} r={2.6} fill={CYAN} />
          <circle cx={233} cy={280} r={2.6} fill={CYAN} />
        </g>
        <Lbl x={220} y={344} size={10.5} fill="var(--ink-2)">
          {L.serviceBoard}
        </Lbl>
        {/* the services list */}
        {services.map((sv, i) => (
          <motion.g key={sv.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.22, ...EASE }}>
            <rect x={280} y={sv.y - 20} width={200} height={40} rx={9} fill="var(--panel)" stroke={sv.c} strokeWidth={1.6} />
            <text x={380} y={sv.y + 1} className="svg-lbl" fontSize={11.5} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill={sv.c}>
              {sv.name}
            </text>
          </motion.g>
        ))}
      </motion.g>

      {/* the client (right) */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={560} y={220} width={280} height={180} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <Chip x={700} y={252} label={L.clientChip} color={CYAN} fontSize={12} h={28} w={110} />
        {/* a laptop glyph */}
        <g>
          <rect x={660} y={286} width={80} height={50} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
          <path d="M 648 336 L 752 336 L 742 348 L 658 348 Z" fill="var(--card)" stroke={CYAN} strokeWidth={1.8} strokeLinejoin="round" />
        </g>
      </motion.g>

      {/* the handshake — glyph on the wire, label above the panels */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <line x1={512} y1={290} x2={558} y2={290} stroke={GREEN} strokeWidth={2.2} strokeDasharray="6 5" />
        <motion.g initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.5, ...EASE }} style={{ transformOrigin: "535px 290px" }}>
          <circle cx={535} cy={290} r={20} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          {/* two clasped-hands chevrons */}
          <path d="M 524 290 l 8 -5 M 524 290 l 8 5 M 546 290 l -8 -5 M 546 290 l -8 5" stroke={GREEN} strokeWidth={2} fill="none" strokeLinecap="round" />
        </motion.g>
        <line x1={535} y1={160} x2={535} y2={266} stroke={GREEN} strokeWidth={1} strokeDasharray="2 4" opacity={0.6} />
        <Lbl x={535} y={148} size={10.5} fill={GREEN}>
          {L.handshake}
        </Lbl>
        <Check x={700} y={366} size={18} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: layers of subsumption ---------- */

function StepSubsumption({ labels: L }: { labels: RbArchitecturesLabels }) {
  const layers = [
    { y: 400, t: L.layerAvoid, c: DANGER, note: "always on" },
    { y: 320, t: L.layerWander, c: AMBER, note: "sometimes" },
    { y: 240, t: L.layerExplore, c: GREEN, note: "when safe" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {layers.map((ly, i) => (
        <motion.g key={ly.t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.25, ...EASE }}>
          <rect x={220} y={ly.y - 32} width={420} height={64} rx={12} fill="var(--card)" stroke={ly.c} strokeWidth={2.2} />
          <text x={430} y={ly.y - 6} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={ly.c}>
            {ly.t}
          </text>
          <text x={430} y={ly.y + 16} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            {ly.note}
          </text>
          {/* the suppression arrow from the layer above — box center to box center */}
          {i > 0 ? (
            <motion.path
              d={`M 642 ${layers[i - 1].y} L 694 ${layers[i - 1].y} L 694 ${ly.y} L 658 ${ly.y}`}
              fill="none"
              stroke={ly.c}
              strokeWidth={2}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.7 + i * 0.25, duration: 0.5 }}
            />
          ) : null}
        </motion.g>
      ))}

      {/* the suppression arrowheads — pointing into each layer's center */}
      {[1, 2].map((i) => (
        <motion.path key={i} d={`M 656 ${layers[i].y} L 670 ${layers[i].y - 5} L 670 ${layers[i].y + 5} Z`} fill={layers[i].c} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 + i * 0.25, duration: 0.3 }} />
      ))}

      {/* the robot on the left feeding the bottom layer */}
      <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <g>
          <rect x={110} y={376} width={48} height={32} rx={9} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={124} cy={412} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={144} cy={412} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <circle cx={122} cy={390} r={2.4} fill={CYAN} />
          <circle cx={146} cy={390} r={2.4} fill={CYAN} />
        </g>
        <line x1={160} y1={400} x2={200} y2={400} stroke={DANGER} strokeWidth={1.8} />
        <path d="M 212 400 L 198 394 L 198 406 Z" fill={DANGER} />
      </motion.g>

      <Chip x={800} y={320} label={L.subsumption} color={VIOLET} fontSize={11.5} h={26} w={130} />
      <line x1={700} y1={320} x2={730} y2={320} stroke={VIOLET} strokeWidth={1.2} strokeDasharray="3 4" opacity={0.7} />
      <Lbl x={480} y={486} size={12} fill="var(--ink-2)">
        {L.higherSuppresses}
      </Lbl>
    </motion.g>
  );
}
