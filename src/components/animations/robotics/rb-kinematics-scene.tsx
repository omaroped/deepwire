"use client";

/* ============================================================
   Rb-kinematics guided scene (960×540) — REBUILT per Director
   §5 D5 on the rb-kit math law (R4): metres, y-up, RELATIVE q,
   ONE derived view (kit VIEW) — no hand-placed px origins, no
   pixel coordinates in any readout.
   SIX steps: 0 meet · 1 dof · 2 fk · 3 chain (new) · 4
   workspace · 5 why.
   - The arm is the shared rb-kit ArmGlyph (q/links/view), ONE
     persistent instance at the scene level, tweened between
     the authored anchors of rb-kinematics-poses.ts by the
     step-morph clock (T1) — the T2 leave fade + T5 reversible
     tween come from useStepMorph, unchanged.
   - Every number on stage is fk()-computed: the tool readout
     is fmtPt(tool, lang, unitM) — metres from the base frame,
     U+2212 minuses, Arabic-Indic digits in AR.
   - Per-joint arcs are drawn FROM the previous link's
     direction (poseArcs → arcPathW): the deg() readout and
     the drawn sweep share fk, so they cannot disagree.
   - Step 3 (chain): three transforms multiply term-by-term —
     the CHAIN ledger (poses) stamps its 3 running partial
     sums in metres while each link flashes on its rotation.
   - All prose comes from rb-kinematics-scene-labels.ts; the
     .tsx carries geometry + Latin math tokens only.
   - Below 640 px (D5 phone) the composition switches to the
     authored-at-phone STACKED layout of
     rb-kinematics-scene-mobile.tsx — stage band on top, the
     step's card/ledger under it — same arm, same poses, same
     morph clock. The hook is SSR-safe (the server and the first
     client render stay desktop; matchMedia flips after mount),
     the accepted rb-ik pattern — the deep-link first paint is
     the desktop stage at full opacity (T6: no ghosting).
   ============================================================ */

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, DimLine, Aura, clamp01m, lerp, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ArmGlyph } from "./rb-kit";
import { StepMeet, StepWhy } from "./rb-kinematics-steps";
import {
  MVIEW,
  MStepMeet, MStepDof, MStepFk, MStepChain, MStepWorkspace, MStepWhy,
} from "./rb-kinematics-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  ACC, AMBER, CYAN, GREEN,
  STAMP, VIEW, arcPathW, arDigits, deg, fmtM, fmtPt, fk, poseArcs, Triad,
} from "./rb-kinematics-kit";
import { ANCHORS, CHAIN, DOME, DEG, LINKS, REACH, TRAJ, pointAt, poseAt, sway, sweep } from "./rb-kinematics-poses";

/* ---------- §7 D3: the step-morph adoption (T1/T2/T5) ----------
   The arm is ONE persistent object across steps 0–4 — a single
   ArmGlyph lives at the Scene level, tweened by the morph clock
   (pose lerp from the live pose at press time to the next
   step's anchor pose, all in RELATIVE radians). The leaving
   step subtree fades out across the first 200 ms; the entering
   subtree mounts after the morph settles and plays its own
   staggered intro. Back = the same tween reversed. Step 5 (why)
   swaps the planar arm for the 6-DOF silhouette. */

type Pose = number[];

/* the arm's live pose per step — the morph's anchors come from here.
   2 (fk) sweeps REST→TARGET; 4 (workspace) sways; the rest hold
   their authored anchor (ANCHORS, q1 ∈ [0, π] everywhere). */
function livePose(step: number, stepT: number): Pose {
  if (step === 2) return poseAt(stepT);
  if (step === 4) return sway(stepT);
  return [...ANCHORS[step]];
}

/* the planar arm teaches steps 0–4; step 5 is the silhouette */
const hasArm = (s: number) => s <= 4;

export function RbKinematicsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbKinematicsLabels>) {
  const L = labels;
  /* the arm's live pose, stashed AFTER the morph hook's effect — so on
     a step-change commit the hook still reads the pre-change pose */
  const liveRef = useRef<Pose | null>(null);
  const m = useStepMorph(step, () => liveRef.current);
  useEffect(() => {
    liveRef.current = livePose(step, stepT);
  });

  /* the persistent arm: tweened during a morph, live otherwise (T1) */
  let pose: Pose = livePose(step, stepT);
  let armOpacity = 1;
  if (m.active) {
    const fromPose = (m.snap as Pose | null) ?? livePose(m.from, 1);
    if (hasArm(m.to) && hasArm(m.from)) {
      const toPose = livePose(m.to, 0);
      pose = [0, 1, 2].map((i) => lerp(fromPose[i], toPose[i], m.t));
    } else if (hasArm(m.from)) {
      pose = fromPose; /* the arm leaves where it stands, fading out (T2) */
      armOpacity = 1 - clamp01m(m.u / LEAVE_END);
    } else {
      pose = livePose(m.to, 0); /* the arm enters at the new anchor */
      armOpacity = clamp01m(m.u / LEAVE_END);
    }
  }

  const stepContent = (s: number, liveT = 1) => {
    switch (s) {
      case 0: return <StepMeet labels={L} />;
      case 1: return <StepDof labels={L} stepT={liveT} />;
      case 2: return <StepFk labels={L} stepT={liveT} />;
      case 3: return <StepChain labels={L} stepT={liveT} />;
      case 4: return <StepWorkspace labels={L} stepT={liveT} />;
      case 5: return <StepWhy labels={L} stepT={liveT} />;
      default: return null;
    }
  };

  /* ---------- D5 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage shrank under the 12 px law;
     switch to the phone-shaped layout of rb-kinematics-scene-
     mobile. SSR-safe like the accepted rb-ik pattern (D4l): the
     server render and the first client render are desktop, then
     matchMedia flips — the deep link paints the desktop stage at
     full opacity first (T6: no ghosting), never the home page. */
  const narrow = useNarrowViewport(640);
  const mStepContent = (s: number, liveT = 1) => {
    switch (s) {
      case 0: return <MStepMeet labels={L} />;
      case 1: return <MStepDof labels={L} stepT={liveT} />;
      case 2: return <MStepFk labels={L} stepT={liveT} />;
      case 3: return <MStepChain labels={L} stepT={liveT} />;
      case 4: return <MStepWorkspace labels={L} stepT={liveT} />;
      case 5: return <MStepWhy labels={L} stepT={liveT} />;
      default: return null;
    }
  };
  if (narrow) {
    return (
      <Scene title={L.title} dwg="DWG RBT-07 · DOF FK" accentVar={ACC} w={390} h={680}>
        <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
        {/* T2 leave: the outgoing step fades across the first 200 ms */}
        {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{mStepContent(m.from)}</g> : null}
        {/* T1: the persistent arm — the kit glyph on the phone view.
            The fk step gets the kit's base + tool axis triads. */}
        {hasArm(step) || (m.active && hasArm(m.from)) ? (
          <g opacity={armOpacity}>
            <ArmGlyph q={pose} links={LINKS} view={MVIEW} lang={L.lang} show={{ frames: step === 2 }} />
          </g>
        ) : null}
        {/* T2 enter: the incoming step mounts after the morph settles */}
        {!m.active ? mStepContent(step, stepT) : null}
      </Scene>
    );
  }

  return (
    <Scene title={L.title} dwg="DWG RBT-07 · DOF FK" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {/* T2 leave: the outgoing step fades across the first 200 ms */}
      {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{stepContent(m.from)}</g> : null}
      {/* T1: the persistent arm — one glyph, tweened by the clock.
          The fk step gets the kit's base + tool axis triads. */}
      {hasArm(step) || (m.active && hasArm(m.from)) ? (
        <g opacity={armOpacity}>
          {/* the shared rb-kit glyph pinned to the ONE derived view of the kit */}
          <ArmGlyph q={pose} links={LINKS} view={VIEW} lang={L.lang} show={{ frames: step === 2 }} />
        </g>
      ) : null}
      {/* T2 enter: the incoming step mounts after the morph settles */}
      {!m.active ? stepContent(step, stepT) : null}
    </Scene>
  );
}

/* ---------- Step 1 (idx 1): count the degrees of freedom ---------- */

function StepDof({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  /* arcs FROM the previous link's direction — the deg() readout and
     the drawn sweep share fk(REST_Q) (poseArcs), so they agree */
  const arcs = poseArcs(ANCHORS[1]);
  const dof = stepT < 1 / 3 ? 1 : stepT < 2 / 3 ? 2 : 3;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      {/* each arc draws itself the moment its joint wakes */}
      {arcs.map((a, i) => {
        const on = stepT > i / 3;
        const d = arcPathW(a.c, a.r, a.a0, a.a1);
        const mid = (a.a0 + a.a1) / 2;
        const lp = VIEW.toScreen({ x: a.c.x + (a.r + 0.055) * Math.cos(mid), y: a.c.y + (a.r + 0.055) * Math.sin(mid) });
        const end = VIEW.toScreen({ x: a.c.x + a.r * Math.cos(a.a1), y: a.c.y + a.r * Math.sin(a.a1) });
        /* a negative sweep (folded wrist) reads to the LEFT of the
           bisector point, so the value never chases the link capsule */
        const anchor = a.a1 < a.a0 ? "end" : "middle";
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" opacity={0.18} />
            <motion.path
              d={d} fill="none" stroke={AMBER} strokeWidth={3} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.45, ease: "linear", opacity: { duration: 0.15 } }}
            />
            {on ? (
              <g>
                <motion.circle cx={end.x} cy={end.y} r={2.6} fill={AMBER} initial={{ scale: 0 }} animate={{ scale: [0, 1.7, 1] }} transition={{ duration: 0.35, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${end.x}px ${end.y}px` }} />
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}>
                  <Lbl x={lp.x} y={lp.y} size={11} fill={AMBER} anchor={anchor}>{deg(ANCHORS[1][i], L.lang)}</Lbl>
                </motion.g>
              </g>
            ) : null}
          </g>
        );
      })}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Chip x={760} y={210} label="DOF" color={ACC} fontSize={13} h={30} w={80} />
        <motion.g key={dof} initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: "760px 288px" }}>
          <Lbl x={760} y={288} size={44} weight={800} fill={ACC}>{arDigits(`${dof}`)}</Lbl>
        </motion.g>
        <Lbl x={760} y={336} size={12.5} fill="var(--ink-2)">{L.dofCount}</Lbl>
        <Lbl x={760} y={382} size={12} fill={AMBER}>{L.oneArc}</Lbl>
        {stepT > 0.9 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "822px 276px" }}>
            <Check x={822} y={276} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2 (idx 2): angles in, position out — the metre readout ---------- */

function StepFk({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const k = sweep(stepT);
  const cur = poseAt(stepT);
  /* the tool position in METRES from the base frame — fk(), never pixels */
  const tip = fk(cur, LINKS).joints[3];
  const tp = VIEW.toScreen(tip);
  const out = fmtPt(tip, L.lang, L.unitM);
  /* comet trail — pure function of stepT along the sampled fk plan */
  const trail = [0.05, 0.1, 0.15].map((d) => VIEW.toScreen(pointAt(TRAJ, k - d)));
  const trailOp = Math.min(1, k * 6);
  const trajD = TRAJ.map((p, i) => {
    const s = VIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {/* the θ panel: the three sliders slide in from the left */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={60} y={150} width={230} height={280} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {[0, 1, 2].map((i) => {
          const y = 205 + i * 78;
          const knob = 104 + ((cur[i] * DEG + 90) / 180) * 142;
          return (
            <g key={i}>
              <Lbl x={88} y={y - 12} size={13} weight={700} anchor="start" fill={CYAN}>{`θ${i + 1}`}</Lbl>
              <Lbl x={266} y={y - 12} size={13} anchor="end" fill="var(--ink-2)">{deg(cur[i], L.lang)}</Lbl>
              <line x1={96} y1={y + 14} x2={254} y2={y + 14} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((t) => (
                <line key={t} x1={100 + t * 35.5} y1={y + 9} x2={100 + t * 35.5} y2={y + 19} stroke="var(--ink-3)" strokeWidth={1.2} />
              ))}
              <circle cx={knob} cy={y + 14} r={7} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
            </g>
          );
        })}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        {/* the planned tip trajectory draws itself (world metres → view) */}
        <motion.path
          d={trajD} fill="none" stroke={CYAN} strokeWidth={2} strokeLinecap="round" opacity={0.45}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 1.0, ease: "linear" }}
        />
        {/* … the tool-tip dot rides it while stepT runs (pure fn) */}
        {trail.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={CYAN} opacity={0.32 * trailOp * (1 - i * 0.3)} />
        ))}
        <circle cx={tp.x} cy={tp.y} r={7.5} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={tp.x} cy={tp.y} r={3} fill={CYAN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <line x1={298} y1={262} x2={448} y2={300} stroke={CYAN} strokeWidth={2} />
        <path d={`M 448 300 L 433 294 L 440 306 Z`} fill={CYAN} />
        <Chip x={352} y={236} label={L.anglesIn} color={CYAN} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: [1.15, 0.96, 1] }}
        transition={{ delay: 0.8, duration: 0.38, times: STAMP.times, ease: "easeOut" }}
        style={{ transformOrigin: "815px 255px" }}
      >
        <rect x={700} y={170} width={230} height={176} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={815} y={198} size={12.5} fill="var(--ink-2)">{L.toolXy}</Lbl>
        <Lbl x={815} y={242} size={20} weight={800} fill={ACC}>{out}</Lbl>
        <Lbl x={815} y={270} size={11.5} fill="var(--ink-3)">{L.toolPosM}</Lbl>
        <Chip x={815} y={308} label={L.positionOut} color={GREEN} fontSize={12} h={26} />
        <line x1={688} y1={300} x2={714} y2={266} stroke={GREEN} strokeWidth={2} />
        <path d={`M 714 266 L 700 270 L 710 280 Z`} fill={GREEN} />
        {stepT > 0.985 ? (
          <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: [0.5, 1.25, 1] }} transition={{ duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "896px 198px" }}>
            <Check x={896} y={198} size={15} color={GREEN} />
          </motion.g>
        ) : null}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <Lbl x={480} y={478} size={13} fill="var(--ink-2)">{L.oneAnswer}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3 (idx 3): FK is a chain of rotations — the NEW step ----------
   Three transforms multiply term-by-term: each link flashes on its
   rotation about the previous link's direction, the running tip jumps
   to the term's partial sum, and the ledger stamps the sum in metres. */

function StepChain({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const sol = fk(ANCHORS[3], LINKS);
  const arcs = poseArcs(ANCHORS[3]);
  const phase = (i: number) => stepT > i / 3; /* term i has applied */
  const base = VIEW.toScreen({ x: 0, y: 0 });
  const done = stepT > 0.95;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.chainHint}</Lbl>
      {/* the base frame the sums start from */}
      <Triad {...base} labels />
      {CHAIN.map((t, i) => {
        const on = phase(i);
        const d = arcPathW(arcs[i].c, arcs[i].r, t.from, t.to);
        const a = VIEW.toScreen(sol.joints[i]);
        const b = VIEW.toScreen(sol.joints[i + 1]);
        const sum = VIEW.toScreen(t.sum);
        return (
          <g key={t.n}>
            {/* the term's rotation arc — from the previous link's direction */}
            {on ? (
              <motion.path
                d={d} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.4, ease: "linear" }}
              />
            ) : null}
            {/* the link lights while its rotation applies … */}
            {on ? (
              <motion.line
                data-motion-map="chain-term-flash:chain-term"
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={AMBER} strokeWidth={16} strokeLinecap="round"
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 0.22 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              />
            ) : null}
            {/* … and the running tip jumps to the partial sum */}
            {on ? (
              <motion.g initial={{ opacity: 0, scale: 1.45 }} animate={{ opacity: 1, scale: STAMP.scale }} transition={{ delay: 0.4, duration: 0.38, times: STAMP.times, ease: "easeOut" }} style={{ transformOrigin: `${sum.x}px ${sum.y}px` }}>
                <circle cx={sum.x} cy={sum.y} r={4.5} fill={AMBER} stroke="var(--card)" strokeWidth={1.6} />
              </motion.g>
            ) : null}
          </g>
        );
      })}
      {/* the tool frame rides the latest applied sum */}
      {(() => {
        const last = done ? 2 : phase(1) ? 1 : phase(0) ? 0 : -1;
        if (last < 0) return null;
        const p = VIEW.toScreen(CHAIN[last].sum);
        return <Triad {...p} len={16} gap={3} />;
      })()}
      {/* the ledger — three rows, one per transform, sums in metres */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={660} y={150} width={270} height={240} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={795} y={180} size={12.5} weight={700} fill={ACC}>{L.chainLedger}</Lbl>
        {CHAIN.map((t, i) => {
          const on = phase(i);
          const y = 226 + i * 52;
          return (
            <g key={t.n}>
              <line x1={676} y1={y + 18} x2={914} y2={y + 18} stroke="var(--hairline)" strokeWidth={1} opacity={0.7} />
              {on ? (
                <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.35, ...EASE }}>
                  <Lbl x={676} y={y} size={12} anchor="start" fill="var(--ink-2)">{t.token}</Lbl>
                  <Lbl x={914} y={y} size={12.5} weight={700} anchor="end" fill={ACC}>{fmtPt(t.sum, L.lang, L.unitM)}</Lbl>
                </motion.g>
              ) : (
                <g opacity={0.28}>
                  <Lbl x={676} y={y} size={12} anchor="start" fill="var(--ink-3)">{t.token}</Lbl>
                  <Lbl x={914} y={y} size={12.5} anchor="end" fill="var(--ink-3)">{"( — , — )"}</Lbl>
                </g>
              )}
            </g>
          );
        })}
        <Lbl x={795} y={372} size={11} fill="var(--ink-3)">{L.chainYNote}</Lbl>
      </motion.g>
      {done ? (
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Chip x={780} y={426} label={L.chainDone} color={GREEN} fontSize={12.5} h={28} />
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: "886px 426px" }}>
            <Check x={886} y={426} size={15} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- Step 4 (idx 4): the workspace dome paints itself ---------- */

function StepWorkspace({ labels: L, stepT }: { labels: RbKinematicsLabels; stepT: number }) {
  const fade = 0.15 + 0.65 * clamp01m(stepT * 1.3);
  const paint = Math.floor(clamp01m(stepT * 1.25) * (DOME.length - 1) + 0.0001);
  const domeD = DOME.map((p, i) => {
    const s = VIEW.toScreen(p);
    return `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`;
  }).join(" ");
  const base = VIEW.toScreen({ x: 0, y: 0 });
  const rimL = VIEW.toScreen({ x: -REACH.outer, y: 0 });
  const rimR = VIEW.toScreen({ x: REACH.outer, y: 0 });
  const apex = VIEW.toScreen({ x: 0, y: REACH.outer });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      {/* the dome envelope draws itself along the REAL reach samples … */}
      <motion.path
        d={domeD}
        fill="none" stroke="var(--ink-3)" strokeWidth={1.8} opacity={0.8}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease: "linear" }}
      />
      {/* the ground chord of the reach */}
      <line x1={rimL.x} y1={base.y} x2={rimR.x} y2={base.y} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.9} />
      <g opacity={fade}>
        {/* … and the swaying tip paints the reach samples (stepT pure fn) */}
        {DOME.map((p, i) => {
          const s = VIEW.toScreen(p);
          return <circle key={i} cx={s.x} cy={s.y} r={2.4} fill={ACC} opacity={i <= paint ? 0.6 : 0} />;
        })}
      </g>
      {/* the radius, in metres (the reach comes from reachAnnulus) */}
      <DimLine x1={base.x} y1={base.y + 56} x2={rimR.x} y2={base.y + 56} label={`R = ${fmtM(REACH.outer, L.lang, L.unitM)}`} color={GREEN} />
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={780} y={210} label={L.reachRing} color={GREEN} fontSize={12.5} h={28} />
        <Lbl x={780} y={266} size={12.5} fill={GREEN}>{L.insideReach}</Lbl>
        <Lbl x={780} y={300} size={12.5} fill="var(--danger)">{L.beyond}</Lbl>
      </motion.g>
      {stepT > 0.92 ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Aura x={apex.x} y={apex.y} r={36} color={GREEN} pulse={false} peak={0.55} />
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.25, 1] }} transition={{ delay: 0.25, duration: 0.4, times: [0, 0.6, 1], ease: "easeOut" }} style={{ transformOrigin: `${apex.x + 36}px ${apex.y - 26}px` }}>
            <Check x={apex.x + 36} y={apex.y - 26} size={16} color={GREEN} />
          </motion.g>
        </motion.g>
      ) : null}
    </motion.g>
  );
}
