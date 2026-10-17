"use client";

/* ============================================================
   Rb-slam guided scene (960×540) — DWG RBT-10 · SLAM
   The through-line: map and pose are one knot, tied and untied together.
   1. the chicken-and-egg puzzle — two interlocked rings, arrows both ways
   2. the laser fan paints — rover drives the corridor, walls draw behind it
   3. drift creeps in — the map redraws offset; the drift badge diverges
   4. loop closure — recognition at the start node snaps ghosts onto truth
   5. where it serves you — vacuum, warehouse, indoor driving thumbnails
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSlamLabels } from "./rb-slam-scene-labels";
import { RoverGlyph, FanGlyph, MiniMapTile, WALL_TOP, WALL_BOTTOM, GHOST_DX, GHOST_DY, HITS, SCAN_X, SCAN_TIMES } from "./rb-slam-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

export function RbSlamScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSlamLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-10 · SLAM" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepPuzzle labels={L} /> : null}
      {step === 1 ? <StepFan labels={L} /> : null}
      {step === 2 ? <StepDrift labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepClosure labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEverywhere labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the chicken-and-egg puzzle ---------- */

function StepPuzzle({ labels: L }: { labels: RbSlamLabels }) {
  const A = { x: 392, y: 282 };
  const B = { x: 568, y: 282 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: `${A.x}px ${A.y}px` }}>
        <circle cx={A.x} cy={A.y} r={92} fill={CYAN} opacity={0.06} />
        <circle cx={A.x} cy={A.y} r={92} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.9} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, ...EASE }} style={{ transformOrigin: `${B.x}px ${B.y}px` }}>
        <circle cx={B.x} cy={B.y} r={92} fill={VIOLET} opacity={0.06} />
        <circle cx={B.x} cy={B.y} r={92} fill="none" stroke={VIOLET} strokeWidth={3} opacity={0.9} />
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
        <Chip x={A.x} y={164} label={L.mapQ} color={CYAN} fontSize={13} h={30} />
        <Chip x={B.x} y={164} label={L.poseQ} color={VIOLET} fontSize={13} h={30} />
      </motion.g>

      {/* arrows both directions — each task needs the other */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}>
        <path d="M 424 238 C 450 224 510 224 536 238" fill="none" stroke={CYAN} strokeWidth={2.2} />
        <path d="M 528 230 L 544 240 L 526 246 Z" fill={CYAN} />
        <path d="M 536 326 C 510 340 450 340 424 326" fill="none" stroke={VIOLET} strokeWidth={2.2} />
        <path d="M 432 318 L 416 328 L 434 334 Z" fill={VIOLET} />
      </motion.g>

      {/* the question at the heart of the knot */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.15, ...EASE }} style={{ transformOrigin: "480px 282px" }}>
        <circle cx={480} cy={282} r={24} fill="var(--card)" stroke={ACC} strokeWidth={2.4} className="dw-elev" />
        <Lbl x={480} y={284} size={26} weight={800} fill={ACC}>
          ?
        </Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.5 }}>
        <Chip x={480} y={472} label={L.bothAtOnce} color={ACC} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the fan paints ---------- */

function StepFan({ labels: L }: { labels: RbSlamLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the walls draw progressively behind the rover */}
      <motion.path d={WALL_TOP} fill="none" stroke="var(--ink-2)" strokeWidth={2.6} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 3.0, ease: "linear" }} />
      <motion.path d={WALL_BOTTOM} fill="none" stroke="var(--ink-2)" strokeWidth={2.6} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 3.0, ease: "linear" }} />

      {/* the rover: drive, dwell+scan, drive, dwell+scan, drive, dwell */}
      <motion.g
        initial={{ opacity: 0, x: 130 }}
        animate={{ opacity: 1, x: [130, 250, 250, 470, 470, 690, 690] }}
        transition={{ duration: 3.4, delay: 0.2, times: [0, 0.18, 0.32, 0.5, 0.62, 0.82, 1], ease: "linear", opacity: { duration: 0.2, delay: 0.2 } }}
      >
        <RoverGlyph x={0} y={305} />
      </motion.g>

      {/* a rotating fan lights up at each scan dwell */}
      {SCAN_X.map((sx, i) => (
        <motion.g key={sx} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ duration: 3.4, delay: 0.2, times: SCAN_TIMES[i], ease: "linear" }}>
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 1.2, ease: "linear", repeat: Infinity }} style={{ transformOrigin: `${sx}px 305px` }}>
            <FanGlyph />
          </motion.g>
          <circle cx={sx} cy={305} r={4.5} fill={CYAN} />
        </motion.g>
      ))}

      {/* beams touch → wall dots pop */}
      {HITS.map(([hx, hy, hd], k) => (
        <motion.circle
          key={k}
          cx={hx}
          cy={hy}
          r={3.4}
          fill={CYAN}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: hd, duration: 0.25 }}
          style={{ transformOrigin: `${hx}px ${hy}px` }}
        />
      ))}

      <Chip x={214} y={138} label={L.fanChip} color={CYAN} fontSize={12} h={27} />
      <Lbl x={648} y={130} size={12} fill="var(--ink-2)">
        {L.painted}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: drift creeps in ---------- */

function StepDrift({ labels: L, stepT }: { labels: RbSlamLabels; stepT: number }) {
  /* deterministic on the player clock: the two memories diverge with stepT */
  const drift = stepT;
  const spread = 6 + drift * 30;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <Chip x={240} y={134} label={L.driftChip} color={AMBER} fontSize={12} h={27} />

      {/* true walls, then the drifted second pass on top */}
      <path d={WALL_TOP} fill="none" stroke="var(--ink-2)" strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
      <path d={WALL_BOTTOM} fill="none" stroke="var(--ink-2)" strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
      <g opacity={0.5}>
        <path d={WALL_TOP} fill="none" stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" transform={`translate(${GHOST_DX} ${GHOST_DY})`} />
        <path d={WALL_BOTTOM} fill="none" stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" transform={`translate(${GHOST_DX} ${GHOST_DY})`} />
      </g>

      {/* the bent second pass */}
      <path d="M 170 305 C 340 296 560 314 790 305" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="6 7" opacity={0.55} />
      <RoverGlyph x={500} y={302} />

      {/* believed vs truth markers */}
      <circle cx={560} cy={278} r={9} fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="3 3" />
      <Lbl x={600} y={278} size={12} anchor="start" fill={VIOLET}>
        {L.believed}
      </Lbl>
      <circle cx={560} cy={330} r={4.5} fill={GREEN} />
      <Lbl x={600} y={330} size={12} anchor="start" fill={GREEN}>
        {L.truth}
      </Lbl>

      {/* drift badge: two memories diverging with stepT */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={740} y={236} width={168} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Chip x={824} y={264} label={L.driftChip} color={AMBER} fontSize={12} h={26} />
        <line x1={764} y1={318} x2={884} y2={318 - spread} stroke={AMBER} strokeWidth={3.4} strokeLinecap="round" />
        <line x1={764} y1={318} x2={884} y2={318 + drift * 6} stroke={GREEN} strokeWidth={3.4} strokeLinecap="round" />
        <Lbl x={764} y={352} size={12} anchor="start" fill={AMBER}>
          {L.believed}
        </Lbl>
        <Lbl x={892} y={352} size={12} anchor="end" fill={GREEN}>
          {L.truth}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: closing the loop ---------- */

function StepClosure({ labels: L, stepT }: { labels: RbSlamLabels; stepT: number }) {
  /* deterministic: the accumulated error collapses as the step plays */
  const err = Math.max(0, 1 - stepT * 1.25);
  const barH = Math.max(3, 46 * err);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* true walls + ghost walls that will snap onto them */}
      <path d={WALL_TOP} fill="none" stroke="var(--ink-2)" strokeWidth={2.6} strokeLinecap="round" />
      <path d={WALL_BOTTOM} fill="none" stroke="var(--ink-2)" strokeWidth={2.6} strokeLinecap="round" />
      <motion.g
        initial={{ opacity: 0.5, x: GHOST_DX, y: GHOST_DY }}
        animate={{ opacity: [0.5, 0.5, 0], x: [GHOST_DX, 0, 0], y: [GHOST_DY, 0, 0] }}
        transition={{ duration: 1.6, delay: 1.2, times: [0, 0.5, 1], ease: "easeInOut" }}
      >
        <path d={WALL_TOP} fill="none" stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" />
        <path d={WALL_BOTTOM} fill="none" stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" />
      </motion.g>

      {/* the start node + recognition flash */}
      <Aura x={170} y={305} r={46} color={GREEN} pulse={true} dur={2.4} />
      <circle cx={170} cy={305} r={10} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
      <Lbl x={170} y={344} size={12} fill={GREEN}>
        {L.startNode}
      </Lbl>

      {/* the rover drives home to a place it recognizes */}
      <motion.g initial={{ opacity: 0, x: 760 }} animate={{ opacity: 1, x: [760, 240] }} transition={{ duration: 1.3, delay: 0.25, ease: "linear", opacity: { duration: 0.2, delay: 0.25 } }}>
        <RoverGlyph x={0} y={305} />
      </motion.g>

      {/* error bars collapse → the map is one straight memory again */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={740} y={236} width={168} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={824} y={264} size={12.5} weight={700} fill={ACC}>
          {L.straightChip}
        </Lbl>
        <rect x={788} y={340 - barH} width={18} height={barH} rx={4} fill={AMBER} opacity={0.85} />
        <rect x={818} y={340 - barH * 0.7} width={18} height={Math.max(2, barH * 0.7)} rx={4} fill={VIOLET} opacity={0.85} />
        <line x1={760} y1={341} x2={888} y2={341} stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={824} y={356} size={12} fill={GREEN}>
          {L.truth}
        </Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <Chip x={350} y={472} label={L.closureChip} color={GREEN} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.0, duration: 0.5 }}>
        <Chip x={650} y={472} label={L.straightChip} color={ACC} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: where it serves you ---------- */

const TILES: Array<{ x: number; kind: "vacuum" | "warehouse" | "indoor" }> = [
  { x: 115, kind: "vacuum" },
  { x: 365, kind: "warehouse" },
  { x: 615, kind: "indoor" },
];

function StepEverywhere({ labels: L }: { labels: RbSlamLabels }) {
  const names = [L.vacuum, L.warehouse, L.indoor];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
      {TILES.map((t, i) => (
        <motion.g key={t.kind} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.25, ...EASE }}>
          <rect x={t.x} y={180} width={230} height={240} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <g transform={`translate(${t.x - 115} 0)`}>
            <MiniMapTile kind={t.kind} />
          </g>
          <Lbl x={t.x + 115} y={444} size={12} fill="var(--ink-2)">
            {names[i]}
          </Lbl>
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.5 }}>
        <Chip x={480} y={482} label={L.footer} color={ACC} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}
