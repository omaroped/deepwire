"use client";

/* ============================================================
   DR-ANATOMY — guided scene (960×540, VIEW: SYSTEM)
   The five-system map: a drone is not a part but a system of
   five subsystems (frame / propulsion / power / control /
   comms). Beat 1 lights all five zones together, beats 2–4
   zoom into structure+propulsion, power+control and comms,
   and beat 5 is the unit map — the five chips pulsing in
   course-phase sequence (the compass the course returns to).
   ============================================================ */

export { DR_ANATOMY_SCENE_LABELS } from "./dr-anatomy-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { pulseAnim } from "../ambient/shared";
import {
  Sheet,
  QuadTop,
  BatteryGlyph,
  AntennaGlyph,
  RcGlyph,
  GroundHatch,
  ForceArrow,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

/** the five zones — chip labels live in the labels file */
const ZONE_KEYS = ["zoneFrame", "zoneProp", "zonePower", "zoneCtrl", "zoneComms"] as const;
const ZONE_COLORS = [
  "var(--net-amber)",
  DR_ACCENT,
  "var(--net-green)",
  "var(--net-violet)",
  "var(--net-cyan)",
];

export function DrAnatomyScene({ step, labels }: GuidedSceneProps) {
  const telemetry =
    step === 1
      ? [
          { label: labels.telSys, value: "5" },
          { label: labels.telMat, value: "PLA/CF" },
        ]
      : step === 2
        ? [
            { label: labels.telSys, value: "5" },
            { label: labels.telBat, value: "6S" },
          ]
        : [
            { label: labels.telSys, value: "5" },
            { label: labels.telRc, value: "2.4G" },
            { label: labels.telTlm, value: "40km" },
          ];

  return (
    <Sheet title={labels.title} dwg="DR-01 · ANATOMY" view="SYSTEM" telemetry={telemetry}>
      {step === 0 ? <StepSystem labels={labels} /> : null}
      {step === 1 ? <StepStructure labels={labels} /> : null}
      {step === 2 ? <StepPower labels={labels} /> : null}
      {step === 3 ? <StepComms labels={labels} /> : null}
      {step === 4 ? <StepMap labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: five zones glow around the aircraft ---------- */

const ZONE_POS: Array<[number, number]> = [
  [480, 158],
  [630, 250],
  [540, 398],
  [340, 398],
  /* comms sits lower-left: clear of the sysTitle note card (Q3.7d
     overlap fix — the (330,250) slot ran under the note's bbox) */
  [300, 320],
];

function StepSystem({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.sysHint}
      </Lbl>
      <QuadTop x={480} y={272} arm={58} color={DR_ACCENT} />
      {ZONE_POS.map(([x, y], i) => (
        <motion.g
          key={ZONE_KEYS[i]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.09 * i, ...DR_EASE }}
        >
          <Chip x={x} y={y} label={labels[ZONE_KEYS[i]]} color={ZONE_COLORS[i]} fontSize={13} h={30} />
        </motion.g>
      ))}
      <Note x={62} y={140} w={250} title={labels.sysTitle} lines={[labels.sysLine1, labels.sysLine2]} color={DR_ACCENT} />
      <Note x={646} y={310} w={250} title={labels.sysRightTitle} lines={[labels.sysRightLine1, labels.sysRightLine2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 2: frame + propulsion ---------- */

function StepStructure({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={116} size={15} fill="var(--ink-2)">
        {labels.frameHint}
      </Lbl>
      <QuadTop x={480} y={300} arm={76} color={DR_ACCENT} />
      {/* material + ESC wires down to the arms */}
      <Wire d="M 240 424 C 262 400 322 396 398 396" color="var(--net-amber)" width={1.6} dash="2 5" opacity={0.85} />
      <Wire d="M 720 424 C 698 400 638 396 562 396" color="var(--net-violet)" width={1.6} dash="2 5" opacity={0.85} />
      <Wire d="M 462 442 C 440 424 420 412 406 406" color={DR_ACCENT} width={1.4} dash="2 5" opacity={0.8} />
      <Wire d="M 498 442 C 520 424 540 412 554 406" color={DR_ACCENT} width={1.4} dash="2 5" opacity={0.8} />
      <Chip x={240} y={440} label={labels.chipPla} color="var(--net-amber)" fontSize={13} h={30} />
      <Chip x={720} y={440} label={labels.chipCarbon} color="var(--net-violet)" fontSize={13} h={30} />
      <Chip x={480} y={458} label={labels.chipEsc} color={DR_ACCENT} fontSize={13} h={30} />
      <Note x={62} y={140} w={250} title={labels.frameTitle} lines={[labels.frameLine1, labels.frameLine2]} color="var(--net-amber)" />
      <Note x={646} y={140} w={250} title={labels.propTitle} lines={[labels.propLine1, labels.propLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: power feeds everyone, the FC decides ---------- */

function StepPower({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <BatteryGlyph x={480} y={140} cells={6} level={0.85} color="var(--net-green)" label={labels.battLabel} />
      <QuadTop x={480} y={300} arm={66} color={DR_ACCENT} />
      {/* the power bus — battery to every arm and to the FC */}
      <Wire d="M 440 162 C 424 176 414 190 414 206" color="var(--net-green)" width={2} flow flowSpeed={5} />
      <Wire d="M 520 162 C 536 176 546 190 546 206" color="var(--net-green)" width={2} flow flowSpeed={5} />
      <Wire d="M 416 148 C 334 166 332 346 386 366" color="var(--net-green)" width={2} flow flowSpeed={7} />
      <Wire d="M 544 148 C 626 166 628 346 574 366" color="var(--net-green)" width={2} flow flowSpeed={7} />
      <Wire d="M 414 394 C 420 412 442 428 466 434" color="var(--net-violet)" width={1.6} dash="2 5" opacity={0.85} />
      <Chip x={480} y={445} label={labels.fcChip} color="var(--net-violet)" fontSize={13} h={30} />
      <Note x={62} y={150} w={250} title={labels.powerTitle} lines={[labels.powerLine1, labels.powerLine2]} color="var(--net-green)" />
      <Note x={646} y={150} w={250} title={labels.ctrlTitle} lines={[labels.ctrlLine1, labels.ctrlLine2]} color="var(--net-violet)" />
    </motion.g>
  );
}

/* ---------- Step 4: commands up, data and video down ---------- */

function StepComms({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <QuadTop x={480} y={262} arm={60} color={DR_ACCENT} />
      {/* the RC receiver's antenna on the body */}
      <AntennaGlyph x={480} y={242} color="var(--net-cyan)" />
      {/* ground station + ground */}
      <RcGlyph x={230} y={430} scale={1.1} color={DR_ACCENT} label={labels.rcLabel} />
      <GroundHatch y={462} x1={120} x2={380} />
      <Lbl x={330} y={486} size={12} fill="var(--ink-3)">
        {labels.groundLabel}
      </Lbl>
      {/* the three links */}
      <ForceArrow x={330} y={400} dx={90} dy={-150} label={labels.cmdLabel} color="var(--net-amber)" width={3.5} />
      <ForceArrow x={430} y={330} dx={-60} dy={80} label={labels.dataLabel} color="var(--net-cyan)" width={3.5} />
      <ForceArrow x={546} y={352} dx={140} dy={44} label={labels.fpvLabel} color="var(--net-violet)" width={3.5} />
      {/* the FPV screen */}
      <g>
        <rect x={690} y={388} width={100} height={64} rx={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} className="dw-elev" />
        <rect x={700} y={396} width={80} height={40} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} />
        <Lbl x={740} y={416} size={12} fill="var(--ink-2)">
          FPV
        </Lbl>
        <line x1={740} y1={452} x2={740} y2={464} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={722} y1={464} x2={758} y2={464} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
      </g>
      <Lbl x={740} y={480} size={12.5} fill="var(--ink-3)">
        {labels.screenLabel}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.commsTitle} lines={[labels.commsLine1, labels.commsLine2]} color="var(--net-cyan)" />
      <Note x={646} y={150} w={250} title={labels.linkTitle} lines={[labels.linkLine1, labels.linkLine2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 5: the unit map — chips pulse in phase order ---------- */

const MAP_POS: Array<[number, number]> = [
  [480, 172],
  [620, 292],
  [600, 408],
  [360, 408],
  [340, 292],
];
const PHASE_KEYS = ["phaseFrame", "phaseProp", "phasePower", "phaseCtrl", "phaseComms"] as const;
const SPOKES = [
  "M 480 252 L 480 189",
  "M 528 292 L 566 292",
  "M 514 332 L 562 390",
  "M 446 332 L 398 390",
  "M 432 292 L 394 292",
];

function StepMap({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* spokes */}
      {SPOKES.map((d, i) => (
        <Wire key={i} d={d} color="var(--ink-3)" width={1.2} dash="3 6" opacity={0.7} />
      ))}
      {/* the hub — a mini quad inside the circle */}
      <g>
        <circle cx={480} cy={300} r={48} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
        <line x1={458} y1={278} x2={502} y2={322} stroke={DR_ACCENT} strokeWidth={2.4} opacity={0.5} />
        <line x1={502} y1={278} x2={458} y2={322} stroke={DR_ACCENT} strokeWidth={2.4} opacity={0.5} />
        {[
          [458, 278],
          [502, 278],
          [502, 322],
          [458, 322],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={7} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.6} />
        ))}
        <rect x={472} y={292} width={16} height={16} rx={4} fill="var(--panel)" stroke={DR_ACCENT} strokeWidth={1.4} />
      </g>
      {/* the five chips light in course-phase sequence */}
      {MAP_POS.map(([x, y], i) => {
        const pa = pulseAnim(i * 0.2, 0.05, 0.07, 1, 0.42);
        return (
          <g key={ZONE_KEYS[i]}>
            <animate attributeName="opacity" values={pa.values} keyTimes={pa.keyTimes} dur="12s" repeatCount="indefinite" />
            <Chip x={x} y={y} label={labels[ZONE_KEYS[i]]} color={ZONE_COLORS[i]} fontSize={13} h={30} />
            <Lbl x={x} y={y + 29} size={12} fill="var(--ink-3)">
              {labels[PHASE_KEYS[i]]}
            </Lbl>
          </g>
        );
      })}
      <Lbl x={480} y={368} size={12.5} fill="var(--ink-3)">
        {labels.mapHint}
      </Lbl>
      <Note x={62} y={138} w={250} title={labels.mapTitle} lines={[labels.mapLine1, labels.mapLine2]} color={DR_ACCENT} />
      <Note x={646} y={138} w={250} title={labels.map2Title} lines={[labels.map2Line1, labels.map2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}
