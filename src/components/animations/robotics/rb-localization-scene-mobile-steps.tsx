"use client";

/* ============================================================
   Rb-localization MOBILE STEPS 3–5 — file-size ratchet split
   (W6-P6.1 barrel pattern): MStepSense / MStepResample /
   MStepRepeat live here so rb-localization-scene-mobile.tsx stays
   under the 400-line budget. FL65 re-author (w6d): the steps leave
   the retired 390×680 portrait canvas and draw through the DESKTOP
   kit VIEW on the 960×540 stage (rendered full-width in the bounded
   band) — the ranges live in the panel's data-dw-loc-ranges pill
   grid (OFF the map — the ray-label law's phone contract), the
   readouts are MRows, the error plot is a local redraw whose title
   lives in the panel (the accepted MScopeM decision). Same scenario
   runs, same tick builders (imported from the mobile module), one
   importer: rb-localization-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { RbLocalizationLabels } from "./rb-localization-scene-labels";
import { MobileRobotGlyph, arDigits, fmtLen, q2 } from "./rb-kit";
import {
  AMBER, CYAN, GREEN, VIOLET, VIEW, INK3,
  TickCloud, LandmarkPulse, BeliefEllipse,
  fillTpl, fmtCount, clamp01, lerp, smooth,
  type PlotBox,
} from "./rb-localization-scene-parts";
import { LANDMARKS } from "@/lib/localization/scenario";
import { MStage, MPanel, MHint, MRow, MSwatch, MPill } from "./rb-mobile-stage";
import {
  MCapHead, MNote, MStageRoom, MLandmarks,
  G, R, CYC, CYC_EST, SPREAD0,
  mSenseTicks, mResampleTicks, mCycleTicks, repeatTrail,
} from "./rb-localization-scene-mobile";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* The outer SVG must stay in the bounded band during its entrance.
   At 360 px the 14 px house lift exceeds the 9.8 px spare height. */
const STAGE_INTRO = { ...INTRO, y: 0 };

/* ---------- the phone error plot (the D4 law at phone scale) ----------
   The desktop MiniErrorPlot's title Lbl is authored 16 u (5.6 px
   rendered here) — under the phone floor, so the PHONE plot carries
   NO in-svg text: the title is an MSwatch in the teaching panel (the
   accepted MScopeM decision). Same grammar: clamped polyline inside
   a hairline card, the 0-line, the current-fix dot. */
const MERR_BOX: PlotBox = { x: 786, y: 96, w: 148, h: 230 };

function MErrorPlot({ vals, idx, color = CYAN }: {
  vals: readonly number[]; idx: number; color?: string;
}) {
  const box = MERR_BOX;
  const inner = { x: box.x + 10, y: box.y + 8, w: box.w - 20, h: box.h - 20 };
  const hi = Math.max(...vals, 1e-6);
  const yOf = (v: number) => q2(inner.y + inner.h - (v / hi) * inner.h);
  const n = Math.max(1, vals.length - 1);
  const xOf = (i: number) => q2(inner.x + (i / n) * inner.w);
  const path = vals.map((v, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(" ");
  const cur = Math.max(0, Math.min(vals.length - 1, idx));
  return (
    <g>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <line x1={inner.x} y1={yOf(0)} x2={inner.x + inner.w} y2={yOf(0)} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
      <path d={path} fill="none" stroke={color} strokeWidth={2.2} opacity={0.9} />
      <circle cx={xOf(cur)} cy={yOf(vals[cur])} r={4.4} fill={color} className="dw-glow-robotics" />
    </g>
  );
}

/* a keyed wrapper so the caller site reads like the desktop's grid */
function RangePill({ label, color }: { label: string; color: string }): ReactNode {
  return <MPill label={label} color={color} />;
}

/* ---------- step 3 — sense: the landmarks vote ---------- */

export function MStepSense({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const o = VIEW.toScreen({ x: G.truth1.x, y: G.truth1.y });
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MStageRoom lang={L.lang} />
        <TickCloud view={VIEW} ticks={mSenseTicks(stepT)} delay={0.2} />
        {/* the dashed rays carry NO in-map labels: the four MEASURED ranges
            live in the panel's pill grid — OUTSIDE the room (the ray-label
            law's phone contract) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.5 }}>
          {LANDMARKS.map((lm) => {
            const s = VIEW.toScreen(lm);
            return <line key={lm.id} x1={o.x} y1={o.y} x2={s.x} y2={s.y} stroke={AMBER} strokeWidth={1.6} strokeDasharray="6 6" opacity={0.8} />;
          })}
        </motion.g>
        {LANDMARKS.map((lm, i) => (
          <LandmarkPulse key={lm.id} view={VIEW} pos={lm} delay={0.7 + i * 0.4} />
        ))}
        <MobileRobotGlyph pose={G.truth1} view={VIEW} />
        <MLandmarks lang={L.lang} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s3Hint} />
        <p dir="auto" className="text-[12.5px] font-bold" style={{ color: GREEN }}>{L.mRangesTitle}</p>
        {/* the 2×2 range-pill grid: landmark id + measured range — the id
            rides arDigits in AR so the pill pairs to its kit beacon (which
            is always Arabic-Indic); each label stays ONE digit system */}
        <div data-dw-loc-ranges className="mt-1 grid grid-cols-2 gap-1.5">
          {LANDMARKS.map((lm, i) => {
            const id = L.lang === "ar" ? arDigits(String(lm.id)) : String(lm.id);
            return (
              <RangePill key={lm.id} label={`${id} · ${fmtLen(G.ranges[i], L.lang)}`} color={AMBER} />
            );
          })}
        </div>
        <MNote body={L.mRangeNote} />
        <div className="mt-1.5 flex items-center gap-2">
          <MPill label={L.senseChip} color={GREEN} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4 — resample: the cloud converges ---------- */

export function MStepResample({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const est = G.est;
  const estS = VIEW.toScreen({ x: est.x, y: est.y });
  /* the honest readout: computed from the run, never hardcoded */
  const chip = fillTpl(L.fixChip, { e: fmtLen(G.errors.resampled, L.lang), r: fmtLen(G.r60, L.lang) });
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MStageRoom lang={L.lang} />
        <TickCloud view={VIEW} ticks={mResampleTicks(stepT)} delay={0.2} />
        {/* the kit covariance ellipse + the estimate dot (the belief's landing) */}
        <BeliefEllipse view={VIEW} cx={est.x} cy={est.y} sxx={est.sxx} syy={est.syy} sxy={est.sxy} />
        <circle cx={estS.x} cy={estS.y} r={5} fill={VIOLET} className="dw-glow-robotics" />
        <MobileRobotGlyph pose={G.truth1} view={VIEW} />
        <MLandmarks lang={L.lang} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s4Hint} />
        <div className="mt-0.5">
          <MPill label={chip} color={GREEN} />
        </div>
        <div className="mt-1 flex flex-col gap-0.5">
          <MRow label={L.mErrBefore} value={fmtLen(G.errors.sensed, L.lang)} />
          <MRow label={L.mErrAfter} value={fmtLen(G.errors.resampled, L.lang)} color={GREEN} />
          <MRow label={fillTpl(L.mWithin10, { r: fmtLen(0.1, L.lang) })} value={fmtCount(G.within10, L.lang)} color={VIOLET} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5 — repeat: four cycles, the error glides down ---------- */

export function MStepRepeat({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const k = Math.min(R.cycles.length - 1, Math.max(0, Math.floor(stepT / CYC)));
  const u = clamp01((stepT - k * CYC) / CYC);
  const c = R.cycles[k];
  const mt = clamp01(u / 0.4);
  const rt = smooth(clamp01((u - 0.7) / 0.3));

  /* the true robot rides the leg; the trail accumulates the wander */
  const prevTruth = k === 0 ? G.truth1 : R.cycles[k - 1].truth;
  const pose = {
    x: q2(lerp(prevTruth.x, c.truth.x, smooth(mt))),
    y: q2(lerp(prevTruth.y, c.truth.y, smooth(mt))),
    th: q2(lerp(prevTruth.th, c.truth.th, smooth(mt))),
  };

  /* the belief: inflates with motion, deflates with the resample */
  const prevSpread = k === 0 ? SPREAD0 : R.cycles[k - 1].spreadAfter;
  const spread = rt > 0 ? lerp(c.spreadBefore, c.spreadAfter, rt) : lerp(prevSpread, c.spreadBefore, smooth(mt));
  const eb = CYC_EST[k].before;
  const em = CYC_EST[k].moved;
  const ex = q2(lerp(lerp(eb.x, em.x, smooth(mt)), CYC_EST[k].after.x, rt));
  const ey = q2(lerp(lerp(eb.y, em.y, smooth(mt)), CYC_EST[k].after.y, rt));
  const kk = spread / SPREAD0; /* covariance × k² ⇔ radii × k */
  const estS = VIEW.toScreen({ x: ex, y: ey });

  /* the plot's highlighted point: the fix lands at the resample beat */
  const idx = u < 0.7 ? 2 + k : 3 + k;

  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MStageRoom lang={L.lang} />
        <TickCloud view={VIEW} ticks={mCycleTicks(k, u)} delay={0.2} />
        <BeliefEllipse
          view={VIEW} cx={ex} cy={ey}
          sxx={q2(G.est.sxx * kk * kk)} syy={q2(G.est.syy * kk * kk)} sxy={q2(G.est.sxy * kk * kk)}
        />
        <circle cx={estS.x} cy={estS.y} r={5} fill={VIOLET} className="dw-glow-robotics" />
        <MobileRobotGlyph pose={pose} view={VIEW} trail={repeatTrail(k, smooth(mt))} />
        {/* the mini error plot: uniform → moved → first fix → 4 cycles
            (title in the panel — the 40 u floor keeps in-svg text off) */}
        <MErrorPlot vals={R.fullErrSeries} idx={idx} color={CYAN} />
        <MLandmarks lang={L.lang} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s5Hint} />
        <MSwatch color={CYAN} label={L.plotTitle} />
        <MNote body={L.amclCaption} color={CYAN} />
      </MPanel>
    </motion.div>
  );
}
