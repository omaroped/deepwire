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
   - File-size ratchet (W6-P6.1 barrel pattern): StepDof /
     StepFk / StepWorkspace live verbatim in
     rb-kinematics-scene-steps.tsx; StepChain stays HERE — its
     chain-term flash carries the data-motion-map claim the
     gate scans on {id}-scene.tsx.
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
import { Scene, Lbl, Chip, Check, clamp01m, lerp, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbKinematicsLabels } from "./rb-kinematics-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ArmGlyph } from "./rb-kit";
import { StepMeet, StepWhy } from "./rb-kinematics-steps";
import { StepDof, StepFk, StepWorkspace } from "./rb-kinematics-scene-steps";
import {
  MVIEW,
  MStepMeet, MStepDof, MStepFk, MStepChain, MStepWorkspace, MStepWhy,
} from "./rb-kinematics-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  ACC, AMBER, GREEN,
  STAMP, VIEW, arcPathW, fmtPt, fk, poseArcs, Triad,
} from "./rb-kinematics-kit";
import { ANCHORS, CHAIN, LINKS, poseAt, sway } from "./rb-kinematics-poses";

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
        <Lbl x={195} y={24} size={18} weight={700}>{L.title}</Lbl>
        {/* T2 leave: the outgoing step fades across the first 200 ms */}
        {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{mStepContent(m.from)}</g> : null}
        {/* T1: the persistent arm — the kit glyph on the phone view.
            The fk step gets the kit's base + tool axis triads. */}
        {hasArm(step) || (m.active && hasArm(m.from)) ? (
          <g opacity={armOpacity}>
            <ArmGlyph q={pose} links={LINKS} view={MVIEW} lang={L.lang} show={{ frames: step === 2, axisLabels: false }} />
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
