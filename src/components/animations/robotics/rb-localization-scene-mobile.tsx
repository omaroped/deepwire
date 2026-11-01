"use client";

/* ============================================================
   Rb-localization scene — MOBILE composition (6-d, D18).
   At 390 the 960×540 room shrank to ~330 px and every label
   fell under the 12 px law. Authored AT the phone width
   (viewBox 390×680): nothing authored under 16 u — the vt
   stage scale lands 16 u at ≈12.7 px @360 / ≈13.9 px @390
   (the 17:25 fix lane). The room rides the ONE pinned MVIEW below
   (walls y 84.5..216.5 — the whole room, hatch ink 75..226, fits the
   phone stage frame's visible band, fold 275.3 @390 / 231.5 @360), the
   step's readouts stacked
   BELOW the map (chip lane y ≈ 252 + panel 446..636) — the
   rb-ik D4l stacked-card architecture: same kit, same scenario,
   same beat-for-beat story, phone-shaped. One importer:
   rb-localization-scene.tsx (useNarrowViewport(640)). The tick
   builders mirror the desktop scene's over a fixed phone
   subset; every number is the SCENARIO's real run.
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lbl, Chip, Note } from "../shared";
import type { RbLocalizationLabels } from "./rb-localization-scene-labels";
import { MobileRobotGlyph, Room, Landmark, arDigits, makeView, fmtLen, q2, type View } from "./rb-kit";
import { weightedEstimate } from "@/lib/localization/particle-filter";
import { buildGuidedRun, buildRepeatRun, WALLS, LANDMARKS } from "@/lib/localization/scenario";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET,
  TickCloud, LandmarkPulse, BeliefEllipse, MiniErrorPlot,
  fillTpl, fmtCount, clamp01, lerp, smooth,
  type Tick, type PlotBox,
} from "./rb-localization-scene-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- the ONE mobile world→screen map (R4) ----------
   GAP-2 r2 (FL29 §11 @390+360, ORDERS 22:40): the stage frame is a
   BOUNDED SCROLLER on phones (globals.css body:has(.dw-land-player)
   block: .dw-stage-frame overflow-y auto, height = row − narration
   share − titlebar). Measured on the live pages (DOM probe, scrollTop 0):
   the visible band ends at viewBox y 275.3 @390×844 and y 231.5
   @360×740 — the BINDING fold. The r1 map (pxPerM 34, walls y
   83..287) put the bottom wall + hatches (ink to 296.5) and beacon
   chips ١/٢ (halo bottom ≈266) past both folds: the wall never
   rendered at rest and the chips cut in half. Re-pinned by hand so
   the WHOLE room (all 4 walls + all 4 beacon halos, hatch ink
   included) fits above the 360 fold with margin:
   pxPerM 22 → walls y 84.5..216.5, wall ink 75..226 (≤ 228),
   beacons (world y 0.55/5.45) halos y 72.6..216.4 — clear of the
   hint lane (2-line block bottom = 73, Lbl centers on y) and of
   both folds. Every drawn element (ticks, trails, robot, chips,
   rays) still routes through this ONE view, so nothing else moves. */
const MVIEW: View = makeView({ x: 195 - 4 * 22, y: 216.5 }, 22);

/* ---------- the shared run (memoized inside scenario — one build) ----------
   Mirrors of the desktop scene's module constants: one story, two
   canvases — the numbers MUST stay identical (determinism law). */
const G = buildGuidedRun();
const R = buildRepeatRun();
const N = G.uniform.length; /* 200 hypotheses */
const HALF_UNIFORM = 1 / (2 * N);
const SENSED_MAXW = Math.max(...G.sensed.map((p) => p.w));
const CYC_MAXW = R.cycles.map((c) => Math.max(...c.sensed.map((p) => p.w)));
const CYC_EST = R.cycles.map((c) => ({
  before: weightedEstimate(c.before),
  moved: weightedEstimate(c.moved),
  after: c.est,
}));
const SPREAD0 = q2(Math.sqrt(G.est.sxx + G.est.syy)); /* the first fix's 1σ */
const CYC = 0.25; /* each repeat cycle owns a quarter of the player clock */

/* ---------- the phone tick subset ----------
   The desktop draws all 200 hypotheses; at ≈ 41 px/m the full cloud reads
   as mush, so every mobile cloud shows the fixed stride subset i % 5 < 3 —
   exactly 120 of 200, POSITION-based (no weight or region favoured) and
   the SAME particles at every step (move→sense→resample continuity).
   Chips still report the filter's true count from G.uniform.length. */
const PHONE_KEEP = (i: number): boolean => i % 5 < 3;
const subTicks = (build: (i: number) => Tick): Tick[] => {
  const out: Tick[] = [];
  for (let i = 0; i < N; i++) if (PHONE_KEEP(i)) out.push(build(i));
  return out;
};

/* ---------- tick-spec builders (mirrors of the desktop scene) ---------- */

const BASE_OP = 0.6;
const BASE_W = 1.4;
/* the sensed weight as opacity + width (heavy glows, mismatch fades) */
const senseOp = (norm: number): number => 0.16 + 0.84 * Math.pow(norm, 0.8);
const senseW = (norm: number): number => 1 + 2.6 * norm;

/* step 2 — uniform→moved, staggered by i%5 for an organic glide */
const mMoveTicks = (stepT: number): Tick[] =>
  subTicks((i) => {
    const p = G.uniform[i];
    const m = G.moved[i];
    const t = smooth(clamp01((stepT - (i % 5) * 0.03) / 0.82));
    return { x: q2(lerp(p.x, m.x, t)), y: q2(lerp(p.y, m.y, t)), th: q2(lerp(p.th, m.th, t)), op: BASE_OP, w: BASE_W };
  });

/* step 3 — the held cloud gains its sensed weights with the clock */
const mSenseTicks = (stepT: number): Tick[] => {
  const k = smooth(stepT);
  return subTicks((i) => {
    const p = G.sensed[i];
    const norm = Math.min(1, p.w / SENSED_MAXW);
    return { x: p.x, y: p.y, th: p.th, op: lerp(BASE_OP, senseOp(norm), k), w: lerp(BASE_W, senseW(norm), k) };
  });
};

/* step 4 — sensed→resampled: heavy brighten, faint drop to 0 */
const mResampleTicks = (stepT: number): Tick[] =>
  subTicks((i) => {
    const p = G.sensed[i];
    const to = G.resampled[i];
    const t = smooth(clamp01((stepT - (i % 5) * 0.015) / 0.85));
    const norm = Math.min(1, p.w / SENSED_MAXW);
    const surv = p.w >= HALF_UNIFORM;
    return {
      x: q2(lerp(p.x, to.x, t)), y: q2(lerp(p.y, to.y, t)), th: q2(lerp(p.th, to.th, t)),
      op: lerp(senseOp(norm), surv ? 0.95 : 0, t), w: lerp(senseW(norm), surv ? 3.4 : 1, t),
    };
  });

/* step 5 — one cycle's three sub-beats (move 0.4 · sense 0.3 · resample 0.3);
   the move beat fades each slot in FROM the previous phase's end state so
   the cycle seam stays continuous (the desktop cycleTicks law, subset-drawn) */
const mCycleTicks = (k: number, u: number): Tick[] => {
  const c = R.cycles[k];
  const mt = clamp01(u / 0.4);
  const st = smooth(clamp01((u - 0.4) / 0.3));
  const rt = smooth(clamp01((u - 0.7) / 0.3));
  const maxW = CYC_MAXW[k];
  const prevSurv = (i: number): boolean =>
    k === 0 ? G.sensed[i].w >= HALF_UNIFORM : R.cycles[k - 1].sensed[i].w >= HALF_UNIFORM;
  return subTicks((i) => {
    const p = c.before[i];
    const mid = c.moved[i];
    const to = c.after[i];
    const norm = Math.min(1, c.sensed[i].w / maxW);
    const surv = c.sensed[i].w >= HALF_UNIFORM;
    const mti = smooth(clamp01((mt - (i % 5) * 0.02) / 0.9));
    const moveOp = lerp(prevSurv(i) ? 0.95 : 0, 0.7 * (0.4 + 0.6 * mti), mti);
    const moveW = lerp(prevSurv(i) ? 3.4 : 1, BASE_W, mti);
    return {
      x: q2(lerp(lerp(p.x, mid.x, mti), to.x, rt)), y: q2(lerp(lerp(p.y, mid.y, mti), to.y, rt)),
      th: q2(lerp(lerp(p.th, mid.th, mti), to.th, rt)),
      op: rt > 0 ? lerp(senseOp(norm), surv ? 0.95 : 0, rt) : lerp(moveOp, senseOp(norm), st),
      w: rt > 0 ? lerp(senseW(norm), surv ? 3.4 : 1, rt) : lerp(moveW, senseW(norm), st),
    };
  });
};

/* ---------- trails (the kit glyph draws them) ---------- */

const LEG_PTS = 12;
/* step 2 — start → current; step 5 — the whole wandered path */
const legTrail = (from: { x: number; y: number }, cur: { x: number; y: number }) =>
  Array.from({ length: LEG_PTS }, (_, i) => {
    const u = i / (LEG_PTS - 1);
    return { x: q2(lerp(from.x, cur.x, u)), y: q2(lerp(from.y, cur.y, u)) };
  });

const repeatTrail = (k: number, mt: number) => {
  const pts: Array<{ x: number; y: number }> = [];
  for (let j = 0; j <= k; j++) {
    const a = j === 0 ? G.truth1 : R.cycles[j - 1].truth;
    const b = R.cycles[j].truth;
    const end = j < k ? 1 : mt;
    for (let s = 0; s < LEG_PTS; s++) {
      const u = (s / (LEG_PTS - 1)) * end;
      pts.push({ x: q2(lerp(a.x, b.x, u)), y: q2(lerp(a.y, b.y, u)) });
    }
  }
  return pts;
};

/* ---------- the persistent room + the shared phone furniture ---------- */

function MStageRoom({ lang }: { lang: "ar" | "en" }) {
  return (
    <g>
      <Room walls={WALLS} view={MVIEW} />
      {LANDMARKS.map((lm) => (
        <Landmark key={lm.id} id={lm.id} pos={lm} view={MVIEW} lang={lang} />
      ))}
    </g>
  );
}

/* the hint lane: Lbl centers on y, so the 2-line block (44/65) paints
   36..73 and the 1-line (55) 47..63; the room's top wall ink reaches
   y 75 (wall 84.5, hatches to 75), clearing the 2-line bottom by 2 */
const wrapLines = (s: string): string[] => {
  if (s.length <= 42) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 42 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function MHint({ text }: { text: string }) {
  const lines = text.split(/: | — /).flatMap(wrapLines).slice(0, 2);
  const ys = lines.length === 2 ? [44, 65] : [55];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill="var(--ink-2)">{ln}</Lbl>
      ))}
    </>
  );
}

/* the chip lane under the map (y 252 — below the hatch ink 226, above
   the panel band; at 390 the fold is 275.3 so the state chip is visible
   at rest, at 360 it is one scroll away) */
function MLaneChip({ label, color, glow = false, delay = 0.6 }: {
  label: string; color: string; glow?: boolean; delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={195} y={252} label={label} color={color} fontSize={16} h={30} glow={glow} />
    </motion.g>
  );
}

/* the stacked panel card (y 446..636 — clear of the DWG block at 642) */
function MPanel({ children }: { children: ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a readout row: the label's box pinned at the LEFT edge (x 36 — Lbl keeps
   the forced-LTR-era box), the value's RIGHT edge pinned at 354 — two fixed
   columns in both languages, overlap impossible */
function MReadout({ y, label, value, color }: { y: number; label: string; value: string; color?: string }) {
  return (
    <g>
      <Lbl x={36} y={y} size={16} anchor="start" fill="var(--ink-3)">{label}</Lbl>
      <Lbl x={354} y={y} size={16} weight={700} anchor="end" fill={color ?? "var(--ink)"}>{value}</Lbl>
    </g>
  );
}

/* ---------- step 1 — where am I? the belief is a cloud ---------- */

export function MStepWhere({ labels: L }: { labels: RbLocalizationLabels }) {
  const r0 = MVIEW.toScreen({ x: G.truth0.x, y: G.truth0.y });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s1Hint} />
      <MStageRoom lang={L.lang} />
      <TickCloud
        view={MVIEW}
        ticks={subTicks((i) => {
          const p = G.uniform[i];
          return { x: p.x, y: p.y, th: p.th, op: BASE_OP, w: BASE_W };
        })}
        delay={0.25}
      />
      {/* the TRUE pose — present but hidden behind the question */}
      <g opacity={0.35}>
        <MobileRobotGlyph pose={G.truth0} view={MVIEW} />
      </g>
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, ...EASE }}
        style={{ transformOrigin: `${r0.x}px ${r0.y - 30}px` }}
      >
        <Chip x={r0.x} y={r0.y - 30} label={L.qChip} color={ACC} fontSize={16} h={30} glow />
      </motion.g>
      {/* the honest count — the filter's real 200, not the drawn subset */}
      <MLaneChip label={fillTpl(L.hypChip, { n: fmtCount(N, L.lang) })} color={VIOLET} delay={0.85} />
      {/* the paragraph card under the map (grow-aware exact-metric wrap) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Note x={16} y={452} w={358} lines={[fillTpl(L.mWhereBody, { n: fmtCount(N, L.lang) })]} color={VIOLET} size={16} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 2 — move: the same leg + noise ---------- */

export function MStepMove({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const t = smooth(stepT);
  const pose = {
    x: q2(lerp(G.truth0.x, G.truth1.x, t)),
    y: q2(lerp(G.truth0.y, G.truth1.y, t)),
    th: q2(lerp(G.truth0.th, G.truth1.th, t)),
  };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s2Hint} />
      <MStageRoom lang={L.lang} />
      <TickCloud view={MVIEW} ticks={mMoveTicks(stepT)} delay={0.2} />
      {/* the true robot glides truth0→truth1; the kit draws its trail */}
      <MobileRobotGlyph pose={pose} view={MVIEW} trail={legTrail(G.truth0, pose)} />
      {/* the desktop note collapsed to a compact chip line under the map */}
      <MLaneChip label={L.motionNote} color={AMBER} delay={0.45} />
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <Note x={16} y={452} w={358} lines={[L.motionNoteBody]} color={AMBER} size={16} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 3 — sense: the landmarks vote ---------- */

/* the 2×2 range-chip grid inside the panel: landmark id + measured range.
   The id rides arDigits in AR so the chip points at the kit beacon glyph
   (which is always Arabic-Indic); each label stays ONE digit system (R6). */
const CELL_X = [108, 282];
const CELL_Y = [524, 570];

export function MStepSense({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const o = MVIEW.toScreen({ x: G.truth1.x, y: G.truth1.y });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s3Hint} />
      <MStageRoom lang={L.lang} />
      <TickCloud view={MVIEW} ticks={mSenseTicks(stepT)} delay={0.2} />
      {/* the dashed rays carry NO in-map labels: at ≈ 41 px/m the desktop's
          ray-midpoint lane would cross ticks and walls, so the four MEASURED
          ranges live in the panel's chip grid — OUTSIDE the room (lanes) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.5 }}>
        {LANDMARKS.map((lm) => {
          const s = MVIEW.toScreen(lm);
          return <line key={lm.id} x1={o.x} y1={o.y} x2={s.x} y2={s.y} stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.8} />;
        })}
      </motion.g>
      {LANDMARKS.map((lm, i) => (
        <LandmarkPulse key={lm.id} view={MVIEW} pos={lm} delay={0.7 + i * 0.4} />
      ))}
      <MobileRobotGlyph pose={G.truth1} view={MVIEW} />
      <MLaneChip label={L.senseChip} color={GREEN} glow delay={0.9} />
      <MPanel>
        <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={GREEN}>{L.mRangesTitle}</Lbl>
        {LANDMARKS.map((lm, i) => {
          const id = L.lang === "ar" ? arDigits(String(lm.id)) : String(lm.id);
          return (
            <Chip key={lm.id} x={CELL_X[i % 2]} y={CELL_Y[Math.floor(i / 2)]}
              label={`${id} · ${fmtLen(G.ranges[i], L.lang)}`} color={AMBER} fontSize={16} h={30}
            />
          );
        })}
        {/* the note wraps inside the panel at 16 u (82 AR chars ≈ 615 px
            on one line — two greedy-wrapped lines at 596/617) */}
        {wrapLines(L.mRangeNote).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={596 + i * 21} size={16} fill="var(--ink-3)">{ln}</Lbl>
        ))}
      </MPanel>
    </motion.g>
  );
}

/* ---------- step 4 — resample: the cloud converges ---------- */

export function MStepResample({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const est = G.est;
  const estS = MVIEW.toScreen({ x: est.x, y: est.y });
  /* the honest readout: computed from the run, never hardcoded */
  const chip = fillTpl(L.fixChip, { e: fmtLen(G.errors.resampled, L.lang), r: fmtLen(G.r60, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s4Hint} />
      <MStageRoom lang={L.lang} />
      <TickCloud view={MVIEW} ticks={mResampleTicks(stepT)} delay={0.2} />
      {/* the kit covariance ellipse + the estimate dot (the belief's landing) */}
      <BeliefEllipse view={MVIEW} cx={est.x} cy={est.y} sxx={est.sxx} syy={est.syy} sxy={est.sxy} />
      <circle cx={estS.x} cy={estS.y} r={4} fill={VIOLET} className="dw-glow-robotics" />
      <MobileRobotGlyph pose={G.truth1} view={MVIEW} />
      <MLaneChip label={chip} color={GREEN} glow delay={0.6} />
      <MPanel>
        <MReadout y={492} label={L.mErrBefore} value={fmtLen(G.errors.sensed, L.lang)} />
        <MReadout y={530} label={L.mErrAfter} value={fmtLen(G.errors.resampled, L.lang)} color={GREEN} />
        <MReadout y={568} label={fillTpl(L.mWithin10, { r: fmtLen(0.1, L.lang) })} value={fmtCount(G.within10, L.lang)} color={VIOLET} />
      </MPanel>
    </motion.g>
  );
}

/* ---------- step 5 — repeat: four cycles, the error glides down ---------- */

/* the full-width error plot stacked under the map (title lane at y 444) */
const PLOT_BOX_M: PlotBox = { x: 16, y: 452, w: 358, h: 140 };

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
  const estS = MVIEW.toScreen({ x: ex, y: ey });

  /* the plot's highlighted point: the fix lands at the resample beat */
  const idx = u < 0.7 ? 2 + k : 3 + k;

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s5Hint} />
      <MStageRoom lang={L.lang} />
      <TickCloud view={MVIEW} ticks={mCycleTicks(k, u)} delay={0.2} />
      <BeliefEllipse
        view={MVIEW} cx={ex} cy={ey}
        sxx={q2(G.est.sxx * kk * kk)} syy={q2(G.est.syy * kk * kk)} sxy={q2(G.est.sxy * kk * kk)}
      />
      <circle cx={estS.x} cy={estS.y} r={4} fill={VIOLET} className="dw-glow-robotics" />
      <MobileRobotGlyph pose={pose} view={MVIEW} trail={repeatTrail(k, smooth(mt))} />
      {/* the mini error plot: uniform → moved → first fix → 4 cycles */}
      <MiniErrorPlot box={PLOT_BOX_M} title={L.plotTitle} vals={R.fullErrSeries} idx={idx} color={CYAN} />
      {/* the AMCL caption wraps to two 16-u lines (66 AR chars ≈ 462 px
          — a one-line chip would run past the 390 edge) */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        {L.amclCaption.split(/: /).flatMap(wrapLines).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={606 + i * 21} size={16} fill={CYAN}>{ln}</Lbl>
        ))}
      </motion.g>
    </motion.g>
  );
}
