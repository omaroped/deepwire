"use client";

/* ============================================================
   Rb-frames guided scene (960×540) — DWG RBT-09 · FRAMES,
   REBUILT per Director §5 rb-frames + R4/R5 on the rb-kit law:
   metres, y-up, ONE derived view (kit VIEW from the poses
   module's WORLD_BOUNDS), and the frame story made TRUE:

   - the FOUR frames carry the SHARED colour code (rb-kit
     FRAME_COLORS via AxisTriad): world amber · base accent ·
     tool the red/green pair · camera violet;
   - the ball P never moves; the rover (the shared rb-kit
     MobileRobotGlyph) drives A→B carrying the base frame, a
     tool mount and a camera mast (T_base_tool, T_base_camera);
   - TWO live readout chips for P — "P in world" (amber, never
     moves) and "P in camera" (violet, updates every stepT tick)
     — both computed by the INVERSE transform (expressIn) of the
     composed chain, never literals;
   - step 2 shows the chaining ON STAGE: the measured mast run
     + the camera yaw arc (T_base_camera = t + R) and the
     equation line T_world_tool = T_world_base · T_base_tool
     with the tool's world readout updating as the rover drives;
   - step 4 rotates the camera in place: the camera readout of P
     swings while the world readout stays — numbers move, truth
     doesn't.
   FIVE steps: 0 frames · 1 transform · 2 tree · 3 rotate ·
   4 everywhere. The persistent stage (room + rover + triads +
   ball + chips) is ONE object morphed by useStepMorph (T1/T2/
   T5, the accepted D5 pattern); the tree/everywhere steps swap
   it for their diagrams. All prose lives in
   rb-frames-scene-labels.ts; the .tsx carries geometry and the
   labels' references — nothing else.
   ============================================================ */

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, DimLine, clamp01m, lerp, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbFramesLabels } from "./rb-frames-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MobileRobotGlyph, Room } from "./rb-kit";
import {
  ACC, AMBER, CYAN, TOOL_RED, VIOLET,
  VIEW,
  arcPathW, fmtAngle, fmtLen, fmtPt,
  arrowHead, BallGlyph, CamGlyph, FrameChip, MiniTaskGlyph, MountDot, RotTriad, TreeChain,
} from "./rb-frames-kit";
import {
  baseAt, chainFrom, expressIn, panAt,
  DRIVE_PATH, MAST_LEN, P_WORLD, PAN_FROM, PAN_TO, ROOM_WALLS,
} from "./rb-frames-poses";

/* ---------- §7 D3: the step-morph adoption (T1/T2/T5) ----------
   The stage is ONE persistent object across the geometry steps —
   the rover's live pose is a [x, y, th, pan] 4-tuple, tweened by
   the morph clock; the tool/camera frames RECOMPOSE from the
   tweened base every frame (chainFrom), so a morph never bends a
   transform, it only moves the base. The leaving step subtree
   fades across the first 200 ms; the entering subtree mounts
   after the morph settles. Back = the same tween reversed. */

type Base4 = [number, number, number, number];

/* the stage (room + rover + frames + ball + live chips) exists on
   the geometry steps; the tree and everywhere steps are diagrams */
const hasStage = (s: number) => s === 0 || s === 1 || s === 3;

const liveBase4 = (step: number, stepT: number): Base4 => {
  const b = baseAt(step, stepT);
  return [b.x, b.y, b.th, panAt(step, stepT)];
};

export function RbFramesScene({ step, stepT = 0, labels }: GuidedSceneProps<RbFramesLabels>) {
  const L = labels;
  /* the rover's live pose, stashed AFTER the morph hook's effect —
     so on a step-change commit the hook still reads the pre-change pose */
  const liveRef = useRef<Base4 | null>(null);
  const m = useStepMorph(step, () => liveRef.current);
  useEffect(() => {
    liveRef.current = liveBase4(step, stepT);
  });

  /* the persistent rover: tweened during a morph, live otherwise (T1) */
  let b4: Base4 = liveBase4(step, stepT);
  let stageOpacity = 1;
  if (m.active) {
    const from4 = (m.snap as Base4 | null) ?? liveBase4(m.from, 1);
    if (hasStage(m.to) && hasStage(m.from)) {
      const to4 = liveBase4(m.to, 0);
      b4 = [0, 1, 2, 3].map((i) => lerp(from4[i], to4[i], m.t)) as Base4;
    } else if (hasStage(m.from)) {
      b4 = from4; /* the stage freezes where it stands, fading out (T2) */
      stageOpacity = 1 - clamp01m(m.u / LEAVE_END);
    } else {
      b4 = liveBase4(m.to, 0); /* the stage enters at the new anchor */
      stageOpacity = clamp01m(m.u / LEAVE_END);
    }
  }

  /* the ONE chain, recomposed from the (possibly morphing) base —
     the tool/camera frames are never lerped, only re-composed */
  const chain = chainFrom({ x: b4[0], y: b4[1], th: b4[2] }, b4[3]);
  const base = chain.worldBase;
  const cam = chain.worldCam;
  const tool = chain.worldTool;
  /* the live readout: the INVERSE transform of the composed chain */
  const pCam = expressIn(cam, P_WORLD);
  const pan = b4[3];

  const baseS = VIEW.toScreen(base);
  const camS = VIEW.toScreen(cam);
  const toolS = VIEW.toScreen(tool);
  const pS = VIEW.toScreen(P_WORLD);
  const wS = VIEW.toScreen({ x: 0, y: 0 });

  /* label lanes: small px offsets off DERIVED points — the frame-name
     labels ride their frames; the offsets were chosen against the
     swept sight lines at both drive ends so no label crosses a line */
  const lanes = {
    world: { x: wS.x, y: wS.y + 23 },
    base: { x: baseS.x + 30, y: baseS.y + 34 },
    cam: { x: camS.x - 48, y: camS.y - 4 },
    tool: { x: toolS.x + 34, y: toolS.y },
    p: { x: pS.x + 18, y: pS.y - 16 },
  };

  const stage = (
    <g opacity={stageOpacity}>
      {/* the room — rb-kit walls, hatches outside */}
      <Room walls={ROOM_WALLS} view={VIEW} />

      {/* the two live sight lines: base→P and camera→P — they move
          WITH the rover and start under its body (the world frame
          reads P by the ball's placement in the room itself) */}
      <g strokeDasharray="3 6" strokeWidth={1.4} fill="none" opacity={0.55}>
        <line x1={baseS.x} y1={baseS.y} x2={pS.x} y2={pS.y} stroke={ACC} />
        <line x1={camS.x} y1={camS.y} x2={pS.x} y2={pS.y} stroke={VIOLET} />
      </g>

      {/* the rover: the shared rb-kit robot over its planned drive */}
      <MobileRobotGlyph pose={base} view={VIEW} trail={DRIVE_PATH} />

      {/* the rigid mounts: the mast run + the tool bracket */}
      <line x1={baseS.x} y1={baseS.y} x2={camS.x} y2={camS.y} stroke={ACC} strokeWidth={1.6} opacity={0.8} />
      <line x1={baseS.x} y1={baseS.y} x2={toolS.x} y2={toolS.y} stroke={TOOL_RED} strokeWidth={1.6} opacity={0.8} />
      <MountDot p={toolS} color={TOOL_RED} />
      <CamGlyph p={camS} th={cam.th} />

      {/* the FOUR frames — the one shared colour code (R5):
          world axis-aligned at the room corner with its axis letters,
          base/tool/camera rotated to their TRUE headings */}
      <RotTriad p={wS} th={0} identity="world" len={20} labels />
      <RotTriad p={baseS} th={base.th} identity="base" len={22} />
      <RotTriad p={toolS} th={tool.th} identity="tool" len={16} />
      <RotTriad p={camS} th={cam.th} identity="camera" len={17} />

      {/* the one point — it never moves */}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, ...EASE }}
        style={{ transformOrigin: `${pS.x}px ${pS.y}px` }}
      >
        <Aura x={pS.x} y={pS.y} r={30} color={CYAN} pulse={false} />
        <BallGlyph x={pS.x} y={pS.y} />
      </motion.g>

      {/* the frame-name labels, one lane each */}
      <Lbl x={lanes.world.x} y={lanes.world.y} size={11.5} weight={700} fill={AMBER}>{L.nWorld}</Lbl>
      <Lbl x={lanes.base.x} y={lanes.base.y} size={11.5} weight={700} fill={ACC}>{L.nBase}</Lbl>
      <Lbl x={lanes.tool.x} y={lanes.tool.y} size={11.5} weight={700} fill={TOOL_RED}>{L.nTool}</Lbl>
      <Lbl x={lanes.cam.x} y={lanes.cam.y} size={11.5} weight={700} fill={VIOLET}>{L.nCamera}</Lbl>
      <Lbl x={lanes.p.x} y={lanes.p.y} size={12.5} weight={800} fill={CYAN}>{L.pName}</Lbl>

      {/* the TWO live readouts of the SAME point */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <FrameChip x={400} y={452} name={L.pInWorld} num={fmtPt(P_WORLD, L.lang, L.unitM)} color={AMBER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, ...EASE }}>
        <FrameChip x={700} y={452} name={L.pInCam} num={fmtPt(pCam, L.lang, L.unitM)} color={VIOLET} />
      </motion.g>
    </g>
  );

  const stepContent = (s: number, liveT: number) => {
    switch (s) {
      case 0: return <StepFrames labels={L} />;
      case 1: return <StepTransform labels={L} base={base} cam={cam} tool={tool} pan={pan} />;
      case 2: return <StepTree labels={L} />;
      case 3: return <StepRotate labels={L} base={base} cam={cam} pan={pan} />;
      case 4: return <StepEverywhere labels={L} />;
      default: return null;
    }
  };

  return (
    <Scene title={L.title} dwg="DWG RBT-09 · FRAMES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {/* T2 leave: the outgoing step fades across the first 200 ms */}
      {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{stepContent(m.from, 1)}</g> : null}
      {/* T1: the persistent stage — one object, the rover tweened by
          the clock, the frames recomposed from it every frame */}
      {hasStage(step) || (m.active && hasStage(m.from)) ? stage : null}
      {/* T2 enter: the incoming step mounts after the morph settles */}
      {!m.active ? stepContent(step, stepT) : null}
    </Scene>
  );
}

/* ---------- Step 1 (idx 0): one point, two live answers ----------
   The ball never moves; the rover drives; the amber chip holds the
   world truth while the violet chip recomputes every tick. */

function StepFrames({ labels: L }: { labels: RbFramesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <Lbl x={480} y={496} size={12.5} fill="var(--ink-2)">{L.s0Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2 (idx 1): the transform, and the chaining ----------
   The mast run measured (DimLine, metres) + the camera yaw arc =
   T_base_camera (a translation + a rotation); the equation line
   composes the chain and the tool chip shows its translation
   updating as the rover drives. */

function StepTransform({
  labels: L,
  base,
  cam,
  tool,
  pan,
}: {
  labels: RbFramesLabels;
  base: { x: number; y: number; th: number };
  cam: { x: number; y: number; th: number };
  tool: { x: number; y: number; th: number };
  pan: number;
}) {
  const baseS = VIEW.toScreen(base);
  const camS = VIEW.toScreen(cam);
  const toolS = VIEW.toScreen(tool);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the chaining equation — Latin math tokens, one label line */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <Lbl x={480} y={150} size={13} weight={700} fill="var(--ink)">{L.chainEq}</Lbl>
        <Lbl x={480} y={170} size={11.5} fill="var(--ink-2)">{L.chainNote}</Lbl>
      </motion.g>

      {/* the measured mast run: the translation part of T_base_camera */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <DimLine x1={baseS.x} y1={baseS.y} x2={camS.x} y2={camS.y} color={ACC} />
      </motion.g>

      {/* the yaw arc at the camera: base heading → camera heading */}
      <motion.path
        d={arcPathW(cam, 0.3, base.th, cam.th)}
        fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ delay: 0.75, duration: 0.5, ease: "linear" }}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.3 }}>
        {arrowHead(...arcEnd(cam, 0.3, cam.th), VIOLET)}
      </motion.g>

      {/* the right lane: the transform's two parts, then the chain */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <Chip x={828} y={186} label={`${L.transLabel} ${fmtLen(MAST_LEN, L.lang)}`} color={ACC} w={150} h={30} fontSize={12} />
        <Lbl x={828} y={220} size={12} weight={600} fill={VIOLET}>{`${L.rotLabel} ${fmtAngle(pan, L.lang)}`}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.25, ...EASE }}>
        <FrameChip x={828} y={268} name={L.toolInWorld} num={fmtPt(tool, L.lang, L.unitM)} color={TOOL_RED} />
        <line x1={733} y1={268} x2={toolS.x + 14} y2={toolS.y + 6} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 6" opacity={0.7} />
      </motion.g>

      <Lbl x={480} y={496} size={12.5} fill="var(--ink-2)">{L.s1Footer}</Lbl>
    </motion.g>
  );
}

/* the screen point + tangent angle of an arc's end (for its arrowhead):
   the arc travels CCW in math angles, which the y-flip turns into a
   screen tangent of −(a1 + 90°) */
function arcEnd(c: { x: number; y: number }, rM: number, a1: number): [number, number, number] {
  const p = VIEW.toScreen({ x: c.x + rM * Math.cos(a1), y: c.y + rM * Math.sin(a1) });
  return [p.x, p.y, -(a1 * 180) / Math.PI - 90];
}

/* ---------- Step 3 (idx 2): the tree answers ----------
   world → base → camera → ball pills; one transform chip per branch;
   a query pulse walks ball→world lighting every hop it crosses. */

const TREE_X = 440;
const TREE_YS = [156, 238, 320, 402];
/* pulse arrival fractions per node (world, base, camera, ball) */
const LITF = [0.91, 0.577, 0.244, 0.02];

function StepTree({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  const W = 210;
  const H = 44;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      <TreeChain x={TREE_X} ys={TREE_YS} w={W} h={H} names={names} colors={colors} />

      {/* one transform chip rides each branch */}
      {TREE_YS.slice(0, -1).map((y, i) => (
        <motion.g key={names[i]} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.15, ...EASE }} style={{ transformOrigin: `640px ${(y + TREE_YS[i + 1]) / 2}px` }}>
          <Chip x={640} y={(y + TREE_YS[i + 1]) / 2} label={L.rDotT} color={colors[i + 1]} fontSize={12} h={26} />
        </motion.g>
      ))}

      {/* a query pulse walks ball→world, lighting every hop */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.4 }}>
        <Lbl x={TREE_X} y={444} size={12.5} fill={CYAN}>{L.query}</Lbl>
      </motion.g>
      <motion.g initial={{ y: 402 }} animate={{ y: [402, 361, 320, 279, 238, 197, 156] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1], ease: "linear" }}>
        <motion.circle cx={TREE_X} r={5.5} fill={ACC} className="dw-glow-robotics" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.08, 0.333, 0.383, 0.667, 0.717, 1] }} />
      </motion.g>
      {TREE_YS.map((y, i) => (
        <motion.rect key={names[i]} x={TREE_X - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2} fill="none" stroke={colors[i]} strokeWidth={3.5}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2.3, delay: 1.5, times: [0, Math.max(0.001, LITF[i] - 0.015), LITF[i], 1] }} />
      ))}

      <Lbl x={480} y={496} size={12.5} fill="var(--ink-2)">{L.s2Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4 (idx 3): turn the camera, the numbers move ----------
   The mast pans 15°→55° (panAt rides stepT); the violet chip in the
   persistent stage recomputes LIVE while the amber chip stays — no
   staged flicker: the numbers really move. */

function StepRotate({
  labels: L,
  base,
  cam,
  pan,
}: {
  labels: RbFramesLabels;
  base: { x: number; y: number; th: number };
  cam: { x: number; y: number; th: number };
  pan: number;
}) {
  const camS = VIEW.toScreen(cam);
  const pS = VIEW.toScreen(P_WORLD);
  const end = arcEnd(cam, 0.28, base.th + PAN_TO);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the 40° rail the pan rides (PAN_FROM → PAN_TO around the camera) */}
      <motion.path
        d={arcPathW(cam, 0.28, base.th + PAN_FROM, base.th + PAN_TO)}
        fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: "linear" }}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.3 }}>
        {arrowHead(...end, VIOLET)}
        <Lbl x={camS.x - 56} y={camS.y - 62} size={12.5} weight={700} fill={VIOLET}>{`${L.rotLabel} ${fmtAngle(pan, L.lang)}`}</Lbl>
      </motion.g>

      {/* the frozen truth + the still chip's note */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <Lbl x={pS.x} y={pS.y - 34} size={12.5} fill="var(--ink-2)">{L.ballStatic}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <Lbl x={400} y={484} size={12} weight={600} fill={AMBER}>{L.stays}</Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.0, duration: 0.5 }}>
        <Chip x={480} y={508} label={L.verdict} color={ACC} fontSize={13} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5 (idx 4): everywhere — the shared language ---------- */

function StepEverywhere({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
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
        <Chip x={480} y={508} label={L.summary} color={ACC} fontSize={13} h={28} />
      </motion.g>
    </motion.g>
  );
}
