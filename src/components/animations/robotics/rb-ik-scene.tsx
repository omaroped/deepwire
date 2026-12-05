"use client";

/* ============================================================
   Rb-ik guided scene (960×540) — REBUILT per Director §5 (D4b).
   The through-line: flip the FK question — give me the point,
   I give you the angles. The maths is the KIT's real solver
   (rb-kit solveIK2 — unit-tested round trip), in metres, both
   branches, inner hole and all. Screen coords are a fixed
   world→screen map: S = 300 px per metre, base low-left, y-up
   world drawn y-down like every svg stage.
   1. problem — the arm at rest; the target is DRAGGABLE and
      shown in metres; the θ readouts re-solve while you drag
   2. geometry — the base–elbow–target triangle with d, l1, l2
      marked; the law of cosines lights up line by line with the
      REAL numbers of the current target
   3. two solutions — elbow-up solid, elbow-down ghost, both tips
      ON the target; the learner TOGGLES the active branch; the
      solver-pick rule is stated (limits · collision · shortest)
   4. unreachable — drag outside l1+l2 (or into the |l1−l2|
      hole): the boundary turns red, the arm stretches straight,
      "no solution"; the same for the inner hole
   5. IK in motion — the target rides the ب stroke; the arm
      tracks it through the real solver; three live mini-plots
      (θ1, θ2, d) replace the old three identical panels
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, DimLine, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbIkLabels } from "./rb-ik-scene-labels";
import { fk2Points, solveIK2, type IkBranch, type WorldPt } from "./rb-kit";
import {
  ACC, AMBER, CYAN, DANGER, GREEN, INK3, VIOLET,
  ARM, BASE, BY, BY5, GEO, GEO_TGT, N, P0, P1, P2, P3, P4, P5, P6, S5, TRACK, TRACKED,
  Annulus, Arm2, Readout, TargetHandle, deg, fallbackPose, fmtM, num, outwardNormal, plotPath, w2s,
  S5_PLOT_BOXES, S5_PLOT_INNER,
  type IkSolution,
} from "./rb-ik-scene-parts";
import { RbIkMobileScene, MStepProblem, MStepGeometry, MStepTwo, MStepUnreachable, MStepMotion } from "./rb-ik-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

type Pose = IkSolution;

export function RbIkScene({ step, stepT = 0, labels }: GuidedSceneProps<RbIkLabels>) {
  const L = labels;
  /* D4l (00:24 #7), FL65-RBFIT redo: at phone widths the 960×540 stage shrank
     to ~340 px and every label fell under the 12 px law. The mobile
     composition is authored AT the phone width (390×228 band + the portaled
     MPanel card). The hook is SSR-safe: the first client render matches the
     server's desktop tree. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    /* FL65-RBFIT: the mobile composition owns its 390×228 stage svg
       (rb-ik-scene-mobile IkStage — the band the bounded frame gives
       the phone at BOTH 390×844 and 360×740) plus the MPanel HTML
       teaching card that portals to the narration card. The old
       390×680 Scene (title + DWG plate in-svg) is retired here. */
    return (
      <RbIkMobileScene labels={L}>
        {step === 0 ? <MStepProblem labels={L} /> : null}
        {step === 1 ? <MStepGeometry labels={L} /> : null}
        {step === 2 ? <MStepTwo labels={L} /> : null}
        {step === 3 ? <MStepUnreachable labels={L} /> : null}
        {step === 4 ? <MStepMotion labels={L} stepT={stepT} /> : null}
      </RbIkMobileScene>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG RBT-08 · INVERSE KIN" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepProblem labels={L} /> : null}
      {step === 1 ? <StepGeometry labels={L} /> : null}
      {step === 2 ? <StepTwo labels={L} /> : null}
      {step === 3 ? <StepUnreachable labels={L} /> : null}
      {step === 4 ? <StepMotion labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the problem — drag the target, met the angles ---------- */

function StepProblem({ labels: L }: { labels: RbIkLabels }) {
  const [tgt, setTgt] = useState<WorldPt>({ x: 0.38, y: 0.28 });
  const st = solveIK2(BASE, tgt, ARM);
  const up = st.solutions.find((s) => s.branch === 1);
  /* the drawn arm IS the solved answer — at rest for the default target,
     and it follows the handle the moment the learner drags (readout = drawing) */
  const pose: Pose = st.reachable ? (up ?? st.stretched) : fallbackPose(st);
  const t = w2s(tgt);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <Annulus breachOuter={false} breachInner={false} />
      <Arm2 pose={pose} color={ACC} />
      <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} />
      <Chip x={t.x} y={t.y - 42} label={L.target} color={AMBER} fontSize={12} h={26} />
      {!st.reachable ? <Cross x={t.x + 26} y={t.y - 24} size={15} color={DANGER} /> : null}

      {/* the panel: the question + the live answer */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={636} y={150} width={296} height={252} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={656} y={186} size={12.5} weight={700} anchor="start" fill={VIOLET}>{L.theQuestion}</Lbl>
        <Readout x={656} y={228} label={L.tx} value={fmtM(tgt.x, L.lang, L.unitM)} color={AMBER} />
        <Readout x={656} y={256} label={L.ty} value={fmtM(tgt.y, L.lang, L.unitM)} color={AMBER} />
        <Readout x={656} y={288} label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} />
        <Readout x={656} y={322} label={L.th1} value={st.reachable ? deg(pose.a1, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <Readout x={656} y={350} label={L.th2} value={st.reachable ? deg(pose.rel2, L.lang) : "—"} color={st.reachable ? CYAN : DANGER} />
        <Lbl x={656} y={384} size={11.5} anchor="start" fill={st.reachable ? GREEN : DANGER}>
          {st.reachable ? L.solved : L.outOfReach}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the geometry — triangle + law of cosines ---------- */

/* 00:24 #4: s2 does not need the full ring — its view is DERIVED from the
   TRIANGLE (base, elbow, target + per-side label margins), fitted into the
   area below the hint and left of the law panel. The old reach-fitted view
   shrank the triangle to ~100 px; this fits it at S2 ≈ 2.4× that. */
function triangleView(elbow: WorldPt, tgt: WorldPt) {
  const M = { l: 0.1, r: 0.1, t: 0.12, b: 0.18 }; /* label margins, metres */
  const xs = [BASE.x, elbow.x, tgt.x];
  const ys = [BASE.y, elbow.y, tgt.y];
  const minX = Math.min(...xs) - M.l;
  const maxX = Math.max(...xs) + M.r;
  const minY = Math.min(...ys) - M.b;
  const maxY = Math.max(...ys) + M.t;
  const AREA_X0 = 30, AREA_X1 = 604, AREA_Y0 = 152, AREA_Y1 = 500;
  const sc = Math.min((AREA_X1 - AREA_X0) / (maxX - minX), (AREA_Y1 - AREA_Y0) / (maxY - minY));
  const ox = (AREA_X0 + AREA_X1) / 2 - ((minX + maxX) / 2) * sc;
  const oy = (AREA_Y0 + AREA_Y1) / 2 + ((minY + maxY) / 2) * sc;
  return { sc, ox, oy };
}
function StepGeometry({ labels: L }: { labels: RbIkLabels }) {
  const st = solveIK2(BASE, GEO_TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const { elbow } = fk2Points(BASE, up, ARM);
  const view = triangleView(elbow, GEO_TGT);
  const b = w2s(BASE, view.oy, view.sc, view.ox);
  const t = w2s(GEO_TGT, view.oy, view.sc, view.ox);
  /* the labels ride the outward link normals (23:50 #4: never on the link) */
  const n1 = outwardNormal(BASE, elbow, GEO_TGT);
  const n2 = outwardNormal(elbow, GEO_TGT, BASE);
  /* l1 rides a fatter 0.12 normal: at 0.075 the bbox right edge sat ~1 px
     from the l1 link's padded stroke (sw 11) — a ±1 px text-bbox wobble
     flipped the frozen crossing key run to run (ORDERS 04:17 debt). At
     0.12 the edge clears the padded axis by ~11 px at the 1.123 render
     scale; l2 keeps 0.075 (never fired). */
  const l1p = w2s({ x: (BASE.x + elbow.x) / 2 + n1.x * 0.12, y: (BASE.y + elbow.y) / 2 + n1.y * 0.12 }, view.oy, view.sc, view.ox);
  const l2p = w2s({ x: (elbow.x + GEO_TGT.x) / 2 + n2.x * 0.075, y: (elbow.y + GEO_TGT.y) / 2 + n2.y * 0.075 }, view.oy, view.sc, view.ox);
  const rArc = 0.11 * view.sc;
  const law = [
    `cos γ = (${ARM.l1}² + ${ARM.l2}² − ${GEO.d}²) / (2·${ARM.l1}·${ARM.l2}) = ${GEO.cosG.toFixed(2)}`,
    `γ = acos(${GEO.cosG.toFixed(2)}) = ${GEO.gam.toFixed(1)}°`,
    `θ2 = −(180° − γ) = ${(-GEO.th2).toFixed(1).replace("-", "−")}° (${L.branchNote})`,
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the triangle: base–elbow–target, sides marked */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <line x1={b.x} y1={b.y} x2={t.x} y2={t.y} stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 6" />
        <DimLine x1={b.x} y1={b.y + 18} x2={t.x} y2={t.y + 18} color={AMBER} />
        <Lbl x={(b.x + t.x) / 2} y={b.y + 40} size={12.5} weight={700} fill={AMBER}>{`\u2066d = ${fmtM(GEO.d, L.lang, L.unitM)}\u2069`}</Lbl>
        <Lbl x={l1p.x} y={l1p.y} size={12.5} weight={700} fill={CYAN}>{`\u2066l1 = ${fmtM(ARM.l1, L.lang, L.unitM)}\u2069`}</Lbl>
        <Lbl x={l2p.x} y={l2p.y} size={12.5} weight={700} fill={GREEN}>{`\u2066l2 = ${fmtM(ARM.l2, L.lang, L.unitM)}\u2069`}</Lbl>
        <path d={`M ${b.x + rArc} ${b.y} A ${rArc} ${rArc} 0 0 0 ${b.x + rArc * Math.cos(up.a1)} ${b.y - rArc * Math.sin(up.a1)}`} fill="none" stroke={CYAN} strokeWidth={1.8} />
        {/* θ1 seat: the ride point sat ON the dashed base→target diagonal
            (the bbox corner caught it — a frozen crossing whose key wobbled
            ±1 px run to run). The corridor between the padded l1 link (left)
            and the dashed line (right) is closed at the ride height; the
            seat lifts +2.5/−12.9 u into the only gap — ≥10 px off both
            strokes, above the arc top, at the 1.123 render scale. */}
        <Lbl x={b.x + (rArc + 30) * Math.cos(up.a1 / 2) + 2.5} y={b.y - (rArc + 30) * Math.sin(up.a1 / 2) - 12.9} size={11.5} fill={CYAN}>{`\u2066θ1 = ${num(`${GEO.th1.toFixed(1)}°`, L.lang)}\u2069`}</Lbl>
        <Arm2 pose={up} color={ACC} oy={view.oy} sc={view.sc} ox={view.ox} />
        <circle cx={t.x} cy={t.y} r={6} fill={AMBER} className="dw-glow-robotics" />
      </motion.g>

      {/* the law of cosines — three lines lighting in sequence */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={620} y={150} width={316} height={210} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={640} y={182} size={12.5} weight={700} anchor="start" fill={VIOLET}>{L.lawTitle}</Lbl>
        {law.map((line, i) => (
          <motion.g key={i} initial={{ opacity: 0.14 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.8, duration: 0.35 }}>
            <rect x={632} y={200 + i * 50} width={292} height={40} rx={8} fill={i === 2 ? VIOLET : "var(--panel)"} opacity={i === 2 ? 0.14 : 0.6} />
            <Lbl x={644} y={224 + i * 50} size={12.5} anchor="start" fill={i === 2 ? VIOLET : "var(--ink)"}>{`\u2066${line}\u2069`}</Lbl>
          </motion.g>
        ))}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0, duration: 0.4 }}>
        <Check x={t.x + 34} y={t.y - 6} size={15} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: two solutions — the learner toggles ---------- */

function StepTwo({ labels: L }: { labels: RbIkLabels }) {
  const [branch, setBranch] = useState<IkBranch>(1);
  const TGT: WorldPt = { x: 0.36, y: 0.22 };
  const st = solveIK2(BASE, TGT, ARM);
  const up = st.solutions.find((s) => s.branch === 1)!;
  const dn = st.solutions.find((s) => s.branch === -1)!;
  const t = w2s(TGT);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      <Arm2 pose={dn} color={CYAN} opacity={branch === -1 ? 1 : 0.22} ghost={branch !== -1} />
      <Arm2 pose={up} color={VIOLET} opacity={branch === 1 ? 1 : 0.22} ghost={branch !== 1} />
      <Aura x={t.x} y={t.y} r={30} color={AMBER} pulse={false} peak={0.75} />
      <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 42} label={L.target} color={AMBER} fontSize={12} h={26} />
      <Check x={t.x + 34} y={t.y - 22} size={15} color={GREEN} />

        {/* the toggle: click a branch to make it the active solution.
            w7 (A11Y lane): role=button alone is inert — keyboard users get
            tabIndex + Enter/Space, exactly the marks.tsx BitCell pattern. */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <g
          role="button"
          aria-label={L.elbowUp}
          aria-pressed={branch === 1}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setBranch(1);
            }
          }}
          style={{ cursor: "pointer" }}
          onClick={() => setBranch(1)}
        >
          <rect x={686} y={188} width={250} height={64} rx={10} fill="var(--card)" stroke={branch === 1 ? VIOLET : "var(--hairline)"} strokeWidth={branch === 1 ? 2.2 : 1.4} />
          <Lbl x={706} y={215} size={12.5} weight={700} anchor="start" fill={VIOLET}>{L.elbowUp}</Lbl>
          <Lbl x={706} y={238} size={11} anchor="start" fill="var(--ink-3)">{`\u2066θ1 = ${num(deg(up.a1, L.lang), L.lang)} · θ2 = ${num(deg(up.rel2, L.lang), L.lang)}\u2069`}</Lbl>
        </g>
        <g
          role="button"
          aria-label={L.elbowDown}
          aria-pressed={branch === -1}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setBranch(-1);
            }
          }}
          style={{ cursor: "pointer" }}
          onClick={() => setBranch(-1)}
        >
          <rect x={686} y={266} width={250} height={64} rx={10} fill="var(--card)" stroke={branch === -1 ? CYAN : "var(--hairline)"} strokeWidth={branch === -1 ? 2.2 : 1.4} />
          <Lbl x={706} y={293} size={12.5} weight={700} anchor="start" fill={CYAN}>{L.elbowDown}</Lbl>
          <Lbl x={706} y={316} size={11} anchor="start" fill="var(--ink-3)">{`\u2066θ1 = ${num(deg(dn.a1, L.lang), L.lang)} · θ2 = ${num(deg(dn.rel2, L.lang), L.lang)}\u2069`}</Lbl>
        </g>
        <Lbl x={686} y={356} size={11} anchor="start" fill="var(--ink-3)">{L.pickToggle}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        {/* y 462: at 502 the chip ran 0.34 under the floating bottom-right
        chrome pill at 1440 (the regate caught it) */}
        {/* the chip holds the whole rule: at w 296 the EN line (≈372 u at 12) ran past the pill and the stage edge (audit bounds +8.8) */}
        <Chip x={740} y={462} label={L.solverRule} color={VIOLET} fontSize={12} h={30} w={400} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: unreachable — outer bound AND the inner hole ---------- */

function StepUnreachable({ labels: L }: { labels: RbIkLabels }) {
  const [tgt, setTgt] = useState<WorldPt>({ x: 1.02, y: 0.3 });
  const st = solveIK2(BASE, tgt, ARM);
  const out = st.reason === "outer";
  const hole = st.reason === "inner";
  const bad = out || hole;
  const t = w2s(tgt);
  /* 00:24 #6: the inner hole draws the FOLDED arm (closest honest pose),
     the outer bound keeps the stretched one */
  const fb = bad ? fallbackPose(st) : st.solutions[1];
  const tip = fk2Points(BASE, fb, ARM).tip;
  const tp = w2s(tip);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      <Annulus breachOuter={out} breachInner={hole} />
      <Arm2 pose={fb} color={ACC} />
      {bad ? <DimLine x1={tp.x} y1={tp.y} x2={t.x} y2={t.y} color={DANGER} /> : null}
      {/* labelSide right: the below seat crossed the DANGER outer ring at
          rest (the frozen drag-me rows); the right-below seat clears the
          arc by ~48 px, the DimLine by 13 px, the readout panel by 32 px */}
      <TargetHandle tgt={tgt} setTgt={setTgt} color={AMBER} labels={L} labelSide="right" />
      {bad ? <Cross x={t.x} y={t.y - 26} size={17} color={DANGER} /> : <Check x={t.x} y={t.y - 26} size={15} color={GREEN} />}

      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={666} y={168} width={270} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={686} y={202} size={13} weight={700} anchor="start" fill={bad ? DANGER : GREEN}>
          {out ? L.outOfReach : hole ? L.inHole : L.solved}
        </Lbl>
        <Readout x={686} y={236} label={L.dLabel} value={fmtM(st.d, L.lang, L.unitM)} color={bad ? DANGER : GREEN} />
        <Readout x={686} y={264} label={L.maxReach} value={fmtM(st.outer, L.lang, L.unitM)} />
        <Readout x={686} y={292} label={L.minReach} value={fmtM(st.inner, L.lang, L.unitM)} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        {/* two lines under the card (centre 801): as one line the EN note ran 8 u past the stage edge (audit bounds) */}
        <Lbl x={801} y={340} size={12} anchor="middle" fill="var(--ink-3)">{L.innerNote}</Lbl>
        <Lbl x={801} y={358} size={12} anchor="middle" fill="var(--ink-3)">{`\u2066|l2 − l1| = ${num("0.10", L.lang)} ${L.unitM}\u2069`}</Lbl>
      </motion.g>
    </motion.g>
  );
}

function StepMotion({ labels: L, stepT }: { labels: RbIkLabels; stepT: number }) {
  const idx = Math.max(0, Math.min(N - 1, Math.floor(stepT * N)));
  const cur = TRACKED[idx];
  const w = TRACK[idx];
  const t = w2s(w, BY5, S5);
  const boxes = S5_PLOT_BOXES; /* pure geometry shared with the CI law (D4j2) */
  const plots = [
    { vals: TRACKED.map((p) => p.th1), label: L.th1, unit: L.unitDeg, color: CYAN },
    { vals: TRACKED.map((p) => p.th2), label: L.th2, unit: L.unitDeg, color: VIOLET },
    { vals: TRACKED.map((p) => p.d), label: L.dLabel, unit: L.unitM, color: AMBER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.lang === "en" ? `\u2066${L.s5Hint}\u2069` : L.s5Hint}</Lbl>
      <Annulus breachOuter={false} breachInner={false} oy={BY5} sc={S5} />

      {/* the ب stroke the target rides — world path through w2s(·, BY5) */}
      {(() => {
        const wp = (w: WorldPt) => { const q = w2s(w, BY5, S5); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
        const dPath = `M ${wp(P0)} C ${wp(P1)} ${wp(P2)} ${wp(P3)} C ${wp(P4)} ${wp(P5)} ${wp(P6)}`;
        return (
          <g>
            <path d={dPath} fill="none" stroke="var(--hairline)" strokeWidth={14} strokeLinecap="round" opacity={0.5} />
            <path d={dPath} fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" opacity={0.8} />
          </g>
        );
      })()}
      {(() => { const q = w2s(P0, BY5, S5); return <Lbl x={q.x + 4} y={q.y + 34} size={12} fill={CYAN}>{L.lang === "en" ? `\u2066${L.pathLabel}\u2069` : L.pathLabel}</Lbl>; })()}

      {/* the tracked arm — the REAL solver at every frame (origin shifted up) */}
      <Arm2 pose={cur.pose} color={ACC} oy={BY5} sc={S5} />
      <circle cx={t.x} cy={t.y} r={6.5} fill={AMBER} className="dw-glow-robotics" />
      <Chip x={t.x} y={t.y - 40} label={L.target} color={AMBER} fontSize={11.5} h={24} />

      {/* the three live mini-plots (replace the old identical panels) */}
      {plots.map((p, i) => {
        const b = boxes[i];
        /* the domain always includes 0, so the 0-line is drawn for real */
        const lo = Math.min(0, ...p.vals);
        const hi = Math.max(0, ...p.vals);
        const span = hi - lo || 1;
        const yOf = (v: number) => b.y + S5_PLOT_INNER.padTop + b.h - S5_PLOT_INNER.padBottom - ((v - lo) / span) * (b.h - S5_PLOT_INNER.padTop - S5_PLOT_INNER.padBottom);
        const dot = { x: b.x + S5_PLOT_INNER.padX + (idx / (N - 1)) * (b.w - 2 * S5_PLOT_INNER.padX), y: yOf(p.vals[idx]) };
        const y0 = yOf(0);
        return (
          <g key={i}>
            {/* D4j2: the unit lives in the title lane ABOVE the box — a lane
                the curve can never enter (law pinned in rb-ik-plots.test.mjs) */}
            <Lbl x={b.x + 2} y={b.y - 7} size={11} anchor="start" fill={p.color}>{p.label} · {p.unit}</Lbl>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
            <path d={plotPath(p.vals, { x: b.x + S5_PLOT_INNER.padX, y: b.y + S5_PLOT_INNER.padTop, w: b.w - 2 * S5_PLOT_INNER.padX, h: b.h - S5_PLOT_INNER.padTop - S5_PLOT_INNER.padBottom })} fill="none" stroke={p.color} strokeWidth={2} opacity={0.9} />
            {/* the 0-line */}
            <line x1={b.x + S5_PLOT_INNER.padX} y1={y0} x2={b.x + b.w - S5_PLOT_INNER.padX} y2={y0} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
            <circle cx={dot.x} cy={dot.y} r={3.6} fill={p.color} />
          </g>
        );
      })}
    </motion.g>
  );
}
