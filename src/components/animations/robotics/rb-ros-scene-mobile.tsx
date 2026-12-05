"use client";

/* ============================================================
   Rb-ros scene — MOBILE composition (FL65-RBFIT band, w0b).
   The old D13 phone composition was authored 390×680 and the
   stage svg CLIPPED the first view on every phone surface
   (the census 7e7136a9's 353–357 tall-svg class, svgOver
   352.8/356.5 — the law rb-ros-phone-fit born RED 20/20 in
   50a8efdd). This redo adopts the ACCEPTED rb-ik 6b578a8d
   band pattern, layout never text:
     - the stage svg OWNS the first-view band: a bare 390×228
       svg authored at the phone width (16 u stays ≥ 12 px
       rendered at BOTH 360 and 390),
     - the teaching prose (roles, Hz rows, captions, notes)
       moves to the shared MPanel HTML card portaled into the
       narration card (rb-mobile-stage) — nothing shrunk
       (panel text 12.5–15 px, the accepted MPanel idiom),
       nothing hidden (every retired in-svg string re-appears
       in the panel verbatim),
     - the CI-pinned meaning survives: the wheel still rides
       M_DRIVER_X = 298 (the /driver column), the TF chain
       stays centred on M_TF_X = 195 with the chips lane at
       300 and the tf2/rate pills INSIDE the span (145/245),
     - the pipes ARE the kit's TopicPipe (the pure packet
       engine, phases over the SAME TOPICS_DUR/FLOW_DUR), the
       step-4 rover is the rb-kit MobileRobotGlyph on the
       SAME metre world through per-box fitView derivations,
       the TF tree keeps the desktop's stepT pen law.
   One importer: rb-ros-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross } from "../shared";
import type { RbRosLabels } from "./rb-ros-scene-labels";
import {
  arrowHead, clamp01, EyeGlyph, BrainGlyph, GearGlyph, NodeWheelIcon,
  PhotoFrameGlyph, CmdArrowGlyph, TopicPipe, MetreFloor,
  ROS_HZ, TOPICS_DUR, FLOW_DUR,
} from "./rb-ros-kit";
import { MobileRobotGlyph, fitView, makeView, type View } from "./rb-kit";
import { MPanel, MHint, MRow } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/** the stage svg OWNS the first-view band (rb-ros-phone-fit): a bare
 *  390×228 svg — the accepted IkStage shape (rb-ik 6b578a8d). */
function RoStage({ ariaLabel, children }: { ariaLabel: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 390 228" className="block h-auto w-full" role="group" aria-label={ariaLabel} style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}>
      <rect x={0} y={0} width={390} height={228} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={387} height={225} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
      {children}
    </svg>
  );
}

/** phone chrome for the rb-ros scene: the title is sr-only (the panel
 *  head carries it visually) — the accepted RbIkMobileScene shape. */
export function RbRosMobileScene({ labels: L, children }: { labels: RbRosLabels; children: React.ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

/** the teaching panel's head row: title + DWG tag (15/12 px) — the
 *  chrome the short band no longer carries (the ICapHead pattern). */
function RCapHead({ labels: L }: { labels: RbRosLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-04 · ROS GRAPH</span>
    </div>
  );
}

/* a muted footer line in the panel (12.5 px, the accepted MNote shape) */
function RNote({ children }: { children: React.ReactNode }) {
  return <p dir="auto" className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{children}</p>;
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

/* the two pipe bands (band units): /image rides the upper,
   /cmd_vel the lower — the SAME TopicPipe the desktop draws */
const M_BAND_IMG = { x0: 121, x1: 243, y: 68 } as const;
const M_BAND_CMD = { x0: 121, x1: 243, y: 156 } as const;

/* the /driver column: the node chip AND its wheel share ONE x — the
   wheel turns BECAUSE the driver receives the commands (ORDERS 10:19
   fix 1: the glyph is tied to the node that turns it, CI-pinned) */
export const M_DRIVER_X = 298;

/* the step-4 metre world, fitted per box (fitView — no hand placement);
   the band cards give each floor a 150×88 box centred at cy 118 */
const M_BOX = { w: 150, h: 88 } as const;
const M_FIT = fitView({ minX: 0, minY: 0, maxX: 1.6, maxY: 0.6 }, M_BOX.w, M_BOX.h, 6);
function mboxView(cx: number, cy: number): View {
  return makeView({ x: M_FIT.origin.x + (cx - M_BOX.w / 2), y: M_FIT.origin.y + (cy - M_BOX.h / 2) }, M_FIT.pxPerM);
}
const MVIEW_SIM = mboxView(101, 118);
const MVIEW_METAL = mboxView(289, 118);
const M_WORLD = { wM: 1.6, hM: 0.6, cellM: 0.2, obstacle: { c: 2, r: 1 } as const, pose: { x: 0.9, y: 0.3, th: 0 } };

/* ---------- step 1: the monolith splits into three nodes ---------- */

const M_NODES = [
  { name: "/camera", role: "roleCamera", color: CYAN, Glyph: EyeGlyph, y: 76 },
  { name: "/planner", role: "rolePlanner", color: VIOLET, Glyph: BrainGlyph, y: 122 },
  { name: "/driver", role: "roleDriver", color: AMBER, Glyph: GearGlyph, y: 168 },
] as const;

export function MStepNodes({ labels: L }: { labels: RbRosLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <RoStage ariaLabel={L.title}>
        {/* the monolith, crossed out, then gone */}
        <motion.g animate={{ opacity: [1, 1, 0] }} transition={{ delay: 1.25, duration: 0.65, times: [0, 0.4, 1] }}>
          <rect x={133} y={16} width={124} height={28} rx={10} fill="var(--panel)" stroke={DANGER} strokeWidth={1.6} strokeDasharray="7 5" />
          <Lbl x={189} y={34.5} size={16} fill={INK2}>{L.monolith}</Lbl>
          <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.45, ...EASE }}
            style={{ transformOrigin: "257px 30px" }}>
            <Cross x={257} y={30} size={16} color={DANGER} />
          </motion.g>
        </motion.g>

        {/* three node cards, stacked (phone reads top-to-bottom) */}
        {M_NODES.map((n, i) => (
          <motion.g key={n.name} initial={{ opacity: 0, x: 0, y: -8 }} animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.5 + i * 0.25, ...EASE }}>
            <rect x={40} y={n.y - 19} width={310} height={38} rx={10} fill="var(--card)" stroke={n.color} strokeWidth={2} />
            <n.Glyph x={70} y={n.y} />
            <Lbl x={92} y={n.y + 0.5} size={16} weight={700} anchor="start" fill={n.color}>{n.name}</Lbl>
          </motion.g>
        ))}
      </RoStage>
      <MPanel>
        <RCapHead labels={L} />
        <MHint text={L.s1Hint} />
        {M_NODES.map((n) => (
          <MRow key={n.name} label={n.name} value={L[n.role]} color={n.color} />
        ))}
        <RNote>{L.splitNote}</RNote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- steps 2–3: the named pipes and their packets ---------- */

function MPipes({ stepT, flow }: { stepT: number; flow: boolean }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* upper band: /camera → /planner, the /image pipe at 30 Hz */}
      <NodeChip x={66} y={M_BAND_IMG.y} color={CYAN} name="/camera" d={0.1} />
      <NodeChip x={298} y={M_BAND_IMG.y} color={VIOLET} name="/planner" d={0.2} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
        <TopicPipe x0={M_BAND_IMG.x0} x1={M_BAND_IMG.x1} y={M_BAND_IMG.y} color={CYAN}
          hz={ROS_HZ.image} stepT={stepT} stepDur={TOPICS_DUR}
          payload={flow ? <PhotoFrameGlyph /> : undefined} />
        {arrowHead(M_BAND_IMG.x1 + 2, M_BAND_IMG.y, 0, CYAN, 8)}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.4 }}>
        <Chip x={182} y={24} label="/image" color={CYAN} fontSize={16} h={28} />
      </motion.g>

      {/* lower band: /planner → /driver, the /cmd_vel pipe at 20 Hz */}
      <NodeChip x={66} y={M_BAND_CMD.y} color={VIOLET} name="/planner" d={0.3} />
      <NodeChip x={M_DRIVER_X} y={M_BAND_CMD.y} color={AMBER} name="/driver" d={0.4} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.5 }}>
        <TopicPipe x0={M_BAND_CMD.x0} x1={M_BAND_CMD.x1} y={M_BAND_CMD.y} color={VIOLET}
          hz={ROS_HZ.cmdVel} stepT={stepT} stepDur={flow ? FLOW_DUR : TOPICS_DUR}
          payload={flow ? <CmdArrowGlyph /> : undefined} />
        {arrowHead(M_BAND_CMD.x1 + 2, M_BAND_CMD.y, 0, VIOLET, 8)}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 0.4 }}>
        <Chip x={182} y={112} label="/cmd_vel" color={VIOLET} fontSize={16} h={28} />
      </motion.g>
    </motion.g>
  );
}

export function MStepTopics({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <RoStage ariaLabel={L.title}>
        <MPipes stepT={stepT} flow={false} />
      </RoStage>
      <MPanel>
        <RCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <MRow label="/image" value={L.hzImage} color={CYAN} />
        <MRow label="/cmd_vel" value={L.hzCmd} color={VIOLET} />
        <RNote>{L.capImage}</RNote>
        <RNote>{L.capCmd}</RNote>
        <RNote>{L.wireNote}</RNote>
      </MPanel>
    </motion.div>
  );
}

export function MStepFlow({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <RoStage ariaLabel={L.title}>
        <MPipes stepT={stepT} flow />
        {/* the driver's wheel turns while commands land — parked on the
            /driver column (M_DRIVER_X), the node that turns it. ORDERS
            04:17 reopen: on the 196 lane the wide talk chip's right end
            reached the wheel (390, both langs) — the wheel keeps the
            column and lifts into the free pocket between the two pipe
            bands (planner chip bottom 84 / driver chip top 140), the
            stem ties it to the driver that turns it. Same x, same r,
            same spin; nothing shrunk, nothing hidden. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
          <line x1={M_DRIVER_X} y1={112 + 14} x2={M_DRIVER_X} y2={140 - 2}
            stroke={AMBER} strokeWidth={1.6} opacity={0.5} />
          <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
            style={{ transformOrigin: `${M_DRIVER_X}px 112px` }}>
            <NodeWheelIcon x={M_DRIVER_X} y={112} />
          </motion.g>
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, ...EASE }}>
          <Chip x={160} y={196} label={L.talkChip} color="var(--mod-robotics)" fontSize={16} h={28} />
        </motion.g>
      </RoStage>
      <MPanel>
        <RCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <MRow label="/image" value={L.hzImage} color={CYAN} />
        <MRow label="/cmd_vel" value={L.hzCmd} color={VIOLET} />
        <RNote>{L.rateNote}</RNote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4: same code on SIM and METAL ---------- */

export function MStepSim({ labels: L }: { labels: RbRosLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <RoStage ariaLabel={L.title}>
        {/* the two columns: the SAME world, ONE fitView per box */}
        <motion.g initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
          <rect x={12} y={26} width={178} height={146} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={101} y={50} size={16} weight={700} fill={CYAN}>{L.colSim}</Lbl>
          <MetreFloor view={MVIEW_SIM} wM={M_WORLD.wM} hM={M_WORLD.hM} cellM={M_WORLD.cellM} obstacle={M_WORLD.obstacle} fake />
          <MobileRobotGlyph pose={M_WORLD.pose} view={MVIEW_SIM} />
        </motion.g>
        <motion.g initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
          <rect x={200} y={26} width={178} height={146} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
          <Lbl x={289} y={50} size={16} weight={700} fill={AMBER}>{L.colMetal}</Lbl>
          <MetreFloor view={MVIEW_METAL} wM={M_WORLD.wM} hM={M_WORLD.hM} cellM={M_WORLD.cellM} obstacle={M_WORLD.obstacle} />
          <MobileRobotGlyph pose={M_WORLD.pose} view={MVIEW_METAL} />
        </motion.g>

        {/* the verdict */}
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.6, ...EASE }} style={{ transformOrigin: "195px 200px" }}>
          <Check x={112} y={200} size={16} color={GREEN} />
          <Chip x={205} y={200} label={L.sameCode} color={GREEN} fontSize={16} h={28} />
        </motion.g>
      </RoStage>
      <MPanel>
        <RCapHead labels={L} />
        <MHint text={L.s4Hint} />
        <MRow label={L.colSim} value={L.simSub} color={CYAN} />
        <MRow label={L.colMetal} value={L.metalSub} color={AMBER} />
        <RNote>{L.simNote}</RNote>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5: the TF tree, vertical in the band ----------
   The chain is CENTRED (M_TF_X = the composition centre, ORDERS
   10:19 fix 2) and the tf2 + rate pills head the tree INSIDE its
   span — the /tf rate describes every edge of this tree. */
export const M_TF_X = 195; /* the centred chain = the composition centre */
export const M_TF_CHIP_X = 318; /* the transform chips' lane (right of the nodes) */
export const M_TF_NODE_HALF = 50; /* half a tree node: the widest name (camera) + air */
export const M_TF2_X = 145; /* the tf2 header pill */
export const M_TF_HZ_X = 245; /* the /tf rate header pill */
const M_TF = [
  { y: 58, name: "world", color: GREEN },
  { y: 104, name: "base", color: "var(--mod-robotics)" },
  { y: 150, name: "camera", color: CYAN },
  { y: 196, name: "ball", color: AMBER },
] as const;

export function MStepTf({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  const tfChips = [L.tfT1, L.tfT2, L.tfT3];
  const edgeColors = ["var(--mod-robotics)", CYAN, VIOLET];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <RoStage ariaLabel={L.title}>
        {/* the tree speaks tf2 — the /tf badge rides the tree's header,
            inside the chain's span (anchored, CI-pinned) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.4 }}>
          <Chip x={M_TF2_X} y={22} label="tf2" color="var(--mod-robotics)" fontSize={16} h={26} />
          <Chip x={M_TF_HZ_X} y={22} label={L.hzTf} color={GREEN} fontSize={16} h={26} />
        </motion.g>

        {M_TF.map((n, i) => (
          <motion.g key={n.name} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.25, ...EASE }} style={{ transformOrigin: `${M_TF_X}px ${n.y}px` }}>
            <rect x={M_TF_X - M_TF_NODE_HALF} y={n.y - 16} width={M_TF_NODE_HALF * 2} height={32} rx={16} fill="var(--card)" stroke={n.color} strokeWidth={2} />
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
                <line x1={M_TF_X + 6} y1={mid} x2={M_TF_CHIP_X - 66} y2={mid} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 4" opacity={0.8} />
                <Chip x={M_TF_CHIP_X} y={mid} label={tfChips[k]} color={edgeColors[k]} fontSize={16} h={26} />
              </g>
            </g>
          );
        })}
      </RoStage>
      <MPanel>
        <RCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <MRow label="/tf" value={L.hzTf} color={GREEN} />
        <RNote>{L.tfSummary}</RNote>
      </MPanel>
    </motion.div>
  );
}
