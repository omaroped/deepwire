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

   Q4.7d — worst-first primitive migration #4 (Q2 rank after
   the 7a/7b/7c re-ranks): every text floor 13.5 (≥12.3 px
   effective under the k=2.6 phone camera cap, ≥13.4 at 1440),
   each beat re-composed onto a compact core — s1's scale
   tightened to a 360-band, s2 rebuilt as the hover triangle
   (weight block · quad · thrust gauge around the 2:1 chip),
   s3's side-by-side builds stacked into two 340×84 cards,
   s4's prop trio pulled into a 360 core with short arrows —
   and each step frames a ≤360×200 active core for the spring
   camera (focus-rects.ts → docs/adr/0013-phone-strategy.md).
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
      {/* the scale beam and post — Q4.7d: pans tightened to a 360
         band so the whole weigh-in frames under the k=2.6 cap */}
      <g>
        <line x1={480} y1={288} x2={480} y2={368} stroke="var(--ink-2)" strokeWidth={4} />
        <path d="M 440 376 L 520 376 L 500 392 L 460 392 Z" fill="var(--ink-3)" opacity={0.8} />
        <line x1={370} y1={258} x2={590} y2={258} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
        <circle cx={480} cy={258} r={7} fill="var(--ink-2)" />
        {/* pans */}
        {[
          { x: 370 },
          { x: 590 },
        ].map((pan, i) => (
          <g key={i}>
            <line x1={pan.x} y1={258} x2={pan.x - 34} y2={310} stroke="var(--ink-3)" strokeWidth={1.6} />
            <line x1={pan.x} y1={258} x2={pan.x + 34} y2={310} stroke="var(--ink-3)" strokeWidth={1.6} />
            <path d={`M ${pan.x - 44} 314 A 44 44 0 0 0 ${pan.x + 44} 314 Z`} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
          </g>
        ))}
        {/* frame block on the left pan */}
        <rect x={334} y={282} width={72} height={28} rx={5} fill={DR_ACCENT} opacity={0.3} stroke={DR_ACCENT} strokeWidth={1.8} />
        <Chip x={370} y={340} label={labels.blockFrame} color={DR_ACCENT} fontSize={13.5} h={26} w={110} />
        {/* battery block on the right pan — the estimate */}
        <rect x={554} y={272} width={72} height={38} rx={5} fill="var(--danger)" opacity={0.3} stroke="var(--danger)" strokeWidth={1.8} />
        <Chip x={590} y={340} label={labels.blockBatt} color="var(--danger)" fontSize={13.5} h={26} w={110} />
      </g>
      {/* the total readout under the scale */}
      <Lbl x={480} y={420} size={14} weight={700} fill="var(--mod-drones-text)">
        {`${labels.totalLabel}: ≈ 2 kg`}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.budgetTitle} lines={[labels.budgetLine1, labels.budgetLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.budget2Title} lines={[labels.budget2Line1, labels.budget2Line2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 2: the 2:1 rule ---------- */

function StepRule({ labels }: { labels: Record<string, string> }) {
  /* Q4.7d hover triangle: weight block left, thrust gauge right,
     the quad hovering between them, the 2:1 chip below — the
     whole law inside a 356×200 core. Gauge ticks compress to
     0/2/4 (the needle rests at 4); the margin caption rides the
     right Note + the phone narration panel. */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.ruleHint}
      </Lbl>
      {/* the weight block (left) */}
      <g>
        <rect x={310} y={250} width={90} height={80} rx={10} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={2} />
        <Lbl x={355} y={288} size={16} weight={700} fill="var(--ink-2)">
          {"2 kg"}
        </Lbl>
        <Lbl x={355} y={318} size={13.5} fill="var(--ink-3)">
          {labels.blockWeight}
        </Lbl>
      </g>
      {/* the thrust gauge (right) — needle resting at 4kg */}
      <g>
        <rect x={560} y={244} width={90} height={96} rx={10} fill="var(--panel)" stroke={DR_ACCENT} strokeWidth={2} />
        {[0, 2, 4].map((k) => (
          <g key={k}>
            <line x1={560} y1={334 - (k / 4) * 84} x2={572} y2={334 - (k / 4) * 84} stroke="var(--ink-3)" strokeWidth={1.4} />
            <Lbl x={578} y={334 - (k / 4) * 84} size={13.5} fill="var(--ink-3)" anchor="start">
              {`${k}`}
            </Lbl>
          </g>
        ))}
        <Lbl x={605} y={232} size={13.5} fill="var(--ink-3)">
          kg
        </Lbl>
        {/* the needle resting at 4 — double (S090: classed for the contract) */}
        <line x1={566} y1={250} x2={646} y2={250} stroke="var(--net-green)" strokeWidth={3.4} strokeLinecap="round" className="thrust-needle" />
        <circle cx={646} cy={250} r={5} fill="var(--net-green)" />
        <Lbl x={605} y={364} size={13.5} weight={700} fill="var(--net-green)">
          {labels.thrustTxt}
        </Lbl>
      </g>
      {/* the hovering quad — motors at half power */}
      <QuadTop x={480} y={232} arm={30} motorSpeeds={[0.5, 0.5, 0.5, 0.5]} />
      {/* S090: the per-motor share of the 2:1 law — 4 kg total across 4 rotors */}
      <Lbl x={480} y={314} size={13.5} weight={700} fill="var(--net-green)" className="per-motor-law">
        {"4 × 1 kg"}
      </Lbl>
      {/* the 2:1 ratio chip */}
      <Chip x={480} y={352} label={labels.chipRatio} color="var(--net-amber)" fontSize={15} h={36} w={80} />
      <Lbl x={480} y={462} size={13.5} fill="var(--ink-3)">
        {labels.rule2Line1}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.ruleTitle} lines={[labels.ruleLine1, labels.ruleLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.rule2Title} lines={[labels.rule2Line1, labels.rule2Line2]} color="var(--net-green)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 3: KV balance — the two builds ---------- */

function StepKv({ labels }: { labels: Record<string, string> }) {
  /* Q4.7d: the side-by-side builds stack into two 340×84 cards
     (portrait-friendly); the big-slow vs small-fast rotors keep
     the contrast, chips ride the measured pill width. */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.kvHint}
      </Lbl>
      {/* low KV + big prop — the lifting build */}
      <g>
        <rect x={310} y={186} width={340} height={84} rx={14} fill="var(--card)" stroke="var(--net-green)" strokeWidth={1.8} className="dw-elev" />
        <MotorGlyph x={382} y={228} scale={0.62} />
        <Rotor x={382} y={228} r={24} dir={1} dur={3.2} color="var(--net-green)" />
        <Chip x={540} y={214} label={labels.chipLowKv} color="var(--net-green)" fontSize={13.5} h={26} w={110} />
        <Lbl x={540} y={248} size={13.5} weight={700} fill="var(--net-green)">
          {labels.sideThrust}
        </Lbl>
      </g>
      {/* high KV + small prop — the speed build */}
      <g>
        <rect x={310} y={296} width={340} height={84} rx={14} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.8} className="dw-elev" />
        <MotorGlyph x={382} y={338} scale={0.62} />
        <Rotor x={382} y={338} r={13} dir={1} dur={0.8} color="var(--net-amber)" />
        <Chip x={540} y={324} label={labels.chipHighKv} color="var(--net-amber)" fontSize={13.5} h={26} w={110} />
        <Lbl x={540} y={358} size={13.5} weight={700} fill="var(--net-amber)">
          {labels.sideSpeed}
        </Lbl>
      </g>
      {/* the balance hint */}
      <Lbl x={480} y={416} size={13.5} fill="var(--ink-3)">
        {labels.balanceHint}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.kvTitle} lines={[labels.kvLine1, labels.kvLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.kv2Title} lines={[labels.kv2Line1, labels.kv2Line2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: the propeller law ---------- */

function StepProps({ labels }: { labels: Record<string, string> }) {
  /* Q4.7d: the trio pulls into a 360 core (130-unit pitch);
     arrows shorten but keep the thrust/amps gradient. */
  const props = [
    { x: 350, r: 22, chip: labels.chipP14, thrust: 30, amps: 18 },
    { x: 480, r: 28, chip: labels.chipP15, thrust: 40, amps: 25 },
    { x: 610, r: 34, chip: labels.chipP16, thrust: 50, amps: 32 },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.propsHint}
      </Lbl>
      {props.map((p) => (
        <g key={p.chip}>
          {/* the propeller itself */}
          <Rotor x={p.x} y={180} r={p.r} dir={1} dur={2.6 - p.r * 0.02} />
          <Chip x={p.x} y={234} label={p.chip} color={DR_ACCENT} fontSize={13.5} h={28} w={64} />
          {/* the thrust arrow — grows with the prop */}
          <line x1={p.x} y1={302} x2={p.x} y2={316 - p.thrust} stroke="var(--net-green)" strokeWidth={3} strokeLinecap="round" />
          <path d={`M ${p.x} ${302 - p.thrust} L ${p.x - 6} ${314 - p.thrust} L ${p.x + 6} ${314 - p.thrust} Z`} fill="var(--net-green)" />
          {/* the amps arrow — grows too (the bill) */}
          <line x1={p.x - 46} y1={302} x2={p.x - 46} y2={316 - p.amps} stroke="var(--danger)" strokeWidth={3} strokeLinecap="round" />
          <path d={`M ${p.x - 46} ${302 - p.amps} L ${p.x - 52} ${314 - p.amps} L ${p.x - 40} ${314 - p.amps} Z`} fill="var(--danger)" />
        </g>
      ))}
      {/* the law captions */}
      <Lbl x={480} y={334} size={13.5} weight={700} fill="var(--net-green)">
        {labels.propsLine1}
      </Lbl>
      <Lbl x={480} y={362} size={13.5} weight={700} fill="var(--danger)">
        {labels.propsLine2}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.propsTitle} lines={[labels.propsLine1, labels.propsLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.props2Title} lines={[labels.props2Line1, labels.props2Line2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: choosing the ESC and the servo ---------- */

function StepEscServo({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the datasheet card — the motor row and the ESC margin
         (Q4.7d: card tightened to 356 so the core frames it at
         k=2.56; the S-badge trio and the servo sweep stay right
         of it, carried on phone by the narration panel) */}
      <g>
        <rect x={160} y={272} width={356} height={130} rx={14} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
        <Lbl x={338} y={298} size={13.5} weight={700} fill="var(--net-violet)">
          {"Datasheet · 520KV"}
        </Lbl>
        {/* the motor row: 14" → 70A */}
        <line x1={190} y1={318} x2={486} y2={318} stroke="var(--hairline)" strokeWidth={1} />
        <Lbl x={338} y={342} size={14} weight={700} fill="var(--stage-ink)">
          {`${labels.chipMotor} · 14"`}
        </Lbl>
        {/* the ESC row — the glowing selection with margin */}
        <rect x={196} y={360} width={284} height={36} rx={9} fill="var(--net-green)" opacity={0.14} />
        <rect x={196} y={360} width={284} height={36} rx={9} fill="none" stroke="var(--net-green)" strokeWidth={1.6} className="dw-glow-green" />
        <Lbl x={338} y={383} size={14} weight={700} fill="var(--net-green)">
          {labels.chipEscRange}
        </Lbl>
      </g>
      {/* the S badge triangle: motor + ESC + battery agree */}
      <g>
        <Chip x={640} y={300} label={"6S"} color="var(--net-amber)" fontSize={13.5} h={28} w={60} />
        <BatteryGlyph x={780} y={300} cells={6} level={0.9} />
        <Lbl x={710} y={344} size={13.5} fill="var(--ink-3)">
          {"S · motor · ESC"}
        </Lbl>
      </g>
      {/* the servo — sweeping 90 to 180 degrees */}
      <g>
        <ServoGlyph x={700} y={400} angle={0.7} label={labels.servoLabel} />
        {/* the angle sweep arc */}
        <path d="M 666 436 A 44 44 0 0 1 734 436" fill="none" stroke="var(--net-amber)" strokeWidth={1.6} strokeDasharray="3 4" />
        <Chip x={700} y={470} label={labels.chipPwm} color="var(--net-amber)" fontSize={13.5} h={28} w={120} />
      </g>
      <Note x={62} y={150} w={250} title={labels.escTitle} lines={[labels.escLine1, labels.escLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.esc2Title} lines={[labels.esc2Line1, labels.esc2Line2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}
