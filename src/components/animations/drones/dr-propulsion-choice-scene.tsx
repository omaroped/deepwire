"use client";

/* ============================================================
   DR-PROPULSION-CHOICE — guided scene (960×540, VIEW: SYSTEM)
   Engineering the propulsion stack: the weight budget (frame
   500g + battery ~1500g ≈ 2kg), the 2:1 rule (thrust 4kg,
   hover at half power), the KV-vs-prop balance (low KV + big
   prop = lift, high KV + small prop = speed), the propeller
   law (14/15/16" — thrust grows, amps grow), and the ESC
   margin (70A motor → 80–100A ESC) with the servo's PWM sweep
   (course p3).
   ============================================================ */

export { DR_PROPULSION_CHOICE_SCENE_LABELS } from "./dr-propulsion-choice-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip } from "../shared";
import {
  Sheet,
  Rotor,
  QuadTop,
  MotorGlyph,
  ServoGlyph,
  BatteryGlyph,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrPropulsionChoiceScene({ step, labels }: GuidedSceneProps) {
  const telemetry =
    step === 0
      ? [
          { label: labels.telWt, value: "≈2 kg" },
          { label: labels.telMot, value: "4" },
        ]
      : step === 1
        ? [
            { label: labels.telWt, value: "2 kg" },
            { label: labels.telThr, value: "4 kg" },
            { label: labels.telHov, value: "50%" },
          ]
        : step === 2
          ? [
              { label: labels.telKv, value: "500" },
              { label: labels.telPr, value: '14"' },
            ]
          : step === 3
            ? [
                { label: labels.telPr, value: '14–16"' },
                { label: labels.telAmp, value: "70 A" },
              ]
            : [
                { label: labels.telAmp, value: "70 A" },
                { label: labels.telEsc, value: "80–100" },
                { label: labels.telPwm, value: "90–180°" },
              ];

  return (
    <Sheet title={labels.title} dwg="DR-08 · PROPULSION" view="SYSTEM" telemetry={telemetry}>
      {step === 0 ? <StepBudget labels={labels} /> : null}
      {step === 1 ? <StepRule labels={labels} /> : null}
      {step === 2 ? <StepKv labels={labels} /> : null}
      {step === 3 ? <StepProps labels={labels} /> : null}
      {step === 4 ? <StepEscServo labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the weight budget — the great scale ---------- */

function StepBudget({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.budgetHint}
      </Lbl>
      {/* the scale beam and post */}
      <g>
        <line x1={480} y1={288} x2={480} y2={368} stroke="var(--ink-2)" strokeWidth={4} />
        <path d="M 440 376 L 520 376 L 500 392 L 460 392 Z" fill="var(--ink-3)" opacity={0.8} />
        <line x1={280} y1={258} x2={680} y2={258} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
        <circle cx={480} cy={258} r={7} fill="var(--ink-2)" />
        {/* pans */}
        {[
          { x: 280 },
          { x: 680 },
        ].map((pan, i) => (
          <g key={i}>
            <line x1={pan.x} y1={258} x2={pan.x - 34} y2={310} stroke="var(--ink-3)" strokeWidth={1.6} />
            <line x1={pan.x} y1={258} x2={pan.x + 34} y2={310} stroke="var(--ink-3)" strokeWidth={1.6} />
            <path d={`M ${pan.x - 44} 314 A 44 44 0 0 0 ${pan.x + 44} 314 Z`} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
          </g>
        ))}
        {/* frame block on the left pan */}
        <rect x={244} y={282} width={72} height={28} rx={5} fill={DR_ACCENT} opacity={0.3} stroke={DR_ACCENT} strokeWidth={1.8} />
        <Chip x={280} y={340} label={labels.blockFrame} color={DR_ACCENT} fontSize={12} h={26} w={110} />
        {/* battery block on the right pan — the estimate */}
        <rect x={644} y={272} width={72} height={38} rx={5} fill="var(--danger)" opacity={0.3} stroke="var(--danger)" strokeWidth={1.8} />
        <Chip x={680} y={340} label={labels.blockBatt} color="var(--danger)" fontSize={12} h={26} w={110} />
      </g>
      {/* the total readout under the scale */}
      <Lbl x={480} y={420} size={14} weight={700} fill="var(--mod-drones-text)">
        {`${labels.totalLabel}: ≈ 2 kg`}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.budgetTitle} lines={[labels.budgetLine1, labels.budgetLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.budget2Title} lines={[labels.budget2Line1, labels.budget2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 2: the 2:1 rule ---------- */

function StepRule({ labels }: { labels: Record<string, string> }) {
  /* weight 2kg vs thrust gauge 4kg; the quad hovers at half power */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.ruleHint}
      </Lbl>
      {/* the weight block (left, below the note band) */}
      <g>
        <rect x={170} y={300} width={90} height={90} rx={10} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={2} />
        <Lbl x={215} y={345} size={16} weight={700} fill="var(--ink-2)">
          {"2 kg"}
        </Lbl>
        <Lbl x={215} y={412} size={12} fill="var(--ink-3)">
          {labels.blockWeight}
        </Lbl>
      </g>
      {/* the taller thrust gauge (right, below the note band) — needle at 4kg */}
      <g>
        <rect x={690} y={296} width={90} height={140} rx={10} fill="var(--panel)" stroke={DR_ACCENT} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <line x1={690} y1={424 - k * 32} x2={702} y2={424 - k * 32} stroke="var(--ink-3)" strokeWidth={1.4} />
            <Lbl x={712} y={424 - k * 32} size={11} fill="var(--ink-3)" anchor="start">
              {k}
            </Lbl>
          </g>
        ))}
        <Lbl x={735} y={284} size={11.5} fill="var(--ink-3)">
          kg
        </Lbl>
        {/* the needle resting at 4 — double (S090: classed for the contract) */}
        <line x1={700} y1={296} x2={776} y2={296} stroke="var(--net-green)" strokeWidth={3.4} strokeLinecap="round" className="thrust-needle" />
        <circle cx={776} cy={296} r={5} fill="var(--net-green)" />
        <Lbl x={735} y={458} size={12.5} weight={700} fill="var(--net-green)">
          {labels.thrustTxt}
        </Lbl>
      </g>
      {/* the hovering quad — motors at half power */}
      <QuadTop x={430} y={252} arm={70} motorSpeeds={[0.5, 0.5, 0.5, 0.5]} bodyLabel={labels.gaugeLabel} />
      {/* S090: the per-motor share of the 2:1 law — 4 kg total across 4 rotors */}
      <Lbl x={585} y={300} size={12.5} weight={700} fill="var(--net-green)" className="per-motor-law">
        {"4 × 1 kg"}
      </Lbl>
      {/* the 2:1 ratio chip */}
      <Chip x={430} y={420} label={labels.chipRatio} color="var(--net-amber)" fontSize={15} h={36} w={80} />
      <Lbl x={430} y={462} size={12.5} fill="var(--ink-3)">
        {labels.rule2Line1}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.ruleTitle} lines={[labels.ruleLine1, labels.ruleLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.rule2Title} lines={[labels.rule2Line1, labels.rule2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 3: KV balance — the two builds ---------- */

function StepKv({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.kvHint}
      </Lbl>
      {/* low KV + big prop — the lifting build */}
      <g>
        <rect x={130} y={200} width={300} height={190} rx={14} fill="var(--card)" stroke="var(--net-green)" strokeWidth={1.8} className="dw-elev" />
        <MotorGlyph x={280} y={266} scale={0.8} />
        <Rotor x={280} y={266} r={40} dir={1} dur={3.2} color="var(--net-green)" />
        <Chip x={280} y={340} label={labels.chipLowKv} color="var(--net-green)" fontSize={12.5} h={28} w={110} />
        <Lbl x={280} y={374} size={12.5} weight={700} fill="var(--net-green)">
          {labels.sideThrust}
        </Lbl>
      </g>
      {/* high KV + small prop — the speed build */}
      <g>
        <rect x={530} y={200} width={300} height={190} rx={14} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.8} className="dw-elev" />
        <MotorGlyph x={680} y={266} scale={0.8} />
        <Rotor x={680} y={266} r={22} dir={1} dur={0.8} color="var(--net-amber)" />
        <Chip x={680} y={340} label={labels.chipHighKv} color="var(--net-amber)" fontSize={12.5} h={28} w={110} />
        <Lbl x={680} y={374} size={12.5} weight={700} fill="var(--net-amber)">
          {labels.sideSpeed}
        </Lbl>
      </g>
      {/* the balance hint */}
      <Lbl x={480} y={452} size={12.5} fill="var(--ink-3)">
        {labels.balanceHint}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.kvTitle} lines={[labels.kvLine1, labels.kvLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.kv2Title} lines={[labels.kv2Line1, labels.kv2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 4: the propeller law ---------- */

function StepProps({ labels }: { labels: Record<string, string> }) {
  /* 14 / 15 / 16 inch: thrust arrow grows green, amp arrow grows red */
  const props = [
    { x: 240, r: 26, chip: labels.chipP14, thrust: 52, amps: 34 },
    { x: 480, r: 33, chip: labels.chipP15, thrust: 72, amps: 52 },
    { x: 720, r: 40, chip: labels.chipP16, thrust: 92, amps: 70 },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.propsHint}
      </Lbl>
      {props.map((p) => (
        <g key={p.chip}>
          {/* the propeller itself */}
          <Rotor x={p.x} y={210} r={p.r} dir={1} dur={2.6 - p.r * 0.02} />
          <Chip x={p.x} y={282} label={p.chip} color={DR_ACCENT} fontSize={13} h={28} w={64} />
          {/* the thrust arrow — grows with the prop */}
          <line x1={p.x} y1={372} x2={p.x} y2={386 - p.thrust} stroke="var(--net-green)" strokeWidth={3} strokeLinecap="round" />
          <path d={`M ${p.x} ${372 - p.thrust} L ${p.x - 6} ${384 - p.thrust} L ${p.x + 6} ${384 - p.thrust} Z`} fill="var(--net-green)" />
          {/* the amps arrow — grows too (the bill) */}
          <line x1={p.x - 46} y1={372} x2={p.x - 46} y2={386 - p.amps} stroke="var(--danger)" strokeWidth={3} strokeLinecap="round" />
          <path d={`M ${p.x - 46} ${372 - p.amps} L ${p.x - 52} ${384 - p.amps} L ${p.x - 40} ${384 - p.amps} Z`} fill="var(--danger)" />
        </g>
      ))}
      {/* the law caption */}
      <Lbl x={480} y={400} size={12.5} weight={700} fill="var(--net-green)">
        {labels.propsLine1}
      </Lbl>
      <Lbl x={480} y={452} size={12.5} weight={700} fill="var(--danger)">
        {labels.propsLine2}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.propsTitle} lines={[labels.propsLine1, labels.propsLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.props2Title} lines={[labels.props2Line1, labels.props2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 5: choosing the ESC and the servo ---------- */

function StepEscServo({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the datasheet card — the motor row and the ESC margin */}
      <g>
        <rect x={150} y={280} width={380} height={130} rx={14} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
        <Lbl x={340} y={306} size={13.5} weight={700} fill="var(--net-violet)">
          {"Datasheet · 520KV"}
        </Lbl>
        {/* the motor row: 14" → 70A */}
        <line x1={180} y1={326} x2={500} y2={326} stroke="var(--hairline)" strokeWidth={1} />
        <Lbl x={340} y={350} size={14} weight={700} fill="var(--stage-ink)">
          {`${labels.chipMotor} · 14"`}
        </Lbl>
        {/* the ESC row — the glowing selection with margin */}
        <rect x={186} y={368} width={308} height={36} rx={9} fill="var(--net-green)" opacity={0.14} />
        <rect x={186} y={368} width={308} height={36} rx={9} fill="none" stroke="var(--net-green)" strokeWidth={1.6} className="dw-glow-green" />
        <Lbl x={340} y={386} size={14} weight={700} fill="var(--net-green)">
          {labels.chipEscRange}
        </Lbl>
      </g>
      {/* the S badge triangle: motor + ESC + battery agree */}
      <g>
        <Chip x={660} y={316} label={"6S"} color="var(--net-amber)" fontSize={13} h={28} w={60} />
        <BatteryGlyph x={800} y={316} cells={6} level={0.9} />
        <Lbl x={730} y={356} size={11.5} fill="var(--ink-3)">
          {"S · motor · ESC"}
        </Lbl>
      </g>
      {/* the servo — sweeping 90 to 180 degrees */}
      <g>
        <ServoGlyph x={660} y={412} angle={0.7} label={labels.servoLabel} />
        {/* the angle sweep arc */}
        <path d="M 626 448 A 44 44 0 0 1 694 448" fill="none" stroke="var(--net-amber)" strokeWidth={1.6} strokeDasharray="3 4" />
        <Chip x={740} y={486} label={labels.chipPwm} color="var(--net-amber)" fontSize={12} h={26} w={120} />
      </g>
      <Note x={62} y={150} w={250} title={labels.escTitle} lines={[labels.escLine1, labels.escLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.esc2Title} lines={[labels.esc2Line1, labels.esc2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}
