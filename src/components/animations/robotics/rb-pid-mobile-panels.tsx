"use client";

/* ============================================================
   Rb-pid MOBILE PLOT STEPS — file-size ratchet split
   (W6-P6.1 barrel pattern): MStepLanes / MStepRace /
   MStepEverywhere live here so rb-pid-scene-mobile.tsx stays
   under the 400-line budget. FL65 re-author (w6d): the steps
   leave the retired 390×680 portrait canvas and are RE-BASED on
   the desktop 960×540 stage (rendered full-width in the bounded
   band, ≈ 0.352/0.323 scale) — the SAME plant series and the
   SAME exported plot geometry (plotPath / innerRect / laneInner /
   LANE_SERIES / LANE_EXTENTS / RACE_EXTENT / LANE_LABEL_W), the
   boxes moved, the curves clamped by construction. In-svg text is
   authored ≥ 40 u (the MFONT floor — 12.9 px rendered @360); the
   roles, the legend chips, the gain readouts and the notes are
   HTML in the shared MPanel (docks into the narration card).
   One importer: rb-pid-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, MotionTrail } from "../shared";
import type { RbPidLabels } from "./rb-pid-scene-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { arDigits } from "./rb-kit";
import {
  RUN_P, RUN_PI, RUN_PID, METRICS, NSTEPS, SETPOINT, T_END,
  GAIN_MAX, gainsAt, revealAt,
} from "./rb-pid-plant";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET,
  LANE_SERIES, LANE_EXTENTS, RACE_EXTENT,
  innerRect, laneInner, LANE_LABEL_W, plotPath, fmtNum,
  type Box,
} from "./rb-pid-scene-steps";
import { MStage, MPanel, MHint, MRow, MPill } from "./rb-mobile-stage";
import { MFONT, MCapHead, MNote } from "./rb-pid-scene-mobile";

/* ---------- step 3 (idx 2) — three correctors, the REAL traces ----------
   The desktop's three cards become three stacked full-width lanes on
   the 960 stage: the letter + the unit in the head lane (40 u — the
   zone the clamped curve cannot enter), the corrector's actual
   command part below (P from the P-only run, I from P+I, D from full
   PID — the shared LANE_SERIES/LANE_EXTENTS). The roles and the merge
   into one u command are the panel's lanes. */

const MLANE_CARDS = [0, 1, 2].map((i) => ({ y: 74 + i * 148 }));

export function MStepLanes({ labels: L }: { labels: RbPidLabels }) {
  const lanes = [
    { letter: "P", color: AMBER, role: L.pRole },
    { letter: "I", color: CYAN, role: L.iRole },
    { letter: "D", color: GREEN, role: L.dRole },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        {lanes.map((ln, i) => {
          const y = MLANE_CARDS[i].y;
          const box: Box = { x: 170, y: y + 48, w: 680, h: 76 };
          const inner = innerRect(box);
          const ext = LANE_EXTENTS[i];
          const span = ext.hi - ext.lo || 1;
          const y0 = inner.y + inner.h - ((0 - ext.lo) / span) * inner.h;
          return (
            <motion.g key={ln.letter} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
              <rect x={60} y={y} width={840} height={136} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
              {/* the head lane: letter + unit, ABOVE the plot box (D4 law) */}
              <Lbl x={100} y={y + 34} size={MFONT} weight={800} anchor="start" fill={ln.color}>{ln.letter}</Lbl>
              {/* the unit rides 8 u higher: at y+34 the AR «نيوتن» box's
                  bottom band (53 u em) dipped into the plot box's top pad
                  where the I trace peaks (the born-RED s3 ar@360 row) */}
              <Lbl x={880} y={y + 28} size={MFONT} anchor="end" fill="var(--ink-3)">{L.unitN}</Lbl>
              <rect {...box} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
              <line x1={inner.x} y1={y0} x2={inner.x + inner.w} y2={y0} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
              <motion.path
                d={plotPath(LANE_SERIES[i], inner, ext)}
                fill="none" stroke={ln.color} strokeWidth={2.4}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 + i * 0.25, duration: 1.2, ease: "linear" }}
              />
            </motion.g>
          );
        })}
      </MStage>
      <MPanel>
        <MCapHead title={L.title} />
        <MHint text={L.s3Hint} />
        <div className="flex flex-col gap-0.5">
          <MRow label="P" value={L.pRole} color={AMBER} />
          <MRow label="I" value={L.iRole} color={CYAN} />
          <MRow label="D" value={L.dRole} color={GREEN} />
        </div>
        <div className="mt-1.5 flex items-center gap-2 border-t border-[var(--hairline)] pt-2">
          <MPill label={L.uChip} color={ACC} />
        </div>
        <MNote body={L.mergeNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4 (idx 3) — the tuning race + the contribution lanes
   The race chart (three REAL runs: P stalls short, P+I overshoots,
   full PID settles) rides the top of the 960 stage with the seconds
   axis and the honest endings at 40 u; the three contribution lanes
   (each corrector's REAL command part) stack BELOW the race — the
   desktop's side-by-side story, one column. The legend chips, the
   gain sliders' live story and the note are the panel's lanes. */

/* the race box gives back 32 u so the three contribution lanes can pitch
   48 u (the 40 u letters' 51.1 u em boxes overlapped 12.1 u at the old 39 u
   pitch — the born-RED s4 P/I/D rows) and the axis band can hold the tick
   row and the seconds unit 42 u apart (the born-RED «20»/«time · s» pair) */
const MRACE_BOX_M: Box = { x: 60, y: 96, w: 840, h: 168 };
const MRACE_INNER_M: Box = innerRect(MRACE_BOX_M);
const raceXm = (t: number): number =>
  MRACE_INNER_M.x + (Math.max(0, Math.min(T_END, t)) / T_END) * MRACE_INNER_M.w;
const raceYm = (v: number): number => {
  const span = RACE_EXTENT.hi - RACE_EXTENT.lo || 1;
  const y = MRACE_INNER_M.y + MRACE_INNER_M.h - ((v - RACE_EXTENT.lo) / span) * MRACE_INNER_M.h;
  return Math.max(MRACE_INNER_M.y, Math.min(MRACE_INNER_M.y + MRACE_INNER_M.h, y));
};

const CASES = [
  { run: RUN_P, color: AMBER, reveal: 0 },
  { run: RUN_PI, color: VIOLET, reveal: 1 },
  { run: RUN_PID, color: GREEN, reveal: 2 },
];
const PI_PEAK = RUN_PI.y.indexOf(Math.max(...RUN_PI.y));
const MLANE_COLORS = [AMBER, CYAN, GREEN];
const MLANE_LETTERS = ["P", "I", "D"];
/* the three contribution lanes under the race (the CONTRIB_LANES law:
   laneInner insets + the RIGHT letter pad the curve cannot enter) */
const MLANES_M: Box[] = [0, 1, 2].map((i) => ({ x: 150, y: 404 + i * 48, w: 700, h: 30 }));
const MSLIDERS: Array<{ token: string; key: "kp" | "ki" | "kd"; color: string }> = [
  { token: "Kp", key: "kp", color: AMBER },
  { token: "Ki", key: "ki", color: CYAN },
  { token: "Kd", key: "kd", color: GREEN },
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
  const fx = MRACE_BOX_M.x + MRACE_BOX_M.w - 6;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        {/* the title lane: units where curves cannot enter (D4 law) */}
        <Lbl x={62} y={84} size={MFONT} anchor="start" fill="var(--ink-2)">{L.raceTitle}</Lbl>
        <Lbl x={898} y={84} size={MFONT} anchor="end" fill={GREEN}>{L.legendSP}</Lbl>

        <rect {...MRACE_BOX_M} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

        {/* the race: 0-line, the setpoint flag, three real traces */}
        <line x1={MRACE_INNER_M.x} y1={raceYm(0)} x2={MRACE_INNER_M.x + MRACE_INNER_M.w} y2={raceYm(0)} stroke="var(--ink-3)" strokeWidth={1} />
        <line x1={MRACE_INNER_M.x} y1={fy} x2={MRACE_INNER_M.x + MRACE_INNER_M.w} y2={fy} stroke={GREEN} strokeWidth={2.4} strokeDasharray="9 7" />
        <line x1={fx} y1={fy - 20} x2={fx} y2={fy + 20} stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
        <path d={`M ${fx} ${fy - 20} L ${fx + 18} ${fy - 11} L ${fx} ${fy - 3} Z`} fill={GREEN} />
        {CASES.map((c, i) => reveals[i] > 0.01 ? (
          <path key={c.reveal}
            d={plotPath(c.run.y, MRACE_INNER_M, RACE_EXTENT, reveals[i])}
            fill="none" stroke={c.color} strokeWidth={i === 2 ? 3 : 2.6}
            opacity={reveals.slice(i + 1).some((k) => k > 0.02) ? 0.3 : 0.95} />
        ) : null)}

        {/* the honest endings, placed from the data itself (40 u) */}
        <Lbl x={MRACE_INNER_M.x + MRACE_INNER_M.w - 10} y={raceYm(METRICS.p.yFinal) + 40} size={MFONT} anchor="end" fill={AMBER} opacity={reveals[0] > 0.95 ? 1 : 0}>{L.stallLabel}</Lbl>
        <Lbl x={raceXm(RUN_PI.t[PI_PEAK]) + 60} y={MRACE_BOX_M.y + 40} size={MFONT} anchor="middle" fill={VIOLET} opacity={reveals[1] > 0.9 ? 1 : 0}>{L.overshootLabel}</Lbl>
        <Lbl x={MRACE_INNER_M.x + MRACE_INNER_M.w - 10} y={fy + 44} size={MFONT} anchor="end" fill={GREEN} opacity={kPID > 0.9 ? 1 : 0}>{L.settledLabel}</Lbl>

        {/* the cart rides the PID tip */}
        {kPID > 0.01 ? (
          <g transform={`translate(${tip.x} ${tip.y - 16})`}>
            <MotionTrail x={-22} y={0} dir="right" len={20} color={GREEN} width={4} />
            <rect x={-20} y={-11} width={40} height={22} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
            <circle cx={-10} cy={13} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
            <circle cx={10} cy={13} r={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          </g>
        ) : null}

        {/* the time axis: ticks under the race box + the seconds unit —
            the unit rides its OWN line below the tick row (40 u numbers
            and the unit string share the 940 edge: one row collided) */}
        {[0, 5, 10, 15, 20].map((tick) => {
          const x = raceXm(tick);
          return (
            <g key={tick}>
              <line x1={x} y1={MRACE_BOX_M.y + MRACE_BOX_M.h + 2} x2={x} y2={MRACE_BOX_M.y + MRACE_BOX_M.h + 8} stroke="var(--ink-3)" strokeWidth={1.4} />
              <Lbl x={x} y={MRACE_BOX_M.y + MRACE_BOX_M.h + 42} size={MFONT} fill="var(--ink-3)">{L.lang === "ar" ? arDigits(`${tick}`) : `${tick}`}</Lbl>
            </g>
          );
        })}
        {/* the unit rides 56 u under the tick row (the +82 seat is
            box-relative: with the box at 168 the pitch stayed 40 and the
            born-RED «20»/«time · s» pair survived the first round) */}
        <Lbl x={940} y={MRACE_BOX_M.y + MRACE_BOX_M.h + 98} size={MFONT} anchor="end" fill="var(--ink-2)">{L.timeTitle}</Lbl>

        {/* the contribution lanes' title lane (40 u) — 10 u higher so its
            descenders keep clear of the first lane's top stroke */}
        <Lbl x={62} y={394} size={MFONT} anchor="start" fill="var(--ink-2)">{L.contribTitle}</Lbl>
        {MLANES_M.map((lane, i) => {
          const inner = laneInner(lane);
          const ext = LANE_EXTENTS[i];
          const span = ext.hi - ext.lo || 1;
          const y0 = inner.y + inner.h - ((0 - ext.lo) / span) * inner.h;
          const k = reveals[i];
          return (
            <g key={i}>
              <rect {...lane} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
              <line x1={inner.x} y1={y0} x2={inner.x + inner.w} y2={y0} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
              <Lbl x={lane.x + lane.w - LANE_LABEL_W / 2} y={lane.y + 15} size={MFONT} weight={800} fill={MLANE_COLORS[i]} opacity={k > 0.02 ? 1 : 0.35}>{MLANE_LETTERS[i]}</Lbl>
              {k > 0.01 ? <path d={plotPath(LANE_SERIES[i], inner, LANE_EXTENTS[i], k)} fill="none" stroke={MLANE_COLORS[i]} strokeWidth={2.4} /> : null}
            </g>
          );
        })}
      </MStage>
      <MPanel>
        <MCapHead title={L.title} />
        <MHint text={L.s4Hint} />
        <div className="flex flex-wrap gap-1.5">
          {CASES.map((c, i) => (
            <MPill key={c.reveal} label={[L.legendP, L.legendPI, L.legendPID][i]} color={c.color} />
          ))}
        </div>
        {/* the learner sliders' live story, AR digits, U+2212 */}
        <div className="mt-1 flex flex-col gap-0.5">
          {MSLIDERS.map((s) => (
            <MRow key={s.key} label={s.token} value={fmtNum(gains[s.key], L.lang)} color={s.color} />
          ))}
        </div>
        <MNote title={L.gainsCaption} body={L.tuningNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5 (idx 4) — everywhere, in sequence ----------
   The four vignettes as a 4×1 stack on the 960 stage (each card: the
   loop ring, its glyph, its name at 40 u — one FULL-WIDTH row per
   vignette: the 2×2 grid's 400 u cards kissed the longest EN name's
   414 u box, the stack gives every name 600 u of lane), pulsing in
   the desktop's stagger order — top to bottom IS the sequence; the
   one-loop summary chip is the panel. */

const MCARDS = [0, 1, 2, 3].map((i) => ({
  x: 60, y: 64 + i * 118, color: [CYAN, VIOLET, AMBER, GREEN][i],
}));

export function MStepEverywhere({ labels: L }: { labels: RbPidLabels }) {
  const names = [L.vgFridge, L.vgBalancer, L.vgMars, L.vgValve];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        {MCARDS.map((c, i) => {
          const cx = 150;
          const cy = c.y + 54;
          return (
            <motion.g key={c.y} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.25, ...EASE }}>
              <rect x={c.x} y={c.y} width={840} height={108} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
              <circle cx={cx} cy={cy} r={34} fill="none" stroke={c.color} strokeWidth={2.2} strokeDasharray="171 43" opacity={0.9} />
              <polygon points={`${cx + 26} ${cy - 24} ${cx + 5} ${cy - 29} ${cx + 12} ${cy - 10}`} fill={c.color} />
              {i === 0 ? (
                <g fill="none" stroke={c.color} strokeWidth={2}>
                  <rect x={cx - 10} y={cy - 15} width={20} height={30} rx={3} />
                  <line x1={cx - 10} y1={cy - 4} x2={cx + 10} y2={cy - 4} />
                </g>
              ) : null}
              {i === 1 ? (
                /* self-balancing robot, SIDE view: ONE wheel, the body
                   pivoting on the axle, the tilt arc it keeps fighting */
                <g stroke={c.color} strokeWidth={2.2} fill="none" strokeLinecap="round">
                  <circle cx={cx} cy={cy + 13} r={7.5} />
                  <circle cx={cx} cy={cy + 13} r={2} fill={c.color} stroke="none" />
                  <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 13} strokeDasharray="2.5 3.5" opacity={0.45} />
                  <line x1={cx} y1={cy + 13} x2={cx + 15} y2={cy - 18} />
                  <circle cx={cx + 15} cy={cy - 21} r={3} fill={c.color} stroke="none" />
                  <path d={`M ${cx} ${cy - 3} A 20 20 0 0 1 ${cx + 7.8} ${cy - 1.5}`} strokeDasharray="2.5 3" />
                </g>
              ) : null}
              {i === 2 ? (
                <g stroke={c.color} strokeWidth={2.4} fill="none" strokeLinecap="round">
                  <path d={`M ${cx - 13} ${cy + 12} L ${cx - 2} ${cy - 10} L ${cx + 10} ${cy + 2}`} />
                  <circle cx={cx - 13} cy={cy + 12} r={3.4} fill={c.color} stroke="none" />
                </g>
              ) : null}
              {i === 3 ? (
                <g stroke={c.color} strokeWidth={2.2} fill="none">
                  <circle cx={cx} cy={cy} r={10} />
                  <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} />
                  <line x1={cx - 8} y1={cy - 5} x2={cx + 8} y2={cy + 5} />
                </g>
              ) : null}
              <Lbl x={250} y={cy + 14} size={MFONT} weight={600} anchor="start" fill="var(--ink)">{names[i]}</Lbl>
            </motion.g>
          );
        })}
      </MStage>
      <MPanel>
        <MCapHead title={L.title} />
        <MHint text={L.s5Hint} />
        <div className="mt-1">
          <MPill label={L.summaryChip} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}
