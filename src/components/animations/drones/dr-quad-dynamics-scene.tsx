"use client";

/* ============================================================
   DR-QUAD-DYNAMICS — guided scene (960×540, VIEW: TOP)
   The module's signature interactive: throttle / roll / pitch /
   yaw mode buttons drive the four rotor throttle arcs and the
   airframe's response — the course's differential-thrust law,
   with the golden rule "الزيادة تساوي النقصان" made visible.
   Course physics (p2): adjacent motors counter-rotate,
   diagonals match; banking toward a side = that side's motors
   slow; pitch forward = front motors slow, rear speed up;
   yaw = one diagonal pair up, the other down by the same value.
   ============================================================ */

export { DR_QUAD_DYNAMICS_SCENE_LABELS } from "./dr-quad-dynamics-labels";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lbl, Note } from "../shared";
import {
  Sheet,
  QuadTop,
  ModeButton,
  Readout,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

type QuadMode = "throttle" | "roll" | "pitch" | "yaw";

/** [front-left, front-right, rear-right, rear-left] — nose points up */
type Speeds = [number, number, number, number];

const BASE: Speeds = [0.55, 0.55, 0.55, 0.55];
const MODE_SPEEDS: Record<QuadMode, Speeds> = {
  /* all motors up — altitude */
  throttle: [0.85, 0.85, 0.85, 0.85],
  /* bank right: right side slows, left lifts (course: pairs differ) */
  roll: [0.85, 0.35, 0.35, 0.85],
  /* forward: front slows, rear speeds up (course law) */
  pitch: [0.35, 0.35, 0.85, 0.85],
  /* CW yaw: the CCW diagonal (FL+RR) up, the CW diagonal down —
     equal increase, equal decrease (the golden rule) */
  yaw: [0.85, 0.35, 0.85, 0.35],
};

export function DrQuadDynamicsScene({ step, stepT, labels }: GuidedSceneProps) {
  const [mode, setMode] = useState<QuadMode>("throttle");

  const telemetry =
    step === 4
      ? [
          { label: labels.telRpm, value: rpmSummary(MODE_SPEEDS[mode]) },
          { label: labels.telAlt, value: mode === "throttle" ? labels.altRising : labels.altHold },
          { label: labels.telMode, value: labels[mode] },
        ]
      : [
          { label: labels.telRpm, value: rpmSummary(BASE) },
          { label: labels.telAlt, value: labels.altHold },
        ];

  return (
    <Sheet title={labels.title} dwg="DR-03 · QUAD DYNAMICS" view="TOP" telemetry={telemetry}>
      {step === 0 ? <StepNumbering labels={labels} /> : null}
      {step === 1 ? <StepBalance labels={labels} stepT={stepT} /> : null}
      {step === 2 ? <StepRoll labels={labels} stepT={stepT} /> : null}
      {step === 3 ? <StepPitch labels={labels} stepT={stepT} /> : null}
      {step === 4 ? <StepYawLab labels={labels} mode={mode} onMode={setMode} /> : null}
    </Sheet>
  );
}

function rpmSummary(s: Speeds): string {
  const k = s.map((v) => Math.round(4 + v * 4));
  const lo = Math.min(...k);
  const hi = Math.max(...k);
  return lo === hi ? `4×${lo}k` : `${lo}k–${hi}k`;
}

/* ---------- Step 1: four motors + the direction law ---------- */

function StepNumbering({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <QuadTop x={480} y={250} arm={92} motorSpeeds={BASE} labels color={DR_ACCENT} />
      {/* the law note */}
      <Note x={62} y={140} w={252} title={labels.lawTitle} lines={[labels.lawLine1, labels.lawLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={252} title={labels.diagTitle} lines={[labels.diagLine1, labels.diagLine2]} color="var(--net-amber)" />
      <Lbl x={480} y={428} size={14} fill="var(--ink-2)">
        {labels.numberingHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: balance = equal speeds ---------- */

function StepBalance({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const bob = Math.sin((stepT ?? 0) * Math.PI) * 6;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <motion.g animate={{ y: bob }} transition={{ duration: 1.2, repeat: 0 }}>
        <QuadTop x={480} y={250} arm={92} motorSpeeds={[0.55, 0.55, 0.55, 0.55]} labels color={DR_ACCENT} />
      </motion.g>
      {/* equal arcs callout */}
      <Lbl x={480} y={92} size={15} fill="var(--ink-2)">
        {labels.balanceHint}
      </Lbl>
      <Note x={62} y={170} w={250} title={labels.balanceTitle} lines={[labels.balanceLine1, labels.balanceLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: roll — one side up, other down ---------- */

function StepRoll({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  const slide = 26 + t * 90;
  /* S085: the response follows the command — speeds interpolate from the
     hover baseline toward the roll law as the command ramps (cause grows
     before effect), so the arrow/tilt stay monotonic with the difference */
  const k = Math.max(0, Math.min(1, t));
  const speeds: Speeds = [0.55 + k * 0.3, 0.55 - k * 0.2, 0.55 - k * 0.2, 0.55 + k * 0.3];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <QuadTop x={480 + slide} y={258} arm={86} motorSpeeds={speeds} labels color={DR_ACCENT} tilt={{ x: 14 * k, y: 0 }} />
      {/* motion arrow pointing right — length encodes the speed difference */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, ...DR_EASE }}>
        <path d={`M 300 258 L ${350 + 40 * k} 258`} stroke="var(--net-amber)" strokeWidth={3.5} strokeLinecap="round" className="roll-arrow-shaft" />
        <path d={`M ${350 + 40 * k} 258 l -11 -7 v 14 Z`} fill="var(--net-amber)" />
        <Lbl x={325} y={236} size={13} weight={700} fill="var(--net-amber)">
          {labels.rollDir}
        </Lbl>
      </motion.g>
      <Note x={62} y={140} w={250} title={labels.rollTitle} lines={[labels.rollLine1, labels.rollLine2]} color={DR_ACCENT} />
      <Lbl x={770} y={330} size={13} fill="var(--ink-2)">
        {labels.rightSideNote}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: pitch — front slows, rear speeds up ---------- */

function StepPitch({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  const slide = 26 + t * 90;
  /* S085: same command→response ramp as the roll step, pitch law */
  const k = Math.max(0, Math.min(1, t));
  const speeds: Speeds = [0.55 - k * 0.2, 0.55 - k * 0.2, 0.55 + k * 0.3, 0.55 + k * 0.3];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <QuadTop x={480} y={262 + slide} arm={86} motorSpeeds={speeds} labels color={DR_ACCENT} tilt={{ y: 14 * k }} />
      {/* motion arrow pointing forward (up) — length encodes the difference */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, ...DR_EASE }}>
        <path d={`M 480 448 L 480 ${398 - 40 * k}`} stroke="var(--net-amber)" strokeWidth={3.5} strokeLinecap="round" className="pitch-arrow-shaft" />
        <path d={`M 480 ${398 - 40 * k} l -7 11 h 14 Z`} fill="var(--net-amber)" />
        <Lbl x={620} y={420} size={13} weight={700} fill="var(--net-amber)">
          {labels.pitchDir}
        </Lbl>
      </motion.g>
      <Note x={62} y={140} w={250} title={labels.pitchTitle} lines={[labels.pitchLine1, labels.pitchLine2]} color={DR_ACCENT} />
      <Lbl x={770} y={200} size={13} fill="var(--ink-2)" anchor="middle">
        {labels.frontNote}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: yaw + the golden rule — interactive lab ---------- */

function StepYawLab({
  labels,
  mode,
  onMode,
}: {
  labels: Record<string, string>;
  mode: QuadMode;
  onMode: (m: QuadMode) => void;
}) {
  const speeds = MODE_SPEEDS[mode];
  /* response geometry per mode */
  const tilt =
    mode === "roll" ? { x: 16, y: 0 } : mode === "pitch" ? { x: 0, y: 16 } : mode === "yaw" ? { x: 0, y: 0 } : { x: 0, y: -10 };
  const modeIdx: Record<QuadMode, number> = { throttle: 0, roll: 1, pitch: 2, yaw: 3 };
  const btnW = 128;
  const gap = 14;
  const startX = 480 - (4 * btnW + 3 * gap) / 2;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <QuadTop x={480} y={232} arm={72} motorSpeeds={speeds} color={DR_ACCENT} tilt={tilt} />

      {/* per-mode response annotation */}
      {mode === "roll" ? (
        <g>
          <path d="M 322 232 L 372 232" stroke="var(--net-amber)" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 372 232 l -11 -7 v 14 Z" fill="var(--net-amber)" />
        </g>
      ) : null}
      {mode === "pitch" ? (
        <g>
          <path d="M 480 330 L 480 300" stroke="var(--net-amber)" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 480 300 l -7 11 h 14 Z" fill="var(--net-amber)" />
        </g>
      ) : null}
      {mode === "yaw" ? (
        <path d="M 560 150 a 70 70 0 0 1 34 62" fill="none" stroke="var(--net-amber)" strokeWidth={3} strokeLinecap="round" />
      ) : null}
      {mode === "throttle" ? (
        <g>
          <path d="M 480 156 L 480 126" stroke="var(--net-amber)" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 480 126 l -7 11 h 14 Z" fill="var(--net-amber)" />
        </g>
      ) : null}

      {/* golden-rule readout */}
      <Readout x={68} y={130} label={labels.ruleLabel} value={labels.ruleValue} color="var(--net-amber)" w={196} />
      <Note x={62} y={200} w={250} title={labels.yawTitle} lines={[labels.yawLine1, labels.yawLine2]} color={DR_ACCENT} />

      {/* mode buttons */}
      {(["throttle", "roll", "pitch", "yaw"] as QuadMode[]).map((m, i) => (
        <ModeButton
          key={m}
          x={startX + i * (btnW + gap)}
          y={452}
          w={btnW}
          label={labels[m]}
          active={mode === m}
          onSelect={() => onMode(m)}
          index={modeIdx[m]}
        />
      ))}
      <Lbl x={480} y={432} size={12.5} fill="var(--ink-3)">
        {labels.tryHint}
      </Lbl>
    </motion.g>
  );
}
