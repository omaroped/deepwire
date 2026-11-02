"use client";

/* ============================================================
   Rb-frames MOBILE STEP PANELS — file-size ratchet split
   (W6-P6.1 barrel pattern): the five MStep* components live
   here so rb-frames-scene-mobile.tsx stays under the 400-line
   budget. They render through the phone MVIEW + arcPathM/arcEndM
   twins and the shared phone furniture (Hint / NoteLines /
   Panel / Row) which stay in the mobile module, over the SAME
   poses (rb-frames-poses) and the SAME kit colours/glyphs —
   zero copied robot or frame drawing. One importer:
   rb-frames-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, DimLine } from "../shared";
import type { RbFramesLabels } from "./rb-frames-scene-labels";
import {
  ACC, AMBER, CYAN, VIOLET,
  MiniTaskGlyph, TreeChain, arrowHead, fmtAngle, fmtLen, fmtPt,
  type WorldPt,
} from "./rb-frames-kit";
import { MAST_LEN, PAN_FROM, PAN_TO, P_WORLD, type SE2 } from "./rb-frames-poses";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MVIEW, NoteLines, Panel, Row, arcEndM, arcPathM, Hint, mRotateNote, mRotLabel } from "./rb-frames-scene-mobile";

/* a panel readout row with the frame's colour dot: label left,
   the frame's numbers right (the two live P rows are the
   teaching point — they read at full 16 u under the stage) */
function PRow({ y, label, value, color }: { y: number; label: string; value: string; color: string }) {
  return (
    <g>
      <circle cx={44} cy={y} r={3.5} fill={color} />
      <Lbl x={58} y={y} size={16} anchor="start" fill="var(--ink-2)">{label}</Lbl>
      <Lbl x={354} y={y} size={16} weight={700} anchor="end" fill={color}>{value}</Lbl>
    </g>
  );
}

/* ---------- step 1 (idx 0) — one point, two live answers ----------
   The stage drives the rover; the panel holds the TWO live
   readouts of the SAME point: the amber world truth and the
   violet camera readout recomputed every stepT tick through
   the inverse transform (the scene passes the SAME tweened
   chain the stage draws — a morph never shows a stale number). */

export function MStepFrames({ labels: L, pCam }: { labels: RbFramesLabels; pCam: WorldPt }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1HintShort} />
      {/* the §5-critical teaching point pulled ONTO the first view (fold
          law F, Director IM 15:22): the two live readouts of the SAME
          frozen point — amber world truth, violet camera readout
          recomputed every stepT tick — sit ABOVE the room's top wall
          (wall top ≈152 u; rows ≤ 138 u), fully inside the 240 css
          stage window at 390 (fold ≈275 u) and 360 (≈302 u). The room,
          rover and sight lines stay below as the disclosed d18 scroll
          region; the readouts never leave the pixels. */}
      <PRow y={84} label={L.pInWorld} value={fmtPt(P_WORLD, L.lang, L.unitM)} color={AMBER} />
      <line x1={36} y1={98} x2={354} y2={98} stroke="var(--hairline)" strokeWidth={1} opacity={0.7} />
      <PRow y={112} label={L.pInCam} value={fmtPt(pCam, L.lang, L.unitM)} color={VIOLET} />
      <Lbl x={195} y={138} size={16} fill="var(--ink-2)">{L.s0Footer}</Lbl>
    </motion.g>
  );
}

/* ---------- step 2 (idx 1) — the transform, and its two parts ----------
   The mast run measured (DimLine, metres) + the camera yaw arc on
   the phone band; the panel reads the transform's two parts and
   the product's world translation, updating as the rover drives:
   the chain closes ON the ball. */

export function MStepTransform({ labels: L, base, cam, ball, pan }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; ball: SE2; pan: number;
}) {
  const baseS = MVIEW.toScreen(base);
  const camS = MVIEW.toScreen(cam);
  const end = arcEndM(cam, 0.3, cam.th);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />

      {/* the measured mast run: the translation part of T_base_camera */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <DimLine x1={baseS.x} y1={baseS.y} x2={camS.x} y2={camS.y} color={ACC} />
      </motion.g>

      {/* the yaw arc at the camera: base heading → camera heading */}
      <motion.path
        d={arcPathM(cam, 0.3, base.th, cam.th)}
        fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ delay: 0.75, duration: 0.5, ease: "linear" }}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.3 }}>
        {arrowHead(...end, VIOLET)}
      </motion.g>

      <Panel>
        <PRow y={486} label={L.transLabel} value={fmtLen(MAST_LEN, L.lang)} color={ACC} />
        <PRow y={526} label={L.rotLabel} value={fmtAngle(pan, L.lang)} color={VIOLET} />
        <PRow y={566} label="T_world_ball" value={fmtPt(ball, L.lang, L.unitM)} color={CYAN} />
        <NoteLines text={L.s1Footer} y={604} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 3 (idx 2) — the tree answers, the equation worked ----------
   The tree compacted onto the phone band (world→base→camera→ball
   pills, one R·t chip per branch, the query pulse walking ball→world);
   the panel carries the chaining equation and its worked numbers —
   ONE row per chain hop: the base pose, the live mount, the
   ball-in-camera read and the product, all live from the SAME chain
   the lesson drives: the product IS the ball's place (ORDERS 16:58:
   rows = factors + 1). */

const MTREE_X = 140;
/* the animated tree rides BELOW the first view (the disclosed d18
   scroll region): fold law F keeps the §5-critical chaining equation
   + worked rows on the 240 css stage window (≤ 206 u); the tree's
   world pill tops at 226 u, its body under the ≈275 u (390) fold */
const MTREE_YS = [244, 308, 372, 436];
const MTREE_QUERY_Y = 476;
const MTREE_NOTE_Y = 500;
/* pulse arrival fractions per node (world, base, camera, ball) —
   the desktop diagrams' LITF timing, re-based on the phone rows */
const MLITF = [0.91, 0.577, 0.244, 0.02];

export function MStepTree({ labels: L, base, cam, camBall, ball }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; camBall: SE2; ball: SE2;
}) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3HintShort} />

      <TreeChain x={MTREE_X} ys={MTREE_YS} w={150} h={36} names={names} colors={colors} size={16} />

      {/* one transform chip rides each branch */}
      {MTREE_YS.slice(0, -1).map((y, i) => (
        <motion.g key={names[i]} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.15, ...EASE }} style={{ transformOrigin: `300px ${(y + MTREE_YS[i + 1]) / 2}px` }}>
          <Chip x={300} y={(y + MTREE_YS[i + 1]) / 2} label={L.rDotT} color={colors[i + 1]} fontSize={16} h={26} />
        </motion.g>
      ))}

      {/* a query pulse walks ball→world, lighting every hop */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.4 }}>
        <Lbl x={MTREE_X} y={MTREE_QUERY_Y} size={16} fill={CYAN}>{L.query}</Lbl>
      </motion.g>
      <motion.g initial={{ y: 436 }} animate={{ y: [436, 404, 372, 340, 308, 276, 244] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1], ease: "linear" }}>
        <motion.circle cx={MTREE_X} r={5} fill={ACC} className="dw-glow-robotics" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.08, 0.333, 0.383, 0.667, 0.717, 1] }} />
      </motion.g>
      {MTREE_YS.map((y, i) => (
        <motion.rect key={names[i]} x={MTREE_X - 75} y={y - 18} width={150} height={36} rx={18} fill="none" stroke={colors[i]} strokeWidth={3}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2.3, delay: 1.5, times: [0, Math.max(0.001, MLITF[i] - 0.015), MLITF[i], 1] }} />
      ))}

      {/* the §5-critical chaining statement pulled ONTO the first view
          (fold law F, Director IM 15:22 + ORDERS 16:58): the equation
          (two centered lines broken AT «=» — the full factor chain +
          «=» on line 1, the product alone on line 2; ≤ 104 u) + the
          FOUR worked rows (one per chain hop in tree order, ≤ 206 u)
          live-update from the SAME chain the tree below animates —
          the product's translation IS P, and T_camera_ball's
          translation IS the pInCam read (the violet hop's t). All
          inside the 240 css stage window at 390 and 360; the tree's
          world pill (top 226 u) stays clear below. */}
      <Lbl x={195} y={82} size={16} weight={700} fill={ACC}>{L.chainEq.split(" = ")[0] + " ="}</Lbl>
      <Lbl x={195} y={104} size={16} weight={700} fill={ACC}>{L.chainEq.split(" = ")[1]}</Lbl>
      <Row y={128} label="T_world_base" value={fmtPt(base, L.lang, L.unitM)} />
      <Row y={154} label="T_base_camera" value={fmtPt(cam, L.lang, L.unitM)} />
      <Row y={180} label="T_camera_ball" value={fmtPt(camBall, L.lang, L.unitM)} valueColor={VIOLET} />
      <Row y={206} label="T_world_ball" value={fmtPt(ball, L.lang, L.unitM)} valueColor={CYAN} />
      {/* the note + the animated tree ride the disclosed scroll region */}
      <NoteLines text={L.chainNote} y={MTREE_NOTE_Y} />
    </motion.g>
  );
}

/* ---------- step 4 (idx 3) — turn the camera, the numbers move ----------
   The mast pans 15°→55° (panAt rides stepT); the violet row in the
   panel recomputes LIVE while the amber row stays — no staged
   flicker: the numbers really move. */

export function MStepRotate({ labels: L, base, cam, pan, pCam }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; pan: number; pCam: WorldPt;
}) {
  const camS = MVIEW.toScreen(cam);
  const pS = MVIEW.toScreen(P_WORLD);
  const end = arcEndM(cam, 0.28, base.th + PAN_TO);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />

      {/* the 40° rail the pan rides (PAN_FROM → PAN_TO around the camera) */}
      <motion.path
        d={arcPathM(cam, 0.28, base.th + PAN_FROM, base.th + PAN_TO)}
        fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 0.7, ease: "linear" }}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.3 }}>
        {arrowHead(...end, VIOLET)}
        <Lbl {...mRotLabel(camS)} size={16} weight={700} fill={VIOLET}>{`${L.rotLabel} ${fmtAngle(pan, L.lang)}`}</Lbl>
      </motion.g>

      {/* the frozen truth, noted at the ball itself — anchor "end" puts
          the box's reading-start (right) edge at the lane in BOTH
          languages (Lbl flips ar logically), so the note grows LEFT,
          away from the arena's right wall */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <Lbl {...mRotateNote(pS)} size={16} anchor="end" fill="var(--ink-2)">{L.ballStatic}</Lbl>
      </motion.g>

      <Panel>
        <PRow y={486} label={L.pInWorld} value={fmtPt(P_WORLD, L.lang, L.unitM)} color={AMBER} />
        <line x1={36} y1={508} x2={354} y2={508} stroke="var(--hairline)" strokeWidth={1} opacity={0.7} />
        <PRow y={530} label={L.pInCam} value={fmtPt(pCam, L.lang, L.unitM)} color={VIOLET} />
        <Lbl x={195} y={566} size={16} weight={600} fill={AMBER}>{L.stays}</Lbl>
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.0, duration: 0.5 }}>
          <Chip x={195} y={600} label={L.verdict} color={ACC} fontSize={16} h={26} />
        </motion.g>
      </Panel>
    </motion.g>
  );
}

/* ---------- step 5 (idx 4) — everywhere, the shared language ----------
   The tree again on the phone band, broadcasting into tf2; the
   three real questions and the summary live in the panel. */

const MTREE2_X = 120;
const MTREE2_YS = [150, 214, 278, 342];

export function MStepEverywhere({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  const rows = [
    { y: 490, kind: "arm" as const, color: AMBER, name: L.usrArm },
    { y: 534, kind: "rover" as const, color: ACC, name: L.usrRover },
    { y: 578, kind: "eye" as const, color: VIOLET, name: L.usrEye },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />

      {/* the tree again — now a shared vocabulary */}
      <TreeChain x={MTREE2_X} ys={MTREE2_YS} w={150} h={34} names={names} colors={colors} size={16} />

      {/* every robot broadcasts into tf2 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
        <line x1={199} y1={150} x2={258} y2={150} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 5" />
        <Chip x={290} y={150} label="tf2" color={ACC} fontSize={16} h={28} />
      </motion.g>

      {/* questions between frames, everywhere */}
      <Panel>
        {rows.map((r, i) => (
          <motion.g key={r.kind} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
            <MiniTaskGlyph kind={r.kind} x={64} y={r.y} color={r.color} />
            <Lbl x={104} y={r.y + 1} size={16} anchor="start" fill="var(--ink)">{r.name}</Lbl>
          </motion.g>
        ))}
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.5 }}>
          <Chip x={195} y={616} label={L.summary} color={ACC} fontSize={16} h={24} />
        </motion.g>
      </Panel>
    </motion.g>
  );
}
