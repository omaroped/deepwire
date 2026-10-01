"use client";

/* ============================================================
   DR-ESC-PWM — guided scene (960×540, VIEW: SYSTEM)
   The ESC between battery and motor: two wires in, three phases
   out, one signal line from the flight controller; PWM — the
   pulse whose width sets the motor's speed. Step 5 is a live
   duty-cycle slider wired to the trace, the rotor spin rate,
   and the RPM readout.
   ============================================================ */

export { DR_ESC_PWM_SCENE_LABELS } from "./dr-esc-pwm-labels";

import React, { useState } from "react";
import { seriesVoltageLabel, MOTOR_KV, SERIES_VOLTAGES, rpmNoLoad, escBandA, ESC_MOTOR_REF_A } from "@/lib/course-constants";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  PwmTrace,
  MotorGlyph,
  BatteryGlyph,
  SliderRail,
  Readout,
  Rotor,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrEscPwmScene({ step, labels }: GuidedSceneProps) {
  const [duty, setDuty] = useState(0.5);
  /* D-013 fixed: the RPM ceiling is the course law — no-load KV × V on the
     3S reference battery (520 × 11.1 = 5772), never an invented number */
  const rpmNoLoadMax = rpmNoLoad(MOTOR_KV, SERIES_VOLTAGES[3]);
  const rpm = Math.round(duty * rpmNoLoadMax);

  return (
    <Sheet
      title={labels.title}
      dwg="DR-07 · ESC + PWM"
      view="SYSTEM"
      telemetry={[
        { label: labels.telDuty, value: step === 4 ? `${Math.round(duty * 100)}%` : "50%" },
        { label: labels.telRpm, value: step === 4 ? `${rpm}` : `${Math.round(0.5 * rpmNoLoadMax)}` },
      ]}
    >
      {step === 0 ? <StepWires labels={labels} /> : null}
      {step === 1 ? <StepRole labels={labels} /> : null}
      {step === 2 ? <StepPulse labels={labels} /> : null}
      {step === 3 ? <StepSpeed labels={labels} /> : null}
      {step === 4 ? <StepLab labels={labels} duty={duty} onDuty={setDuty} rpm={rpm} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: where the ESC sits ---------- */

function StepWires({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* battery on the right */}
      <BatteryGlyph x={816} y={250} cells={3} level={0.85} label={`${seriesVoltageLabel(3)}V · 3S`} />
      {/* ESC in the middle */}
      <rect x={396} y={222} width={168} height={56} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
      <Lbl x={480} y={242} size={15} weight={700} fill="var(--mod-drones-text)">
        ESC
      </Lbl>
      <Lbl x={480} y={262} size={11} fill="var(--ink-3)">
        {labels.escSub}
      </Lbl>
      {/* motor on the left */}
      <MotorGlyph x={190} y={250} label="BLDC" />
      {/* two battery wires */}
      <Wire d="M 648 240 C 600 236 570 238 566 240" color="var(--danger)" width={3} flow flowSpeed={4} />
      <Wire d="M 648 262 C 600 266 570 264 566 262" color="var(--ink-2)" width={3} />
      {/* three phase wires */}
      <Wire d="M 396 232 C 330 226 280 228 232 232" color="var(--net-amber)" width={2.6} flow flowSpeed={3} glowClass="dw-glow-amber" />
      <Wire d="M 396 250 C 330 250 280 250 232 250" color="var(--net-amber)" width={2.6} />
      <Wire d="M 396 268 C 330 274 280 272 232 268" color="var(--net-amber)" width={2.6} />
      {/* signal wire from FC above */}
      <rect x={444} y={96} width={72} height={34} rx={8} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} />
      <Lbl x={480} y={113} size={13} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <Wire d="M 480 130 L 480 222" color="var(--net-violet)" width={2} dash="4 4" />
      <Chip x={560} y={160} label={labels.signal} color="var(--net-violet)" fontSize={12} h={26} />
      <Lbl x={330} y={212} size={12} fill="var(--ink-3)">
        {labels.twoIn}
      </Lbl>
      <Lbl x={314} y={296} size={12} fill="var(--net-amber)">
        {labels.threeOut}
      </Lbl>
      <Note x={646} y={140} w={250} title={labels.wiresTitle} lines={[labels.wiresLine1, labels.wiresLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 2: the power gate ---------- */

function StepRole({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* big ESC body */}
      <rect x={330} y={200} width={300} height={100} rx={16} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.4} className="dw-elev" />
      {/* pulsing energy core — P03-B2: was SMIL r 20;30;20 + opacity
          0.9;0.4;0.9 dur=2.6s; both keyframe tracks ride one framer loop
          at the same period (base r kept for SSR) */}
      <motion.circle
        cx={480}
        cy={250}
        r={26}
        fill="none"
        stroke="var(--net-amber)"
        strokeWidth={2}
        animate={{ r: [20, 30, 20], opacity: [0.9, 0.4, 0.9] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }}
      />
      <Lbl x={480} y={222} size={17} weight={700} fill="var(--mod-drones-text)">
        ESC
      </Lbl>
      {/* energy in from battery */}
      <FlowDot path="M 828 250 C 740 250 650 250 630 250" dur={2.4} index={0} count={3} color="var(--danger)" r={3.4} trail />
      <FlowDot path="M 828 250 C 740 250 650 250 630 250" dur={2.4} index={1} count={3} color="var(--danger)" r={3.4} trail />
      <FlowDot path="M 828 250 C 740 250 650 250 630 250" dur={2.4} index={2} count={3} color="var(--danger)" r={3.4} trail />
      {/* energy out to motor */}
      <FlowDot path="M 330 250 C 260 250 190 250 150 250" dur={1.8} index={0} count={4} color="var(--net-amber)" r={3} trail />
      <FlowDot path="M 330 250 C 260 250 190 250 150 250" dur={1.8} index={1} count={4} color="var(--net-amber)" r={3} trail />
      <FlowDot path="M 330 250 C 260 250 190 250 150 250" dur={1.8} index={2} count={4} color="var(--net-amber)" r={3} trail />
      <FlowDot path="M 330 250 C 260 250 190 250 150 250" dur={1.8} index={3} count={4} color="var(--net-amber)" r={3} trail />
      <BatteryGlyph x={852} y={250} cells={3} level={0.7} />
      <MotorGlyph x={110} y={250} spinning />
      {/* S089/D-013: the ESC sizing law, computed from course-constants (70 A motor → 80–100 A band) */}
      <Lbl x={480} y={326} size={13} weight={700} fill="var(--net-amber)" className="esc-band-readout">
        {`${escBandA(ESC_MOTOR_REF_A)[0]}–${escBandA(ESC_MOTOR_REF_A)[1]} A`}
      </Lbl>
      <Lbl x={824} y={316} size={12} fill="var(--ink-3)">
        {labels.energyIn}
      </Lbl>
      <Lbl x={110} y={316} size={12} fill="var(--ink-3)">
        {labels.energyOut}
      </Lbl>
      <Note x={62} y={140} w={250} title={labels.roleTitle} lines={[labels.roleLine1, labels.roleLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: the pulse train ---------- */

function StepPulse({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PwmTrace x={300} y={330} w={400} h={64} cycles={5} duty={0.5} />
      {/* annotations: TON and period */}
      <path d="M 380 246 L 380 268" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      <path d="M 460 246 L 460 268" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      <Lbl x={420} y={240} size={13} weight={700} fill="var(--net-amber)">
        {labels.tOn}
      </Lbl>
      <path d="M 300 376 L 300 398" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      <path d="M 380 376 L 380 398" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      <Lbl x={340} y={408} size={13} fill="var(--ink-2)">
        {labels.period}
      </Lbl>
      <Lbl x={480} y={180} size={15} fill="var(--ink-2)">
        {labels.pulseHint}
      </Lbl>
      <Note x={62} y={140} w={250} title={labels.pwmTitle} lines={[labels.pwmLine1, labels.pwmLine2]} color="var(--net-amber)" />
      <Chip x={480} y={460} label={labels.pwmChip} color="var(--net-amber)" fontSize={13} h={30} />
    </motion.g>
  );
}

/* ---------- Step 4: from pulse width to rotation speed ---------- */

function StepSpeed({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* two traces: narrow → slow, wide → fast */}
      <PwmTrace x={120} y={330} w={330} h={56} cycles={4} duty={0.25} traceClass="pwm-trace-narrow" />
      <Lbl x={285} y={404} size={13} fill="var(--ink-2)">
        {labels.narrow}
      </Lbl>
      <Rotor x={120} y={200} r={30} dir={1} dur={4.4} />
      <Lbl x={120} y={258} size={13} weight={700} fill="var(--mod-drones-text)">
        {labels.slow}
      </Lbl>
      <PwmTrace x={560} y={330} w={330} h={56} cycles={4} duty={0.75} traceClass="pwm-trace-wide" />
      <Lbl x={725} y={404} size={13} fill="var(--ink-2)">
        {labels.wide}
      </Lbl>
      <Rotor x={840} y={200} r={30} dir={1} dur={1.2} />
      <Lbl x={840} y={258} size={13} weight={700} fill="var(--mod-drones-text)">
        {labels.fast}
      </Lbl>
      <Lbl x={480} y={460} size={14} fill="var(--ink-2)">
        {labels.speedHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: the duty sandbox ---------- */

function StepLab({
  labels,
  duty,
  onDuty,
  rpm,
}: {
  labels: Record<string, string>;
  duty: number;
  onDuty: (v: number) => void;
  rpm: number;
}) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PwmTrace x={300} y={340} w={380} h={60} cycles={4} duty={duty} activeDuty={0.5} />
      <Rotor x={200} y={210} r={34} dir={1} dur={0.4 + (1 - duty) * 2.4} glow={duty > 0.7} />
      <MotorGlyph x={200} y={330} scale={0.72} spinning />
      <Readout x={646} y={150} label={labels.telDuty} value={`${Math.round(duty * 100)}%`} color="var(--net-amber)" w={150} />
      <Readout x={646} y={208} label={labels.telRpm} value={`${rpm}`} color={DR_ACCENT} w={150} />
      <Readout x={646} y={266} label={labels.throttleLabel} value={`${Math.round(duty * 100)}%`} color="var(--net-green)" w={150} />
      {/* the slider */}
      <SliderRail
        x={310}
        y={452}
        w={340}
        value={duty}
        min={0.1}
        max={0.9}
        step={0.05}
        onInput={onDuty}
        ariaLabel={labels.sliderAria}
      />
      <Lbl x={480} y={420} size={12.5} fill="var(--ink-3)">
        {labels.sliderHint}
      </Lbl>
    </motion.g>
  );
}
