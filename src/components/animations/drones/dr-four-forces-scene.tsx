"use client";

/* ============================================================
   DR-FOUR-FORCES — guided scene (960×540, VIEW: SIDE)
   The wing section in the airstream: pressure-difference lift
   (course p2: اختلاف الضغط بين وجهي الجناح), drag vs thrust,
   weight and payload, then the V-tail and its elevons
   (elevon down → the aircraft climbs) with the MQ-9 example.
   ============================================================ */

export { DR_FOUR_FORCES_SCENE_LABELS } from "./dr-four-forces-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  WingSection,
  ForceArrow,
  PlaneSide,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrFourForcesScene({ step, stepT, labels }: GuidedSceneProps) {
  return (
    <Sheet
      title={labels.title}
      dwg="DR-04 · FOUR FORCES"
      view="SIDE"
      horizon
      telemetry={[
        { label: labels.telAirspeed, value: step >= 2 ? "16 m/s" : "12 m/s" },
        { label: labels.telLift, value: step === 2 || step === 3 ? "2.0 kg" : step === 0 ? "0 kg" : "0.6 kg" },
      ]}
    >
      {step === 0 ? <StepAirflow labels={labels} /> : null}
      {step === 1 ? <StepPressure labels={labels} stepT={stepT} /> : null}
      {step === 2 ? <StepDragThrust labels={labels} stepT={stepT} /> : null}
      {step === 3 ? <StepWeight labels={labels} /> : null}
      {step === 4 ? <StepVTail labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the wing meets the air ---------- */

function StepAirflow({ labels }: { labels: Record<string, string> }) {
  const streamPaths = [
    "M 120 180 C 240 170 340 160 430 150",
    "M 120 240 C 250 236 350 228 440 216",
    "M 120 300 C 250 304 350 306 440 304",
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <WingSection x={480} y={240} w={240} chordLabel={labels.chord} />
      {streamPaths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.55} strokeDasharray="3 6" />
          <FlowDot path={d} dur={4 + i * 0.5} index={0} count={3} color="var(--net-cyan)" r={3} trail />
        </g>
      ))}
      <Lbl x={480} y={120} size={15} fill="var(--ink-2)">
        {labels.airHint}
      </Lbl>
      <Note x={680} y={140} w={238} title={labels.airTitle} lines={[labels.airLine1, labels.airLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 2: lift is born from the pressure split ---------- */

function StepPressure({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  const liftLen = 40 + t * 92;
  const upper = "M 100 150 C 260 128 380 122 470 132 C 420 118 300 112 190 128";
  const lower = "M 100 320 C 260 324 380 324 470 320";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <WingSection x={480} y={240} w={240} />
      {/* faster, spread streamlines above */}
      <FlowDot path={upper} dur={3} index={0} count={4} color="var(--net-cyan)" r={3} trail />
      <FlowDot path={upper} dur={3} index={1} count={4} color="var(--net-cyan)" r={3} trail />
      <FlowDot path={upper} dur={3} index={2} count={4} color="var(--net-cyan)" r={3} trail />
      <FlowDot path={upper} dur={3} index={3} count={4} color="var(--net-cyan)" r={3} trail />
      {/* slower streamlines below */}
      <FlowDot path={lower} dur={5.4} index={0} count={3} color="var(--ink-3)" r={2.6} />
      <FlowDot path={lower} dur={5.4} index={1} count={3} color="var(--ink-3)" r={2.6} />
      <FlowDot path={lower} dur={5.4} index={2} count={3} color="var(--ink-3)" r={2.6} />

      {/* pressure zones */}
      <Lbl x={480} y={148} size={13} weight={700} fill="var(--net-violet)">
        {labels.lowPressure}
      </Lbl>
      <Lbl x={480} y={318} size={13} weight={700} fill="var(--net-amber)">
        {labels.highPressure}
      </Lbl>

      {/* the lift vector grows with stepT */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, ...DR_EASE }}>
        <ForceArrow x={480} y={232} dx={0} dy={-liftLen} label={labels.lift} color={DR_ACCENT} width={4} shaftClass="lift-vector" />
      </motion.g>
      <Note x={62} y={140} w={250} title={labels.liftTitle} lines={[labels.liftLine1, labels.liftLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: drag vs thrust ---------- */

function StepDragThrust({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PlaneSide x={470} y={250} scale={1.15} elevon={0} />
      {/* thrust: forward arrow from the propeller */}
      <ForceArrow x={610} y={250} dx={110 + t * 26} dy={0} label={labels.thrust} color="var(--net-green)" width={4} shaftClass="thrust-vector" />
      {/* drag: backward resistance arrow */}
      <ForceArrow x={330} y={250} dx={-(90 + t * 22)} dy={0} label={labels.drag} color="var(--danger)" width={4} dashed shaftClass="drag-vector" />
      {/* speed note — lifted above the drag vector's label reach: the EN
          line row ran into the "Drag" label at t=1 (audit text-overlap) */}
      <Note x={62} y={108} w={250} title={labels.dragTitle} lines={[labels.dragLine1, labels.dragLine2]} color="var(--danger)" />
      <Lbl x={480} y={396} size={14} fill="var(--ink-2)">
        {labels.balanceCruise}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: weight and payload ---------- */

function StepWeight({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PlaneSide x={470} y={228} scale={1.15} elevon={0} />
      {/* weight vector */}
      <ForceArrow x={470} y={266} dx={0} dy={128} label={labels.weight} color="var(--danger)" width={4} shaftClass="weight-vector" />
      {/* lift balancing */}
      <ForceArrow x={470} y={240} dx={0} dy={-120} label={labels.lift} color={DR_ACCENT} width={4} shaftClass="lift-vector-balance" />
      {/* payload chips */}
      <Chip x={200} y={150} label={labels.payloadLight} color="var(--net-green)" fontSize={13} h={28} />
      <Chip x={200} y={200} label={labels.payloadHeavy} color="var(--danger)" fontSize={13} h={28} />
      <Wire d="M 200 164 C 240 190 260 200 330 216" color="var(--net-green)" width={1.4} dash="2 5" opacity={0.8} />
      <Wire d="M 200 214 C 250 230 300 240 370 246" color="var(--danger)" width={1.4} dash="2 5" opacity={0.8} />
      <Note x={680} y={140} w={238} title={labels.weightTitle} lines={[labels.weightLine1, labels.weightLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 5: V-tail + elevons ---------- */

function StepVTail({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PlaneSide x={430} y={250} scale={1.3} elevon={-0.8} />
      {/* airflow hitting the deflected elevon */}
      <path d="M 660 250 C 600 250 560 250 520 250" fill="none" stroke="var(--net-cyan)" strokeWidth={1.4} opacity={0.6} strokeDasharray="3 6" />
      <FlowDot path="M 660 250 C 600 250 560 250 520 250" dur={2.4} index={0} count={3} color="var(--net-cyan)" r={3} trail />
      <FlowDot path="M 660 250 C 600 250 560 250 520 250" dur={2.4} index={1} count={3} color="var(--net-cyan)" r={3} trail />
      {/* the reaction: nose up */}
      <ForceArrow x={430} y={222} dx={0} dy={-96} label={labels.climb} color="var(--net-green)" width={4} shaftClass="climb-vector" />
      {/* V-tail zoom chip */}
      <Chip x={756} y={150} label={labels.vtailChip} color={DR_ACCENT} fontSize={13} h={28} />
      <Chip x={790} y={200} label={labels.mq9Chip} color="var(--net-amber)" fontSize={12} h={26} />
      <Note x={62} y={140} w={250} title={labels.vtailTitle} lines={[labels.vtailLine1, labels.vtailLine2]} color={DR_ACCENT} />
      <Lbl x={430} y={400} size={14} fill="var(--ink-2)">
        {labels.elevonRule}
      </Lbl>
    </motion.g>
  );
}
