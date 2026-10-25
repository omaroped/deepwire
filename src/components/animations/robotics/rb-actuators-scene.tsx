"use client";

/* ============================================================
   Rb-actuators guided scene (960×540) — REBUILT per Director §5
   (D11). Three motor families as clean cutaway icons (stator ·
   rotor · shaft), each one DRIVING something visible, each input
   signal drawn as a scope trace SYNCED to the motion — every
   angle comes from src/lib/actuators/signals (CI-pinned laws),
   never an ad-hoc formula.

   1. convert — battery → driver → motor → wheel: four linked
      blocks, the current pulse rides the chain on stepT; the
      wheel turns by wheelAngle(duty 0.6) — the lesson's example
   2. dc — CutawayMotor + SpinWheel on spinAngle (the duty ramp
      0.25 → 1.0 integrated exactly); the PWM scope redraws at
      the LIVE duty; readout chip duty % → ω (dutyToOmega)
   3. servo — CutawayServo (the pot wiper mirrors the command) +
      ServoArm sweeping 0→180° through pulseToAngleDeg(500 +
      2000·f(stepT)), a visible hold at the end; the 20 ms pulse
      train with the current width highlighted; chip µs → °
   4. stepper — CutawayStepper + StepperDial jumping DISCRETELY:
      count = floor(stepT·20) pulses → stepsToAngleDeg(count);
      MagStep magnifies ONE 1.8° step ×40 (stated honestly); the
      counted pulses light under the scope's clock cursor
   5. choose — the kit MobileRobotSide rolling (wheels at
      wheelAngle(0.6), the ground scrolling at the surface speed
      v = ω·r), three job callouts, the comparison note, the
      travelled chip (kit fmtLen) and the verdict

   Determinism: render is a pure function of (step, stepT); q2
   via the kit/parts; zero text literals (the labels tree owns
   every string). Motion: framer INTRO per step entry, stepT-
   driven re-render for the movers. Step clock constants are the
   content durations (10/14/14/14/12 s).
   ============================================================ */

import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbActuatorsLabels } from "./rb-actuators-scene-labels";
import {
  pwmHigh, servoHigh, stepperHigh, wheelAngle, pulseToAngleDeg,
  stepsToAngleDeg, STEP_DEG, SERVO_FRAME_MS, scopeSamples,
} from "@/lib/actuators/signals";
import { MobileRobotSide, makeView, q2, fmtLen } from "./rb-kit";
import {
  ACC, CYAN, GREEN, AMBER, VIOLET, INK3,
  pol, fillTpl, fmtCount, fmtNum, clamp01, lerp, smooth, dutyRamp, omegaAt, spinAngle,
} from "./rb-actuators-scene-math";
import {
  Leader, arrowHead, ScopeTrace, SCOPE_PAD_X, CutawayMotor, SpinWheel,
} from "./rb-actuators-scene-parts";
import {
  CutawayServo, ServoArm, CutawayStepper, StepperDial, MagStep,
} from "./rb-actuators-scene-motors";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MStepConvert, MStepDc, MStepServo, MStepStepper, MStepChoose } from "./rb-actuators-scene-mobile";

/* the lesson's own numbers (content.yaml / signals laws): duty
   0.6 → ω 7.2 rad/s; one stepper pulse = 1.8°; the magnifier
   states its power honestly instead of faking the arc */
const T = [10, 14, 14, 14, 12]; /* step durations, s (content) */
const N_PULSES = 20; /* stepper pulses per window → a 36° sweep */
const PULSE_MS = 6; /* the counted train's pulse interval */
const MAG = 40; /* magnifier power: one step = 1.8° ×40 = 72° */
const WHEEL_R = 0.035; /* the kit UGV's wheel radius (m) — rb-kit truth */

const SVX = 430 + SCOPE_PAD_X; /* the scope box's inner left edge */
const SVW = 500 - 2 * SCOPE_PAD_X; /* its inner span */

export function RbActuatorsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbActuatorsLabels>) {
  const L = labels;
  /* 11-d (D11): at phone widths the desktop's 112 u cutaways halve and
     every label falls under the 12 px law. The mobile composition is
     authored AT the phone width (390×680 stacked — the rb-localization
     6-d / rb-planning 9-d pattern). The hook is SSR-safe: the first
     client render matches the server's desktop tree. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <Scene title={L.title} dwg="DWG RBT-05 · MOTORS" accentVar={ACC} w={390} h={680}>
        <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
        {step === 0 ? <MStepConvert labels={L} stepT={stepT} /> : null}
        {step === 1 ? <MStepDc labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepServo labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepStepper labels={L} stepT={stepT} /> : null}
        {step === 4 ? <MStepChoose labels={L} stepT={stepT} /> : null}
      </Scene>
    );
  }
  const hints = [L.s1Hint, L.s2Hint, L.s3Hint, L.s4Hint, L.s5Hint];
  return (
    <Scene title={L.title} dwg="DWG RBT-05 · MOTORS" accentVar={ACC}>
      <Lbl x={480} y={30} size={20} weight={700}>{L.title}</Lbl>
      <Lbl x={480} y={56} size={14} fill="var(--ink-2)">{hints[step] ?? L.s1Hint}</Lbl>
      {step === 0 ? <StepConvert labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepDc labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepServo labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepStepper labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepChoose labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1 · convert: battery → driver → motor → wheel ---------- */

function StepConvert({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the wheel wakes as the current arrives — the lesson's own example */
  const deg = q2(wheelAngle(0.6, T[0] * t) * (180 / Math.PI));
  /* three current dots ride the chain (4·p·(1-p) fades the ends) */
  const dots = [0, 1, 2].map((i) => {
    const p = (t * 1.6 + i / 3) % 1;
    return { x: q2(lerp(204, 730, p)), op: q2(4 * p * (1 - p)) };
  });
  const join = (x0: number, x1: number) => (
    <g>
      <line x1={x0} y1={250} x2={x1 - 7} y2={250} stroke={INK3} strokeWidth={1.8} />
      {arrowHead(x1, 250, 0, INK3)}
    </g>
  );
  const enter = (i: number) => ({ delay: 0.1 + i * 0.25, ...EASE });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the two zones: electric | mechanical */}
      <line x1={92} y1={158} x2={400} y2={158} stroke={INK3} strokeWidth={1.2} strokeDasharray="5 5" opacity={0.7} />
      <line x1={92} y1={151} x2={92} y2={165} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <line x1={400} y1={151} x2={400} y2={165} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <Lbl x={246} y={140} size={14} weight={700} fill="var(--ink-2)">{L.zoneElec}</Lbl>
      <line x1={516} y1={158} x2={848} y2={158} stroke={INK3} strokeWidth={1.2} strokeDasharray="5 5" opacity={0.7} />
      <line x1={516} y1={151} x2={516} y2={165} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <line x1={848} y1={151} x2={848} y2={165} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <Lbl x={682} y={140} size={14} weight={700} fill="var(--ink-2)">{L.zoneMech}</Lbl>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(0)}>
        <rect x={92} y={218} width={100} height={64} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
        <rect x={192} y={238} width={10} height={24} rx={2} fill={AMBER} />
        <rect x={108} y={236} width={10} height={28} rx={2} fill={AMBER} opacity={0.85} />
        <rect x={126} y={244} width={10} height={20} rx={2} fill={AMBER} opacity={0.55} />
        <Lbl x={142} y={330} size={14} fill="var(--ink-2)">{L.capBattery}</Lbl>
      </motion.g>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(1)}>
        <rect x={300} y={218} width={100} height={64} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <polyline
          points="314,264 314,240 330,240 330,264 348,264 348,240 366,240 366,264 384,264 384,240 386,240 386,264"
          fill="none" stroke={CYAN} strokeWidth={1.8}
        />
        <Lbl x={350} y={330} size={14} fill="var(--ink-2)">{L.capDriver}</Lbl>
      </motion.g>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(2)}>
        <circle cx={560} cy={250} r={44} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <rect x={540} y={238} width={40} height={24} rx={5} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} />
        {[-12, -4, 4, 12].map((dx) => (
          <line key={dx} x1={560 + dx} y1={242} x2={560 + dx} y2={258} stroke={CYAN} strokeWidth={1.3} opacity={0.7} />
        ))}
        <circle cx={560} cy={250} r={8} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
        <Lbl x={560} y={330} size={14} fill="var(--ink-2)">{L.capMotor}</Lbl>
      </motion.g>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(3)}>
        <SpinWheel cx={790} cy={250} r={54} deg={deg} />
        <Lbl x={790} y={368} size={14} fill="var(--ink-2)">{L.capWheel}</Lbl>
      </motion.g>
      {join(204, 296)}
      {join(404, 512)}
      {join(608, 732)}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={250} r={5} fill={AMBER} opacity={d.op} className="dw-glow-robotics" />
      ))}
      <Lbl x={480} y={486} size={14} weight={600} fill={ACC}>{L.convertLine}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2 · dc: the duty ramp drives wheel AND scope ---------- */

function StepDc({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const duty = dutyRamp(t); /* 0.25 → 1.0, the ONE shared ramp */
  const deg = q2(spinAngle(t, T[1]) * (180 / Math.PI));
  const trace = scopeSamples((tt) => pwmHigh(duty, tt), 6); /* 3 PWM periods */
  const readout = fillTpl(L.dcReadout, { d: fmtNum(duty * 100, L.lang), w: fmtNum(omegaAt(t), L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <CutawayMotor cx={235} cy={300} deg={deg} nMark={L.nMark} sMark={L.sMark} />
      <Leader x1={128} y1={222} x2={152} y2={268} />
      <Lbl x={100} y={210} size={14} weight={700} fill={VIOLET}>{L.dcStatorLabel}</Lbl>
      <Leader x1={130} y1={390} x2={228} y2={386} />
      <Lbl x={100} y={398} size={14} weight={700} fill="var(--ink-2)">{L.dcBrushLabel}</Lbl>
      <Leader x1={370} y1={216} x2={266} y2={288} />
      <Lbl x={398} y={208} size={14} weight={700} fill={CYAN}>{L.dcRotorLabel}</Lbl>
      <Leader x1={370} y1={390} x2={248} y2={308} />
      <Lbl x={398} y={398} size={14} weight={700} fill="var(--ink-2)">{L.dcShaftLabel}</Lbl>
      <Lbl x={235} y={452} size={15} weight={700} fill={ACC}>{L.nameDc}</Lbl>
      {/* the rotor's angle IS the wheel's angle — one number, two bodies */}
      <SpinWheel cx={655} cy={245} r={88} deg={deg} />
      <Chip x={655} y={402} label={readout} color={ACC} fontSize={14} glow />
      <ScopeTrace x={430} y={452} w={500} h={66} samples={trace} title={L.scopePwmTitle} color={CYAN} />
      <Note x={775} y={112} w={155} title={L.dcSyncTitle} lines={[L.dcSyncBody]} color={ACC} size={14} />
    </motion.g>
  );
}

/* ---------- Step 3 · servo: the pulse width commands the angle ---------- */

function StepServo({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* sweep 500 → 2500 µs, then HOLD — the servo's whole personality */
  const f = smooth(clamp01((t - 0.08) / 0.6));
  const us = Math.round(500 + 2000 * f);
  const ang = pulseToAngleDeg(us);
  const trace = scopeSamples((tt) => servoHigh(us, tt), 2 * SERVO_FRAME_MS);
  const readout = fillTpl(L.servoReadout, { u: fmtCount(us, L.lang), a: fmtNum(ang, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <CutawayServo cx={250} cy={310} wiperDeg={ang} />
      <Leader x1={128} y1={262} x2={172} y2={294} />
      <Lbl x={100} y={254} size={14} weight={700} fill={CYAN}>{L.servoMotorLabel}</Lbl>
      <Leader x1={128} y1={326} x2={199} y2={313} />
      <Lbl x={100} y={334} size={14} weight={700} fill={VIOLET}>{L.servoGearsLabel}</Lbl>
      <Leader x1={132} y1={398} x2={172} y2={366} />
      <Lbl x={110} y={408} size={14} weight={700} fill={VIOLET}>{L.servoPotLabel}</Lbl>
      <Leader x1={388} y1={356} x2={366} y2={313} />
      <Lbl x={415} y={364} size={14} weight={700} fill="var(--ink-2)">{L.servoShaftLabel}</Lbl>
      <Lbl x={250} y={452} size={15} weight={700} fill={ACC}>{L.nameServo}</Lbl>
      <ServoArm cx={655} cy={245} r={95} deg={ang} />
      <Chip x={655} y={402} label={readout} color={VIOLET} fontSize={14} glow />
      <ScopeTrace x={430} y={452} w={500} h={66} samples={trace} title={L.scopeServoTitle} color={VIOLET} />
      {/* the CURRENT width, marked on the trace (µs → px, honest scale) */}
      <rect x={SVX} y={458} width={q2((SVW * (us / 1000)) / (2 * SERVO_FRAME_MS))} height={54} rx={3} fill={AMBER} opacity={0.16} />
      <Note x={775} y={112} w={155} title={L.servoSyncTitle} lines={[L.servoSyncBody]} color={VIOLET} size={14} />
    </motion.g>
  );
}

/* ---------- Step 4 · stepper: counted pulses, discrete jumps ---------- */

function StepStepper({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the honest counter: whole pulses only — the pointer JUMPS */
  const count = Math.min(N_PULSES, Math.floor(t * N_PULSES));
  const ang = stepsToAngleDeg(count);
  const frac = q2(t * N_PULSES - count); /* inside the current interval */
  const trace = scopeSamples((tt) => stepperHigh(0, PULSE_MS, tt), N_PULSES * PULSE_MS, 480);
  const countChip = fillTpl(L.stepperCount, { n: fmtCount(count, L.lang), a: fmtNum(ang, L.lang) });
  const magLbl = fillTpl(L.stepperMagLabel, { s: fmtNum(STEP_DEG, L.lang), m: fmtCount(MAG, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <CutawayStepper cx={235} cy={330} deg={ang} nMark={L.nMark} sMark={L.sMark} />
      <Leader x1={128} y1={246} x2={186} y2={258} />
      <Lbl x={100} y={238} size={14} weight={700} fill={GREEN}>{L.stepperStatorLabel}</Lbl>
      <Leader x1={368} y1={246} x2={272} y2={296} />
      <Lbl x={398} y={238} size={14} weight={700} fill={VIOLET}>{L.stepperRotorLabel}</Lbl>
      <Leader x1={368} y1={412} x2={250} y2={340} />
      <Lbl x={398} y={420} size={14} weight={700} fill="var(--ink-2)">{L.stepperShaftLabel}</Lbl>
      <Lbl x={235} y={462} size={15} weight={700} fill={ACC}>{L.nameStepper}</Lbl>
      <StepperDial cx={620} cy={398} r={122} deg={ang} spanDeg={q2(N_PULSES * STEP_DEG)} pulses={N_PULSES} />
      <Chip x={620} y={285} label={countChip} color={GREEN} fontSize={14} glow />
      <MagStep cx={815} cy={310} r={55} frac={frac} fullDeg={q2(STEP_DEG * MAG)} />
      <Lbl x={815} y={386} size={14} weight={700} fill={GREEN}>{magLbl}</Lbl>
      <ScopeTrace x={430} y={452} w={500} h={66} samples={trace} title={L.scopeStepperTitle} color={GREEN} cursor={t} />
      {/* every pulse lights as the clock passes it — the count, drawn */}
      {Array.from({ length: N_PULSES }, (_, k) => (
        <circle key={k} cx={q2(SVX + (SVW * k) / N_PULSES)} cy={510} r={2.6}
          fill={k < count ? GREEN : INK3} opacity={k < count ? 0.9 : 0.35} />
      ))}
      <Note x={775} y={112} w={155} title={L.stepperSyncTitle} lines={[L.stepperSyncBody]} color={GREEN} size={14} />
    </motion.g>
  );
}

/* ---------- Step 5 · choose: one robot, three families ---------- */

const R5 = makeView({ x: 330, y: 430 }, 500); /* the UGV's kit view */

function StepChoose({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the kit axles/radius, the lesson's ω: the ground scrolls at v = ω·r
     while the wheels spin at wheelAngle — a consistent rolling treadmill */
  const rad = wheelAngle(0.6, T[4] * t);
  const travel = rad * WHEEL_R;
  const wdeg = q2(rad * (180 / Math.PI));
  const off = q2((travel * R5.pxPerM) % 26);
  const ticks: number[] = [];
  for (let k = 0; k <= 13; k++) {
    const x = q2(272 + k * 26 - off);
    if (x >= 272 && x <= 588) ticks.push(x);
  }
  const travelLbl = fillTpl(L.travelChip, { d: fmtLen(travel, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {ticks.map((x) => (
        <line key={x} x1={x} y1={434} x2={x} y2={440} stroke={INK3} strokeWidth={1.6} opacity={0.8} />
      ))}
      <MobileRobotSide view={R5} />
      {/* spokes inside the kit's 0.035 m wheels, at the kit's axles */}
      {[0.05, 0.14, 0.26, 0.35].map((m) => {
        const cx = q2(R5.origin.x + m * R5.pxPerM);
        return (
          <g key={m} transform={`rotate(${q2(-wdeg)} ${cx} 430)`}>
            {[0, 90, 180, 270].map((a) => {
              const [sx, sy] = pol(cx, 430, 13, a);
              return <line key={a} x1={cx} y1={430} x2={sx} y2={sy} stroke="var(--card)" strokeWidth={2.2} opacity={0.9} />;
            })}
          </g>
        );
      })}
      <Chip x={215} y={470} label={L.jobDc} color={CYAN} fontSize={14} />
      <Leader x1={230} y1={456} x2={352} y2={444} />
      <Chip x={170} y={300} label={L.jobServo} color={AMBER} fontSize={14} />
      <Leader x1={248} y1={306} x2={392} y2={358} />
      <Chip x={665} y={300} label={L.jobStepper} color={GREEN} fontSize={14} />
      <Leader x1={560} y1={304} x2={488} y2={291} />
      <Note x={775} y={112} w={165} title={L.legTitle} lines={[L.legTorque, L.legSpeed, L.legPrecision]} color={ACC} size={14} />
      <Chip x={480} y={480} label={travelLbl} color={ACC} fontSize={14} glow />
      <Chip x={480} y={516} label={L.verdict} color={ACC} fontSize={14} />
    </motion.g>
  );
}
