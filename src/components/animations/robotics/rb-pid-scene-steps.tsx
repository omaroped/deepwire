"use client";

/* ============================================================
   Rb-pid scene STEP SUBTREES (desktop) — D12 rebuild. The
   W6-P6.1 barrel split (the rb-kinematics-scene-steps pattern):
   StepError and StepRace live HERE; StepLanes stays in
   rb-pid-scene.tsx (its glyph cards carry no plot geometry);
   StepRing/StepEverywhere too (nothing to rebase). One importer:
   rb-pid-scene.tsx.

   EVERY number on stage is computed from rb-pid-plant.ts — the
   REAL closed-loop simulation (1 kg spring cart, m=1 c=0.8 k=1,
   dt=0.05 s, 400 steps). Zero hand-drawn data shapes remain.

   D4 PLOT LAW (the rb-ik S5 pattern, CI-pinnable): every plot
   exports its box, inner rect and title lane. Unit labels ride
   ONLY in the title lane ABOVE a box (metres / newtons) or the
   axis lane BELOW it (seconds) — zones the clamped polylines
   can never enter (plotPath clamps y into the box by
   construction). The contribution lanes reserve a RIGHT letter
   pad the curve cannot enter. Colors: P amber · I cyan ·
   D green (the correctors, every step); violet = the P+I race
   trace; the merged command u = module accent. The FIRST lane
   draws RUN_P.p = Kp·e(t) — the error plot itself (the raw
   fuel, in newtons), read directly off the P-only run.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, DimLine, MotionTrail } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { arDigits, q2 } from "./rb-kit";
import type { RbPidLabels } from "./rb-pid-scene-labels";
import {
  GAIN_MAX, METRICS, NSTEPS, RUN_P, RUN_PI, RUN_PID, SETPOINT, T_END,
  gainsAt, revealAt, tickIndex, type RunSeries,
} from "./rb-pid-plant";

/* ---------- tokens (shared with the scene file) ---------- */

export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const DANGER = "var(--danger)";
const INK3 = "var(--ink-3)";

/* ---------- the D4 plot geometry (CI law surface) ---------- */

export interface Box { x: number; y: number; w: number; h: number }
export interface Extent { lo: number; hi: number }

/** the strip-chart race: y(t) in metres — P only vs P+I vs PID */
export const RACE_BOX: Box = { x: 70, y: 160, w: 480, h: 240 };
/** the three stacked contribution lanes: command parts in newtons */
export const CONTRIB_BOX: Box = { x: 580, y: 160, w: 310, h: 240 };
/** the curve's insets inside any plot box (the S5_PLOT_INNER law) */
export const PLOT_INNER = { padX: 14, padTop: 8, padBottom: 10 } as const;
/** the unit-label lane ABOVE a box — curves never enter it */
export const TITLE_LANE_H = 14;
export const titleLane = (b: Box): Box => ({ x: b.x, y: b.y - TITLE_LANE_H, w: b.w, h: TITLE_LANE_H });
/** the time-axis lane BELOW both boxes: ticks + the seconds unit */
export const AXIS_LANE: Box = { x: 70, y: 404, w: 820, h: 22 };
/** the learner-slider lane below that — traces cannot enter it */
export const SLIDER_LANE: Box = { x: 70, y: 434, w: 820, h: 58 };
/** the three stacked lanes inside the contributions box */
export const CONTRIB_LANES: Box[] = [0, 1, 2].map((i) => ({
  x: CONTRIB_BOX.x + 10, y: CONTRIB_BOX.y + 12 + i * 74, w: CONTRIB_BOX.w - 20, h: 62,
}));
/** each lane's RIGHT letter pad — part of the lane the curve cannot enter */
export const LANE_LABEL_W = 30;
export const innerRect = (b: Box): Box => ({
  x: b.x + PLOT_INNER.padX, y: b.y + PLOT_INNER.padTop,
  w: b.w - 2 * PLOT_INNER.padX, h: b.h - PLOT_INNER.padTop - PLOT_INNER.padBottom,
});
export const laneInner = (l: Box): Box => ({ x: l.x + 6, y: l.y + 6, w: l.w - 6 - LANE_LABEL_W, h: l.h - 12 });

/* ---------- data → pixels (clamped, deterministic) ---------- */

/** the shared race extent: from 0 up over the tallest of the runs */
export const extentOf = (runs: RunSeries[], pad = 1.08): Extent => {
  let hi = 0;
  for (const r of runs) for (const v of r.y) if (v > hi) hi = v;
  return { lo: 0, hi: q2(Math.max(hi, 0.1) * pad) };
};
/** one series' extent — always spans 0 (the honest zero) */
export const seriesExtent = (vals: number[], pad = 1.08): Extent => {
  let lo = 0; let hi = 0;
  for (const v of vals) { if (v < lo) lo = v; if (v > hi) hi = v; }
  return { lo: q2(lo * (lo < 0 ? pad : 1)), hi: q2(Math.max(hi, 1e-6) * pad) };
};

/** polyline through vals inside box (y clamped INSIDE — the D4 law).
 *  upTo (0..1) reveals the first fraction of samples — the stepT clock. */
export function plotPath(vals: number[], box: Box, ext: Extent, upTo = 1): string {
  const n = vals.length;
  const count = Math.min(n, Math.max(2, Math.round(Math.max(0, Math.min(1, upTo)) * (n - 1)) + 1));
  const span = ext.hi - ext.lo || 1;
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = box.x + (i / (n - 1)) * box.w;
    const yRaw = box.y + box.h - ((vals[i] - ext.lo) / span) * box.h;
    const y = Math.max(box.y, Math.min(box.y + box.h, yRaw));
    parts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return parts.join(" ");
}

export const RACE_INNER: Box = innerRect(RACE_BOX);
export const RACE_EXTENT: Extent = extentOf([RUN_P, RUN_PI, RUN_PID]);
export const raceX = (t: number): number =>
  RACE_INNER.x + (Math.max(0, Math.min(T_END, t)) / T_END) * RACE_INNER.w;
export const raceY = (v: number): number => {
  const span = RACE_EXTENT.hi - RACE_EXTENT.lo || 1;
  const y = RACE_INNER.y + RACE_INNER.h - ((v - RACE_EXTENT.lo) / span) * RACE_INNER.h;
  return Math.max(RACE_INNER.y, Math.min(RACE_INNER.y + RACE_INNER.h, y));
};
/** the three lanes' series: each term shown in the case that features it */
export const LANE_SERIES: number[][] = [RUN_P.p, RUN_PI.i, RUN_PID.d];
export const LANE_EXTENTS: Extent[] = LANE_SERIES.map((s) => seriesExtent(s));
export const LANE_INNERS: Box[] = CONTRIB_LANES.map((l) => laneInner(l));
export const laneY = (i: number, v: number): number => {
  const b = LANE_INNERS[i]; const e = LANE_EXTENTS[i];
  const span = e.hi - e.lo || 1;
  const y = b.y + b.h - ((v - e.lo) / span) * b.h;
  return Math.max(b.y, Math.min(b.y + b.h, y));
};

/* ---------- localized number forms (U+2212 + Arabic-Indic) ---------- */

/** gains/forces: one decimal, U+2212 when negative, AR digits in AR */
export const fmtNum = (v: number, lang: "ar" | "en"): string => {
  const r = Math.round(Math.abs(v) * 10) / 10;
  const s = `${v < 0 ? "−" : ""}${Number.isInteger(r) ? String(r) : r.toFixed(1)}`;
  return lang === "ar" ? arDigits(s) : s;
};
/** the error gauge's percent readout (integer, signed) */
export const fmtPct = (v: number, lang: "ar" | "en"): string => {
  const n = Math.round(Math.abs(v));
  const s = `${v < 0 ? "−" : ""}${n}`;
  return lang === "ar" ? arDigits(`${s}%`) : `${s}%`;
};

/* blueprint focus corners around a rect */
function FocusCorners({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const c = 22;
  return (
    <g stroke={ACC} strokeWidth={2.4} fill="none" strokeLinecap="square" opacity={0.85}>
      <path d={`M ${x + c} ${y} L ${x} ${y} L ${x} ${y + c}`} />
      <path d={`M ${x + w - c} ${y} L ${x + w} ${y} L ${x + w} ${y + c}`} />
      <path d={`M ${x + c} ${y + h} L ${x} ${y + h} L ${x} ${y + h - c}`} />
      <path d={`M ${x + w - c} ${y + h} L ${x + w} ${y + h} L ${x + w} ${y + h - c}`} />
    </g>
  );
}

/* ---------- Step 2 (idx 1): error is the fuel — the REAL e(t) ----------
   The gauge reads the simulated PID run at the live stepT tick: the
   measured bar's top tracks y(t) (70 px per metre under the setpoint
   line), the bracket IS the error, and the number flying into the
   controller is that error in percent — U+2212 when the overshoot
   dips it negative. */

const GAUGE_PX_PER_M = 70;
const GAUGE_SP_Y = 250;

export function StepError({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const yNow = RUN_PID.y[tickIndex(stepT)];
  const err = SETPOINT - yNow; /* the REAL signed error, m */
  const barY = GAUGE_SP_Y + err * GAUGE_PX_PER_M; /* bar top tracks y(t) */
  const midY = (GAUGE_SP_Y + barY + 9) / 2;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <FocusCorners x={168} y={138} w={624} h={244} />
      <rect x={180} y={150} width={600} height={220} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {/* legend: two-line field, swatch + label */}
      <line x1={210} y1={182} x2={232} y2={182} stroke={GREEN} strokeWidth={3} strokeDasharray="7 5" />
      <Lbl x={332} y={182} size={12.5} fill="var(--ink-2)">{L.setpointLabel}</Lbl>
      <line x1={210} y1={208} x2={232} y2={208} stroke={CYAN} strokeWidth={4} />
      <Lbl x={330} y={208} size={12.5} fill="var(--ink-2)">{L.measuredLabel}</Lbl>

      {/* the gauge: setpoint line above, the measured bar tracking y(t) */}
      <line x1={220} y1={GAUGE_SP_Y} x2={640} y2={GAUGE_SP_Y} stroke={GREEN} strokeWidth={2.5} strokeDasharray="8 6" />
      <rect x={220} y={barY} width={420} height={18} rx={9} fill={CYAN} opacity={0.85} />

      {/* the bracketed gap — the error itself. The label leaves DimLine
          (its mx+8 centred seat crosses its OWN line for any label wider
          than 16 u — the born-RED s2 en row) for a static seat ABOVE the
          setpoint line at the bracket's x: the bracket hangs DOWN from
          y=250 for every stepT, so 214 clears it for both langs */}
      <DimLine x1={672} y1={GAUGE_SP_Y} x2={672} y2={barY + 9} color={DANGER} />
      <Lbl x={672} y={214} size={12} fill={DANGER}>{L.gapLabel}</Lbl>

      {/* the REAL error number: big, flies into the controller chip */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 1], x: [0, 0, -35, -35], y: [0, 0, 392 - midY, 392 - midY] }}
        transition={{ duration: 2.4, times: [0, 0.12, 0.58, 1], ease: "linear" }}
      >
        <Lbl x={735} y={midY} size={26} weight={800} anchor="middle" fill={err > 0.45 ? DANGER : AMBER}>
          {fmtPct(err * 100, L.lang)}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.4 }}>
        <Chip x={700} y={428} label={L.controllerChip} color={ACC} fontSize={12.5} h={28} />
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.gaugeNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4 (idx 3): the strip-chart race on REAL data ----------
   Three simulated runs share one chart: P only (amber — rings and
   stalls short of the flag), P+I (violet — overshoots), full PID
   (green — settles on the flag). Beside them the three contribution
   lanes draw each corrector's REAL command part (P from the P-only
   run — it never stops pushing; I from the P+I run — it cancels the
   offset; D from the PID run — it brakes). The learner sliders slide
   through the authored gain story (gainsAt). Units live in the title
   lanes (m / N) and the axis lane (s); a 0-line grounds every lane. */

const CASES = [
  { run: RUN_P, color: AMBER, reveal: 0 },
  { run: RUN_PI, color: VIOLET, reveal: 1 },
  { run: RUN_PID, color: GREEN, reveal: 2 },
];
const LANE_COLORS = [AMBER, CYAN, GREEN];
const LANE_LETTERS = ["P", "I", "D"];
const SLIDERS: Array<{ token: string; key: "kp" | "ki" | "kd"; color: string }> = [
  { token: "Kp", key: "kp", color: AMBER },
  { token: "Ki", key: "ki", color: CYAN },
  { token: "Kd", key: "kd", color: GREEN },
];
const PI_PEAK = RUN_PI.y.indexOf(Math.max(...RUN_PI.y));

export function StepRace({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const t = Math.max(0, Math.min(1, stepT));
  const reveals = [0, 1, 2].map((ph) => revealAt(ph, t));
  const gains = gainsAt(t);
  const kPID = reveals[2];
  /* the cart rides the PID tip (the old race's cart, now on real data) */
  const tipIdx = Math.min(NSTEPS, Math.round(kPID * NSTEPS));
  const tip = { x: raceX(RUN_PID.t[tipIdx]), y: raceY(RUN_PID.y[tipIdx]) };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* legend chips double as phase indicators */}
      {CASES.map((c, i) => (
        <g key={c.reveal} opacity={reveals[i] > 0.02 ? 1 : 0.45}>
          <Chip x={300 + i * 180} y={130} label={[L.legendP, L.legendPI, L.legendPID][i]} color={c.color} fontSize={12} h={24} />
        </g>
      ))}

      {/* the title lanes: units where curves cannot enter (D4 law) */}
      <Lbl x={RACE_BOX.x + 2} y={RACE_BOX.y - 7} size={11.5} anchor="start" fill="var(--ink-2)">{L.raceTitle}</Lbl>
      <Lbl x={RACE_BOX.x + RACE_BOX.w - 2} y={RACE_BOX.y - 7} size={11.5} anchor="end" fill={GREEN}>{L.legendSP}</Lbl>
      <Lbl x={CONTRIB_BOX.x + 2} y={CONTRIB_BOX.y - 7} size={11.5} anchor="start" fill="var(--ink-2)">{L.contribTitle}</Lbl>

      <rect {...RACE_BOX} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <rect {...CONTRIB_BOX} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {/* the race: 0-line, the setpoint flag, three real traces */}
      <line x1={RACE_INNER.x} y1={raceY(0)} x2={RACE_INNER.x + RACE_INNER.w} y2={raceY(0)} stroke={INK3} strokeWidth={1} />
      <line x1={RACE_INNER.x} y1={raceY(SETPOINT)} x2={RACE_INNER.x + RACE_INNER.w} y2={raceY(SETPOINT)} stroke={GREEN} strokeWidth={2} strokeDasharray="8 6" />
      <line x1={RACE_BOX.x + RACE_BOX.w - 6} y1={raceY(SETPOINT) - 16} x2={RACE_BOX.x + RACE_BOX.w - 6} y2={raceY(SETPOINT) + 16} stroke={GREEN} strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M ${RACE_BOX.x + RACE_BOX.w - 6} ${raceY(SETPOINT) - 16} L ${RACE_BOX.x + RACE_BOX.w + 18} ${raceY(SETPOINT) - 9} L ${RACE_BOX.x + RACE_BOX.w - 6} ${raceY(SETPOINT) - 2} Z`} fill={GREEN} />
      {CASES.map((c, i) => reveals[i] > 0.01 ? (
        <path key={c.reveal}
          d={plotPath(c.run.y, RACE_INNER, RACE_EXTENT, reveals[i])}
          fill="none" stroke={c.color} strokeWidth={i === 2 ? 2.8 : 2.4}
          opacity={reveals.slice(i + 1).some((k) => k > 0.02) ? 0.3 : 0.95} />
      ) : null)}

      {/* the honest endings, placed from the data itself */}
      <Lbl x={RACE_INNER.x + RACE_INNER.w - 8} y={raceY(METRICS.p.yFinal) + 34} size={11.5} anchor="end" fill={AMBER} opacity={reveals[0] > 0.95 ? 1 : 0}>{L.stallLabel}</Lbl>
      <Lbl x={raceX(RUN_PI.t[PI_PEAK]) + 34} y={RACE_BOX.y + 13} size={11.5} anchor="middle" fill={VIOLET} opacity={reveals[1] > 0.9 ? 1 : 0}>{L.overshootLabel}</Lbl>
      <Lbl x={RACE_INNER.x + RACE_INNER.w - 8} y={raceY(SETPOINT) + 18} size={11.5} anchor="end" fill={GREEN} opacity={kPID > 0.9 ? 1 : 0}>{L.settledLabel}</Lbl>

      {/* the cart rides run PID's tip */}
      {kPID > 0.01 ? (
        <g transform={`translate(${tip.x} ${tip.y - 14})`}>
          <MotionTrail x={-20} y={0} dir="right" len={20} color={GREEN} width={4} />
          <rect x={-17} y={-9} width={34} height={18} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={-8} cy={11} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={8} cy={11} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        </g>
      ) : null}

      {/* the three stacked contribution lanes (right box) */}
      {CONTRIB_LANES.map((lane, i) => {
        const inner = LANE_INNERS[i];
        const k = reveals[i];
        return (
          <g key={i}>
            <rect {...lane} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
            <line x1={inner.x} y1={laneY(i, 0)} x2={inner.x + inner.w} y2={laneY(i, 0)} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
            <Lbl x={lane.x + lane.w - LANE_LABEL_W / 2} y={lane.y + lane.h / 2} size={13} weight={800} fill={LANE_COLORS[i]} opacity={k > 0.02 ? 1 : 0.35}>{LANE_LETTERS[i]}</Lbl>
            {k > 0.01 ? <path d={plotPath(LANE_SERIES[i], inner, LANE_EXTENTS[i], k)} fill="none" stroke={LANE_COLORS[i]} strokeWidth={2.2} /> : null}
          </g>
        );
      })}

      {/* the time axis: ticks under the race box + the seconds unit */}
      {[0, 5, 10, 15, 20].map((tick) => {
        const x = raceX(tick);
        return (
          <g key={tick}>
            <line x1={x} y1={RACE_BOX.y + RACE_BOX.h + 2} x2={x} y2={RACE_BOX.y + RACE_BOX.h + 7} stroke={INK3} strokeWidth={1.2} />
            <Lbl x={x} y={RACE_BOX.y + RACE_BOX.h + 17} size={11} fill="var(--ink-3)">{L.lang === "ar" ? arDigits(`${tick}`) : `${tick}`}</Lbl>
          </g>
        );
      })}
      {[0, 5, 10, 15, 20].map((tick) => (
        <line key={tick} x1={LANE_INNERS[0].x + (tick / T_END) * LANE_INNERS[0].w} y1={CONTRIB_BOX.y + CONTRIB_BOX.h + 2} x2={LANE_INNERS[0].x + (tick / T_END) * LANE_INNERS[0].w} y2={CONTRIB_BOX.y + CONTRIB_BOX.h + 6} stroke={INK3} strokeWidth={1} opacity={0.7} />
      ))}
      <Lbl x={RACE_BOX.x + RACE_BOX.w + 10} y={RACE_BOX.y + RACE_BOX.h + 17} size={11.5} anchor="start" fill="var(--ink-2)">{L.timeTitle}</Lbl>

      {/* the learner sliders: the authored gain story, AR digits, U+2212 */}
      <g>
        <rect {...SLIDER_LANE} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <Lbl x={480} y={447} size={11.5} fill="var(--ink-3)">{L.gainsCaption}</Lbl>
        {SLIDERS.map((s, i) => {
          const cx = 205 + i * 275;
          const knob = cx - 92 + (Math.max(0, Math.min(GAIN_MAX[s.key], gains[s.key])) / GAIN_MAX[s.key]) * 184;
          return (
            <g key={s.key}>
              <Lbl x={cx - 104} y={470} size={13} weight={700} anchor="end" fill={s.color}>{s.token}</Lbl>
              <line x1={cx - 92} y1={470} x2={cx + 92} y2={470} stroke={INK3} strokeWidth={2} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((k) => (
                <line key={k} x1={cx - 92 + k * 46} y1={465} x2={cx - 92 + k * 46} y2={475} stroke={INK3} strokeWidth={1.2} />
              ))}
              <circle cx={knob} cy={470} r={7} fill="var(--card)" stroke={s.color} strokeWidth={2.4} />
              <Lbl x={cx + 104} y={470} size={13} weight={700} anchor="start" fill="var(--ink)">{fmtNum(gains[s.key], L.lang)}</Lbl>
            </g>
          );
        })}
      </g>

      <Lbl x={480} y={508} size={12.5} fill="var(--ink-2)">{L.tuningNote}</Lbl>
    </motion.g>
  );
}
