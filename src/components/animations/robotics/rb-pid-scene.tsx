"use client";

/* ============================================================
   Rb-pid guided scene (960×540) — DWG RBT-02 · PID LOOP
   D12 rebuild: every number on stage is the REAL closed-loop
   simulation of rb-pid-plant.ts (1 kg spring cart, m=1 c=0.8
   k=1, fixed dt=0.05 s, 400 semi-implicit-Euler steps, parallel
   PID with derivative on the error). Zero hand-drawn data.
   1. the ring — target → controller → rover → sensor → back;
      a command dot rides out, the rover nudges, a measurement
      dot rides home (two full cycles on the same path)
   2. error is the fuel — the gauge reads the REAL e(t) of the
      PID run at the live stepT tick (StepError, in the steps
      split): setpoint line vs measured bar tracking y(t), the
      gap bracketed in red, the percent flying to the controller
   3. three correctors — each card's mini-graph draws the
      corrector's REAL command part (P from the P-only run,
      I from P+I, D from full PID) via the shared plotPath;
      all merge into one u command
   4. the strip-chart race — three REAL runs share one chart:
      P-only rings and STALLS SHORT (the spring wins at 2/3 r),
      P+I overshoots, full PID settles on the flag in half the
      time; beside them the three stacked contribution lanes
      draw the actual p/i/d traces (StepRace, in the steps
      split); the learner sliders ride gainsAt's authored story
   5. everywhere — fridge, balancer, Mars arm, valve: four
      vignettes pulsing in sequence under one summary chip
   File-size ratchet (W6-P6.1 barrel pattern): StepError +
   StepRace (the two plot steps, with the D4 plot geometry and
   the real-data helpers) live verbatim in
   rb-pid-scene-steps.tsx — one importer: this scene.
   StepRing/StepLanes/StepEverywhere stay here (no plot boxes).
   All prose lives in rb-pid-scene-labels.ts; the .tsx carries
   geometry and Latin math tokens only.
   - Below 640 px (FL65, w6d): the D12 portrait 390×680 composition —
     which rendered ~2.5× the bounded first view (592.8/540.5 css on
     the 240/184 band, the w0b FL65 census's 353–357 clip class) — is
     RETIRED. The phone now renders the DESKTOP 960×540 viewBox
     full-width (≈ 190/173 css tall — the svg owns the band) with the
     teaching prose in the shared MPanel docking into the narration
     card (the accepted rb-actuators FL63-r9 re-author; layout, never
     a text shrink). The hook is SSR-safe (the server and the first
     client render stay desktop; matchMedia flips after mount), the
     accepted rb-ik/rb-kinematics pattern.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, MotionTrail } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbPidLabels } from "./rb-pid-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

import { RUN_P, RUN_PI, RUN_PID } from "./rb-pid-plant";
import {
  ACC, AMBER, CYAN, GREEN, VIOLET,
  StepError, StepRace, plotPath, seriesExtent,
} from "./rb-pid-scene-steps";
import {
  MStepRing, MStepError, MStepLanes, MStepRace, MStepEverywhere, MPidStage,
} from "./rb-pid-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";

const rad = (a: number) => (a * Math.PI) / 180;

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const a = rad(angleDeg);
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} />;
}

export function RbPidScene({ step, stepT = 0, labels }: GuidedSceneProps<RbPidLabels>) {
  const L = labels;
  /* ---------- D12 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage fell under the 12 px law;
     switch to the phone-shaped layout of rb-pid-scene-mobile —
     stage band on top, the step's plot panel under it, same
     plant data and the same plot geometry law. SSR-safe like
     the accepted rb-ik pattern (D4l): the server render and
     the first client render are desktop, then matchMedia
     flips — never the home page. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    /* FL65 (w6d): the stage svg OWNS the bounded first-view band —
       the desktop 960×540 viewBox rendered full-width (≈ 190/173 css
       at 390/360, inside the 240/184 band) with the teaching panel
       docked into the narration card (the accepted rb-fsm /
       rb-see-think-act / rb-actuators pattern). */
    return (
      <MPidStage labels={L}>
        {step === 0 ? <MStepRing labels={L} /> : null}
        {step === 1 ? <MStepError labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepLanes labels={L} /> : null}
        {step === 3 ? <MStepRace labels={L} stepT={stepT} /> : null}
        {step === 4 ? <MStepEverywhere labels={L} /> : null}
      </MPidStage>
    );
  }

  return (
    <Scene title={L.title} dwg="DWG RBT-02 · PID LOOP" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepRing labels={L} /> : null}
      {step === 1 ? <StepError labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepLanes labels={L} /> : null}
      {step === 3 ? <StepRace labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEverywhere labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the ring ---------- */

function StepRing({ labels: L }: { labels: RbPidLabels }) {
  const dot = (delay: number, pts: number[][], color: string) => (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0], x: pts.map((p) => p[0]), y: pts.map((p) => p[1]) }}
      transition={{
        duration: 0.7, delay, times: [0, 0.12, 0.8, 1], ease: "linear",
        x: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
        y: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
      }}
    >
      <circle r={5} fill={color} className="dw-glow-robotics" />
    </motion.g>
  );
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the four edges (clockwise ring) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.7 }}>
        <path d="M 280 172 C 400 128 560 128 682 168" fill="none" stroke={CYAN} strokeWidth={2} />
        {arrowHead(688, 170, 17, CYAN)}
        <path d="M 800 220 C 856 262 856 318 796 356" fill="none" stroke={ACC} strokeWidth={2} />
        {arrowHead(794, 357, 148, ACC)}
        <path d="M 688 384 C 560 428 400 428 244 388" fill="none" stroke={ACC} strokeWidth={2} />
        {arrowHead(242, 387, 194, ACC)}
        <path d="M 190 330 C 130 292 130 232 178 196" fill="none" stroke={GREEN} strokeWidth={2} />
        {arrowHead(180, 194, -37, GREEN)}
        <Lbl x={481} y={124} size={12} fill="var(--ink-2)">{L.edgeSetpoint}</Lbl>
        {/* the command caption shifts 768 -> 730: at 768 its box reached the
            command edge's right bulge (the born-RED s1 en row, sample at
            u 841,281) — 730 seats the box ~28 u clear of the bulge */}
        <Lbl x={730} y={288} size={12} fill="var(--ink-2)">{L.edgeCommand}</Lbl>
        <Lbl x={481} y={446} size={12} fill="var(--ink-2)">{L.edgeMotion}</Lbl>
        {/* the measure caption shifts 208 -> 240: at 208 its box's left edge
            sat ON the measure edge's left bulge (the born-RED s1 en row,
            sample at u 144,273 — a borderline 0.3 u hit) — 240 seats it
            ~20 u clear */}
        <Lbl x={240} y={264} size={12} fill="var(--ink-2)">{L.edgeMeasure}</Lbl>
      </motion.g>

      {/* target card (top-left) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={120} y={140} width={150} height={70} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <line x1={150} y1={156} x2={150} y2={190} stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 150 156 L 174 163 L 150 170 Z" fill={GREEN} />
        <Lbl x={224} y={175} size={14} weight={700} fill={GREEN}>{L.stTarget}</Lbl>
      </motion.g>

      {/* controller box (top-right) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={690} y={140} width={160} height={70} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <Lbl x={770} y={170} size={14} weight={700} fill={ACC}>{L.stController}</Lbl>
        <Lbl x={770} y={194} size={12} fill="var(--ink-2)">PID</Lbl>
      </motion.g>

      {/* rover (bottom-right) — nudges right on every command arrival */}
      <motion.g
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: [0, 0, 24, 24, 36, 36] }}
        transition={{
          delay: 0.1, duration: 4, times: [0, 0.25, 0.35, 0.5, 0.65, 1], ease: "linear",
          opacity: { delay: 0.6, duration: 0.4 },
        }}
      >
        <MotionTrail x={704} y={357} dir="right" len={24} color={ACC} width={4} />
        <rect x={712} y={342} width={64} height={30} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <circle cx={730} cy={378} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={758} cy={378} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={760} cy={356} r={3} fill={CYAN} />
        <Lbl x={744} y={424} size={13} weight={700} fill={ACC}>{L.stRobot}</Lbl>
      </motion.g>

      {/* sensor disc (bottom-left) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <circle cx={195} cy={370} r={36} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
        <circle cx={195} cy={370} r={5} fill={CYAN} />
        <path d="M 217 352 A 26 26 0 0 1 217 388" fill="none" stroke={CYAN} strokeWidth={1.6} opacity={0.7} />
        <Lbl x={195} y={428} size={13} weight={700} fill={CYAN}>{L.stSensor}</Lbl>
      </motion.g>

      {/* two loop cycles on the same path: command out, measurement home */}
      {dot(0.3, [[280, 172], [480, 140], [682, 168]], CYAN)}
      {dot(1.4, [[195, 332], [440, 252], [686, 206]], GREEN)}
      {dot(2.3, [[280, 172], [480, 140], [682, 168]], CYAN)}
      {dot(3.4, [[195, 332], [440, 252], [686, 206]], GREEN)}

      <Lbl x={481} y={486} size={12.5} fill="var(--ink-2)">{L.loopNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: three correctors at once — the REAL traces ----------
   Each card's mini-graph draws that corrector's actual command part
   from the classic run that features it (P from the P-only run,
   I from P+I, D from full PID) — plotPath/seriesExtent from the
   steps split, clamped, always spanning the honest zero. The unit
   rides the title lane ABOVE each graph (the D4 law: a zone the
   clamped curve cannot enter); the P curve IS Kp·e(t) — the error
   the loop senses, in newtons. The three merge into one u command. */

function StepLanes({ labels: L }: { labels: RbPidLabels }) {
  const lanes = [
    { x: 240, letter: "P", color: AMBER, role: L.pRole, vals: RUN_P.p },
    { x: 480, letter: "I", color: CYAN, role: L.iRole, vals: RUN_PI.i },
    { x: 720, letter: "D", color: GREEN, role: L.dRole, vals: RUN_PID.d },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {lanes.map((ln, i) => {
        const box = { x: ln.x - 86, y: 262, w: 172, h: 64 };
        const inner = { x: box.x + 8, y: box.y + 6, w: box.w - 16, h: box.h - 12 };
        const ext = seriesExtent(ln.vals);
        const span = ext.hi - ext.lo || 1;
        const y0 = inner.y + inner.h - ((0 - ext.lo) / span) * inner.h;
        return (
          <motion.g key={ln.letter} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
            <rect x={ln.x - 100} y={150} width={200} height={200} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Lbl x={ln.x} y={186} size={22} weight={800} fill={ln.color}>{ln.letter}</Lbl>
            <Lbl x={ln.x} y={212} size={12} fill="var(--ink-2)">{ln.role}</Lbl>

            {/* the real corrector trace: unit in the title lane, 0-line, clamped */}
            <Lbl x={box.x + box.w - 2} y={box.y - 7} size={11.5} anchor="end" fill="var(--ink-3)">{L.unitN}</Lbl>
            <rect {...box} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
            <line x1={inner.x} y1={y0} x2={inner.x + inner.w} y2={y0} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" opacity={0.7} />
            <motion.path
              d={plotPath(ln.vals, inner, ext)}
              fill="none" stroke={ln.color} strokeWidth={2.2}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: 0.5 + i * 0.25, duration: 1.2, ease: "linear" }}
            />
          </motion.g>
        );
      })}

      {/* merge into one command */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.5 }}>
        <path d="M 240 352 C 300 392 380 406 448 410 M 480 352 L 480 406 M 720 352 C 660 392 580 406 512 410" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
        {arrowHead(480, 418, 90, ACC)}
        <Chip x={480} y={444} label={L.uChip} color={ACC} fontSize={13} h={28} />
      </motion.g>
      <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">{L.mergeNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: everywhere ---------- */

function StepEverywhere({ labels: L }: { labels: RbPidLabels }) {
  const cards = [
    { x: 80, name: L.vgFridge, color: CYAN },
    { x: 290, name: L.vgBalancer, color: VIOLET },
    { x: 500, name: L.vgMars, color: AMBER },
    { x: 710, name: L.vgValve, color: GREEN },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {cards.map((c, i) => {
        const cx = c.x + 95;
        return (
          <motion.g key={c.x} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.25, ...EASE }}>
            <Aura x={cx} y={218} r={44} color={c.color} pulse={false} />
            <rect x={c.x} y={150} width={190} height={220} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <circle cx={cx} cy={218} r={26} fill="none" stroke={c.color} strokeWidth={2} strokeDasharray="132 32" opacity={0.9} />
            {arrowHead(cx + 19, 218 - 18, -45, c.color, 7)}
            {i === 0 ? (
              <g fill="none" stroke={c.color} strokeWidth={1.8}>
                <rect x={cx - 7} y={205} width={14} height={26} rx={2} />
                <line x1={cx - 7} y1={215} x2={cx + 7} y2={215} />
              </g>
            ) : null}
            {i === 1 ? (
              /* self-balancing robot, SIDE view: ONE wheel, the body pivoting
                 on the axle, and the tilt arc it keeps fighting (D1e) */
              <g stroke={c.color} strokeWidth={1.8} fill="none" strokeLinecap="round">
                <circle cx={cx} cy={230} r={6} />
                <circle cx={cx} cy={230} r={1.6} fill={c.color} stroke="none" />
                <line x1={cx} y1={212} x2={cx} y2={230} strokeDasharray="2 3" opacity={0.45} />
                <line x1={cx} y1={230} x2={cx + 12} y2={202} />
                <circle cx={cx + 12} cy={199} r={2.4} fill={c.color} stroke="none" />
                <path d={`M ${cx} 214 A 16 16 0 0 1 ${cx + 6.3} 215.3`} strokeDasharray="2.5 3" />
              </g>
            ) : null}
            {i === 2 ? (
              <g stroke={c.color} strokeWidth={2} fill="none" strokeLinecap="round">
                <path d={`M ${cx - 11} 227 L ${cx - 2} 211 L ${cx + 8} 219`} />
                <circle cx={cx - 11} cy={227} r={2.6} fill={c.color} />
              </g>
            ) : null}
            {i === 3 ? (
              <g stroke={c.color} strokeWidth={1.8} fill="none">
                <circle cx={cx} cy={218} r={8} />
                <line x1={cx} y1={210} x2={cx} y2={226} />
                <line x1={cx - 7} y1={214} x2={cx + 7} y2={222} />
              </g>
            ) : null}
            <Lbl x={cx} y={296} size={13} weight={600} fill="var(--ink)">{c.name}</Lbl>
          </motion.g>
        );
      })}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, ...EASE }}>
        <Chip x={480} y={474} label={L.summaryChip} color={ACC} fontSize={13} />
      </motion.g>
    </motion.g>
  );
}
