"use client";

/* ============================================================
   Rb-actuators scene — MOBILE composition (FL63-r9, w5c).
   The D11 portrait composition (viewBox 390×680) rendered
   ~2.5× the phone's bounded first view (592.8 css tall @390 /
   541 @360 inside the 240/184 .dw-stage-frame band — the FL63
   census's 353–357 px clip on all 20 phone surfaces), and every
   teaching text scrolled WITH it. RE-AUTHORED at the accepted
   rb-fsm / rb-see-think-act phone pattern (layout, never a
   shrink): the stage keeps the desktop 960×540 viewBox rendered
   full-width (≈ 358 css px at 390 → the svg is ≈ 201 css tall;
   ≈ 310 at 360 → ≈ 174) — the svg OWNS the first-view band at
   both widths; in-svg text is authored ≥ 40 u (≥ 12.9 px at
   360 — the 12 px floor held, no scaled desktop drawing, L13);
   the teaching prose (hint, name row, live readout, scope +
   magnifier captions, sync notes) is HTML in the shared MPanel,
   which docks into the narration card — on the first view, and
   never inside the stage band. Same signals module, same clocks,
   one lesson, two canvases: every angle still comes from
   src/lib/actuators/signals via the scene's clock math.

   One importer: rb-actuators-scene.tsx (useNarrowViewport(640)):

     <MActStage labels={L}>
       {step === 0 ? <MStepConvert labels={L} stepT={stepT} /> : null}
       {step === 1 ? <MStepDc labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepServo labels={L} stepT={stepT} /> : null}
       {step === 3 ? <MStepStepper labels={L} stepT={stepT} /> : null}
       {step === 4 ? <MStepChoose labels={L} stepT={stepT} /> : null}
     </MActStage>
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lbl } from "../shared";
import type { RbActuatorsLabels } from "./rb-actuators-scene-labels";
import { MobileRobotSide, makeView, fmtLen, q2, WheelSpokes } from "./rb-kit";
import {
  pwmHigh, servoHigh, stepperHigh, wheelAngle, pulseToAngleDeg,
  stepsToAngleDeg, STEP_DEG, SERVO_FRAME_MS, scopeSamples,
} from "@/lib/actuators/signals";
import {
  fillTpl, fmtCount, fmtNum, clamp01, smooth, dutyRamp, omegaAt, spinAngle,
  ACC, AMBER, CYAN, GREEN, INK3, VIOLET,
} from "./rb-actuators-scene-math";
import { SpinWheel, arrowHead } from "./rb-actuators-scene-parts";
import { ServoArm, StepperDial, MagStep } from "./rb-actuators-scene-motors";
import { MStage, MPanel, MHint, MRow, MSwatch, MPill } from "./rb-mobile-stage";
import {
  MCapHead, MNote, MScopeM, MSCOPE, MCutLabelM, MFONT,
  MCutDc, MCutServo, MCutStepper,
} from "./rb-actuators-scene-mobile-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* The outer SVG must stay in the bounded band during its entrance.
   At 360 px the 14 px house lift exceeds the 9.8 px spare height. */
const STAGE_INTRO = { ...INTRO, y: 0 };

/* ---------- the shared clocks (mirrors of the desktop scene's
   module constants — the numbers MUST stay identical) ---------- */
const T = [10, 14, 14, 14, 12]; /* step durations, s (content.yaml) */
const N_PULSES = 20; /* stepper pulses per window → a 36° sweep */
const PULSE_MS = 6; /* the counted train's pulse interval */
const MAG = 40; /* magnifier power: one step = 1.8° ×40 = 72° */
const WHEEL_R = 0.035; /* the kit UGV's wheel radius (m) — rb-kit truth */

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-actuators scene: the stage svg OWNS the
 *  first-view band (FL63-r9 — the D11 portrait 390×680 composition
 *  clipped 353–357 px on every phone surface). sr-only heading keeps
 *  the stage landmark; the visible title + DWG tag live in the panel
 *  head (MCapHead — the accepted FCapHead pattern). */
export function MActStage({ labels: L, children }: { labels: RbActuatorsLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 dir="auto" className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}

/* ---------- step 1 · convert — the chain, laid across the stage ---------- */

export function MStepConvert({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the wheel wakes as the current arrives — the lesson's own example */
  const deg = q2(wheelAngle(0.6, T[0] * t) * (180 / Math.PI));
  const caps = [
    { l: L.capBattery, x: 155 }, { l: L.capDriver, x: 385 },
    { l: L.capMotor, x: 575 }, { l: L.capWheel, x: 820 },
  ];
  const enter = (i: number) => ({ delay: 0.1 + i * 0.22, ...EASE });
  /* three current pulses, staggered along the chain (4p(1-p) fades ends) */
  const dots = [0, 1, 2].map((i) => {
    const p = (t * 1.4 + i / 3) % 1;
    return { x: q2(240 + p * 504), op: q2(4 * p * (1 - p)) };
  });
  const join = (x0: number, x1: number) => (
    <g>
      <line x1={x0} y1={270} x2={q2(x1 - 8)} y2={270} stroke={INK3} strokeWidth={2} />
      {arrowHead(x1, 270, 0, INK3)}
    </g>
  );
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        {/* the two zones: electric | mechanical */}
        <line x1={60} y1={165} x2={440} y2={165} stroke={INK3} strokeWidth={1.4} strokeDasharray="6 6" opacity={0.7} />
        <line x1={530} y1={165} x2={900} y2={165} stroke={INK3} strokeWidth={1.4} strokeDasharray="6 6" opacity={0.7} />
        <line x1={485} y1={157} x2={485} y2={173} stroke={INK3} strokeWidth={1.4} opacity={0.7} />
        <Lbl x={250} y={120} size={MFONT} weight={700} fill="var(--ink-2)">{L.zoneElec}</Lbl>
        <Lbl x={715} y={120} size={MFONT} weight={700} fill="var(--ink-2)">{L.zoneMech}</Lbl>
        <motion.g initial={INTRO} animate={VISIBLE} transition={enter(0)}>
          <rect x={80} y={215} width={150} height={110} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.4} />
          <rect x={100} y={240} width={16} height={34} rx={3} fill={AMBER} opacity={0.55} />
          <rect x={124} y={234} width={16} height={40} rx={3} fill={AMBER} opacity={0.8} />
          <rect x={148} y={228} width={16} height={46} rx={3} fill={AMBER} />
          <rect x={196} y={244} width={12} height={26} rx={2} fill={AMBER} opacity={0.9} />
        </motion.g>
        <motion.g initial={INTRO} animate={VISIBLE} transition={enter(1)}>
          <rect x={310} y={215} width={150} height={110} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
          <polyline
            points="330,290 330,248 352,248 352,290 376,290 376,248 400,248 400,290 424,290 424,248 446,248"
            fill="none" stroke={CYAN} strokeWidth={2} />
        </motion.g>
        <motion.g initial={INTRO} animate={VISIBLE} transition={enter(2)}>
          <circle cx={575} cy={270} r={62} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
          <rect x={551} y={256} width={48} height={28} rx={5} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
          {[-14, -5, 5, 14].map((dx) => (
            <line key={dx} x1={q2(575 + dx)} y1={261} x2={q2(575 + dx)} y2={279}
              stroke={CYAN} strokeWidth={1.5} opacity={0.7} />
          ))}
          <circle cx={575} cy={270} r={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
        </motion.g>
        <motion.g initial={INTRO} animate={VISIBLE} transition={enter(3)}>
          <SpinWheel cx={820} cy={270} r={62} deg={deg} />
        </motion.g>
        {join(234, 306)}
        {join(464, 509)}
        {join(641, 748)}
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={270} r={6} fill={AMBER} opacity={d.op} className="dw-glow-robotics" />))}
        {caps.map((c) => (
          <Lbl key={c.l} x={c.x} y={432} size={MFONT} weight={700} fill="var(--ink-2)">{c.l}</Lbl>))}
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s1Hint} />
        <MNote body={L.convertLine} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 2 · dc — duty drives wheel AND scope ---------- */

export function MStepDc({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const duty = dutyRamp(t); /* 0.25 → 1.0, the ONE shared ramp */
  const deg = q2(spinAngle(t, T[1]) * (180 / Math.PI));
  const trace = scopeSamples((tt) => pwmHigh(duty, tt), 6); /* 3 PWM periods */
  const readout = fillTpl(L.dcReadout, { d: fmtNum(duty * 100, L.lang), w: fmtNum(omegaAt(t), L.lang) });
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MCutDc deg={deg} nMark={L.nMark} sMark={L.sMark} />
        {/* the rotor's angle IS the wheel's angle — one number, two bodies */}
        <SpinWheel cx={720} cy={270} r={85} deg={deg} />
        <MCutLabelM x={175} y={100} color={VIOLET} label={L.dcStatorLabel} tx={135} ty={230} />
        <MCutLabelM x={210} y={495} color={CYAN} label={L.dcRotorLabel} tx={210} ty={318} />
        <MCutLabelM x={475} y={100} color="var(--ink-2)" label={L.dcBrushLabel} tx={218} ty={200} />
        <MCutLabelM x={470} y={380} color="var(--ink-2)" label={L.dcShaftLabel} tx={216} ty={292} />
        <MScopeM samples={trace} color={CYAN} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s2Hint} />
        <MRow label={L.nameDc} value={readout} color={ACC} />
        <MSwatch color={CYAN} label={L.scopePwmTitle} />
        <MNote title={L.dcSyncTitle} body={L.dcSyncBody} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 3 · servo — pulse width commands the angle ---------- */

export function MStepServo({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* sweep 500 → 2500 µs, then HOLD — the servo's whole personality */
  const f = smooth(clamp01((t - 0.08) / 0.6));
  const us = Math.round(500 + 2000 * f);
  const ang = pulseToAngleDeg(us);
  const trace = scopeSamples((tt) => servoHigh(us, tt), 2 * SERVO_FRAME_MS);
  const readout = fillTpl(L.servoReadout, { u: fmtCount(us, L.lang), a: fmtNum(ang, L.lang) });
  const bandW = (MSCOPE.w - 2 * MSCOPE.pad) * (us / 1000) / (2 * SERVO_FRAME_MS);
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MCutServo wiperDeg={ang} />
        <ServoArm cx={720} cy={260} r={95} deg={ang} />
        <MCutLabelM x={200} y={110} color={CYAN} label={L.servoMotorLabel} tx={150} ty={215} />
        <MCutLabelM x={220} y={470} color={VIOLET} label={L.servoGearsLabel} tx={197} ty={302} />
        {/* x 505 (was 480): the EN "potentiometer" (≈ 290 u) crossed the motor box's right edge at 390 */}
        <MCutLabelM x={505} y={175} color={VIOLET} label={L.servoPotLabel} tx={112} ty={330} />
        <MCutLabelM x={490} y={395} color="var(--ink-2)" label={L.servoShaftLabel} tx={392} ty={280} />
        {/* the CURRENT width, marked on the trace (µs → px, honest scale) */}
        <MScopeM samples={trace} color={VIOLET} bandW={q2(bandW)} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s3Hint} />
        <MRow label={L.nameServo} value={readout} color={VIOLET} />
        <MSwatch color={VIOLET} label={L.scopeServoTitle} />
        <MNote title={L.servoSyncTitle} body={L.servoSyncBody} color={VIOLET} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4 · stepper — counted pulses, discrete jumps ---------- */

export function MStepStepper({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the honest counter: whole pulses only — the pointer JUMPS */
  const count = Math.min(N_PULSES, Math.floor(t * N_PULSES));
  const ang = stepsToAngleDeg(count);
  const frac = q2(t * N_PULSES - count); /* inside the current interval */
  const trace = scopeSamples((tt) => stepperHigh(0, PULSE_MS, tt), N_PULSES * PULSE_MS, 480);
  const countChip = fillTpl(L.stepperCount, { n: fmtCount(count, L.lang), a: fmtNum(ang, L.lang) });
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <MCutStepper deg={ang} nMark={L.nMark} sMark={L.sMark} />
        {/* the main dial (discrete jumps) + the honest magnifier */}
        <StepperDial cx={700} cy={250} r={110} deg={ang} spanDeg={q2(N_PULSES * STEP_DEG)} pulses={N_PULSES} />
        <MagStep cx={880} cy={250} r={44} frac={frac} fullDeg={q2(STEP_DEG * MAG)} />
        <MCutLabelM x={210} y={105} color={GREEN} label={L.stepperStatorLabel} tx={154} ty={207} />
        <MCutLabelM x={480} y={125} color={VIOLET} label={L.stepperRotorLabel} tx={155} ty={232} />
        <MCutLabelM x={70} y={440} color="var(--ink-2)" label={L.stepperShaftLabel} tx={200} ty={310} />
        <MScopeM samples={trace} color={GREEN} cursor={t} />
        {/* every pulse lights as the clock passes it — the count, drawn */}
        {Array.from({ length: N_PULSES }, (_, k) => (
          <circle key={k} cx={q2(MSCOPE.x + MSCOPE.pad + ((MSCOPE.w - 2 * MSCOPE.pad) * k) / N_PULSES)} cy={515} r={3.2}
            fill={k < count ? GREEN : INK3} opacity={k < count ? 0.9 : 0.35} />
        ))}
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s4Hint} />
        <MRow label={L.nameStepper} value={countChip} color={GREEN} />
        <MSwatch color={GREEN} label={L.scopeStepperTitle} />
        <MSwatch color={GREEN} label={fillTpl(L.stepperMagLabel, { s: fmtNum(STEP_DEG, L.lang), m: fmtCount(MAG, L.lang) })} />
        <MNote title={L.stepperSyncTitle} body={L.stepperSyncBody} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 5 · choose — one robot, three families ---------- */

/* the kit UGV at 620 px/m: the 0.64 m ground span (0.4 m deck +
   2 × 0.12 m overhangs) lands x 283..681, centred on 480 */
const R5M = makeView({ x: 282, y: 430 }, 620);

export function MStepChoose({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the kit axles/radius, the lesson's ω: the ground scrolls at v = ω·r */
  const rad = wheelAngle(0.6, T[4] * t);
  const travel = rad * WHEEL_R;
  const wdeg = q2(rad * (180 / Math.PI));
  const off = q2((travel * R5M.pxPerM) % 26);
  const ticks: number[] = [];
  for (let k = 0; k <= 17; k++) {
    const x = q2(284 + k * 26 - off);
    if (x >= 284 && x <= 680) ticks.push(x);
  }
  const travelLbl = fillTpl(L.travelChip, { d: fmtLen(travel, L.lang) });
  /* the three job → motor pills, the comparison one-liners and the
     verdict are the PANEL's lanes; the DESKTOP leaders into the parts
     cannot cross a full-width chip column without crossing its text —
     so the families live colour-keyed in BOTH places since the 19:40
     follow-up: ON the stage as three MCutLabelM part labels (the same
     idiom the s2/s3/s4 cutaways use — 40 u corpus strings, leader into
     the free bands: servo → the camera wedge over the empty deck-left
     sky, stepper → the mast axis past the puck's lower edge, DC →
     ON the rear wheel disc (the 20:20 nit: the tip rides the wheel
     itself at (499, 438), 8 u below the wheel centre and clear of
     the ground line and its tick band) so the
     caption's claim («mixes all three») is visible on the robot
     itself, and IN the panel as the wrapped pills (same strings, same
     colours) */
  const jobs = [
    { label: L.jobDc, color: CYAN },
    { label: L.jobServo, color: AMBER },
    { label: L.jobStepper, color: GREEN },
  ];
  return (
    <motion.div initial={STAGE_INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        {/* the rolling treadmill: scrolling ground + spokes at the kit's axles */}
        {ticks.map((x) => (
          <line key={x} x1={x} y1={425} x2={x} y2={431} stroke={INK3} strokeWidth={1.8} opacity={0.8} />))}
        <MobileRobotSide view={R5M} />
        {/* spokes at the kit's axles — the kit's WheelSpokes aug (LAW §8 / ORDERS 02:20) */}
        <WheelSpokes view={R5M} cy={430} r={16} wdeg={wdeg} strokeWidth={2.4} />
        {/* the three actuator families, on the robot (the s5-labels law's subject) */}
        <MCutLabelM x={280} y={112} color={AMBER} label={L.jobServo} tx={352} ty={350} />
        <MCutLabelM x={655} y={190} color={GREEN} label={L.jobStepper} tx={462} ty={300} />
        <MCutLabelM x={705} y={500} color={CYAN} label={L.jobDc} tx={499} ty={438} />
      </MStage>
      <MPanel dockBeforePaint>
        <MCapHead title={L.title} />
        <MHint text={L.s5Hint} />
        <div className="flex flex-wrap gap-1.5">
          {jobs.map((j) => (
            <MPill key={j.label} label={j.label} color={j.color} />
          ))}
        </div>
        <div className="mt-1"><MPill label={travelLbl} color={ACC} /></div>
        <MNote title={L.legTitle} body={[L.legTorque, L.legSpeed, L.legPrecision]} color={ACC} />
        <div className="mt-2">
          <MPill label={L.verdict} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}
