"use client";

/* ============================================================
   Rb-localization guided scene (960×540) — REBUILT per Director
   §5 (D6). The stage is a REAL room: the kit's Room with the
   scenario's 8×6 m walls and 4 numbered kit Landmarks; the ONE
   world→screen map is the kit's fitView (24 px pad, hatches
   included). Every number on stage is the SCENARIO's real run
   (src/lib/localization — seeded, unit-tested): the 200-tick
   cloud, the measured landmark ranges, the filter's honest
   error and its 60 % radius. The ONLY robot is the kit's
   MobileRobotGlyph; the drawn math is the filter's own.

   1. where am I? — the true pose GHOSTED behind a "?" chip;
      200 uniform heading ticks (plain <line>, one motion.g fade)
   2. move — the robot glides truth0→truth1 on smooth(stepT)
      with a kit trail; every tick lerps uniform→moved (staggered
      i%5) — the same motion + noise spreads the cloud
   3. sense — 4 dashed rays to the landmarks, each labelled with
      its MEASURED range (kit fmtLen); tick opacity/width scale
      with the sensed weight; the beacons pulse
   4. resample — ticks morph sensed→resampled: heavy copied and
      brightened, faint (w < half-uniform) dropped; the kit
      covariance ellipse lands on the estimate; the honest readout
      chip is computed from G.errors.resampled and G.r60
   5. repeat — four move→sense→resample cycles on buildRepeatRun
      (quarter of the clock each); mini error plot of
      R.fullErrSeries (unit in the title lane); the belief
      ellipse inflates with motion and shrinks with every fix

   Determinism: render is a pure function of (step, stepT) plus
   the precomputed scenario data — no Math.random, no clock;
   every trig-derived coordinate passes the kit's q2 (via VIEW).
   ============================================================ */

import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbLocalizationLabels } from "./rb-localization-scene-labels";
import { MobileRobotGlyph, Room, Landmark, fmtLen, q2 } from "./rb-kit";
import { weightedEstimate } from "@/lib/localization/particle-filter";
import { buildGuidedRun, buildRepeatRun, WALLS, LANDMARKS, ROOM_BOUNDS } from "@/lib/localization/scenario";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET, VIEW,
  TickCloud, RangeRays, LandmarkPulse, BeliefEllipse, MiniErrorPlot,
  fillTpl, fmtCount, clamp01, lerp, smooth,
  type Tick, type PlotBox,
} from "./rb-localization-scene-parts";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MStepWhere, MStepMove, MStepSense, MStepResample, MStepRepeat, MLocStage } from "./rb-localization-scene-mobile";

/* ---------- the ONE shared run (seeded, memoized inside scenario) ---------- */

const G = buildGuidedRun();
const R = buildRepeatRun();
const N = G.uniform.length; /* 200 hypotheses */
const HALF_UNIFORM = 1 / (2 * N); /* the "w below half-uniform" drop law */
const SENSED_MAXW = Math.max(...G.sensed.map((p) => p.w));
const CYC_MAXW = R.cycles.map((c) => Math.max(...c.sensed.map((p) => p.w)));
/* the belief the ellipse rides, per repeat phase (move ⇄ fix) */
const CYC_EST = R.cycles.map((c) => ({
  before: weightedEstimate(c.before),
  moved: weightedEstimate(c.moved),
  after: c.est,
}));
const SPREAD0 = q2(Math.sqrt(G.est.sxx + G.est.syy)); /* the first fix's 1σ */
const PLOT_BOX: PlotBox = { x: 20, y: 118, w: 160, h: 120 }; /* left column */

/* ---------- the persistent room (walls + numbered landmarks) ---------- */

function StageRoom({ lang }: { lang: "ar" | "en" }) {
  return (
    <g>
      <Room walls={WALLS} view={VIEW} />
      {LANDMARKS.map((lm) => (
        <Landmark key={lm.id} id={lm.id} pos={lm} view={VIEW} lang={lang} />
      ))}
    </g>
  );
}

/* ---------- tick-spec builders (pure functions of the scenario) ---------- */

const BASE_OP = 0.6;
const BASE_W = 1.4;

/* step 2 — uniform→moved, staggered by i%5 for an organic glide */
function moveTicks(stepT: number): Tick[] {
  return G.uniform.map((p, i) => {
    const t = smooth(clamp01((stepT - (i % 5) * 0.03) / 0.82));
    const m = G.moved[i];
    return {
      x: q2(lerp(p.x, m.x, t)),
      y: q2(lerp(p.y, m.y, t)),
      th: q2(lerp(p.th, m.th, t)),
      op: BASE_OP,
      w: BASE_W,
    };
  });
}

/* the sensed weight as opacity + width (heavy glows, mismatch fades) */
const senseOp = (norm: number) => 0.16 + 0.84 * Math.pow(norm, 0.8);
const senseW = (norm: number) => 1 + 2.6 * norm;

/* step 3 — the held cloud gains its weights with the clock */
function senseTicks(stepT: number): Tick[] {
  const k = smooth(stepT);
  return G.sensed.map((p) => {
    const norm = Math.min(1, p.w / SENSED_MAXW);
    return {
      x: p.x,
      y: p.y,
      th: p.th,
      op: lerp(BASE_OP, senseOp(norm), k),
      w: lerp(BASE_W, senseW(norm), k),
    };
  });
}

/* step 4 — sensed→resampled: heavy brighten, faint drop to 0 */
function resampleTicks(stepT: number): Tick[] {
  return G.sensed.map((p, i) => {
    const t = smooth(clamp01((stepT - (i % 5) * 0.015) / 0.85));
    const to = G.resampled[i];
    const norm = Math.min(1, p.w / SENSED_MAXW);
    const surv = p.w >= HALF_UNIFORM;
    return {
      x: q2(lerp(p.x, to.x, t)),
      y: q2(lerp(p.y, to.y, t)),
      th: q2(lerp(p.th, to.th, t)),
      op: lerp(senseOp(norm), surv ? 0.95 : 0, t),
      w: lerp(senseW(norm), surv ? 3.4 : 1, t),
    };
  });
}

/* step 5 — one cycle's three sub-beats (move 0.4 · sense 0.3 · resample 0.3).
   The move beat fades each slot in FROM the previous phase's end state
   (survivors bright, dropped slots dark) so the cycle seam is continuous. */
function cycleTicks(k: number, u: number): Tick[] {
  const c = R.cycles[k];
  const mt = clamp01(u / 0.4);
  const st = smooth(clamp01((u - 0.4) / 0.3));
  const rt = smooth(clamp01((u - 0.7) / 0.3));
  const maxW = CYC_MAXW[k];
  const prevSurv = (i: number): boolean =>
    k === 0 ? G.sensed[i].w >= HALF_UNIFORM : R.cycles[k - 1].sensed[i].w >= HALF_UNIFORM;
  return c.before.map((p, i) => {
    const mti = smooth(clamp01((mt - (i % 5) * 0.02) / 0.9));
    const mid = c.moved[i];
    const to = c.after[i];
    const norm = Math.min(1, c.sensed[i].w / maxW);
    const surv = c.sensed[i].w >= HALF_UNIFORM;
    const moveOp = lerp(prevSurv(i) ? 0.95 : 0, 0.7 * (0.4 + 0.6 * mti), mti);
    const moveW = lerp(prevSurv(i) ? 3.4 : 1, BASE_W, mti);
    return {
      x: q2(lerp(lerp(p.x, mid.x, mti), to.x, rt)),
      y: q2(lerp(lerp(p.y, mid.y, mti), to.y, rt)),
      th: q2(lerp(lerp(p.th, mid.th, mti), to.th, rt)),
      op: rt > 0 ? lerp(senseOp(norm), surv ? 0.95 : 0, rt) : lerp(moveOp, senseOp(norm), st),
      w: rt > 0 ? lerp(senseW(norm), surv ? 3.4 : 1, rt) : lerp(moveW, senseW(norm), st),
    };
  });
}

/* ---------- trails (the kit glyph draws them) ---------- */

const LEG_PTS = 12;

/* step 2 — start → current, 12 samples */
function legTrail(from: { x: number; y: number }, cur: { x: number; y: number }) {
  return Array.from({ length: LEG_PTS }, (_, i) => {
    const u = i / (LEG_PTS - 1);
    return { x: q2(lerp(from.x, cur.x, u)), y: q2(lerp(from.y, cur.y, u)) };
  });
}

/* step 5 — the whole wandered path: full legs before k + the current leg */
function repeatTrail(k: number, mt: number) {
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
}

/* ============================================================
   The scene — 5 steps, exact GuidedSceneProps signature
   ============================================================ */

export function RbLocalizationScene({ step, stepT = 0, labels }: GuidedSceneProps<RbLocalizationLabels>) {
  const L = labels;
  /* FL65 (w6d): the 6-d D18 portrait 390×680 composition — which
     rendered ~2.5× the bounded first view (592.8/540.5 css on the
     240/184 band, the w0b FL65 census's 353–357 clip class) — is
     RETIRED. The phone now renders the DESKTOP 960×540 viewBox
     full-width through the SAME kit VIEW as the 1440 stage (R4
     restored: one map, two canvases; ≈ 190/173 css tall — the svg
     owns the band), the room's beacons redrawn at 40 u by the local
     MLandmark, and the teaching prose + the range grid in the shared
     MPanel docking into the narration card (the accepted rb-actuators
     FL63-r9 re-author; layout, never a text shrink). The hook is
     SSR-safe: the first client render matches the server's tree. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MLocStage labels={L}>
        {step === 0 ? <MStepWhere labels={L} /> : null}
        {step === 1 ? <MStepMove labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepSense labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepResample labels={L} stepT={stepT} /> : null}
        {step === 4 ? <MStepRepeat labels={L} stepT={stepT} /> : null}
      </MLocStage>
    );
  }
  const hints = [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];
  return (
    <Scene title={L.title} dwg="DWG RBT-09 · LOCALIZATION" accentVar={ACC}>
      {/* the top band is the only label lane above the room */}
      {/* y 64: at y30 the title ran 0.6 under the floating top-centre
          chrome pill (the 1440 chrome findings the regate caught).
          x 100 (FL18-desktop): at x=480 the title bbox straddled the room's
          top wall (sw=5 centreline y52.5 + its 7px hatch ticks) and the
          moved/sensed tick spills above the wall — 100+ wall/tick rows
          @1440. x=100 is the plot column's centre (PLOT_BOX x 20..180):
          left of the wall's x-start (190.6) and clear of every seeded
          cloud tick in all states (verified against buildGuidedRun +
          buildRepeatRun, both langs). Desktop branch only — the 390×680
          mobile composition is untouched.
          AR mirroring (Director 16:22): an AR page reads right-to-left —
          the left-anchored title is not mirrored. AR renders the SAME y=64
          band at x=880: right of the room's right wall (x-end 769.4, its
          ticks hatch INWARD so the outside-right zone x>772 is bare), clear
          of the top-right corner brackets (y<=40 vs title top ~53) and of
          every step's right-column content (chips/notes start y>=120). The
          ar-title-anchor law row (born RED at x=100, 5 rows) gates it. */}
      <Lbl x={L.lang === "ar" ? 880 : 100} y={64} size={20} weight={700}>{L.title}</Lbl>
      <Lbl x={742} y={30} size={14} fill="var(--ink-2)">{hints[step] ?? L.s1Hint}</Lbl>
      {step === 0 ? <StepWhere labels={L} /> : null}
      {step === 1 ? <StepMove labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepSense labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepResample labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepRepeat labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: where am I? — the belief is a cloud ---------- */

function StepWhere({ labels: L }: { labels: RbLocalizationLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageRoom lang={L.lang} />
      {/* 200 uniform heading ticks — the whole cloud fades as ONE group */}
      <TickCloud
        view={VIEW}
        ticks={G.uniform.map((p) => ({ x: p.x, y: p.y, th: p.th, op: BASE_OP, w: BASE_W }))}
        delay={0.25}
        clipTo={ROOM_BOUNDS}
      />
      {/* the TRUE pose — present but hidden behind the question */}
      <g opacity={0.35}>
        <MobileRobotGlyph pose={G.truth0} view={VIEW} />
      </g>
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, ...EASE }}
        style={{ transformOrigin: "288px 350px" }}
      >
        <Chip x={288} y={350} label={L.qChip} color={ACC} fontSize={16} h={30} glow />
      </motion.g>
      {/* the honest count — from G.uniform.length, localized digits */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <Chip x={862} y={140} label={fillTpl(L.hypChip, { n: fmtCount(N, L.lang) })} color={VIOLET} fontSize={14} h={30} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: move — the same leg + noise ---------- */

function StepMove({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const t = smooth(stepT);
  const pose = {
    x: q2(lerp(G.truth0.x, G.truth1.x, t)),
    y: q2(lerp(G.truth0.y, G.truth1.y, t)),
    th: q2(lerp(G.truth0.th, G.truth1.th, t)),
  };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageRoom lang={L.lang} />
      <TickCloud view={VIEW} ticks={moveTicks(stepT)} delay={0.2} clipTo={ROOM_BOUNDS} />
      {/* the true robot glides truth0→truth1; the kit draws its trail */}
      <MobileRobotGlyph pose={pose} view={VIEW} trail={legTrail(G.truth0, pose)} />
      <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <Note x={784} y={136} w={156} title={L.motionNote} lines={[L.motionNoteBody]} color={AMBER} size={14} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: sense — the landmarks vote ---------- */

function StepSense({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageRoom lang={L.lang} />
      <TickCloud view={VIEW} ticks={senseTicks(stepT)} delay={0.2} clipTo={ROOM_BOUNDS} />
      {/* the measured ranges — REAL numbers from G.ranges, landmark order */}
      <RangeRays
        view={VIEW}
        from={G.truth1}
        landmarks={LANDMARKS}
        ranges={G.ranges}
        fmt={(m) => fmtLen(m, L.lang)}
        delay={0.45}
      />
      {LANDMARKS.map((lm, i) => (
        <LandmarkPulse key={lm.id} view={VIEW} pos={lm} delay={0.7 + i * 0.4} />
      ))}
      <MobileRobotGlyph pose={G.truth1} view={VIEW} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <Chip x={862} y={140} label={L.senseChip} color={GREEN} fontSize={14} h={30} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: resample — the cloud converges ---------- */

function StepResample({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const est = G.est;
  const estS = VIEW.toScreen({ x: est.x, y: est.y });
  /* the honest readout: computed from the run, never hardcoded */
  const chip = fillTpl(L.fixChip, {
    e: fmtLen(G.errors.resampled, L.lang),
    r: fmtLen(G.r60, L.lang),
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageRoom lang={L.lang} />
      <TickCloud view={VIEW} ticks={resampleTicks(stepT)} delay={0.2} />
      {/* the kit covariance ellipse + the estimate dot (the belief's landing) */}
      <BeliefEllipse view={VIEW} cx={est.x} cy={est.y} sxx={est.sxx} syy={est.syy} sxy={est.sxy} />
      <circle cx={estS.x} cy={estS.y} r={4} fill={VIOLET} className="dw-glow-robotics" />
      <MobileRobotGlyph pose={G.truth1} view={VIEW} />
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Chip x={610} y={516} label={chip} color={GREEN} fontSize={14} h={30} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: repeat — four cycles, the error glides down ---------- */

const CYC = 0.25; /* each repeat cycle owns a quarter of the player clock */

function StepRepeat({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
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

  /* the plot's highlighted point: the fix lands at the resample beat */
  const idx = u < 0.7 ? 2 + k : 3 + k;

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <StageRoom lang={L.lang} />
      <TickCloud view={VIEW} ticks={cycleTicks(k, u)} delay={0.2} />
      <BeliefEllipse
        view={VIEW}
        cx={ex}
        cy={ey}
        sxx={q2(G.est.sxx * kk * kk)}
        syy={q2(G.est.syy * kk * kk)}
        sxy={q2(G.est.sxy * kk * kk)}
      />
      <circle cx={VIEW.toScreen({ x: ex, y: ey }).x} cy={VIEW.toScreen({ x: ex, y: ey }).y} r={4} fill={VIOLET} className="dw-glow-robotics" />
      <MobileRobotGlyph pose={pose} view={VIEW} trail={repeatTrail(k, smooth(mt))} />
      {/* the mini error plot: uniform → moved → first fix → 4 cycles */}
      <MiniErrorPlot box={PLOT_BOX} title={L.plotTitle} vals={R.fullErrSeries} idx={idx} color={CYAN} />
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Chip x={610} y={516} label={L.amclCaption} color={CYAN} fontSize={14} h={30} />
      </motion.g>
    </motion.g>
  );
}
