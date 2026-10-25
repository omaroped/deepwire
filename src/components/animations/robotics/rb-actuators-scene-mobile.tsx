"use client";

/* ============================================================
   Rb-actuators scene — MOBILE composition (11-d, D11). The
   960×540 cutaway triptych cannot shrink to a phone column (the
   112 u cutaways halve; every label falls under the 12 px law),
   so the §5 story is authored AT the phone width (viewBox
   390×680, rendered ≈ 1:1 — author sizes ARE rendered sizes,
   everything ≥ 12): the stacked-card grammar of the accepted
   rb-localization 6-d / rb-planning 9-d phone compositions —
   same signals module, same clocks, one lesson, two canvases.
   The three motor steps share ONE grammar: hint 54 · cutaway
   band cy 168 · scope 306..386 · panel 410..498 (name row +
   live chip) · sync note 512. Step 0 stacks the convert chain
   VERTICAL; step 4 mounts the kit MobileRobotSide at 360 px/m
   (the 0.64 m ground span centres on 195 with 80 px margins).
   One importer: rb-actuators-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lbl, Chip, Note } from "../shared";
import type { RbActuatorsLabels } from "./rb-actuators-scene-labels";
import { MobileRobotSide, makeView, fmtLen, q2 } from "./rb-kit";
import {
  pwmHigh, servoHigh, stepperHigh, wheelAngle, pulseToAngleDeg,
  stepsToAngleDeg, STEP_DEG, SERVO_FRAME_MS, scopeSamples,
} from "@/lib/actuators/signals";
import {
  ACC, CYAN, GREEN, AMBER, VIOLET, INK3,
  Leader, arrowHead, pol, ScopeTrace, SpinWheel, ServoArm, StepperDial, MagStep,
  fillTpl, fmtCount, fmtNum, clamp01, smooth, dutyRamp, omegaAt, spinAngle,
} from "./rb-actuators-scene-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- the shared clocks (mirrors of the desktop scene's
   module constants — the numbers MUST stay identical) ---------- */
const T = [10, 14, 14, 14, 12]; /* step durations, s (content.yaml) */
const N_PULSES = 20; /* stepper pulses per window → a 36° sweep */
const PULSE_MS = 6; /* the counted train's pulse interval */
const MAG = 40; /* magnifier power: one step = 1.8° ×40 = 72° */
const WHEEL_R = 0.035; /* the kit UGV's wheel radius (m) — rb-kit truth */
const MX = 195; /* the phone centreline */

/* ---------- the shared phone furniture ---------- */

function MHint({ text }: { text: string }) {
  return <Lbl x={MX} y={54} size={12.5} fill="var(--ink-2)">{text}</Lbl>;
}

function MLaneChip({ y, label, color, glow = false, fontSize = 13, h = 30, delay = 0.55 }: {
  y: number; label: string; color: string; glow?: boolean; fontSize?: number; h?: number; delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={MX} y={y} label={label} color={color} fontSize={fontSize} h={h} glow={glow} />
    </motion.g>
  );
}

/* the readout panel (410..498): the motor's name row pinned at
   the left edge (x 36 — the Lbl box lands there in BOTH
   languages), the live signal chip centred below it */
function MPanel({ name, nameColor, children }: { name: string; nameColor: string; children: ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={410} width={358} height={88} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={36} y={438} size={13} weight={700} anchor="start" fill={nameColor}>{name}</Lbl>
      {children}
    </motion.g>
  );
}

/* the stacked note card (exact-metric wrap, grows downward —
   512 + 2 rows stays clear of the DWG block at 642) */
function MSyncNote({ title, body, color, y = 512, delay = 0.7 }: {
  title?: string; body: string | string[]; color: string; y?: number; delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Note x={16} y={y} w={358} title={title} lines={Array.isArray(body) ? body : [body]} color={color} size={12.5} />
    </motion.g>
  );
}

/* the full-width signal scope (title lane ABOVE the box, y 296) */
function MScope({ samples, title, color, cursor }: {
  samples: ReadonlyArray<number>; title: string; color: string; cursor?: number;
}) {
  return <ScopeTrace x={15} y={306} w={360} h={80} samples={samples} title={title} color={color} cursor={cursor} />;
}

/* a cutaway callout: the label's LEFT edge pinned at x 188 (the
   Lbl anchor law keeps that box identical in AR and EN), the
   dashed leader reaches into the glyph at (tx, ty) */
function MCutLabel({ y, color, label, tx, ty }: {
  y: number; color: string; label: string; tx: number; ty: number;
}) {
  return (
    <g>
      <Leader x1={184} y1={y} x2={tx} y2={ty} />
      <Lbl x={188} y={y} size={12.5} weight={700} anchor="start" fill={color}>{label}</Lbl></g>
  );
}

/* ---------- compact cutaways — the desktop icons' anatomy
   (stator · rotor · shaft) at phone scale; the gears suggest
   teeth with dashed strokes; angles still come from the
   signals module, coordinates pass pol/q2 ---------- */
function MCutDc({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 112, cy = 168, r = 58, rb = q2(r * 0.84);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      {[180, 0].map((a) => {
        const [x0, y0] = pol(cx, cy, rb, a - 38);
        const [x1, y1] = pol(cx, cy, rb, a + 38);
        return <path key={a} d={`M ${x0} ${y0} A ${rb} ${rb} 0 0 0 ${x1} ${y1}`} fill="none" stroke={VIOLET} strokeWidth={10} opacity={0.4} strokeLinecap="round" />;
      })}
      <Lbl x={pol(cx, cy, rb, 180)[0]} y={pol(cx, cy, rb, 180)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{nMark}</Lbl>
      <Lbl x={pol(cx, cy, rb, 0)[0]} y={pol(cx, cy, rb, 0)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{sMark}</Lbl>
      <circle cx={cx} cy={cy} r={35} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <g transform={`rotate(18 ${cx} ${cy})`}>
          <rect x={cx - 20} y={cy - 13} width={40} height={26} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
          {[-15, -9, -3, 3, 9, 15].map((dx) => (
            <line key={dx} x1={q2(cx + dx)} y1={cy - 8} x2={q2(cx + dx)} y2={cy + 8} stroke={CYAN} strokeWidth={1.4} opacity={0.75} />
          ))}
        </g>
      </g>
      <rect x={cx - 8} y={cy - 49} width={16} height={8} rx={2} fill="var(--ink-2)" />
      <rect x={cx - 8} y={cy + 41} width={16} height={8} rx={2} fill="var(--ink-2)" />
      <line x1={cx} y1={cy - 49} x2={cx} y2={cy - r - 3} stroke={INK3} strokeWidth={1.4} />
      <line x1={cx} y1={cy + 49} x2={cx} y2={cy + r + 3} stroke={INK3} strokeWidth={1.4} />
      <circle cx={cx} cy={cy - r - 3} r={2.6} fill={AMBER} /><circle cx={cx} cy={cy + r + 3} r={2.6} fill={AMBER} />
      <circle cx={cx} cy={cy} r={8} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} stroke="var(--ink-3)" strokeWidth={1.2} />
      <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} stroke="var(--ink-3)" strokeWidth={1.2} />
    </g>
  );
}

function MCutServo({ wiperDeg }: { wiperDeg: number }) {
  const cx = 112, cy = 170, potX = 70, potY = 200;
  const wiper = pol(potX, potY, 11, wiperDeg);
  return (
    <g>
      <rect x={46} y={128} width={132} height={84} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <rect x={58} y={152} width={30} height={32} rx={4} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
      <line x1={63} y1={164} x2={83} y2={164} stroke={INK3} strokeWidth={1} opacity={0.7} />
      <line x1={63} y1={172} x2={83} y2={172} stroke={INK3} strokeWidth={1} opacity={0.7} />
      {[[88, cy, 5], [106, cy, 13], [130, cy, 7]].map(([gx, gy, gr], i) => (
        <g key={i}>
          <circle cx={gx} cy={gy} r={gr} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="2.4 2.4" />
          <circle cx={gx} cy={gy} r={2} fill={VIOLET} /></g>
      ))}
      <path d={`M ${potX + 11} ${potY} A 11 11 0 0 0 ${potX - 11} ${potY}`} fill="none" stroke={INK3} strokeWidth={1.4} />
      <line x1={potX} y1={potY} x2={wiper[0]} y2={wiper[1]} stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={potX} cy={potY} r={2.2} fill={VIOLET} />
      <line x1={137} y1={cy} x2={188} y2={cy} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

function MCutStepper({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 112, cy = 168;
  const toothArc = (base: number) => (
      <path
        d={`M ${pol(cx, cy, 44, base - 34)[0]} ${pol(cx, cy, 44, base - 34)[1]} A 44 44 0 0 0 ${pol(cx, cy, 44, base + 34)[0]} ${pol(cx, cy, 44, base + 34)[1]}`}
        fill="none" stroke={GREEN} strokeWidth={9} strokeDasharray="3 3" opacity={0.5} strokeLinecap="round" />
  );
  return (
    <g>
      <circle cx={cx} cy={cy} r={56} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      {toothArc(90)}
      {toothArc(270)}
      <circle cx={cx} cy={cy} r={30} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <path d={`M ${cx} ${q2(cy - 26)} A 26 26 0 0 0 ${cx} ${q2(cy + 26)}`} fill={VIOLET} opacity={0.4} />
        <path d={`M ${cx} ${q2(cy + 26)} A 26 26 0 0 0 ${cx} ${q2(cy - 26)}`} fill={CYAN} opacity={0.4} />
        <circle cx={cx} cy={cy} r={26} fill="none" stroke="var(--ink-2)" strokeWidth={1.4} />
        <Lbl x={pol(cx, cy, 15, 180)[0]} y={pol(cx, cy, 15, 180)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{nMark}</Lbl>
        <Lbl x={pol(cx, cy, 15, 0)[0]} y={pol(cx, cy, 15, 0)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{sMark}</Lbl>
      </g>
      <circle cx={cx} cy={cy} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <line x1={cx - 3.5} y1={cy} x2={cx + 3.5} y2={cy} stroke="var(--ink-3)" strokeWidth={1.1} />
      <line x1={cx} y1={cy - 3.5} x2={cx} y2={cy + 3.5} stroke="var(--ink-3)" strokeWidth={1.1} />
    </g>
  );
}

/* ---------- step 1 · convert — the chain, stacked VERTICAL ---------- */

export function MStepConvert({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the wheel wakes as the current arrives — the lesson's own example */
  const deg = q2(wheelAngle(0.6, T[0] * t) * (180 / Math.PI));
  const capY = [134, 222, 318, 420];
  const caps = [L.capBattery, L.capDriver, L.capMotor, L.capWheel];
  const enter = (i: number) => ({ delay: 0.1 + i * 0.22, ...EASE });
  /* three current pulses, staggered along the chain (4p(1-p) fades ends) */
  const dots = [175, 265, 361].map((y, i) => {
    const p = (t * 1.4 + i / 3) % 1;
    return { y, op: q2(4 * p * (1 - p)) };
  });
  const arrow = (y0: number, y1: number) => (
    <g><line x1={110} y1={y0} x2={110} y2={q2(y1 - 6)} stroke={INK3} strokeWidth={1.8} />{arrowHead(110, y1, -90, INK3)}</g>
  );
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s1Hint} />
      {caps.map((c, i) => (
        <Lbl key={c} x={182} y={capY[i]} size={13.5} anchor="start" fill="var(--ink-2)">{c}</Lbl>))}
      {/* the electric | mechanical divider (across the chain's mid-gap) */}
      <line x1={44} y1={270} x2={96} y2={270} stroke={INK3} strokeWidth={1.2} strokeDasharray="5 5" opacity={0.7} />
      <line x1={124} y1={270} x2={350} y2={270} stroke={INK3} strokeWidth={1.2} strokeDasharray="5 5" opacity={0.7} />
      <Lbl x={354} y={256} size={12.5} weight={700} anchor="end" fill="var(--ink-2)">{L.zoneElec}</Lbl>
      <Lbl x={354} y={286} size={12.5} weight={700} anchor="end" fill="var(--ink-2)">{L.zoneMech}</Lbl>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(0)}>
        <rect x={58} y={108} width={104} height={52} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <rect x={70} y={124} width={12} height={20} rx={2} fill={AMBER} opacity={0.55} />
        <rect x={86} y={120} width={12} height={24} rx={2} fill={AMBER} opacity={0.8} />
        <rect x={102} y={116} width={12} height={28} rx={2} fill={AMBER} />
        <rect x={138} y={126} width={8} height={16} rx={2} fill={AMBER} opacity={0.9} />
      </motion.g>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(1)}>
        <rect x={58} y={196} width={104} height={52} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <polyline
          points="72,236 72,208 84,208 84,236 100,236 100,208 116,208 116,236 132,236 132,208 144,208 144,236"
          fill="none" stroke={CYAN} strokeWidth={1.6} />
      </motion.g>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(2)}>
        <rect x={58} y={292} width={104} height={52} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <circle cx={110} cy={318} r={17} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} />
        <rect x={101} y={310} width={18} height={16} rx={3} fill="var(--card)" stroke={CYAN} strokeWidth={1.3} />
        {[-6, 0, 6].map((dx) => (
          <line key={dx} x1={q2(110 + dx)} y1={312} x2={q2(110 + dx)} y2={324} stroke={CYAN} strokeWidth={1.1} opacity={0.7} />
        ))}
      </motion.g>
      <motion.g initial={INTRO} animate={VISIBLE} transition={enter(3)}>
        <circle cx={110} cy={420} r={30} fill="none" stroke="var(--ink-2)" strokeWidth={6} opacity={0.92} />
        <g transform={`rotate(${q2(-deg)} 110 420)`}>
          <line x1={110} y1={420} x2={pol(110, 420, 24, 90)[0]} y2={pol(110, 420, 24, 90)[1]} stroke={CYAN} strokeWidth={3} strokeLinecap="round" />
          <circle cx={pol(110, 420, 24, 270)[0]} cy={pol(110, 420, 24, 270)[1]} r={2.6} fill={CYAN} />
        </g>
        <circle cx={110} cy={420} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      </motion.g>
      {arrow(164, 196)}
      {arrow(252, 288)}
      {arrow(348, 386)}
      {dots.map((d, i) => (
        <circle key={i} cx={110} cy={d.y} r={4.5} fill={AMBER} opacity={d.op} className="dw-glow-robotics" />))}
      <MSyncNote y={470} delay={0.8} color={ACC} body={L.convertLine} />
    </motion.g>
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
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s2Hint} />
      <MCutDc deg={deg} nMark={L.nMark} sMark={L.sMark} />
      <Lbl x={112} y={96} size={12.5} weight={700} fill={VIOLET}>{L.dcStatorLabel}</Lbl>
      <MCutLabel y={132} color={CYAN} label={L.dcRotorLabel} tx={146} ty={152} />
      <MCutLabel y={170} color={INK3} label={L.dcShaftLabel} tx={122} ty={168} />
      <MCutLabel y={208} color={INK3} label={L.dcBrushLabel} tx={118} ty={210} />
      {/* the rotor's angle IS the wheel's angle — one number, two bodies */}
      <SpinWheel cx={312} cy={170} r={42} deg={deg} />
      <MScope samples={trace} title={L.scopePwmTitle} color={CYAN} />
      <MPanel name={L.nameDc} nameColor={ACC}>
        <MLaneChip y={470} label={readout} color={ACC} glow delay={0.55} />
      </MPanel>
      <MSyncNote title={L.dcSyncTitle} body={L.dcSyncBody} color={ACC} />
    </motion.g>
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
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s3Hint} />
      <MCutServo wiperDeg={ang} />
      <MCutLabel y={126} color={CYAN} label={L.servoMotorLabel} tx={86} ty={152} />
      <MCutLabel y={156} color={VIOLET} label={L.servoGearsLabel} tx={118} ty={162} />
      <MCutLabel y={186} color={VIOLET} label={L.servoPotLabel} tx={79} ty={194} />
      <MCutLabel y={214} color={INK3} label={L.servoShaftLabel} tx={172} ty={172} />
      <ServoArm cx={312} cy={168} r={44} deg={ang} />
      <MScope samples={trace} title={L.scopeServoTitle} color={VIOLET} />
      {/* the CURRENT width, marked on the trace (µs → px, honest scale) */}
      <rect x={27} y={311} width={q2((336 * (us / 1000)) / (2 * SERVO_FRAME_MS))} height={70} rx={3} fill={AMBER} opacity={0.16} />
      <MPanel name={L.nameServo} nameColor={VIOLET}>
        <MLaneChip y={470} label={readout} color={VIOLET} glow delay={0.55} />
      </MPanel>
      <MSyncNote title={L.servoSyncTitle} body={L.servoSyncBody} color={VIOLET} />
    </motion.g>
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
  const magLbl = fillTpl(L.stepperMagLabel, { s: fmtNum(STEP_DEG, L.lang), m: fmtCount(MAG, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s4Hint} />
      <MCutStepper deg={ang} nMark={L.nMark} sMark={L.sMark} />
      <MCutLabel y={132} color={GREEN} label={L.stepperStatorLabel} tx={134} ty={128} />
      <MCutLabel y={170} color={VIOLET} label={L.stepperRotorLabel} tx={136} ty={168} />
      <MCutLabel y={208} color={INK3} label={L.stepperShaftLabel} tx={120} ty={172} />
      {/* the main dial (discrete jumps) + the honest magnifier */}
      <StepperDial cx={312} cy={148} r={40} deg={ang} spanDeg={q2(N_PULSES * STEP_DEG)} pulses={N_PULSES} />
      <MagStep cx={312} cy={220} r={32} frac={frac} fullDeg={q2(STEP_DEG * MAG)} />
      <Lbl x={306} y={266} size={12.5} weight={700} fill={GREEN}>{magLbl}</Lbl>
      <MScope samples={trace} title={L.scopeStepperTitle} color={GREEN} cursor={t} />
      {/* every pulse lights as the clock passes it — the count, drawn */}
      {Array.from({ length: N_PULSES }, (_, k) => (
        <circle key={k} cx={q2(27 + (336 * k) / N_PULSES)} cy={396} r={2.6}
          fill={k < count ? GREEN : INK3} opacity={k < count ? 0.9 : 0.35} />))}
      <MPanel name={L.nameStepper} nameColor={GREEN}>
        <MLaneChip y={470} label={countChip} color={GREEN} glow delay={0.55} />
      </MPanel>
      <MSyncNote title={L.stepperSyncTitle} body={L.stepperSyncBody} color={GREEN} />
    </motion.g>
  );
}

/* ---------- step 5 · choose — one robot, three families ---------- */

/* the kit UGV at 360 px/m: the 0.64 m ground span (0.4 m deck +
   2 × 0.12 m overhangs) centres on 195 with 80 px margins */
const R5 = makeView({ x: 123, y: 190 }, 360);

export function MStepChoose({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* the kit axles/radius, the lesson's ω: the ground scrolls at v = ω·r */
  const rad = wheelAngle(0.6, T[4] * t);
  const travel = rad * WHEEL_R;
  const wdeg = q2(rad * (180 / Math.PI));
  const off = q2((travel * R5.pxPerM) % 26);
  const ticks: number[] = [];
  for (let k = 0; k <= 9; k++) {
    const x = q2(84 + k * 26 - off);
    if (x >= 82 && x <= 310) ticks.push(x);
  }
  const travelLbl = fillTpl(L.travelChip, { d: fmtLen(travel, L.lang) });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.s5Hint} />
      {/* the rolling treadmill: scrolling ground + spokes at the kit's axles */}
      {ticks.map((x) => (
        <line key={x} x1={x} y1={196} x2={x} y2={202} stroke={INK3} strokeWidth={1.6} opacity={0.8} />))}
      <MobileRobotSide view={R5} />
      {[0.05, 0.14, 0.26, 0.35].map((m) => {
        const cx = q2(R5.origin.x + m * R5.pxPerM);
        return (
          <g key={m} transform={`rotate(${q2(-wdeg)} ${cx} 190)`}>
            {[0, 90, 180, 270].map((a) => {
              const [sx, sy] = pol(cx, 190, 9, a);
              return <line key={a} x1={cx} y1={190} x2={sx} y2={sy} stroke="var(--card)" strokeWidth={2} opacity={0.9} />;
            })}</g>
        );
      })}
      <MLaneChip y={222} label={travelLbl} color={ACC} glow h={28} delay={0.45} />
      {/* the three job → motor chips (the text names the part) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={16} y={252} width={358} height={142} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Chip x={MX} y={286} label={L.jobDc} color={CYAN} fontSize={12.5} h={28} />
        <Chip x={MX} y={324} label={L.jobServo} color={AMBER} fontSize={12.5} h={28} />
        <Chip x={MX} y={362} label={L.jobStepper} color={GREEN} fontSize={12.5} h={28} />
      </motion.g>
      {/* the comparison one-liners + the verdict */}
      <MSyncNote y={414} title={L.legTitle} body={[L.legTorque, L.legSpeed, L.legPrecision]} color={ACC} delay={0.6} />
      <MLaneChip y={566} label={L.verdict} color={ACC} h={28} delay={0.9} />
    </motion.g>
  );
}
