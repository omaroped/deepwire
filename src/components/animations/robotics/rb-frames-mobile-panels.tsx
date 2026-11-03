"use client";

/* ============================================================
   Rb-frames MOBILE STEP COMPOSITIONS — file-size ratchet split
   (W6-P6.1 barrel pattern): the five MStep* components live
   here so rb-frames-scene-mobile.tsx stays under the 400-line
   budget. Each step is the accepted rb-fsm phone pattern: one
   MStage svg (960×540 — the stage OWNS the first-view band)
   plus one MPanel HTML teaching card that PORTALS to the end
   of the overlay's narration card (outside the bounded window
   — the law's no-rest-overflow clause). All prose comes from
   rb-frames-scene-labels.ts (existing keys only); the panel
   head is FCapHead (title + DWG tag — the chrome the stage
   band no longer carries). In-svg text is authored ≥ 38 u
   (M_TXT_U/M_CAP_U) so nothing renders under 12 css px —
   layout, never a text shrink. One importer:
   rb-frames-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Chip, Lbl } from "../shared";
import type { RbFramesLabels } from "./rb-frames-scene-labels";
import {
  ACC, AMBER, CYAN, VIOLET,
  TreeChain, arrowHead, fmtAngle, fmtLen, fmtPt,
  type WorldPt,
} from "./rb-frames-kit";
import { MAST_LEN, PAN_FROM, PAN_TO, P_WORLD, type SE2 } from "./rb-frames-poses";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MStage, StageBg, MPanel, MHint, MRow, MSwatch, MPill } from "./rb-mobile-stage";
import {
  M_TXT_U, M_CAP_U, MStageFrames, MVIEW,
  arcEndM, arcPathM, mRotateNote, mRotLabel,
} from "./rb-frames-scene-mobile";

/* ---------- the teaching panel's head row (FL63-FRAMES) ----------
   Title + DWG tag (15 px / 12 px): the caption-card chrome the stage
   band no longer carries — the svg owns the band, the panel owns the
   head (the accepted rb-fsm FCapHead pattern). */
export function FCapHead({ labels: L }: { labels: RbFramesLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-09 · FRAMES</span>
    </div>
  );
}

/* a muted footer line in the panel (12.5 px, existing label keys only) */
function MNote({ text }: { text: string }) {
  return <p dir="auto" className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{text}</p>;
}

/* the mast-run measurement: thin accent line + perpendicular ticks
   + a 38 u label offset up-left of the run's midpoint (derived) */
function MastMeasure({ base, cam, label }: { base: SE2; cam: SE2; label: string }) {
  const a = MVIEW.toScreen(base);
  const b = MVIEW.toScreen(cam);
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const tx = (-dy / len) * 6;
  const ty = (dx / len) * 6;
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
      <g stroke={ACC} strokeWidth={1.2}>
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeDasharray="5 5" opacity={0.9} />
        <line x1={a.x - tx} y1={a.y - ty} x2={a.x + tx} y2={a.y + ty} />
        <line x1={b.x - tx} y1={b.y - ty} x2={b.x + tx} y2={b.y + ty} />
      </g>
      <Lbl x={mx - 26} y={my - 44} size={M_CAP_U} anchor="end" weight={700} fill={ACC}>{label}</Lbl>
    </motion.g>
  );
}

/* ---------- step 1 (idx 0) — one point, two live answers ----------
   The stage drives the rover; the panel holds the TWO live
   readouts of the SAME point: the amber world truth and the
   violet camera readout recomputed every stepT tick through
   the inverse transform (the scene passes the SAME tweened
   chain the stage draws — a morph never shows a stale number). */

export function MStepFrames({ labels: L, base, cam, pCam }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; pCam: WorldPt;
}) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageFrames labels={L} base={base} cam={cam} />
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <MRow label={L.pInWorld} value={fmtPt(P_WORLD, L.lang, L.unitM)} color={AMBER} />
        <MRow label={L.pInCam} value={fmtPt(pCam, L.lang, L.unitM)} color={VIOLET} />
        <MNote text={L.s0Footer} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 2 (idx 1) — the transform, and its two parts ----------
   The mast run measured on stage (the translation part of
   T_base_camera) + the camera yaw arc (the rotation part); the
   panel reads the transform's two parts, the chaining equation
   and the product's world translation, updating as the rover
   drives: the chain closes ON the ball. */

export function MStepTransform({ labels: L, base, cam, ball, pan }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; ball: SE2; pan: number;
}) {
  const end = arcEndM(cam, 0.3, cam.th);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageFrames labels={L} base={base} cam={cam} />
        <MastMeasure base={base} cam={cam} label={fmtLen(MAST_LEN, L.lang)} />
        {/* the yaw arc at the camera: base heading → camera heading */}
        <motion.path
          d={arcPathM(cam, 0.3, base.th, cam.th)}
          fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ delay: 0.75, duration: 0.5, ease: "linear" }}
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.3 }}>
          {arrowHead(...end, VIOLET)}
        </motion.g>
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <p dir="ltr" className="mb-1 font-mono text-[13px] font-bold leading-snug text-[var(--ink)]">{L.chainEq.split(" = ")[0] + " ="}</p>
        <p dir="ltr" className="mb-1 font-mono text-[13px] font-bold leading-snug text-[var(--ink)]">{L.chainEq.split(" = ")[1]}</p>
        <MRow label={L.transLabel} value={fmtLen(MAST_LEN, L.lang)} color={ACC} />
        <MRow label={L.rotLabel} value={fmtAngle(pan, L.lang)} color={VIOLET} />
        <MRow label={L.ballInWorld} value={fmtPt(ball, L.lang, L.unitM)} color={CYAN} />
        <MNote text={L.chainNote} />
        <MNote text={L.s1Footer} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 3 (idx 2) — the tree answers, the equation worked ----------
   The tree on the phone stage (world→base→camera→ball pills, one
   R·t chip per branch, the query pulse walking ball→world); the
   panel carries the chaining equation and its worked numbers —
   ONE row per chain hop (rows = factors + 1, ORDERS 16:58), all
   live from the SAME chain the stage draws. */

const MTREE_X = 480;
const MTREE_YS = [96, 204, 312, 420];
const MTREE_QUERY_Y = 490;
/* pulse arrival fractions per node (world, base, camera, ball) —
   the desktop diagrams' LITF timing, re-based on the phone rows */
const MLITF = [0.91, 0.577, 0.244, 0.02];

export function MStepTree({ labels: L, base, cam, camBall, ball }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; camBall: SE2; ball: SE2;
}) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <TreeChain x={MTREE_X} ys={MTREE_YS} w={470} h={80} names={names} colors={colors} size={M_TXT_U} />

        {/* one transform chip rides each branch */}
        {MTREE_YS.slice(0, -1).map((y, i) => (
          <motion.g key={names[i]} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 + i * 0.15, ...EASE }} style={{ transformOrigin: `820px ${(y + MTREE_YS[i + 1]) / 2}px` }}>
            <Chip x={820} y={(y + MTREE_YS[i + 1]) / 2} label={L.rDotT} color={colors[i + 1]} fontSize={M_CAP_U} h={54} />
          </motion.g>
        ))}

        {/* a query pulse walks ball→world, lighting every hop */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.4 }}>
          <Lbl x={MTREE_X} y={MTREE_QUERY_Y} size={M_CAP_U} fill={CYAN}>{L.query}</Lbl>
        </motion.g>
        <motion.g initial={{ y: MTREE_YS[3] }} animate={{ y: [MTREE_YS[3], 375, 330, 285, 240, 168, MTREE_YS[0]] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.167, 0.333, 0.5, 0.667, 0.833, 1], ease: "linear" }}>
          <motion.circle cx={MTREE_X} r={7} fill={ACC} className="dw-glow-robotics" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }} transition={{ duration: 2.3, delay: 1.5, times: [0, 0.08, 0.333, 0.383, 0.667, 0.717, 1] }} />
        </motion.g>
        {MTREE_YS.map((y, i) => (
          <motion.rect key={names[i]} x={MTREE_X - 235} y={y - 40} width={470} height={80} rx={40} fill="none" stroke={colors[i]} strokeWidth={3.4}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2.3, delay: 1.5, times: [0, Math.max(0.001, MLITF[i] - 0.015), MLITF[i], 1] }} />
        ))}
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <p dir="ltr" className="mb-1 font-mono text-[13px] font-bold leading-snug text-[var(--ink)]">{L.chainEq.split(" = ")[0] + " ="}</p>
        <p dir="ltr" className="mb-1 font-mono text-[13px] font-bold leading-snug text-[var(--ink)]">{L.chainEq.split(" = ")[1]}</p>
        <MRow label="T_world_base" value={fmtPt(base, L.lang, L.unitM)} />
        <MRow label="T_base_camera" value={fmtPt(cam, L.lang, L.unitM)} />
        <MRow label="T_camera_ball" value={fmtPt(camBall, L.lang, L.unitM)} color={VIOLET} />
        <MRow label="T_world_ball" value={fmtPt(ball, L.lang, L.unitM)} color={CYAN} />
        <MNote text={L.chainNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4 (idx 3) — turn the camera, the numbers move ----------
   The mast pans 15°→55° (panAt rides stepT); the violet row in the
   panel recomputes LIVE while the amber row stays — no staged
   flicker: the numbers really move. The frozen-truth note rides the
   stage above the ball (mRotateNote, law-E lane). */

export function MStepRotate({ labels: L, base, cam, pan, pCam }: {
  labels: RbFramesLabels; base: SE2; cam: SE2; pan: number; pCam: WorldPt;
}) {
  const end = arcEndM(cam, 0.28, base.th + PAN_TO);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MStageFrames labels={L} base={base} cam={cam} />

        {/* the 40° rail the pan rides (PAN_FROM → PAN_TO around the camera) */}
        <motion.path
          d={arcPathM(cam, 0.28, base.th + PAN_FROM, base.th + PAN_TO)}
          fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "linear" }}
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.3 }}>
          {arrowHead(...end, VIOLET)}
          <Lbl {...mRotLabel(MVIEW.toScreen(cam))} size={M_CAP_U} weight={700} fill={VIOLET}>{`${L.rotLabel} ${fmtAngle(pan, L.lang)}`}</Lbl>
        </motion.g>

        {/* the frozen truth, noted above the ball itself — anchor "end"
            puts the box's reading-start (right) edge at the lane in BOTH
            languages (Lbl flips ar logically), so the note grows LEFT,
            away from the arena's right wall */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
          <Lbl {...mRotateNote(MVIEW.toScreen(P_WORLD))} size={M_CAP_U} anchor="end" fill="var(--ink-2)">{L.ballStatic}</Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s4Hint} />
        <MRow label={L.pInWorld} value={fmtPt(P_WORLD, L.lang, L.unitM)} color={AMBER} />
        <MRow label={L.pInCam} value={fmtPt(pCam, L.lang, L.unitM)} color={VIOLET} />
        <p dir="auto" className="mt-1 text-[12.5px] font-semibold" style={{ color: AMBER }}>{L.stays}</p>
        <div className="mt-2">
          <MPill label={L.verdict} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5 (idx 4) — everywhere, the shared language ----------
   The tree again on the phone stage, broadcasting into tf2; the
   three real questions and the summary live in the panel. */

export function MStepEverywhere({ labels: L }: { labels: RbFramesLabels }) {
  const names = [L.nWorld, L.nBase, L.nCamera, L.nBall];
  const colors = [AMBER, ACC, VIOLET, CYAN];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <TreeChain x={MTREE_X} ys={MTREE_YS} w={470} h={80} names={names} colors={colors} size={M_TXT_U} />

        {/* every robot broadcasts into tf2 */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
          <line x1={MTREE_X + 235} y1={MTREE_YS[0]} x2={762} y2={MTREE_YS[0]} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="3 5" />
          <Chip x={820} y={MTREE_YS[0]} label="tf2" color={ACC} fontSize={M_CAP_U} h={56} />
        </motion.g>
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <MSwatch color={AMBER} label={L.usrArm} />
        <MSwatch color={ACC} label={L.usrRover} />
        <MSwatch color={VIOLET} label={L.usrEye} />
        <div className="mt-2">
          <MPill label={L.summary} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}
