"use client";

/* ============================================================
   Rb-ros scene — MOBILE composition (D13 phone, 390).
   Below 640 px the 960×540 stage fell under the 11-px rendered
   law; this composition is authored AT the phone width (viewBox
   390×680, rendered ≈ 358 px — the accepted D8 pattern):
   title 18 u (≈ 16.5 px rendered), nothing authored under 16 u:
   the vt stage scale lands 16 u at ≈12.7 px @360 / ≈13.9 px @390
   (the 17:25 fix lane: ≥12 px rendered at BOTH 360 AND 390).
   Same truth, zero copied math:
   the pipes ARE the kit's TopicPipe (the pure packet engine,
   phases a function of stepT over the SAME TOPICS_DUR/FLOW_DUR
   the desktop uses, imported from rb-ros-kit), the step-4 rover
   is the rb-kit MobileRobotGlyph on the SAME metre world at the
   SAME pose through per-box fitView derivations, and the TF
   tree keeps the desktop's stepT pen law. The graph reads
   top-to-bottom on the phone: nodes stacked, one pipe band per
   topic, the sim/metal pair side by side, the TF tree vertical.
   One importer: rb-ros-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import type { RbRosLabels } from "./rb-ros-scene-labels";
import {
  arrowHead, clamp01, EyeGlyph, BrainGlyph, GearGlyph, NodeWheelIcon,
  PhotoFrameGlyph, CmdArrowGlyph, TopicPipe, MetreFloor,
  ROS_HZ, TOPICS_DUR, FLOW_DUR,
} from "./rb-ros-kit";
import { MobileRobotGlyph, fitView, makeView, type View } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* greedy wrap at 42 chars — at 16 u a 42-char line is ≈345 px,
   inside the 390 lane with margins (the 16-u law) */
const wrapLines = (s: string): string[] => {
  if (s.length <= 42) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 42 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  /* the 3-line block starts at 53: the 18-u title's bbox grazed the
     48 start at 16 u (the ai s1 lesson) */
  const ys = lines.length >= 3 ? [53, 74, 95] : lines.length === 2 ? [59, 81] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

function NoteLines({ text, y, max = 3 }: { text: string; y: number; max?: number }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, max);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 21} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* a node chip: rounded card + name (16 u) — the phone's node card */
function NodeChip({ x, y, color, name, d = 0 }: {
  x: number; y: number; color: string; name: string; d?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: d, ...EASE }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <rect x={x - 52} y={y - 16} width={104} height={32} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Lbl x={x} y={y + 0.5} size={16} weight={700} fill={color}>{name}</Lbl>
    </motion.g>
  );
}

/* the two pipe bands (screen px, phone): /image rides the upper,
   /cmd_vel the lower — the SAME TopicPipe the desktop draws */
const M_BAND_IMG = { x0: 121, x1: 243, y: 170 } as const;
const M_BAND_CMD = { x0: 121, x1: 243, y: 320 } as const;

/* the /driver column: the node chip AND its wheel share ONE x — the
   wheel turns BECAUSE the driver receives the commands (ORDERS 10:19
   fix 1: the glyph is tied to the node that turns it, CI-pinned) */
export const M_DRIVER_X = 298;

/* the step-4 metre world, fitted per box (fitView — no hand placement) */
const M_BOX = { w: 155, h: 128 } as const;
const M_FIT = fitView({ minX: 0, minY: 0, maxX: 1.6, maxY: 0.6 }, M_BOX.w, M_BOX.h, 6);
function mboxView(cx: number, cy: number): View {
  return makeView({ x: M_FIT.origin.x + (cx - M_BOX.w / 2), y: M_FIT.origin.y + (cy - M_BOX.h / 2) }, M_FIT.pxPerM);
}
const MVIEW_SIM = mboxView(104, 240);
const MVIEW_METAL = mboxView(287, 240);
const M_WORLD = { wM: 1.6, hM: 0.6, cellM: 0.2, obstacle: { c: 2, r: 1 } as const, pose: { x: 0.9, y: 0.3, th: 0 } };

const M_HINTS = (L: RbRosLabels) => [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];

/* the card subs wrap inside their 176-u card at 16 u (the EN sim sub
   is 28 chars ≈ 230 px — two lines at y 329/350, inside the card) */
const subLines = (s: string): string[] => s.split(", ").flatMap(wrapLines).slice(0, 2);

export function RbRosMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: RbRosLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG RBT-04 · ROS GRAPH" accentVar="var(--mod-robotics)" w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      <Hint text={M_HINTS(L)[step] ?? L.s1Hint} />
      {step === 0 ? <MNodes labels={L} /> : null}
      {step === 1 ? <MTopics labels={L} stepT={stepT} /> : null}
      {step === 2 ? <MFlow labels={L} stepT={stepT} /> : null}
      {step === 3 ? <MSim labels={L} /> : null}
      {step === 4 ? <MTf labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the monolith splits into three nodes ---------- */

const M_NODES = [
  { name: "/camera", role: "roleCamera", color: CYAN, Glyph: EyeGlyph, y: 210 },
  { name: "/planner", role: "rolePlanner", color: VIOLET, Glyph: BrainGlyph, y: 292 },
  { name: "/driver", role: "roleDriver", color: AMBER, Glyph: GearGlyph, y: 374 },
] as const;

function MNodes({ labels: L }: { labels: RbRosLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the monolith, crossed out, then gone */}
      <motion.g animate={{ opacity: [1, 1, 0] }} transition={{ delay: 1.25, duration: 0.65, times: [0, 0.4, 1] }}>
        <rect x={115} y={122} width={160} height={54} rx={12} fill="var(--panel)" stroke={DANGER} strokeWidth={2} strokeDasharray="9 7" />
        <Lbl x={195} y={145} size={16} fill={INK2}>{L.monolith}</Lbl>
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.45, ...EASE }}
          style={{ transformOrigin: "195px 149px" }}>
          <Cross x={195} y={158} size={18} color={DANGER} />
        </motion.g>
      </motion.g>

      {/* three node cards, stacked (phone reads top-to-bottom) */}
      {M_NODES.map((n, i) => (
        <motion.g key={n.name} initial={{ opacity: 0, x: 0, y: -10 }} animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1.5 + i * 0.25, ...EASE }}>
          <rect x={75} y={n.y - 30} width={240} height={58} rx={12} fill="var(--card)" stroke={n.color} strokeWidth={2} />
          <n.Glyph x={112} y={n.y - 2} />
          <Lbl x={138} y={n.y - 6} size={16} weight={700} anchor="start" fill={n.color}>{n.name}</Lbl>
          <Lbl x={138} y={n.y + 15} size={16} anchor="start" fill={INK2}>{L[n.role]}</Lbl>
        </motion.g>
      ))}

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.4 }}>
        <NoteLines text={L.splitNote} y={478} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- steps 2–3: the named pipes and their packets ---------- */

function MPipes({ labels: L, stepT, flow }: {
  labels: RbRosLabels; stepT: number; flow: boolean;
}) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* upper band: /camera → /planner, the /image pipe at 30 Hz */}
      <NodeChip x={66} y={170} color={CYAN} name="/camera" d={0.1} />
      <NodeChip x={298} y={170} color={VIOLET} name="/planner" d={0.2} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
        <TopicPipe x0={M_BAND_IMG.x0} x1={M_BAND_IMG.x1} y={M_BAND_IMG.y} color={CYAN}
          hz={ROS_HZ.image} stepT={stepT} stepDur={TOPICS_DUR}
          payload={flow ? <PhotoFrameGlyph /> : undefined} />
        {arrowHead(M_BAND_IMG.x1 + 2, M_BAND_IMG.y, 0, CYAN, 8)}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.4 }}>
        <Chip x={182} y={170} label="/image" color={CYAN} fontSize={16} h={28} />
        <Lbl x={182} y={200} size={16} fill={INK2}>{L.hzImage}</Lbl>
        <Lbl x={182} y={222} size={16} fill={INK2}>{L.capImage}</Lbl>
      </motion.g>

      {/* lower band: /planner → /driver, the /cmd_vel pipe at 20 Hz */}
      <NodeChip x={66} y={320} color={VIOLET} name="/planner" d={0.3} />
      <NodeChip x={M_DRIVER_X} y={320} color={AMBER} name="/driver" d={0.4} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.5 }}>
        <TopicPipe x0={M_BAND_CMD.x0} x1={M_BAND_CMD.x1} y={M_BAND_CMD.y} color={VIOLET}
          hz={ROS_HZ.cmdVel} stepT={stepT} stepDur={flow ? FLOW_DUR : TOPICS_DUR}
          payload={flow ? <CmdArrowGlyph /> : undefined} />
        {arrowHead(M_BAND_CMD.x1 + 2, M_BAND_CMD.y, 0, VIOLET, 8)}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 0.4 }}>
        <Chip x={182} y={320} label="/cmd_vel" color={VIOLET} fontSize={16} h={28} />
        <Lbl x={182} y={350} size={16} fill={INK2}>{L.hzCmd}</Lbl>
        <Lbl x={182} y={372} size={16} fill={INK2}>{L.capCmd}</Lbl>
      </motion.g>
    </motion.g>
  );
}

function MTopics({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  return (
    <>
      <MPipes labels={L} stepT={stepT} flow={false} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.4 }}>
        <NoteLines text={L.wireNote} y={478} />
      </motion.g>
    </>
  );
}

function MFlow({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  return (
    <>
      <MPipes labels={L} stepT={stepT} flow />
      {/* the driver's wheel turns while commands land — parked on the
          /driver column (M_DRIVER_X), the node that turns it */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
          style={{ transformOrigin: `${M_DRIVER_X}px 374px` }}>
          <NodeWheelIcon x={M_DRIVER_X} y={374} />
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.4 }}>
        <NoteLines text={L.rateNote} y={436} max={5} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, ...EASE }}>
        <Chip x={195} y={560} label={L.talkChip} color="var(--mod-robotics)" fontSize={16} />
      </motion.g>
    </>
  );
}

/* ---------- step 4: same code on SIM and METAL ---------- */

function MSim({ labels: L }: { labels: RbRosLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the two columns: the SAME world, ONE fitView per box */}
      <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={16} y={130} width={176} height={230} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={104} y={156} size={16} weight={700} fill={CYAN}>{L.colSim}</Lbl>
        <MetreFloor view={MVIEW_SIM} wM={M_WORLD.wM} hM={M_WORLD.hM} cellM={M_WORLD.cellM} obstacle={M_WORLD.obstacle} fake />
        <MobileRobotGlyph pose={M_WORLD.pose} view={MVIEW_SIM} />
        {subLines(L.simSub).map((ln, i) => (
          <Lbl key={i} x={104} y={329 + i * 21} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={198} y={130} width={176} height={230} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={286} y={156} size={16} weight={700} fill={AMBER}>{L.colMetal}</Lbl>
        <MetreFloor view={MVIEW_METAL} wM={M_WORLD.wM} hM={M_WORLD.hM} cellM={M_WORLD.cellM} obstacle={M_WORLD.obstacle} />
        <MobileRobotGlyph pose={M_WORLD.pose} view={MVIEW_METAL} />
        {subLines(L.metalSub).map((ln, i) => (
          <Lbl key={i} x={286} y={329 + i * 21} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </motion.g>

      {/* the three nodes hop across, then the verdict */}
      {["/camera", "/planner", "/driver"].map((name, i) => (
        <NodeChip key={name} x={[75, 195, 315][i]} y={392} color={[CYAN, VIOLET, AMBER][i]} name={name} d={0.9 + i * 0.3} />
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.6, ...EASE }} style={{ transformOrigin: "195px 428px" }}>
        <Check x={130} y={428} size={16} color={GREEN} />
        <Chip x={230} y={428} label={L.sameCode} color={GREEN} fontSize={16} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <NoteLines text={L.simNote} y={478} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 5: the TF tree, vertical on the phone ----------
   The chain is CENTRED (M_TF_X = the composition centre, ORDERS
   10:19 fix 2) and the tf2 + rate pills head the tree INSIDE its
   span — the /tf rate describes every edge of this tree. */
export const M_TF_X = 195; /* the centred chain = the composition centre */
export const M_TF_CHIP_X = 300; /* the transform chips' lane (right of the nodes) */
export const M_TF2_X = 145; /* the tf2 header pill */
export const M_TF_HZ_X = 245; /* the /tf rate header pill */
const M_TF = [
  { y: 158, name: "world", color: GREEN },
  { y: 232, name: "base", color: "var(--mod-robotics)" },
  { y: 306, name: "camera", color: CYAN },
  { y: 380, name: "ball", color: AMBER },
] as const;

function MTf({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  const tfChips = [L.tfT1, L.tfT2, L.tfT3];
  const edgeColors = ["var(--mod-robotics)", CYAN, VIOLET];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the tree speaks tf2 — the /tf badge rides the tree's header,
          inside the chain's span (anchored, CI-pinned) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.4 }}>
        <Chip x={M_TF2_X} y={118} label="tf2" color="var(--mod-robotics)" fontSize={16} h={26} />
        <Chip x={M_TF_HZ_X} y={118} label={L.hzTf} color={GREEN} fontSize={16} h={26} />
      </motion.g>

      {M_TF.map((n, i) => (
        <motion.g key={n.name} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + i * 0.25, ...EASE }} style={{ transformOrigin: `${M_TF_X}px ${n.y}px` }}>
          <rect x={M_TF_X - 58} y={n.y - 16} width={116} height={32} rx={16} fill="var(--card)" stroke={n.color} strokeWidth={2} />
          <Lbl x={M_TF_X} y={n.y + 0.5} size={16} weight={600} fill={n.color}>{n.name}</Lbl>
        </motion.g>
      ))}

      {/* edges draw top-to-bottom — the desktop's stepT pen law */}
      {[0, 1, 2].map((k) => {
        const y1 = M_TF[k].y + 16;
        const y2 = M_TF[k + 1].y - 16;
        const mid = (y1 + y2) / 2;
        return (
          <g key={k}>
            <line x1={M_TF_X} y1={y1} x2={M_TF_X} y2={y2} stroke={edgeColors[k]} strokeWidth={2} opacity={0.2} />
            <path d={`M ${M_TF_X} ${y1} L ${M_TF_X} ${y2}`} fill="none" stroke={edgeColors[k]} strokeWidth={2.6}
              strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(stepT * 3 - k)} 1`} />
            <g opacity={clamp01(stepT * 3 - k - 0.7)}>
              <line x1={M_TF_X + 6} y1={mid} x2={M_TF_CHIP_X - 62} y2={mid} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 4" opacity={0.8} />
              <Chip x={M_TF_CHIP_X} y={mid} label={tfChips[k]} color={edgeColors[k]} fontSize={16} h={26} />
            </g>
          </g>
        );
      })}

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <NoteLines text={L.tfSummary} y={478} />
      </motion.g>
    </motion.g>
  );
}
