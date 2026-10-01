"use client";

/* ============================================================
   DR-BUILD-TO-FLY — the capstone scene (960×540, VIEW: SYSTEM)
   The course's final board: how frames get made (3D printing,
   foam, wood+fiberglass), where designs come from (GrabCAD),
   then THE complete system architecture — power, control, and
   comms wiring — ending in the takeoff moment where every
   system runs together.
   ============================================================ */

export { DR_BUILD_TO_FLY_SCENE_LABELS } from "./dr-build-to-fly-labels";

import React from "react";
import { motion } from "framer-motion";
import { seriesVoltageLabel } from "@/lib/course-constants";
import { Lbl, Note, Chip, Wire } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  QuadTop,
  BatteryGlyph,
  Readout,
  AntennaGlyph,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrBuildToFlyScene({ step, stepT, labels }: GuidedSceneProps) {
  return (
    <Sheet
      title={labels.title}
      dwg="DR-17 · BUILD TO FLY"
      view="SYSTEM"
      telemetry={
        step === 4
          ? [
              { label: labels.telLink, value: labels.linkUp },
              { label: labels.telBat, value: `${seriesVoltageLabel(4)}V` },
              { label: labels.telAlt, value: `${Math.round((stepT ?? 0) * 40)} m` },
            ]
          : [
              { label: labels.telStage, value: step === 0 ? labels.stagePrint : step === 1 ? labels.stageFoam : labels.stageLibrary },
            ]
      }
    >
      {step === 0 ? <StepPrinting labels={labels} stepT={stepT} /> : null}
      {step === 1 ? <StepFoamWood labels={labels} /> : null}
      {step === 2 ? <StepLibrary labels={labels} /> : null}
      {step === 3 ? <StepArchitecture labels={labels} /> : null}
      {step === 4 ? <StepTakeoff labels={labels} stepT={stepT} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: 3D printing ---------- */

/** smooth 0..1 ramp — the stepT beat for the layer reveal */
function sm(t: number, a: number, b: number): number {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

function StepPrinting({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  /* P03-B2: the printed stack now ACCUMULATES with the step beat —
     layer i fades in at t≈0.14+i·0.18 and stays (narration: "layer
     upon layer"); was a fixed-position SMIL opacity shimmer. Frozen
     stepT (t=1) shows the full stack at the same base opacities. */
  const t = stepT ?? 1;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* printer: frame + nozzle + growing layers */}
      <g transform="translate(430 240)">
        <rect x={-110} y={-70} width={220} height={150} rx={10} fill="none" stroke="var(--ink-2)" strokeWidth={2.4} />
        {/* gantry */}
        <line x1={-110} y1={-70} x2={110} y2={-70} stroke="var(--ink-2)" strokeWidth={3} />
        {/* nozzle rides the gantry — P03-B2: was SMIL translate
            -60 -70 → 60 -70 → -60 -70 dur=4s; the framer loop keeps the
            same shuttle period and the same -70 y rail */}
        <motion.g animate={{ x: [-60, 60, -60], y: -70 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
          <path d="M -9 0 L 9 0 L 5 16 L -5 16 Z" fill="var(--ink-2)" />
          <line x1={0} y1={-14} x2={0} y2={0} stroke="var(--danger)" strokeWidth={3} />
        </motion.g>
        {/* printed layers stack */}
        {[0, 1, 2, 3].map((i) => {
          const base = 0.28 + i * 0.14;
          return <rect key={i} x={-70} y={58 - i * 12} width={140} height={9} rx={2} fill={DR_ACCENT} opacity={base * sm(t, 0.14 + i * 0.18, 0.3 + i * 0.18)} />;
        })}
      </g>
      {/* material chips */}
      <Chip x={740} y={150} label="ABS" color={DR_ACCENT} fontSize={13} h={28} />
      <Chip x={740} y={200} label="PLA" color={DR_ACCENT} fontSize={13} h={28} />
      <Chip x={740} y={250} label="LW-PLA" color="var(--net-amber)" fontSize={13} h={28} />
      <Note x={62} y={150} w={250} title={labels.printTitle} lines={[labels.printLine1, labels.printLine2]} color={DR_ACCENT} />
      <Lbl x={430} y={390} size={14} fill="var(--ink-2)">
        {labels.printHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: foam and wood+fiberglass ---------- */

function StepFoamWood({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* foam block with laser cut path */}
      <g transform="translate(270 230)">
        <rect x={-90} y={-55} width={180} height={110} rx={8} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} className="dw-elev" />
        {/* P03-B2: the laser cut path was SMIL dashoffset 0;-44 dur=3s;
            dash period (6+5=11) makes -44 four full periods — seamless
            framer loop */}
        <motion.path
          d="M -70 0 C -30 -34 30 -34 70 0 C 30 34 -30 34 -70 0 Z"
          fill="none"
          stroke="var(--net-amber)"
          strokeWidth={2}
          strokeDasharray="6 5"
          animate={{ strokeDashoffset: [0, -44] }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        />
        <Lbl x={0} y={82} size={13} weight={700} fill="var(--mod-drones-text)">
          {labels.foamName}
        </Lbl>
      </g>
      {/* wood + fiberglass lamination */}
      <g transform="translate(690 230)">
        <rect x={-90} y={-46} width={180} height={16} rx={3} fill="var(--net-amber)" opacity={0.5} />
        <rect x={-90} y={-24} width={180} height={16} rx={3} fill="var(--mod-robotics)" opacity={0.65} />
        <rect x={-90} y={-2} width={180} height={16} rx={3} fill="var(--net-amber)" opacity={0.5} />
        <line x1={-70} y1={40} x2={70} y2={40} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
        <Lbl x={0} y={66} size={12} fill="var(--ink-3)">
          {labels.carbonRod}
        </Lbl>
        <Lbl x={0} y={92} size={13} weight={700} fill="var(--mod-drones-text)">
          {labels.woodName}
        </Lbl>
      </g>
      <Note x={62} y={150} w={250} title={labels.foamTitle} lines={[labels.foamLine1, labels.foamLine2]} color={DR_ACCENT} />
      <Note x={646} y={380} w={252} title={labels.woodTitle} lines={[labels.woodLine1, labels.woodLine2]} color="var(--mod-robotics)" />
      <Lbl x={480} y={352} size={13} fill="var(--ink-3)">
        {labels.methodsHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the designs library ---------- */

function StepLibrary({ labels }: { labels: Record<string, string> }) {
  const cards: Array<{ x: number; y: number; kind: "quad" | "wing" | "vtol" }> = [
    { x: 300, y: 200, kind: "quad" },
    { x: 480, y: 200, kind: "wing" },
    { x: 660, y: 200, kind: "vtol" },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {cards.map((c, i) => (
        <motion.g key={c.kind} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.18, ...DR_EASE }}>
          <rect x={c.x - 72} y={c.y - 48} width={144} height={120} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
          {c.kind === "quad" ? (
            <g transform={`translate(${c.x} ${c.y - 6})`}>
              {[-26, 26].map((dx) =>
                [-26, 26].map((dy) => (
                  <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={9} fill="none" stroke={DR_ACCENT} strokeWidth={1.6} />
                ))
              )}
              <rect x={-9} y={-9} width={18} height={18} rx={5} fill="none" stroke={DR_ACCENT} strokeWidth={1.6} />
            </g>
          ) : null}
          {c.kind === "wing" ? (
            <g transform={`translate(${c.x} ${c.y - 6})`}>
              <path d="M -46 6 C -20 -10 20 -10 46 -2 L 40 10 L -40 10 Z" fill="none" stroke={DR_ACCENT} strokeWidth={1.8} />
              <path d="M -30 -4 L -34 -20 L -26 -20 L -18 -6 Z" fill="none" stroke={DR_ACCENT} strokeWidth={1.4} />
            </g>
          ) : null}
          {c.kind === "vtol" ? (
            <g transform={`translate(${c.x} ${c.y - 6})`}>
              <path d="M -46 8 C -20 -6 20 -6 46 0 L 40 10 L -40 10 Z" fill="none" stroke={DR_ACCENT} strokeWidth={1.8} />
              <circle cx={-30} cy={-16} r={8} fill="none" stroke={DR_ACCENT} strokeWidth={1.4} />
              <circle cx={30} cy={-16} r={8} fill="none" stroke={DR_ACCENT} strokeWidth={1.4} />
            </g>
          ) : null}
          <Lbl x={c.x} y={c.y + 52} size={12} fill="var(--ink-3)">
            {c.kind === "quad" ? labels.designQuad : c.kind === "wing" ? labels.designWing : labels.designVtol}
          </Lbl>
        </motion.g>
      ))}
      <Chip x={480} y={140} label="GrabCAD · ~14M" color={DR_ACCENT} fontSize={14} h={32} />
      <Note x={62} y={330} w={250} title={labels.libraryTitle} lines={[labels.libraryLine1, labels.libraryLine2]} color={DR_ACCENT} />
      <Lbl x={480} y={330} size={14} fill="var(--ink-2)">
        {labels.libraryHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: the complete architecture ---------- */

function StepArchitecture({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* aircraft boundary */}
      <rect x={110} y={96} width={470} height={250} rx={18} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.6} strokeDasharray="10 7" opacity={0.75} />
      <Lbl x={345} y={116} size={13} weight={700} fill="var(--mod-drones-text)">
        {labels.onAircraft}
      </Lbl>

      {/* battery → PDB → ESCs → motors */}
      <BatteryGlyph x={170} y={160} cells={4} level={0.85} label="LiPo 4S" />
      <Wire d="M 240 160 C 270 160 290 168 310 176" color="var(--danger)" width={3} flow flowSpeed={4} />
      <Chip x={360} y={176} label="PDB" color="var(--danger)" fontSize={13} h={28} />
      {/* PM tap to the FC */}
      <Wire d="M 360 200 C 360 226 380 240 402 248" color="var(--danger)" width={2} dash="4 4" />
      <Chip x={386} y={228} label="PM" color="var(--danger)" fontSize={11} h={22} />
      {/* four ESC chips */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Chip x={450 + i * 46} y={150} label={`ESC${i + 1}`} color="var(--net-amber)" fontSize={12} h={24} w={42} />
          <Wire d={`M ${450 + i * 46} 166 L ${450 + i * 46} 196`} color="var(--net-amber)" width={1.8} />
          <circle cx={450 + i * 46} cy={212} r={13} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.8} />
          <line x1={450 + i * 46 - 9} y1={212} x2={450 + i * 46 + 9} y2={212} stroke="var(--net-amber)" strokeWidth={2} />
        </g>
      ))}
      <Wire d="M 384 176 C 400 168 410 162 424 150" color="var(--danger)" width={2.4} flow flowSpeed={4} />

      {/* FC — the brain */}
      <rect x={380} y={238} width={130} height={56} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={445} y={260} size={15} weight={700} fill="var(--mod-drones-text)">
        {labels.fc}
      </Lbl>
      <Lbl x={445} y={280} size={12} fill="var(--ink-3)">
        Pixhawk
      </Lbl>
      {/* ESC signal lines from FC */}
      <Wire d="M 445 238 C 445 220 450 210 470 196" color="var(--net-violet)" width={1.6} dash="3 4" />

      {/* RC receiver on board */}
      <Chip x={180} y={290} label="RC Rx" color={DR_ACCENT} fontSize={13} h={28} />
      <Wire d="M 216 290 C 280 290 320 280 380 266" color={DR_ACCENT} width={2} flow flowSpeed={3} />

      {/* telemetry air unit */}
      <Chip x={530} y={300} label="TM AIR" color="var(--net-cyan)" fontSize={12} h={26} />
      <Wire d="M 510 296 C 495 296 480 292 456 284" color="var(--net-cyan)" width={2} flow flowSpeed={3} />

      {/* ground band */}
      <rect x={110} y={392} width={740} height={112} rx={18} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} opacity={0.7} />
      <Lbl x={480} y={412} size={13} weight={700} fill="var(--ink-2)">
        {labels.onGround}
      </Lbl>
      {/* RC transmitter */}
      <AntennaGlyph x={180} y={470} color={DR_ACCENT} />
      <Chip x={180} y={436} label="RC Tx" color={DR_ACCENT} fontSize={13} h={26} />
      {/* radio link Rx↔Tx */}
      <Wire d="M 180 388 L 180 318" color="var(--net-violet)" width={1.8} dash="2 6" />
      {/* GCS laptop */}
      <Chip x={480} y={452} label={labels.gcs} color="var(--net-cyan)" fontSize={13} h={30} w={150} />
      <Chip x={480} y={490} label="TM GND" color="var(--net-cyan)" fontSize={11} h={22} />
      <AntennaGlyph x={420} y={470} color="var(--net-cyan)" />
      {/* telemetry link */}
      <Wire d="M 540 388 C 545 360 540 340 534 316" color="var(--net-cyan)" width={1.8} dash="2 6" />

      {/* legend */}
      <Note x={700} y={120} w={200} title={labels.legendTitle} lines={[labels.legendLine1, labels.legendLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 5: takeoff — everything alive ---------- */

function StepTakeoff({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  const rise = 14 + t * 60;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* ground */}
      <GroundLine y={452} />
      {/* the complete aircraft rises */}
      <motion.g animate={{ y: -rise }} transition={{ ...DR_EASE, duration: 1.4 }}>
        <QuadTop x={480} y={330} arm={74} motorSpeeds={[0.9, 0.9, 0.9, 0.9]} color={DR_ACCENT} />
      </motion.g>
      {/* command link from the left (RC) */}
      <FlowDot path="M 120 300 C 220 300 320 310 392 318" dur={2.2} index={0} count={3} color={DR_ACCENT} r={3.2} trail />
      <FlowDot path="M 120 300 C 220 300 320 310 392 318" dur={2.2} index={1} count={3} color={DR_ACCENT} r={3.2} trail />
      <Chip x={120} y={300} label="RC" color={DR_ACCENT} fontSize={12} h={26} />
      {/* telemetry link from the right (GCS) */}
      <FlowDot path="M 840 300 C 740 300 640 310 568 318" dur={2.2} index={0} count={3} color="var(--net-cyan)" r={3.2} trail />
      <FlowDot path="M 840 300 C 740 300 640 310 568 318" dur={2.2} index={1} count={3} color="var(--net-cyan)" r={3.2} trail />
      <Chip x={830} y={300} label="GCS" color="var(--net-cyan)" fontSize={12} h={26} />
      {/* power chip below */}
      <Chip x={480} y={480} label={`PWR · ${seriesVoltageLabel(4)}V`} color="var(--danger)" fontSize={12} h={26} />
      <Readout x={68} y={150} label={labels.systemsLabel} value="5 / 5" color="var(--net-green)" w={170} />
      <Lbl x={480} y={200} size={15} weight={700} fill="var(--mod-drones-text)">
        {labels.takeoffHint}
      </Lbl>
    </motion.g>
  );
}

function GroundLine({ y }: { y: number }) {
  return (
    <g>
      <line x1={80} y1={y} x2={880} y2={y} stroke="var(--ink-2)" strokeWidth={2} />
      {Array.from({ length: 28 }, (_, i) => (
        <line key={i} x1={90 + i * 29} y1={y} x2={82 + i * 29} y2={y + 9} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.6} />
      ))}
    </g>
  );
}
