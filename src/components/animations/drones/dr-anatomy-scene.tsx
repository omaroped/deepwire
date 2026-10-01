"use client";

/* ============================================================
   DR-ANATOMY — guided scene (960×540, VIEW: SYSTEM)
   The five-system map: a drone is not a part but a system of
   five subsystems (frame / propulsion / power / control /
   comms). Beat 1 lights all five zones together, beats 2–4
   zoom into structure+propulsion, power+control and comms,
   and beat 5 is the unit map — the five chips pulsing in
   course-phase sequence (the compass the course returns to).

   Q4.7f — worst-first primitive migration #6 (Q2 rank after
   the 7a–7e re-ranks): every text floor 13.5 (≥12.3 px
   effective under the k=2.6 phone camera cap, ≥13.4 at 1440)
   and each step frames a ≤360×203 active core — s1/s5 the
   five-zone ring tightened onto the aircraft/hub, s2 the
   material chips flanking a smaller quad with the ESC bus
   below, s3 the power stack compressed (battery label, quad,
   FC chip beside the ring), s4 the three labeled links around
   the quad (RC, ground hatch and FPV screen ride the
   narration panel on phone) — focus-rects.ts →
   docs/adr/0013-phone-strategy.md.
   ============================================================ */

export { DR_ANATOMY_SCENE_LABELS } from "./dr-anatomy-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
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

/* Q4.7e: the ring tightened onto a smaller quad so the five
   chips frame ≤360×202 (the (300,320)/(630,250) slots ran past
   the camera budget) */
const ZONE_POS: Array<[number, number]> = [
  [480, 208],
  [582, 272],
  [565, 378],
  [395, 378],
  [378, 272],
];

function StepSystem({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.sysHint}
      </Lbl>
      <QuadTop x={480} y={286} arm={38} color={DR_ACCENT} />
      {ZONE_POS.map(([x, y], i) => (
        <motion.g
          key={ZONE_KEYS[i]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.09 * i, ...DR_EASE }}
        >
          <Chip x={x} y={y} label={labels[ZONE_KEYS[i]]} color={ZONE_COLORS[i]} fontSize={13.5} h={30} />
        </motion.g>
      ))}
      <Note x={62} y={140} w={250} title={labels.sysTitle} lines={[labels.sysLine1, labels.sysLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={310} w={250} title={labels.sysRightTitle} lines={[labels.sysRightLine1, labels.sysRightLine2]} color="var(--net-amber)" size={13.5} />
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
      <QuadTop x={480} y={280} arm={52} color={DR_ACCENT} />
      {/* material chips flank the ring; the ESC bus feeds from
         below (Q4.7f: pulled in from the 240/720 desk edge) */}
      <Wire d="M 365 240 C 390 236 405 232 420 230" color="var(--net-amber)" width={1.6} dash="2 5" opacity={0.85} />
      <Wire d="M 595 240 C 570 236 555 232 540 230" color="var(--net-violet)" width={1.6} dash="2 5" opacity={0.85} />
      <Wire d="M 470 374 C 464 350 460 320 462 300" color={DR_ACCENT} width={1.4} dash="2 5" opacity={0.8} />
      <Wire d="M 490 374 C 496 350 500 320 498 300" color={DR_ACCENT} width={1.4} dash="2 5" opacity={0.8} />
      <Chip x={340} y={240} label={labels.chipPla} color="var(--net-amber)" fontSize={13.5} h={30} />
      <Chip x={620} y={240} label={labels.chipCarbon} color="var(--net-violet)" fontSize={13.5} h={30} />
      <Chip x={480} y={388} label={labels.chipEsc} color={DR_ACCENT} fontSize={13.5} h={30} />
      <Note x={62} y={140} w={250} title={labels.frameTitle} lines={[labels.frameLine1, labels.frameLine2]} color="var(--net-amber)" size={13.5} />
      <Note x={646} y={140} w={250} title={labels.propTitle} lines={[labels.propLine1, labels.propLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 3: power feeds everyone, the FC decides ---------- */

function StepPower({ labels }: { labels: Record<string, string> }) {
  /* Q4.7f: the power stack compressed — battery label up top,
     the ring below, and the FC chip moved BESIDE the ring so
     the whole law frames ≤310×203 */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <BatteryGlyph x={480} y={168} cells={6} level={0.85} color="var(--net-green)" label={labels.battLabel} />
      <QuadTop x={450} y={284} arm={36} color={DR_ACCENT} />
      {/* the power bus — battery to the arms, FC wire violet */}
      <Wire d="M 470 190 C 460 202 440 212 418 220" color="var(--net-green)" width={2} flow flowSpeed={5} />
      <Wire d="M 490 190 C 496 202 490 212 486 220" color="var(--net-green)" width={2} flow flowSpeed={5} />
      <Wire d="M 418 180 C 380 210 380 300 412 340" color="var(--net-green)" width={2} flow flowSpeed={7} />
      <Wire d="M 486 284 C 510 284 530 284 552 284" color="var(--net-violet)" width={1.6} dash="2 5" opacity={0.85} />
      <Chip x={620} y={284} label={labels.fcChip} color="var(--net-violet)" fontSize={13.5} h={30} />
      <Note x={62} y={150} w={250} title={labels.powerTitle} lines={[labels.powerLine1, labels.powerLine2]} color="var(--net-green)" size={13.5} />
      <Note x={646} y={150} w={250} title={labels.ctrlTitle} lines={[labels.ctrlLine1, labels.ctrlLine2]} color="var(--net-violet)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: commands up, data and video down ---------- */

function StepComms({ labels }: { labels: Record<string, string> }) {
  /* Q4.7f: the three labeled links pull in around the quad;
     the RC, ground hatch and FPV screen stay right/left of the
     core (narration carries them on phone). */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <QuadTop x={480} y={268} arm={46} color={DR_ACCENT} />
      {/* the RC receiver's antenna on the body */}
      <AntennaGlyph x={480} y={248} color="var(--net-cyan)" />
      {/* ground station + ground */}
      <RcGlyph x={250} y={415} scale={1.1} color={DR_ACCENT} label={labels.rcLabel} />
      <GroundHatch y={446} x1={160} x2={340} />
      <Lbl x={335} y={470} size={13.5} fill="var(--ink-3)">
        {labels.groundLabel}
      </Lbl>
      {/* the three links */}
      <ForceArrow x={330} y={380} dx={70} dy={-95} label={labels.cmdLabel} color="var(--net-amber)" width={3.5} />
      <ForceArrow x={530} y={310} dx={-55} dy={75} label={labels.dataLabel} color="var(--net-cyan)" width={3.5} />
      <ForceArrow x={540} y={290} dx={80} dy={55} label={labels.fpvLabel} color="var(--net-violet)" width={3.5} />
      {/* the FPV screen */}
      <g>
        <rect x={612} y={356} width={100} height={64} rx={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} className="dw-elev" />
        <rect x={622} y={364} width={80} height={40} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} />
        <Lbl x={662} y={388} size={13.5} fill="var(--ink-2)">
          FPV
        </Lbl>
        <line x1={662} y1={420} x2={662} y2={432} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={644} y1={432} x2={680} y2={432} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
      </g>
      <Lbl x={662} y={452} size={13.5} fill="var(--ink-3)">
        {labels.screenLabel}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.commsTitle} lines={[labels.commsLine1, labels.commsLine2]} color="var(--net-cyan)" size={13.5} />
      <Note x={646} y={150} w={250} title={labels.linkTitle} lines={[labels.linkLine1, labels.linkLine2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: the unit map — chips pulse in phase order ---------- */

/* Q4.7f: the ring + hub tightened so all five chips + phase
   captions frame ≤360×202 */
const MAP_POS: Array<[number, number]> = [
  [480, 209],
  [592, 285],
  [570, 362],
  [390, 362],
  [374, 285],
];
const PHASE_KEYS = ["phaseFrame", "phaseProp", "phasePower", "phaseCtrl", "phaseComms"] as const;
const SPOKES = [
  "M 480 254 L 480 226",
  "M 518 290 L 526 290",
  "M 507 319 L 545 350",
  "M 453 319 L 415 350",
  "M 442 290 L 434 290",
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
        <circle cx={480} cy={292} r={38} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
        <line x1={462} y1={274} x2={498} y2={310} stroke={DR_ACCENT} strokeWidth={2.4} opacity={0.5} />
        <line x1={498} y1={274} x2={462} y2={310} stroke={DR_ACCENT} strokeWidth={2.4} opacity={0.5} />
        {[
          [462, 274],
          [498, 274],
          [498, 310],
          [462, 310],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={6} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.6} />
        ))}
        <rect x={473} y={285} width={14} height={14} rx={4} fill="var(--panel)" stroke={DR_ACCENT} strokeWidth={1.4} />
      </g>
      <Lbl x={480} y={343} size={13.5} fill="var(--ink-3)">
        {labels.mapHint}
      </Lbl>
      {/* the five chips light in course-phase sequence — P03-B2: was a
          12s SMIL opacity cycle (pulseAnim start i·0.2, rest 0.42 → peak
          1 → rest). The SAME phase sequence rides framer keyframes on one
          12s clock: times reproduce the pulseAnim ramp (start, +0.05 rise,
          +0.07 fall) and first==last makes the compass loop seamless;
          reduced-motion now gates it too. */}
      {MAP_POS.map(([x, y], i) => {
        const s = Math.max(0.01, i * 0.2);
        const p = s + 0.05;
        const e = p + 0.07;
        return (
          <motion.g
            key={ZONE_KEYS[i]}
            animate={{ opacity: [0.42, 0.42, 1, 0.42, 0.42] }}
            transition={{ duration: 12, times: [0, s, p, e, 1], repeat: Infinity, ease: "linear" }}
          >
            <Chip x={x} y={y} label={labels[ZONE_KEYS[i]]} color={ZONE_COLORS[i]} fontSize={13.5} h={30} />
            <Lbl x={x} y={y + 29} size={13.5} fill="var(--ink-3)">
              {labels[PHASE_KEYS[i]]}
            </Lbl>
          </motion.g>
        );
      })}
      <Note x={62} y={138} w={250} title={labels.mapTitle} lines={[labels.mapLine1, labels.mapLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={138} w={250} title={labels.map2Title} lines={[labels.map2Line1, labels.map2Line2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}
