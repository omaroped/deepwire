"use client";

/* ============================================================
   Rb-pid MOBILE PLOT STEPS — file-size ratchet split
   (W6-P6.1 barrel pattern): MStepLanes / MStepRace /
   MStepEverywhere live here so rb-pid-scene-mobile.tsx stays
   under the 400-line budget. They render through the phone
   plot bands (MRACE_BOX / raceXm / raceYm / zeroLineY — the
   D4 law rebased on 390) and the shared phone furniture
   (Hint / Panel / NoteLines) which stay in the mobile module,
   over the SAME plant series and the SAME exported plot
   geometry (plotPath / innerRect / laneInner / LANE_SERIES /
   LANE_EXTENTS / RACE_EXTENT) — zero copied drawing. One
   importer: rb-pid-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura, MotionTrail } from "../shared";
import type { RbPidLabels } from "./rb-pid-scene-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { arDigits } from "./rb-kit";
import {
  RUN_P, RUN_PI, RUN_PID, METRICS, NSTEPS, SETPOINT, GAIN_MAX,
  gainsAt, revealAt,
} from "./rb-pid-plant";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET,
  LANE_SERIES, LANE_EXTENTS, RACE_EXTENT,
  innerRect, laneInner, LANE_LABEL_W, plotPath, fmtNum,
  type Box,
} from "./rb-pid-scene-steps";
import {
  Hint, Panel, NoteLines, arrowHead,
  MRACE_BOX, MRACE_INNER, raceXm, raceYm, zeroLineY,
} from "./rb-pid-scene-mobile";

/* ---------- step 3 (idx 2) — three correctors, the REAL traces ----------
   The desktop's three cards become three full-width band lanes: the
   letter + role in the head line, the corrector's actual command
   part below (P from the P-only run, I from P+I, D from full PID —
   the shared LANE_SERIES/LANE_EXTENTS), the unit riding the title
   lane ABOVE each graph where the clamped curve cannot enter. The
   merge into one u command is the panel under the stage. */

const MLANE_CARDS = [0, 1, 2].map((i) => ({ y: 126 + i * 100 }));

export function MStepLanes({ labels: L }: { labels: RbPidLabels }) {
  const lanes = [
    { letter: "P", color: AMBER, role: L.pRole },
    { letter: "I", color: CYAN, role: L.iRole },
    { letter: "D", color: GREEN, role: L.dRole },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {lanes.map((ln, i) => {
        const cy = MLANE_CARDS[i].y;
        const box: Box = { x: 34, y: cy + 30, w: 322, h: 52 };
        const inner = innerRect(box);
        const y0 = zeroLineY(inner, LANE_EXTENTS[i]);
        return (
          <motion.g key={ln.letter} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
            <rect x={24} y={cy} width={342} height={92} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Lbl x={40} y={cy + 17} size={20} weight={800} anchor="start" fill={ln.color}>{ln.letter}</Lbl>
            <Lbl x={64} y={cy + 17} size={14.5} anchor="start" fill="var(--ink-2)">{ln.role}</Lbl>

            {/* the real corrector trace: unit in the title lane, 0-line, clamped */}
            <Lbl x={354} y={cy + 22} size={14.5} anchor="end" fill="var(--ink-3)">{L.unitN}</Lbl>
            <rect {...box} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
            <line x1={inner.x} y1={y0} x2={inner.x + inner.w} y2={y0} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
            <motion.path
              d={plotPath(LANE_SERIES[i], inner, LANE_EXTENTS[i])}
              fill="none" stroke={ln.color} strokeWidth={2.2}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: 0.5 + i * 0.25, duration: 1.2, ease: "linear" }}
            />
          </motion.g>
        );
      })}

      {/* merge into one command — the panel's teaching point */}
      <Panel>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.5 }}>
          <path d="M 95 466 C 130 484 160 490 186 492 M 195 466 L 195 490 M 295 466 C 260 484 230 490 204 492" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
          {arrowHead(195, 498, 90, ACC)}
        </motion.g>
        <Chip x={195} y={524} label={L.uChip} color={ACC} fontSize={14.5} h={28} />
        <NoteLines text={L.mergeNote} y={576} />
      </Panel>
    </motion.g>
  );
}

/* ---------- step 4 (idx 3) — the tuning race, the teaching point ----------
   The stage band shows the cart race: three REAL runs share one chart
   (P only rings and STALLS SHORT, P+I overshoots, full PID settles on
   the flag), the honest endings placed from the data itself, the cart
   riding the PID tip, the seconds axis and the gain sliders (same
   gainsAt story, same value/GAIN_MAX knob law) shrunk onto the band.
   The panel under the stage carries the three contribution lanes —
   each corrector's REAL command part — at full 13.5 u readability. */

const CASES = [
  { run: RUN_P, color: AMBER, reveal: 0 },
  { run: RUN_PI, color: VIOLET, reveal: 1 },
  { run: RUN_PID, color: GREEN, reveal: 2 },
];
const PI_PEAK = RUN_PI.y.indexOf(Math.max(...RUN_PI.y));
const MLANE_COLORS = [AMBER, CYAN, GREEN];
const MLANE_LETTERS = ["P", "I", "D"];
/* the panel's three contribution lanes: the CONTRIB_LANES law
   (laneInner insets + the RIGHT letter pad) at panel width */
const MLANES: Box[] = [0, 1, 2].map((i) => ({ x: 30, y: 474 + i * 54, w: 330, h: 48 }));
/* the band's slider row: track 44 long, one honest scale per gain
   (knob = track start + value/GAIN_MAX · 44, the desktop law) */
const MSLIDERS: Array<{ token: string; key: "kp" | "ki" | "kd"; color: string; x: number }> = [
  { token: "Kp", key: "kp", color: AMBER, x: 52 },
  { token: "Ki", key: "ki", color: CYAN, x: 172 },
  { token: "Kd", key: "kd", color: GREEN, x: 292 },
];

export function MStepRace({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const t = Math.max(0, Math.min(1, stepT));
  const reveals = [0, 1, 2].map((ph) => revealAt(ph, t));
  const gains = gainsAt(t);
  const kPID = reveals[2];
  /* the cart rides run PID's tip (the same law as the desktop) */
  const tipIdx = Math.min(NSTEPS, Math.round(kPID * NSTEPS));
  const tip = { x: raceXm(RUN_PID.t[tipIdx]), y: raceYm(RUN_PID.y[tipIdx]) };
  const fy = raceYm(SETPOINT);
  const fx = MRACE_BOX.x + MRACE_BOX.w - 6;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />

      {/* the title lane: units where curves cannot enter (D4 law) */}
      <Lbl x={MRACE_BOX.x + 2} y={116} size={14.5} anchor="start" fill="var(--ink-2)">{L.raceTitle}</Lbl>
      <Lbl x={MRACE_BOX.x + MRACE_BOX.w - 2} y={116} size={14.5} anchor="end" fill={GREEN}>{L.legendSP}</Lbl>

      {/* legend chips double as phase indicators */}
      {CASES.map((c, i) => (
        <g key={c.reveal} opacity={reveals[i] > 0.02 ? 1 : 0.45}>
          <Chip x={75 + i * 120} y={136} label={[L.legendP, L.legendPI, L.legendPID][i]} color={c.color} fontSize={14.5} h={24} />
        </g>
      ))}

      <rect {...MRACE_BOX} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {/* the race: 0-line, the setpoint flag, three real traces */}
      <line x1={MRACE_INNER.x} y1={raceYm(0)} x2={MRACE_INNER.x + MRACE_INNER.w} y2={raceYm(0)} stroke="var(--ink-3)" strokeWidth={1} />
      <line x1={MRACE_INNER.x} y1={fy} x2={MRACE_INNER.x + MRACE_INNER.w} y2={fy} stroke={GREEN} strokeWidth={2} strokeDasharray="8 6" />
      <line x1={fx} y1={fy - 16} x2={fx} y2={fy + 16} stroke={GREEN} strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M ${fx} ${fy - 16} L ${fx + 14} ${fy - 9} L ${fx} ${fy - 2} Z`} fill={GREEN} />
      {CASES.map((c, i) => reveals[i] > 0.01 ? (
        <path key={c.reveal}
          d={plotPath(c.run.y, MRACE_INNER, RACE_EXTENT, reveals[i])}
          fill="none" stroke={c.color} strokeWidth={i === 2 ? 2.8 : 2.4}
          opacity={reveals.slice(i + 1).some((k) => k > 0.02) ? 0.3 : 0.95} />
      ) : null)}

      {/* the honest endings, placed from the data itself */}
      <Lbl x={MRACE_INNER.x + MRACE_INNER.w - 8} y={raceYm(METRICS.p.yFinal) + 26} size={14.5} anchor="end" fill={AMBER} opacity={reveals[0] > 0.95 ? 1 : 0}>{L.stallLabel}</Lbl>
      <Lbl x={raceXm(RUN_PI.t[PI_PEAK]) + 30} y={MRACE_BOX.y + 10} size={14.5} anchor="middle" fill={VIOLET} opacity={reveals[1] > 0.9 ? 1 : 0}>{L.overshootLabel}</Lbl>
      <Lbl x={MRACE_INNER.x + MRACE_INNER.w - 8} y={fy + 22} size={14.5} anchor="end" fill={GREEN} opacity={kPID > 0.9 ? 1 : 0}>{L.settledLabel}</Lbl>

      {/* the cart rides the PID tip */}
      {kPID > 0.01 ? (
        <g transform={`translate(${tip.x} ${tip.y - 12})`}>
          <MotionTrail x={-16} y={0} dir="right" len={16} color={GREEN} width={3.5} />
          <rect x={-15} y={-8} width={30} height={16} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={-8} cy={10} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={8} cy={10} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        </g>
      ) : null}

      {/* the time axis: ticks under the race box + the seconds unit */}
      {[0, 5, 10, 15, 20].map((tick) => {
        const x = raceXm(tick);
        return (
          <g key={tick}>
            <line x1={x} y1={MRACE_BOX.y + MRACE_BOX.h + 2} x2={x} y2={MRACE_BOX.y + MRACE_BOX.h + 7} stroke="var(--ink-3)" strokeWidth={1.2} />
            <Lbl x={x} y={MRACE_BOX.y + MRACE_BOX.h + 22} size={14.5} fill="var(--ink-3)">{L.lang === "ar" ? arDigits(`${tick}`) : `${tick}`}</Lbl>
          </g>
        );
      })}
      <Lbl x={195} y={356} size={14.5} fill="var(--ink-2)">{L.timeTitle}</Lbl>

      {/* the learner sliders: the authored gain story, AR digits, U+2212 */}
      <Lbl x={195} y={376} size={14.5} fill="var(--ink-3)">{L.gainsCaption}</Lbl>
      {MSLIDERS.map((s) => {
        const knob = s.x + (Math.max(0, Math.min(GAIN_MAX[s.key], gains[s.key])) / GAIN_MAX[s.key]) * 44;
        return (
          <g key={s.key}>
            <Lbl x={s.x - 8} y={398} size={14.5} weight={700} anchor="end" fill={s.color}>{s.token}</Lbl>
            <line x1={s.x} y1={398} x2={s.x + 44} y2={398} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
            <circle cx={knob} cy={398} r={5} fill="var(--card)" stroke={s.color} strokeWidth={2.4} />
            <Lbl x={s.x + 52} y={398} size={14.5} weight={700} anchor="start" fill="var(--ink)">{fmtNum(gains[s.key], L.lang)}</Lbl>
          </g>
        );
      })}
      <NoteLines text={L.tuningNote} y={420} />

      {/* the three stacked contribution lanes (the panel) */}
      <Panel>
        <Lbl x={30} y={466} size={14.5} anchor="start" fill="var(--ink-2)">{L.contribTitle}</Lbl>
        {MLANES.map((lane, i) => {
          const inner = laneInner(lane);
          const y0 = zeroLineY(inner, LANE_EXTENTS[i]);
          const k = reveals[i];
          return (
            <g key={i}>
              <rect {...lane} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
              <line x1={inner.x} y1={y0} x2={inner.x + inner.w} y2={y0} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
              <Lbl x={lane.x + lane.w - LANE_LABEL_W / 2} y={lane.y + lane.h / 2} size={14.5} weight={800} fill={MLANE_COLORS[i]} opacity={k > 0.02 ? 1 : 0.35}>{MLANE_LETTERS[i]}</Lbl>
              {k > 0.01 ? <path d={plotPath(LANE_SERIES[i], inner, LANE_EXTENTS[i], k)} fill="none" stroke={MLANE_COLORS[i]} strokeWidth={2.2} /> : null}
            </g>
          );
        })}
      </Panel>
    </motion.g>
  );
}

/* ---------- step 5 (idx 4) — everywhere, in sequence ----------
   The four vignettes as a 2×2 field on the band (each card: the
   loop ring, its glyph, its name), pulsing in the desktop's
   stagger order; the one-loop summary chip is the panel. */

const MCARDS = [
  { x: 24, y: 128, color: CYAN },
  { x: 202, y: 128, color: VIOLET },
  { x: 24, y: 262, color: AMBER },
  { x: 202, y: 262, color: GREEN },
];

export function MStepEverywhere({ labels: L }: { labels: RbPidLabels }) {
  const names = [L.vgFridge, L.vgBalancer, L.vgMars, L.vgValve];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {MCARDS.map((c, i) => {
        const cx = c.x + 82;
        const cy = c.y + 44;
        return (
          <motion.g key={c.x} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.25, ...EASE }}>
            <rect x={c.x} y={c.y} width={164} height={122} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Aura x={cx} y={cy} r={32} color={c.color} pulse={false} />
            <circle cx={cx} cy={cy} r={20} fill="none" stroke={c.color} strokeWidth={2} strokeDasharray="101 25" opacity={0.9} />
            {arrowHead(cx + 14, cy - 14, -45, c.color, 6)}
            {i === 0 ? (
              <g fill="none" stroke={c.color} strokeWidth={1.6}>
                <rect x={cx - 6} y={cy - 10} width={12} height={20} rx={2} />
                <line x1={cx - 6} y1={cy - 3} x2={cx + 6} y2={cy - 3} />
              </g>
            ) : null}
            {i === 1 ? (
              /* self-balancing robot, SIDE view: ONE wheel, the body
                 pivoting on the axle, the tilt arc it keeps fighting */
              <g stroke={c.color} strokeWidth={1.8} fill="none" strokeLinecap="round">
                <circle cx={cx} cy={cy + 9} r={4.5} />
                <circle cx={cx} cy={cy + 9} r={1.2} fill={c.color} stroke="none" />
                <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 9} strokeDasharray="2 3" opacity={0.45} />
                <line x1={cx} y1={cy + 9} x2={cx + 9} y2={cy - 12} />
                <circle cx={cx + 9} cy={cy - 13.5} r={1.8} fill={c.color} stroke="none" />
                <path d={`M ${cx} ${cy - 2} A 12 12 0 0 1 ${cx + 4.7} ${cy - 0.9}`} strokeDasharray="2.5 3" />
              </g>
            ) : null}
            {i === 2 ? (
              <g stroke={c.color} strokeWidth={2} fill="none" strokeLinecap="round">
                <path d={`M ${cx - 8} ${cy + 8} L ${cx - 1} ${cy - 6} L ${cx + 6} ${cy + 1}`} />
                <circle cx={cx - 8} cy={cy + 8} r={2} fill={c.color} stroke="none" />
              </g>
            ) : null}
            {i === 3 ? (
              <g stroke={c.color} strokeWidth={1.8} fill="none">
                <circle cx={cx} cy={cy} r={6} />
                <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} />
                <line x1={cx - 5} y1={cy - 3} x2={cx + 5} y2={cy + 3} />
              </g>
            ) : null}
            <Lbl x={cx} y={c.y + 94} size={14.5} weight={600} fill="var(--ink)">{names[i]}</Lbl>
          </motion.g>
        );
      })}
      <Panel h={120}>
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.5 }}>
          <Chip x={195} y={506} label={L.summaryChip} color={ACC} fontSize={14.5} h={28} />
        </motion.g>
      </Panel>
    </motion.g>
  );
}
