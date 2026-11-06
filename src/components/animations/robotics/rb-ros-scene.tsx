"use client";

/* ============================================================
   Rb-ros guided scene (960×540) — DWG RBT-04 · ROS GRAPH
   The through-line: one giant program splits into a talking graph.
   1. nodes — the monolith (crossed out) bursts into three node
      cards: /camera the eye, /planner the brain, /driver the gear
   2. topics — named PIPES with their pinned real rates: /image
      rides camera→planner in cyan (30 Hz), /cmd_vel rides
      planner→driver in violet (20 Hz); the packet streams are a
      pure function of stepT (the kit's packet engine, 3:2 convoy)
   3. flow — the payloads ride the same pipes at the same real-rate
      ratio: photo frames camera→planner, cmd arrows planner→driver,
      the wheel spins — every packet phase deterministic in stepT
   4. sim — SIM grid world vs METAL; the hovering 3-node graph hops
      into the metal column one node at a time: same code. D13: the
      retired box rovers are the rb-kit MobileRobotGlyph now — a
      0.40 × 0.30 m chassis parked at a metre pose on a 1.6 × 0.6 m
      floor patch, through ONE fitView-derived scale (the fsm
      pattern); the same world stands in both columns
   5. tf — the world→base→camera→ball tree draws edge by edge
      (stepT owns the pen), each edge wearing its transform chip,
      and the tf2 badge carries the /tf broadcast rate (50 Hz)
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbRosLabels } from "./rb-ros-scene-labels";
import {
  arrowHead, EyeGlyph, BrainGlyph, GearGlyph, NodeWheelIcon,
  PhotoFrameGlyph, CmdArrowGlyph, TopicPipe, MetreFloor,
  ROS_HZ, TOPICS_DUR, FLOW_DUR,
} from "./rb-ros-kit";
import { MobileRobotGlyph, fitView, makeView, type View } from "./rb-kit";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { StepTf } from "./rb-ros-scene-tf";
import { RbRosMobileScene, MStepNodes, MStepTopics, MStepFlow, MStepSim, MStepTf } from "./rb-ros-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* the two pipes (screen px), camera→planner and planner→driver */
const PIPE_IMG = { x0: 310, x1: 392, y: 260 } as const;
const PIPE_CMD = { x0: 560, x1: 642, y: 260 } as const;

/* the step clocks — now owned by the pure kit (rb-ros-kit) so the
   phone composition and the law test read the SAME constants; the
   scene re-exports them for its existing importers. */
export { TOPICS_DUR, FLOW_DUR };

/* ---------- D13: the metre world + ONE derived view ----------
   The step-4 rover is the rb-kit MobileRobotGlyph (a 0.40 × 0.30 m
   chassis) parked on a 1.6 × 0.6 m floor patch (0.2 m grid, one
   0.2 m obstacle cell — the retired GridWorld, now in metres).
   ONE fitView derives the scale over the world bounds into a
   220 × 120 px content box; each column then places the SAME world
   at its own origin (composition, the fsm BAND_Y pattern): the sim
   box centred at (215, 280), the metal box at (745, 250). Scale
   and the box-fit origin come from fitView; only where the box
   lands per column is composition. At 122.5 px/m the chassis
   draws 49 × 37 px; the robot never overlaps the obstacle cell
   (chassis x 0.7..1.1 m vs obstacle x 0.4..0.6 m). */
/* Exported for the law test (tests/ci/rb-ros.test.mjs): the world
   truth, the box placements and the derived views — the test
   recomputes the fitView arithmetic and the footprint clearance
   from these same values. */
export const WORLD_W = 1.6;
export const WORLD_H = 0.6;
export const CELL_M = 0.2;
export const OBS_CELL = { c: 2, r: 1 } as const; /* x 0.4..0.6, y 0.2..0.4 m */
export const ROBOT_POSE = { x: 0.9, y: 0.3, th: 0 }; /* parked, facing east */
export const SIM_BOX = { cx: 215, cy: 280 };
export const METAL_BOX = { cx: 745, cy: 250 };
export const BOX_W = 220;
export const BOX_H = 120;
const _fit = fitView({ minX: 0, minY: 0, maxX: WORLD_W, maxY: WORLD_H }, BOX_W, BOX_H, 12);
export const ROS_FIT = _fit;
function columnView(cx: number, cy: number): View {
  return makeView(
    { x: _fit.origin.x + (cx - BOX_W / 2), y: _fit.origin.y + (cy - BOX_H / 2) },
    _fit.pxPerM,
  );
}
export const VIEW_SIM = columnView(SIM_BOX.cx, SIM_BOX.cy);
export const VIEW_METAL = columnView(METAL_BOX.cx, METAL_BOX.cy);

/* the three node cards, shared by steps 1–3 */
const NODE_META = (L: RbRosLabels) => [
  { name: "/camera", role: L.roleCamera, color: CYAN, cx: 230 },
  { name: "/planner", role: L.rolePlanner, color: VIOLET, cx: 480 },
  { name: "/driver", role: L.roleDriver, color: AMBER, cx: 730 },
];

function nodeGlyph(i: number, cx: number) {
  if (i === 0) return <EyeGlyph x={cx} y={240} />;
  if (i === 1) return <BrainGlyph x={cx} y={240} />;
  return <GearGlyph x={cx} y={240} />;
}

export function RbRosScene({ step, stepT = 0, labels }: GuidedSceneProps<RbRosLabels>) {
  const L = labels;
  /* ---------- D13 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage fell under the 11-px law; the
     authored 390 composition (the accepted D8 pattern) takes over.
     SSR-safe: server and first client render stay desktop, then
     matchMedia flips (useNarrowViewport). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    /* FL65-RBFIT: the mobile composition owns its 390×228 stage band
       (rb-ros-scene-mobile RoStage — the band the bounded frame gives
       the phone at BOTH 390×844 and 360×740) plus the MPanel HTML
       teaching card that portals to the narration card. The old
       390×680 Scene (title + DWG plate in-svg) is retired here. */
    return (
      <RbRosMobileScene labels={L}>
        {step === 0 ? <MStepNodes labels={L} /> : null}
        {step === 1 ? <MStepTopics labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepFlow labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepSim labels={L} /> : null}
        {step === 4 ? <MStepTf labels={L} stepT={stepT} /> : null}
      </RbRosMobileScene>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG RBT-04 · ROS GRAPH" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepNodes labels={L} /> : null}
      {step === 1 ? <StepTopics labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepFlow labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepSim labels={L} /> : null}
      {step === 4 ? <StepTf labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}


/* ---------- shared: one node card (glyph + name + role) ---------- */

function NodeCard({
  cx, color, name, role, glyph, delay, pop,
}: {
  cx: number; color: string; name: string; role: string;
  glyph: React.ReactNode; delay: number; pop?: boolean;
}) {
  return (
    <motion.g
      initial={pop ? { opacity: 0, scale: 0.5, x: 480 - cx } : { opacity: 0, y: 14 }}
      animate={pop ? { opacity: 1, scale: 1, x: 0 } : { opacity: 1, y: 0 }}
      transition={pop ? { ...EASE, delay, duration: 0.5 } : { delay, ...EASE }}
      style={{ transformOrigin: `${cx}px 260px` }}
    >
      <rect x={cx - 80} y={204} width={160} height={112} rx={12} fill="var(--card)" stroke={color} strokeWidth={2} />
      {glyph}
      <Lbl x={cx} y={278} size={14.5} weight={700} fill={color}>{name}</Lbl>
      <Lbl x={cx} y={298} size={12} fill={INK2}>{role}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 1: the monolith splits into nodes ---------- */

function StepNodes({ labels: L }: { labels: RbRosLabels }) {
  const nodes = NODE_META(L);
  const popDelays = [1.75, 1.5, 2.0]; /* planner first, then outward */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s1Hint}</Lbl>

      {/* the monolith: one giant program, crossed out, then gone */}
      <motion.g animate={{ opacity: [1, 1, 0] }} transition={{ delay: 1.25, duration: 0.65, times: [0, 0.4, 1] }}>
        <rect x={340} y={196} width={280} height={124} rx={14} fill="var(--panel)" stroke={DANGER} strokeWidth={2} strokeDasharray="9 7" />
        <Lbl x={480} y={182} size={13} fill={INK2}>{L.monolith}</Lbl>
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.45, ...EASE }} style={{ transformOrigin: "480px 258px" }}>
          <Cross x={480} y={258} size={26} color={DANGER} />
        </motion.g>
      </motion.g>

      {/* three node cards pop outward from the monolith's center */}
      {nodes.map((n, i) => (
        <NodeCard key={n.name} cx={n.cx} color={n.color} name={n.name} role={n.role}
          glyph={nodeGlyph(i, n.cx)} delay={popDelays[i]} pop />
      ))}

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.4 }}>
        <Lbl x={480} y={470} size={12.5} fill={INK2}>{L.splitNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: topics are named pipes (with their real rates) ---------- */

function StepTopics({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  const topics = [
    { x: 355, label: "/image", color: CYAN, cap: L.capImage, hz: L.hzImage, d: 0.9 },
    { x: 605, label: "/cmd_vel", color: VIOLET, cap: L.capCmd, hz: L.hzCmd, d: 1.15 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s2Hint}</Lbl>
      {NODE_META(L).map((n, i) => (
        <NodeCard key={n.name} cx={n.cx} color={n.color} name={n.name} role={n.role}
          glyph={nodeGlyph(i, n.cx)} delay={0.1 + i * 0.2} />
      ))}

      {/* the two pipes carry their packet streams — a pure function of
          stepT at the real-rate ratio (3 image : 2 command packets) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
        <TopicPipe x0={PIPE_IMG.x0} x1={PIPE_IMG.x1} y={PIPE_IMG.y} color={CYAN}
          hz={ROS_HZ.image} stepT={stepT} stepDur={TOPICS_DUR} />
        <TopicPipe x0={PIPE_CMD.x0} x1={PIPE_CMD.x1} y={PIPE_CMD.y} color={VIOLET}
          hz={ROS_HZ.cmdVel} stepT={stepT} stepDur={TOPICS_DUR} />
        {arrowHead(394, PIPE_IMG.y, 0, CYAN, 8)}
        {arrowHead(644, PIPE_CMD.y, 0, VIOLET, 8)}
      </motion.g>

      {/* the topic chips parked on the pipes, each wearing its pinned rate */}
      {topics.map((t) => (
        <g key={t.label}>
          <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: t.d, ...EASE }} style={{ transformOrigin: `${t.x}px 260px` }}>
            <Chip x={t.x} y={260} label={t.label} color={t.color} fontSize={12.5} h={26} />
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: t.d + 0.25, duration: 0.4 }}>
            <Lbl x={t.x} y={288} size={11.5} fill={INK2}>{t.hz}</Lbl>
            <Lbl x={t.x} y={336} size={12} fill={INK2}>{t.cap}</Lbl>
          </motion.g>
        </g>
      ))}

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.4 }}>
        <Lbl x={480} y={470} size={12.5} fill={INK2}>{L.wireNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the message runs (deterministic packets) ---------- */

function StepFlow({ labels: L, stepT }: { labels: RbRosLabels; stepT: number }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s3Hint}</Lbl>

      {/* the driver swaps its gear for the wheel it turns */}
      {NODE_META(L).map((n, i) => (
        <NodeCard key={n.name} cx={n.cx} color={n.color} name={n.name} role={n.role} delay={0.1 + i * 0.15}
          glyph={i < 2 ? nodeGlyph(i, n.cx) : (
            <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
              style={{ transformOrigin: "730px 240px" }}>
              <NodeWheelIcon x={730} y={240} />
            </motion.g>
          )}
        />
      ))}

      {/* the pipes race their payloads at the real-rate ratio — every
          packet phase a pure function of stepT (the kit's engine) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}>
        <TopicPipe x0={PIPE_IMG.x0} x1={PIPE_IMG.x1} y={PIPE_IMG.y} color={CYAN}
          hz={ROS_HZ.image} stepT={stepT} stepDur={FLOW_DUR} payload={<PhotoFrameGlyph />} />
        <TopicPipe x0={PIPE_CMD.x0} x1={PIPE_CMD.x1} y={PIPE_CMD.y} color={VIOLET}
          hz={ROS_HZ.cmdVel} stepT={stepT} stepDur={FLOW_DUR} payload={<CmdArrowGlyph />} />
        {arrowHead(394, PIPE_IMG.y, 0, CYAN, 8)}
        {arrowHead(644, PIPE_CMD.y, 0, VIOLET, 8)}
      </motion.g>

      {/* the pipes' pinned rates (the stream is a 15× slowdown of these) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <Lbl x={355} y={288} size={11.5} fill={INK2}>{L.hzImage}</Lbl>
        <Lbl x={605} y={288} size={11.5} fill={INK2}>{L.hzCmd}</Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <Lbl x={480} y={442} size={12.5} fill={INK2}>{L.rateNote}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, ...EASE }}>
        <Chip x={480} y={474} label={L.talkChip} color={ACC} fontSize={13} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: same code on SIM and METAL ---------- */

function StepSim({ labels: L }: { labels: RbRosLabels }) {
  const names = ["/camera", "/planner", "/driver"];
  const colors = [CYAN, VIOLET, AMBER];
  const slotY = [311, 351, 391]; /* landing slots under the metal rover */
  const hopDy = [111, 89, 67]; /* hover y → landing slot y */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>{L.s4Hint}</Lbl>

      {/* SIM column: the faked world (dashed metre grid) + the same rover */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={90} y={150} width={250} height={270} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={215} y={178} size={15} weight={700} fill={CYAN}>{L.colSim}</Lbl>
        <Lbl x={215} y={198} size={12} fill={INK2}>{L.simNames}</Lbl>
        <MetreFloor view={VIEW_SIM} wM={WORLD_W} hM={WORLD_H} cellM={CELL_M} obstacle={OBS_CELL} fake />
        <MobileRobotGlyph pose={ROBOT_POSE} view={VIEW_SIM} />
        <Lbl x={215} y={384} size={12} fill={INK2}>{L.simSub}</Lbl>
      </motion.g>

      {/* METAL column: the real rover (same metre pose) + empty slots */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={620} y={150} width={250} height={270} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={745} y={178} size={15} weight={700} fill={AMBER}>{L.colMetal}</Lbl>
        <Lbl x={745} y={198} size={12} fill={INK2}>{L.metalSub}</Lbl>
        <MetreFloor view={VIEW_METAL} wM={WORLD_W} hM={WORLD_H} cellM={CELL_M} obstacle={OBS_CELL} />
        <MobileRobotGlyph pose={ROBOT_POSE} view={VIEW_METAL} />
        {slotY.map((y) => (
          <motion.rect key={y} x={680} y={y - 16} width={130} height={32} rx={16} fill="none"
            stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 4"
            initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ delay: 0.7, duration: 0.4 }} />
        ))}
      </motion.g>

      {/* the 3-node graph hovers between the columns, then dissolves */}
      <motion.g animate={{ opacity: [1, 1, 0] }} transition={{ delay: 2.7, duration: 0.4, times: [0, 0.5, 1] }}>
        <line x1={480} y1={216} x2={480} y2={246} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="3 4" />
        <line x1={480} y1={278} x2={480} y2={308} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="3 4" />
      </motion.g>

      {/* nodes hop sim → metal one by one (keyframe x arrays) */}
      {[200, 262, 324].map((y, k) => (
        <motion.g key={y} initial={{ opacity: 0 }}
          animate={{ opacity: 1, x: [0, 0, 265], y: [0, -14, hopDy[k]] }}
          transition={{
            opacity: { delay: 0.2 + k * 0.15, duration: 0.3 },
            x: { delay: 0.9 + k * 0.55, duration: 1.15, times: [0, 0.45, 1], ease: "linear" },
            y: { delay: 0.9 + k * 0.55, duration: 1.15, times: [0, 0.45, 1], ease: "linear" },
          }}
        >
          <rect x={415} y={y - 16} width={130} height={32} rx={16} fill="var(--card)" stroke={colors[k]} strokeWidth={1.8} className="dw-glow-robotics" />
          <Lbl x={480} y={y + 0.5} size={12.5} weight={600} fill={colors[k]}>{names[k]}</Lbl>
        </motion.g>
      ))}

      {/* the verdict: the code never changed */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3.3, ...EASE }} style={{ transformOrigin: "480px 262px" }}>
        <Check x={480} y={226} size={16} color={GREEN} />
        <Chip x={480} y={262} label={L.sameCode} color={GREEN} fontSize={13.5} h={30} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <Lbl x={480} y={470} size={12.5} fill={INK2}>{L.simNote}</Lbl>
      </motion.g>
    </motion.g>
  );
}

