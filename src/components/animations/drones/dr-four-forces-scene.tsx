"use client";

/* ============================================================
   DR-FOUR-FORCES — guided scene (960×540, VIEW: SIDE)
   The wing section in the airstream: pressure-difference lift
   (course p2: اختلاف الضغط بين وجهي الجناح), drag vs thrust,
   weight and payload, then the V-tail and its elevons
   (elevon down → the aircraft climbs) with the MQ-9 example.

   Q4.7a — worst-first primitive re-composition (Q2 rank #1 of
   the camera-free eight): every text floor raised to 13.5
   (≥12.3 px effective under the k=2.6 phone camera cap, ≥13.4
   px at 1440), the wide AR hint/labels measured through
   Box/BoxText, the payload and V-tail chips positioned by
   Column (reading-order stack, measured widths), and each step
   frames a ≤340×200 active core for the spring camera
   (focus-rects.ts → docs/adr/0013-phone-strategy.md).
   ============================================================ */

export { DR_FOUR_FORCES_SCENE_LABELS } from "./dr-four-forces-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { Box, BoxText, Column, type StackItem } from "../layout";
import { useMeasuredWidths } from "../scene-text";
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
      ruler={false}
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
      {/* Q4.7a: the hint is measured text (Box + BoxText) — AR/EN
          wrap deterministically instead of a bare center Lbl */}
      <Box x={300} y={100} w={360}>
        {() => <BoxText text={labels.airHint} role="heading" align="center" />}
      </Box>
      <Note x={680} y={140} w={238} title={labels.airTitle} lines={[labels.airLine1, labels.airLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 2: lift is born from the pressure split ---------- */

function StepPressure({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  /* Q4.7a: composition lifted 12 px so the whole beat — arrow tip,
     both pressure labels, wing — fits the 198-px-tall camera core */
  const liftLen = 30 + t * 62;
  const upper = "M 100 138 C 260 116 380 110 470 120";
  const lower = "M 100 308 C 260 312 380 312 470 308";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <WingSection x={480} y={228} w={240} />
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
      <Lbl x={480} y={136} size={13.5} weight={700} fill="var(--net-violet)">
        {labels.lowPressure}
      </Lbl>
      <Lbl x={480} y={300} size={13.5} weight={700} fill="var(--net-amber)">
        {labels.highPressure}
      </Lbl>

      {/* the lift vector grows with stepT */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, ...DR_EASE }}>
        <ForceArrow x={480} y={220} dx={0} dy={-liftLen} label={labels.lift} color={DR_ACCENT} width={4} shaftClass="lift-vector" />
      </motion.g>
      <Note x={62} y={140} w={250} title={labels.liftTitle} lines={[labels.liftLine1, labels.liftLine2]} color={DR_ACCENT} size={13.5} />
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
      <Note x={62} y={108} w={250} title={labels.dragTitle} lines={[labels.dragLine1, labels.dragLine2]} color="var(--danger)" size={13.5} />
      {/* Q4.7a: raised to y=360 (from 396) so the equilibrium line
          joins the camera core instead of forcing a taller rect */}
      <Lbl x={480} y={360} size={14} fill="var(--ink-2)">
        {labels.balanceCruise}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: weight and payload ---------- */

function StepWeight({ labels }: { labels: Record<string, string> }) {
  /* Q4.7a: payload chips positioned by Column — measured widths,
     reading-order stack, gap law — instead of fixed y guesses. */
  const chipLabels = [labels.payloadLight, labels.payloadHeavy];
  const chipColors = ["var(--net-green)", "var(--danger)"];
  const [widths, measureEl] = useMeasuredWidths(chipLabels, 13.5, 500);
  const chipItems: StackItem[] = chipLabels.map((label, i) => ({
    key: `payload-${i}`,
    size: { w: Math.max(60, (widths[i] || 120) + 26), h: 30 },
    node: (r) => <Chip x={r.x + r.w / 2} y={r.y + r.h / 2} w={r.w} h={r.h} label={label} color={chipColors[i]} fontSize={13.5} />,
  }));
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PlaneSide x={470} y={228} scale={1.15} elevon={0} spinning={false} />
      {/* weight vector */}
      <ForceArrow x={470} y={264} dx={0} dy={72} label={labels.weight} color="var(--danger)" width={4} shaftClass="weight-vector" />
      {/* lift balancing */}
      <ForceArrow x={470} y={236} dx={0} dy={-72} label={labels.lift} color={DR_ACCENT} width={4} shaftClass="lift-vector-balance" />
      {/* payload chips — Column flush to the reading-start (right) edge
          at x≈290 so the wires meet the pills left of the plane */}
      {measureEl}
      <Column x={95} y={148} items={chipItems} gap={18} dir="rtl" />
      <Wire d="M 268 172 C 300 190 315 200 340 212" color="var(--net-green)" width={1.4} dash="2 5" opacity={0.8} />
      <Wire d="M 268 220 C 305 232 330 238 368 244" color="var(--danger)" width={1.4} dash="2 5" opacity={0.8} />
      <Note x={680} y={140} w={238} title={labels.weightTitle} lines={[labels.weightLine1, labels.weightLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: V-tail + elevons ---------- */

function StepVTail({ labels }: { labels: Record<string, string> }) {
  /* Q4.7a: the tail badges stack in a measured Column */
  const badgeLabels = [labels.vtailChip, labels.mq9Chip];
  const badgeColors = [DR_ACCENT, "var(--net-amber)"];
  const [badgeW, badgeMeasureEl] = useMeasuredWidths(badgeLabels, 13.5, 500);
  const badgeItems: StackItem[] = badgeLabels.map((label, i) => ({
    key: `vtail-badge-${i}`,
    size: { w: Math.max(56, (badgeW[i] || 90) + 26), h: i === 0 ? 30 : 28 },
    node: (r) => <Chip x={r.x + r.w / 2} y={r.y + r.h / 2} w={r.w} h={r.h} label={label} color={badgeColors[i]} fontSize={13.5} />,
  }));
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <PlaneSide x={430} y={235} scale={1.3} elevon={-0.8} spinning={false} />
      {/* airflow hitting the deflected elevon */}
      <path d="M 660 235 C 600 235 560 235 520 235" fill="none" stroke="var(--net-cyan)" strokeWidth={1.4} opacity={0.6} strokeDasharray="3 6" />
      <FlowDot path="M 660 235 C 600 235 560 235 520 235" dur={2.4} index={0} count={3} color="var(--net-cyan)" r={3} trail />
      <FlowDot path="M 660 235 C 600 235 560 235 520 235" dur={2.4} index={1} count={3} color="var(--net-cyan)" r={3} trail />
      {/* the reaction: nose up */}
      <ForceArrow x={430} y={208} dx={0} dy={-72} label={labels.climb} color="var(--net-green)" width={4} shaftClass="climb-vector" />
      {/* V-tail zoom badges — centered measured stack */}
      {badgeMeasureEl}
      <Column x={690} y={140} items={badgeItems} gap={14} dir="rtl" alignCross="center" />
      <Note x={62} y={140} w={250} title={labels.vtailTitle} lines={[labels.vtailLine1, labels.vtailLine2]} color={DR_ACCENT} size={13.5} />
      <Lbl x={430} y={388} size={14} fill="var(--ink-2)">
        {labels.elevonRule}
      </Lbl>
    </motion.g>
  );
}
