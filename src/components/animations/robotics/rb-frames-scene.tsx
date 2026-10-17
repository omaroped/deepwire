"use client";

/* ============================================================
   Rb-frames guided scene (960×540) — DWG RBT-09 · FRAMES
   The through-line: one point, many answers — the frame decides.
   1. one ball that never moves; three axis rigs around it —
      world (floor corner), base (rover), camera (eye) — and
      three chips reading DIFFERENT numbers for the SAME ball
   2. the transform base→camera — a measured translation run
      (DimLine + arrowhead) plus a rotation arc; one "R · t"
      chip; the ball's two number chips tie through the edge
   3. the tree answers — world → base → camera → ball pills; a
      query pulse walks ball→world, lighting every hop it crosses
   4. turn the camera 40° (phase rides stepT): the ball is frozen,
      the camera chip flickers to new numbers, the world chip
      stays — numbers move, truth doesn't
   5. everywhere — the tree again under the tf2 badge; an arm, a
      rover and a camera all ask questions between frames
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, DimLine } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbFramesLabels } from "./rb-frames-scene-labels";
import {
  arrowHead,
  TriadGlyph,
  EyeGlyph,
  RoverGlyph,
  FloorPatch,
  BallGlyph,
  FrameChip,
  TreeChain,
  MiniTaskGlyph,
} from "./rb-frames-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;

/* the same ball read by three frames — explicit schematic numbers */
const NUM_WORLD = "(3.2, 1.4) m";
const NUM_BASE = "(0.8, 0.6) m";
const NUM_CAM = "(2.1, −0.9) m";
const NUM_CAM_ROT = "(1.0, −2.0) m";

export function RbFramesScene({ step, stepT = 0, labels }: GuidedSceneProps<RbFramesLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-09 · FRAMES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFrames labels={L} /> : null}
      {step === 1 ? <StepTransform labels={L} /> : null}
      {step === 2 ? <StepTree labels={L} /> : null}
      {step === 3 ? <StepRotate labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEverywhere labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: one ball, three frames ---------- */

type Frame = { x: number; y: number; chipY: number; color: string; name: string; num: string; patch?: boolean; rover?: boolean; hollow?: boolean };

function StepFrames({ labels: L }: { labels: RbFramesLabels }) {
  const ball = { x: 480, y: 292 };
  const frames: Frame[] = [
    { x: 180, y: 388, chipY: 444, color: GREEN, name: L.nWorld, num: NUM_WORLD, patch: true },
    { x: 742, y: 356, chipY: 444, color: ACC, name: L.nBase, num: NUM_BASE, rover: true },
    { x: 620, y: 176, chipY: 232, color: VIOLET, name: L.nCamera, num: NUM_CAM, hollow: true },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the one point — it never moves */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, ...EASE }} style={{ transformOrigin: `${ball.x}px ${ball.y}px` }}>
        <Aura x={ball.x} y={ball.y} r={44} color={CYAN} pulse={false} />
        <BallGlyph x={ball.x} y={ball.y} />
      </motion.g>

      {/* every frame sights the same point */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.6 }}>
        {frames.map((f) => (
          <line key={f.name} x1={f.x} y1={f.y} x2={ball.x} y2={ball.y} stroke={f.color} strokeWidth={1.4} strokeDasharray="3 6" opacity={0.5} />
        ))}
      </motion.g>

      {/* three axis rigs: world (floor corner), base (rover), camera (eye) */}
      {frames.map((f, i) => (
        <motion.g key={f.name} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.25, ...EASE }} style={{ transformOrigin: `${f.x}px ${f.y}px` }}>
          {f.patch ? <FloorPatch x={f.x} y={f.y} color={f.color} /> : null}
          {f.rover ? <RoverGlyph x={f.x} y={f.y + 38} /> : null}
          {f.hollow ? <EyeGlyph x={f.x} y={f.y} color={f.color} /> : null}
          <TriadGlyph x={f.x} y={f.y} color={f.color} hollow={f.hollow} />
        </motion.g>
      ))}

      {/* three DIFFERENT answers for the same ball */}
      {frames.map((f, i) => (
        <motion.g key={f.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 + i * 0.25, ...EASE }}>
          <FrameChip x={f.x === 620 ? 716 : f.x} y={f.chipY} name={f.name} num={f.num} color={f.color} />
        </motion.g>
      ))}

      <Lbl x={480} y={480} size={12.5} fill="var(--ink-2)">{L.s0Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: the transform base→camera ---------- */

function StepTransform({ labels: L }: { labels: RbFramesLabels }) {
  const B = { x: 260, y: 350 };
  const C = { x: 700, y: 190 };
  const dist = Math.hypot(C.x - B.x, C.y - B.y);
  const ux = (C.x - B.x) / dist;
  const uy = (C.y - B.y) / dist;
  const ang = (Math.atan2(C.y - B.y, C.x - B.x) * 180) / Math.PI;
  const ex = C.x - 54 * ux;
  const ey = C.y - 54 * uy;
  const arcR = 56;
  const s = { x: B.x + arcR * Math.cos(rad(-64)), y: B.y + arcR * Math.sin(rad(-64)) };
  const e = { x: B.x + arcR * Math.cos(rad(-24)), y: B.y + arcR * Math.sin(rad(-24)) };
  const rp = { x: B.x + 80 * Math.cos(rad(-44)), y: B.y + 80 * Math.sin(rad(-44)) };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the two frames, each with the ball's numbers in it */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, ...EASE }} style={{ transformOrigin: `${B.x}px ${B.y}px` }}>
        <RoverGlyph x={B.x} y={B.y + 36} />
        <TriadGlyph x={B.x} y={B.y} color={ACC} zDir="ul" />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <FrameChip x={260} y={444} name={L.nBase} num={NUM_BASE} color={ACC} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: `${C.x}px ${C.y}px` }}>
        <EyeGlyph x={C.x} y={C.y} color={VIOLET} />
        <TriadGlyph x={C.x} y={C.y} color={VIOLET} hollow mirrorX zDir="ul" />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <FrameChip x={830} y={190} name={L.nCamera} num={NUM_CAM} color={VIOLET} w={164} />
      </motion.g>

      {/* the transform: a measured translation run + a rotation arc */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.45 }}>
        <DimLine x1={B.x} y1={B.y} x2={ex} y2={ey} color={ACC} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 0.3 }}>
        {arrowHead(ex, ey, ang, ACC, 9)}
        <Lbl x={480} y={244} size={12.5} weight={600} fill={ACC}>{L.transLabel}</Lbl>
      </motion.g>
      <motion.path d={`M ${s.x} ${s.y} A ${arcR} ${arcR} 0 0 1 ${e.x} ${e.y}`} fill="none" stroke={VIOLET} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.45, duration: 0.6, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.95, duration: 0.3 }}>
        {arrowHead(e.x, e.y, -24 + 90, VIOLET)}
        <Lbl x={rp.x} y={rp.y} size={12.5} weight={600} fill={VIOLET}>{L.rotLabel}</Lbl>
      </motion.g>

      {/* one chip converts the ball's numbers between the two frames */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.15, ...EASE }} style={{ transformOrigin: "480px 322px" }}>
        <Chip x={480} y={322} label="R · t" color={ACC} fontSize={13.5} h={30} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.5 }}>
        <line x1={312} y1={425} x2={449} y2={331} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 6" opacity={0.7} />
        <line x1={752} y1={214} x2={513} y2={312} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 6" opacity={0.7} />
      </motion.g>

      <Lbl x={480} y={480} size={12.5} fill="var(--ink-2)">{L.s1Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the tree answers ---------- */

const TREE_X = 430;
/* pulse arrival fractions per node (world, base, camera, ball) */
const LITF = [0.91, 0.577, 0.244, 0.02];

function StepTree({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [GREEN, ACC, VIOLET, CYAN];
  const ys = [156, 238, 320, 402];
  const W = 210;
  const H = 44;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      <TreeChain x={TREE_X} ys={ys} w={W} h={H} names={names} colors={colors} />

      {/* one transform chip rides each branch */}
      {ys.slice(0, -1).map((y, i) => (
        <motion.g key={names[i]} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.15, ...EASE }} style={{ transformOrigin: `620px ${(y + ys[i + 1]) / 2}px` }}>
          <Chip x={620} y={(y + ys[i + 1]) / 2} label="R · t" color={colors[i + 1]} fontSize={12} h={26} />
        </motion.g>
      ))}

      {/* a query pulse walks ball→world, lighting every hop */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.4 }}>
        <Lbl x={430} y={444} size={12.5} fill={CYAN}>{L.query}</Lbl>
      </motion.g>
      <motion.g initial={{ y: 402 }} animate={{ y: [402, 361, 320, 279, 238, 197, 156] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1], ease: "linear" }}>
        <motion.circle cx={TREE_X} r={5.5} fill={ACC} className="dw-glow-robotics" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.08, 0.333, 0.383, 0.667, 0.717, 1] }} />
      </motion.g>
      {ys.map((y, i) => (
        <motion.rect key={names[i]} x={TREE_X - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2} fill="none" stroke={colors[i]} strokeWidth={3.5}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2.3, delay: 1.5, times: [0, Math.max(0.001, LITF[i] - 0.015), LITF[i], 1] }} />
      ))}

      <Lbl x={480} y={480} size={12.5} fill="var(--ink-2)">{L.s2Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: turn the camera, the numbers jump ---------- */

function StepRotate({ labels: L, stepT }: { labels: RbFramesLabels; stepT: number }) {
  const C = { x: 330, y: 280 };
  /* deterministic beat: the sweep phase rides stepT — the first 0.62 of
     the step turns the rig, the framer keyframes land the rest with EASE */
  const phase = clamp01(stepT / 0.62);
  const rotFrom = Math.round(phase * 400) / 10;
  const arcR = 74;
  const p0 = { x: C.x + arcR, y: C.y };
  const p1 = { x: C.x + arcR * Math.cos(rad(40)), y: C.y + arcR * Math.sin(rad(40)) };
  const dp = { x: C.x + 96 * Math.cos(rad(20)), y: C.y + 96 * Math.sin(rad(20)) };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the frozen truth — the ball never moves */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, ...EASE }} style={{ transformOrigin: "640px 280px" }}>
        <Aura x={640} y={280} r={40} color={CYAN} pulse={false} />
        <BallGlyph x={640} y={280} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <line x1={414} y1={280} x2={622} y2={280} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 6" opacity={0.6} />
        <Lbl x={640} y={332} size={12.5} fill="var(--ink-2)">{L.ballStatic}</Lbl>
      </motion.g>

      {/* the 40° sweep the rig is about to ride */}
      <motion.path d={`M ${p0.x} ${p0.y} A ${arcR} ${arcR} 0 0 1 ${p1.x} ${p1.y}`} fill="none" stroke={VIOLET} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.7, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.3 }}>
        {arrowHead(p1.x, p1.y, 130, VIOLET)}
        <Lbl x={dp.x} y={dp.y} size={12.5} weight={700} fill={VIOLET}>40°</Lbl>
      </motion.g>

      {/* the camera rig turns in place — the phase rides stepT */}
      <motion.g
        initial={{ opacity: 0, rotate: rotFrom }}
        animate={{ opacity: 1, rotate: [rotFrom, 40] }}
        transition={{ opacity: { delay: 0.2, duration: 0.4 }, rotate: { delay: 0.55, duration: 1.35, ease: EASE.ease } }}
        style={{ transformOrigin: `${C.x}px ${C.y}px` }}
      >
        <EyeGlyph x={C.x} y={C.y} color={VIOLET} />
        <TriadGlyph x={C.x} y={C.y} color={VIOLET} hollow />
      </motion.g>

      {/* the camera-frame chip: the readout flickers to new numbers */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={230} y={402} width={200} height={48} rx={10} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
        <Lbl x={330} y={419} size={12.5} weight={700} fill={VIOLET}>{L.nCamera}</Lbl>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0.85, 0, 0] }} transition={{ duration: 2.6, times: [0, 0.55, 0.62, 0.66, 0.7, 1] }}>
          <Lbl x={330} y={438} size={14} weight={700} fill="var(--ink-2)">{NUM_CAM}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 0.15, 1, 1] }} transition={{ duration: 2.6, times: [0, 0.55, 0.62, 0.66, 0.7, 1] }}>
          <Lbl x={330} y={438} size={14} weight={700} fill={VIOLET}>{NUM_CAM_ROT}</Lbl>
        </motion.g>
      </motion.g>

      {/* the world chip does not move a digit */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <FrameChip x={790} y={420} name={L.nWorld} num={NUM_WORLD} color={GREEN} w={180} />
        <Lbl x={790} y={462} size={12} weight={600} fill={GREEN}>{L.stays}</Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 0.5 }}>
        <Chip x={480} y={478} label={L.verdict} color={ACC} fontSize={13} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: everywhere — the shared language ---------- */

function StepEverywhere({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [GREEN, ACC, VIOLET, CYAN];
  const rows = [
    { y: 192, kind: "arm" as const, color: AMBER, name: L.usrArm },
    { y: 290, kind: "rover" as const, color: ACC, name: L.usrRover },
    { y: 388, kind: "eye" as const, color: VIOLET, name: L.usrEye },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the tree again — now a shared vocabulary */}
      <TreeChain x={250} ys={[168, 240, 312, 384]} w={180} h={40} names={names} colors={colors} size={13.5} />

      {/* every robot broadcasts into tf2 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <line x1={344} y1={168} x2={398} y2={168} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 5" />
        <Chip x={430} y={168} label="tf2" color={ACC} fontSize={13} h={30} />
      </motion.g>

      {/* questions between frames, everywhere */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={560} y={140} width={340} height={300} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <line x1={576} y1={243} x2={884} y2={243} stroke="var(--hairline)" strokeWidth={1.2} />
        <line x1={576} y1={337} x2={884} y2={337} stroke="var(--hairline)" strokeWidth={1.2} />
      </motion.g>
      {rows.map((r, i) => (
        <motion.g key={r.kind} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
          <MiniTaskGlyph kind={r.kind} x={606} y={r.y} color={r.color} />
          <Lbl x={748} y={r.y + 1} size={12.5} fill="var(--ink)">{r.name}</Lbl>
        </motion.g>
      ))}

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.5 }}>
        <Chip x={480} y={478} label={L.summary} color={ACC} fontSize={13} h={28} />
      </motion.g>
    </motion.g>
  );
}
