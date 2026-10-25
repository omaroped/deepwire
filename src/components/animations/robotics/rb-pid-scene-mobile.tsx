"use client";

/* ============================================================
   Rb-pid scene — MOBILE composition (D12 phone, 390).
   Below 640 px the 960×540 stage fell under the 12 px law.
   This composition is authored AT the phone width (viewBox
   390×680, rendered ≈ 358 px): the stage band on top
   (y 100..428), the step's readout panel stacked UNDER it
   (y 446..636) — the accepted D5/D8 stacked pattern
   (rb-kinematics / rb-frames scene mobile). Body text 14 u
   (≈ 12.9 px rendered), values 14.5 u, the scene title 18 u
   (≈ 16.5 px) — nothing authored under 13.5 u.

   Same truth, zero copied data (TEAM §12): every number is
   still the REAL closed-loop simulation of rb-pid-plant.ts,
   and every curve still maps through the steps module's plot
   geometry (plotPath / innerRect / laneInner / LANE_SERIES /
   LANE_EXTENTS / RACE_EXTENT / fmtPct / fmtNum). The desktop
   boxes are pinned to the 960 stage, so the phone bands
   re-base the SAME law (same shared extents, same T_END time
   domain, same insets, same clamp) at this width — raceXm /
   raceYm are the phone twins of raceX/raceY, zero re-derived
   data. The teaching points live in the panel under the
   stage: step 2 carries the big live error % + the controller
   chip; step 4's panel carries the three contribution lanes
   while the stage band shows the cart race, and the gain
   sliders shrink onto the band (same gainsAt story, same
   value/GAIN_MAX knob law). One importer: rb-pid-scene.tsx
   (useNarrowViewport(640), the SSR-safe D4l pattern).
   File-size ratchet (W6-P6.1 barrel pattern): the three plot
   steps (MStepLanes / MStepRace / MStepEverywhere) live
   verbatim in rb-pid-mobile-panels.tsx, imported back through
   the barrel re-export below; THIS module keeps the phone
   plot bands, the shared furniture (Hint / Panel / NoteLines
   / DotRow) and the ring + error-gauge steps.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, DimLine, MotionTrail } from "../shared";
import type { RbPidLabels } from "./rb-pid-scene-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { RUN_PID, SETPOINT, T_END, tickIndex } from "./rb-pid-plant";
import {
  ACC, AMBER, CYAN, GREEN, DANGER,
  RACE_EXTENT, fmtPct, innerRect,
  type Box, type Extent,
} from "./rb-pid-scene-steps";

/* ---------- the phone plot bands (the D4 law at 390) ----------
   The desktop boxes (RACE_BOX / CONTRIB_BOX, rb-pid-scene-steps)
   are pinned to the 960 stage. The phone race band keeps the SAME
   law: the SAME shared extent (RACE_EXTENT), the SAME T_END time
   domain, the SAME innerRect insets and plotPath clamp — only the
   box moves. raceXm/raceYm are the phone twins of raceX/raceY
   (those are pinned to the desktop RACE_INNER): the same two
   linear maps through the phone band. */

export const MRACE_BOX: Box = { x: 24, y: 152, w: 342, h: 164 };
export const MRACE_INNER: Box = innerRect(MRACE_BOX);

export const raceXm = (t: number): number =>
  MRACE_INNER.x + (Math.max(0, Math.min(T_END, t)) / T_END) * MRACE_INNER.w;

export const raceYm = (v: number): number => {
  const span = RACE_EXTENT.hi - RACE_EXTENT.lo || 1;
  const y = MRACE_INNER.y + MRACE_INNER.h - ((v - RACE_EXTENT.lo) / span) * MRACE_INNER.h;
  return Math.max(MRACE_INNER.y, Math.min(MRACE_INNER.y + MRACE_INNER.h, y));
};

/** the 0-line of any phone lane box under a shared extent
 *  (the laneY law, box-parametric — the desktop laneY is pinned
 *  to LANE_INNERS) */
export const zeroLineY = (inner: Box, ext: Extent): number => {
  const span = ext.hi - ext.lo || 1;
  return inner.y + inner.h - ((0 - ext.lo) / span) * inner.h;
};

/* ---------- shared phone furniture ---------- */

/* the scene's own arrowhead primitive (the desktop twin stays
   unexported in rb-pid-scene.tsx): small filled triangle pointing
   along `angleDeg` (0 = +x, y down) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 8) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} />;
}

/* greedy wrap at 52 chars after the authored separators — every
   line stays ≥ 13.5 u; the five authored hints yield ≤ 3 lines */
const wrapLines = (s: string): string[] => {
  if (s.length <= 52) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 52 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

/* the hint lane above the stage band (≤ 3 lines, y 48..90) */
export function Hint({ text }: { text: string }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 3);
  const ys = lines.length >= 3 ? [48, 69, 90] : lines.length === 2 ? [54, 76] : [58];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={14.5} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* a centred note inside a panel: ≤ 2 wrapped lines from y down */
export function NoteLines({ text, y, size = 14.5, color = "var(--ink-2)" }: {
  text: string; y: number; size?: number; color?: string;
}) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 2);
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 20} size={size} fill={color}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the stacked card: y 446..636 — always clear of the DWG block (642) */
export function Panel({ children, h = 190 }: { children: React.ReactNode; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a legend row: colored dot + 14 u prose from the labels tree */
export function DotRow({ y, label, color }: { y: number; label: string; color: string }) {
  return (
    <g>
      <circle cx={44} cy={y} r={3.5} fill={color} />
      <Lbl x={58} y={y} size={14.5} anchor="start" fill="var(--ink)">{label}</Lbl>
    </g>
  );
}

/* ---------- step 1 (idx 0) — the ring, read out ----------
   The four stations re-based on the band (the desktop ring's
   beziers and riding-dot keyframes at phone scale — a diagram,
   not data). The four edge captions, which the desktop rides ON
   the edges at 12 u, become the panel's four dot rows — the ring
   grammar reads at full 14 u under the stage. */

export function MStepRing({ labels: L }: { labels: RbPidLabels }) {
  const dot = (delay: number, pts: number[][], color: string) => (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0], x: pts.map((p) => p[0]), y: pts.map((p) => p[1]) }}
      transition={{
        duration: 0.7, delay, times: [0, 0.12, 0.8, 1], ease: "linear",
        x: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
        y: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
      }}
    >
      <circle r={5} fill={color} className="dw-glow-robotics" />
    </motion.g>
  );
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />

      {/* the four edges (clockwise ring) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.7 }}>
        <path d="M 158 134 C 186 110 204 110 232 134" fill="none" stroke={CYAN} strokeWidth={2} />
        {arrowHead(235, 137, 41, CYAN)}
        <path d="M 297 162 C 332 204 332 262 302 308" fill="none" stroke={ACC} strokeWidth={2} />
        {arrowHead(300, 311, 123, ACC)}
        <path d="M 252 330 C 210 354 140 354 118 336" fill="none" stroke={ACC} strokeWidth={2} />
        {arrowHead(114, 334, 219, ACC)}
        <path d="M 74 300 C 40 258 40 198 64 166" fill="none" stroke={GREEN} strokeWidth={2} />
        {arrowHead(67, 162, -53, GREEN)}
      </motion.g>

      {/* target card (top-left) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={28} y={118} width={130} height={44} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <line x1={52} y1={128} x2={52} y2={148} stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 52 128 L 68 134 L 52 140 Z" fill={GREEN} />
        <Lbl x={114} y={140} size={14.5} weight={700} fill={GREEN}>{L.stTarget}</Lbl>
      </motion.g>

      {/* controller box (top-right) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={232} y={118} width={130} height={44} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <Lbl x={297} y={133} size={14.5} weight={700} fill={ACC}>{L.stController}</Lbl>
        <Lbl x={297} y={152} size={14.5} fill="var(--ink-2)">PID</Lbl>
      </motion.g>

      {/* rover (bottom-right) — nudges right on every command arrival */}
      <motion.g
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: [0, 0, 14, 14, 22, 22] }}
        transition={{
          delay: 0.1, duration: 4, times: [0, 0.25, 0.35, 0.5, 0.65, 1], ease: "linear",
          opacity: { delay: 0.6, duration: 0.4 },
        }}
      >
        <MotionTrail x={240} y={329} dir="right" len={18} color={ACC} width={3.5} />
        <rect x={252} y={314} width={64} height={30} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <circle cx={270} cy={350} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={298} cy={350} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={302} cy={326} r={2.5} fill={CYAN} />
        <Lbl x={284} y={374} size={14.5} weight={700} fill={ACC}>{L.stRobot}</Lbl>
      </motion.g>

      {/* sensor disc (bottom-left) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <circle cx={86} cy={330} r={30} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
        <circle cx={86} cy={330} r={4.5} fill={CYAN} />
        <path d="M 104 314 A 24 24 0 0 1 104 346" fill="none" stroke={CYAN} strokeWidth={1.6} opacity={0.7} />
        <Lbl x={86} y={374} size={14.5} weight={700} fill={CYAN}>{L.stSensor}</Lbl>
      </motion.g>

      {/* two loop cycles on the same path: command out, measurement home */}
      {dot(0.3, [[158, 134], [195, 116], [232, 134]], CYAN)}
      {dot(1.4, [[86, 300], [161, 227], [236, 154]], GREEN)}
      {dot(2.3, [[158, 134], [195, 116], [232, 134]], CYAN)}
      {dot(3.4, [[86, 300], [161, 227], [236, 154]], GREEN)}

      <Panel>
        <DotRow y={474} label={L.edgeSetpoint} color={CYAN} />
        <DotRow y={506} label={L.edgeCommand} color={ACC} />
        <DotRow y={538} label={L.edgeMotion} color={ACC} />
        <DotRow y={570} label={L.edgeMeasure} color={GREEN} />
        <NoteLines text={L.loopNote} y={602} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 2 (idx 1) — error is the fuel, the gauge ----------
   The desktop gauge law rebased on the band: the measured bar's
   top still tracks the REAL y(t) of the PID run (err = r − y,
   pxPerM documented below), the bracket IS the error, and the
   big live percent + the controller chip — the teaching point —
   read at full size in the panel under the stage. */

const MGAUGE = { x: 44, w: 256, spY: 236, pxPerM: 112, barH: 14 };
/* pxPerM 112 is derived from the band, not hand-placed: one metre
   of error lands the bar top at spY+112 = 348, the bar (14) ends
   at 362 — inside the gauge card (126..382) with pad to spare. */

export function MStepError({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const yNow = RUN_PID.y[tickIndex(stepT)];
  const err = SETPOINT - yNow; /* the REAL signed error, m */
  const barY = MGAUGE.spY + err * MGAUGE.pxPerM;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />

      <rect x={24} y={126} width={342} height={256} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {/* legend: swatch + label, two-line field */}
      <line x1={40} y1={156} x2={62} y2={156} stroke={GREEN} strokeWidth={3} strokeDasharray="7 5" />
      <Lbl x={72} y={156} size={14.5} anchor="start" fill="var(--ink-2)">{L.setpointLabel}</Lbl>
      <line x1={40} y1={182} x2={62} y2={182} stroke={CYAN} strokeWidth={4} />
      <Lbl x={72} y={182} size={14.5} anchor="start" fill="var(--ink-2)">{L.measuredLabel}</Lbl>

      {/* the gauge: setpoint line above, the measured bar tracking y(t) */}
      <line x1={MGAUGE.x} y1={MGAUGE.spY} x2={MGAUGE.x + MGAUGE.w} y2={MGAUGE.spY} stroke={GREEN} strokeWidth={2.5} strokeDasharray="8 6" />
      <rect x={MGAUGE.x} y={barY} width={MGAUGE.w} height={MGAUGE.barH} rx={7} fill={CYAN} opacity={0.85} />

      {/* the bracketed gap — the error itself */}
      <DimLine x1={318} y1={MGAUGE.spY} x2={318} y2={barY + MGAUGE.barH / 2} color={DANGER} />
      <Lbl x={318} y={222} size={14.5} weight={600} fill={DANGER}>{L.gapLabel}</Lbl>

      <Panel>
        {/* the REAL error number: big, live, above the controller chip */}
        <motion.g initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
          <Lbl x={195} y={502} size={30} weight={800} fill={err > 0.45 ? DANGER : AMBER}>
            {fmtPct(err * 100, L.lang)}
          </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
          <Chip x={195} y={552} label={L.controllerChip} color={ACC} fontSize={14.5} h={28} />
        </motion.g>
        <NoteLines text={L.gaugeNote} y={600} />
      </Panel>
    </motion.g>
  );
}

/* barrel: the three plot steps (file-size ratchet, W6-P6.1) */
export {
  MStepLanes, MStepRace, MStepEverywhere,
} from "./rb-pid-mobile-panels";
