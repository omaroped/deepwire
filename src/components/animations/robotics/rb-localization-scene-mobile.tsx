"use client";

/* ============================================================
   Rb-localization scene — MOBILE composition (FL65 re-author,
   w6d). The 6-d D18 portrait composition (viewBox 390×680, the
   MVIEW pin) rendered ~2.5× the phone's bounded first view
   (592.8 css tall @390 / 541 @360 inside the 240/184
   .dw-stage-frame band — the w0b FL65 census's 353–357 px clip on
   every phone surface), and every teaching text scrolled WITH it.
   RE-AUTHORED at the accepted rb-fsm / rb-see-think-act /
   rb-actuators phone pattern (layout, never a shrink): the stage
   keeps the DESKTOP 960×540 viewBox rendered full-width (≈ 338 css
   px at 390 → the svg is ≈ 190 css tall; ≈ 308 at 360 → ≈ 173) —
   the svg OWNS the first-view band at both widths, and the room
   rides the DESKTOP kit VIEW (the same one world→screen map as the
   1440 stage — R4 restored: one map, two canvases). In-svg text is
   authored ≥ 40 u (MFONT = 12.9 px rendered @360 — the kit's 16 u
   landmark digits are drawn by the local MLandmark at 40 u
   instead); the teaching prose, the range grid (data-dw-loc-ranges)
   and the readouts are HTML in the shared MPanel, which docks into
   the narration card — on the first view, never inside the stage
   band. Same scenario runs, same tick builders (world-space — the
   view is applied at draw), same beat-for-beat story.

   This module: the stage wrapper (MLocStage), the phone furniture
   (MCapHead / MNote — the scene's own DWG tag), the run mirrors,
   the tick builders, the room, and steps 1–2 (MStepWhere /
   MStepMove). Steps 3–5 (MStepSense / MStepResample / MStepRepeat)
   live in rb-localization-scene-mobile-steps.tsx (the W6-P6.1
   barrel split) and are re-exported below — one importer surface:
   rb-localization-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import type { RbLocalizationLabels } from "./rb-localization-scene-labels";
import { MobileRobotGlyph, Room, arDigits, q2, type WorldPt } from "./rb-kit";
import { weightedEstimate } from "@/lib/localization/particle-filter";
import { buildGuidedRun, buildRepeatRun, WALLS, LANDMARKS } from "@/lib/localization/scenario";
import {
  ACC, AMBER, VIOLET, VIEW,
  TickCloud,
  fillTpl, fmtCount, clamp01, lerp, smooth,
  type Tick,
} from "./rb-localization-scene-parts";
import { MStage, MPanel, MHint, MPill } from "./rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* The outer SVG must stay in the bounded band during its entrance.
   At 360 px the 14 px house lift exceeds the 9.8 px spare height. */
const STAGE_INTRO = { ...INTRO, y: 0 };

/* the phone stage's in-svg text floor: 40 u at the 960×540
   full-width render (≈ 0.323 scale @360) = 12.9 px — never lower */
export const MFONT = 40;

/* the teaching panel's head row: title + DWG tag (15 px / 12 px) —
   the caption-card chrome the stage band no longer carries */
export function MCapHead({ title }: { title: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-09 · LOCALIZATION</span>
    </div>
  );
}

/* one muted teaching line: optional bold title + 12.5 px body */
export function MNote({ title, body, color }: { title?: string; body: string; color?: string }) {
  return (
    <div className="mt-1 border-t border-[var(--hairline)] pt-1.5">
      {title ? (
        <span dir="auto" className="me-2 text-[12.5px] font-bold" style={{ color: color ?? "var(--ink)" }}>
          {title}
        </span>
      ) : null}
      <span dir="auto" className="text-[12.5px] leading-relaxed text-[var(--ink-2)]">{body}</span>
    </div>
  );
}

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-localization scene: the stage svg OWNS
 *  the first-view band (FL65 — the portrait 390×680 composition
 *  clipped 353–357 px on every phone surface). sr-only heading keeps
 *  the stage landmark; the visible title + DWG tag live in the panel
 *  head (MCapHead — the accepted FCapHead pattern). */
export function MLocStage({ labels: L, children }: { labels: RbLocalizationLabels; children: React.ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 dir="auto" className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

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

export { G, R, CYC, CYC_EST, SPREAD0 };

/* ---------- the phone tick subset ----------
   The desktop draws all 200 hypotheses; the phone keeps the fixed
   stride subset i % 5 < 3 — exactly 120 of 200, POSITION-based (no
   weight or region favoured) and the SAME particles at every step
   (move→sense→resample continuity). Chips still report the filter's
   true count from G.uniform.length. */
const PHONE_KEEP = (i: number): boolean => i % 5 < 3;
const subTicks = (build: (i: number) => Tick): Tick[] => {
  const out: Tick[] = [];
  for (let i = 0; i < N; i++) if (PHONE_KEEP(i)) out.push(build(i));
  return out;
};

/* ---------- tick-spec builders (world-space — the view is applied at draw) ---------- */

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

export { mSenseTicks, mResampleTicks, mCycleTicks };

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

export { repeatTrail };

/* ---------- the persistent room + the phone landmark ---------- */

/* the kit Landmark's digit is authored 16 u (5.6 px rendered here) —
   under the phone floor, so the phone draws its OWN beacon: same kit
   position through the SAME desktop VIEW, disc + 40 u digit */
export function MLandmark({ id, pos, lang }: { id: number; pos: WorldPt; lang: "ar" | "en" }) {
  const s = VIEW.toScreen(pos);
  return (
    <g>
      {/* LABELX fix (the probe's first real measurements): the bare 40 u
          digit sat ON the beacon centre, and the tick cloud (sw 1.4),
          the sense rays (sw 1.6), the belief ellipse / resample ticks
          (sw 1.0) and the pulse rings ALL painted across its box (the
          law's s1..s5 phone classes). The digit now rides an OPAQUE
          CARD PLATE with the amber beacon ring — the accepted ray-label
          pill idiom — and the landmarks render LAST (MLandmarks below),
          so paint-order occlusion keeps every stroke under the plate.
          The plate stroke clears the digit's box by >= 2.5 u on every
          side; the amber ring carries the beacon identity. */}
      <rect x={s.x - 18} y={s.y - 30} width={36} height={61} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
      <Lbl x={s.x} y={s.y + 1} size={MFONT} weight={700} fill="var(--ink)">{arDigits(String(id), lang)}</Lbl>
    </g>
  );
}

export function MStageRoom({ lang }: { lang: "ar" | "en" }) {
  /* the WALLS only — the landmarks ride MLandmarks, rendered AFTER the
     clouds/rays/ellipses in every step composition (paint order) */
  return (
    <g>
      <Room walls={WALLS} view={VIEW} />
    </g>
  );
}

export function MLandmarks({ lang }: { lang: "ar" | "en" }) {
  return (
    <g>
      {LANDMARKS.map((lm) => (
        <MLandmark key={lm.id} id={lm.id} pos={lm} lang={lang} />
      ))}
    </g>
  );
}

/* ---------- step 1 — where am I? the belief is a cloud ---------- */

export function MStepWhere({ labels: L }: { labels: RbLocalizationLabels }) {
  const r0 = VIEW.toScreen({ x: G.truth0.x, y: G.truth0.y });
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MStageRoom lang={L.lang} />
        <TickCloud
          view={VIEW}
          ticks={subTicks((i) => {
            const p = G.uniform[i];
            return { x: p.x, y: p.y, th: p.th, op: BASE_OP, w: BASE_W };
          })}
          delay={0.25}
        />
        {/* the TRUE pose — present but hidden behind the question */}
        <g opacity={0.35}>
          <MobileRobotGlyph pose={G.truth0} view={VIEW} />
        </g>
        {/* the question mark rides the truth at 40 u (qChip) */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, ...EASE }}
          style={{ transformOrigin: `${r0.x}px ${r0.y - 40}px` }}
        >
          <circle cx={r0.x} cy={r0.y - 40} r={34} fill="var(--card)" stroke={ACC} strokeWidth={3} />
          <Lbl x={r0.x} y={r0.y - 39} size={MFONT} weight={800} fill={ACC}>{L.qChip}</Lbl>
        </motion.g>
        <MLandmarks lang={L.lang} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s1Hint} />
        {/* the honest count — the filter's real 200, not the drawn subset */}
        <MPill label={fillTpl(L.hypChip, { n: fmtCount(N, L.lang) })} color={VIOLET} />
        <MNote body={fillTpl(L.mWhereBody, { n: fmtCount(N, L.lang) })} color={VIOLET} />
      </MPanel>
    </motion.div>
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
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MStageRoom lang={L.lang} />
        <TickCloud view={VIEW} ticks={mMoveTicks(stepT)} delay={0.2} />
        {/* the true robot glides truth0→truth1; the kit draws its trail */}
        <MobileRobotGlyph pose={pose} view={VIEW} trail={legTrail(G.truth0, pose)} />
        <MLandmarks lang={L.lang} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s2Hint} />
        <MPill label={L.motionNote} color={AMBER} />
        <MNote body={L.motionNoteBody} color={AMBER} />
      </MPanel>
    </motion.div>
  );
}

/* barrel: steps 3–5 (file-size ratchet, W6-P6.1) */
export {
  MStepSense, MStepResample, MStepRepeat,
} from "./rb-localization-scene-mobile-steps";
