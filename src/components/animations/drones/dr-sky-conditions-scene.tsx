"use client";

/* ============================================================
   DR-SKY-CONDITIONS — guided scene (960×540, VIEW: SIDE)
   The sky is a material, not a backdrop: density columns with
   sized lift arrows, the temperature → density → force chain,
   weather hitting a small aircraft, crosswind bending the
   track with a thrust correction, and the design answer —
   wing angle + frame materials + ANSYS simulation (course p2).
   ============================================================ */

export { DR_SKY_CONDITIONS_SCENE_LABELS } from "./dr-sky-conditions-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  PlaneSide,
  WingSection,
  ForceArrow,
  Readout,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrSkyConditionsScene({ step, stepT, labels }: GuidedSceneProps) {
  const telemetry =
    step === 0
      ? [
          { label: labels.telTemp, value: "20°C" },
          { label: labels.telDens, value: "1.20" },
          { label: labels.telWind, value: "4 m/s" },
        ]
      : step === 1
        ? [
            { label: labels.telTemp, value: "38°C" },
            { label: labels.telDens, value: "1.10" },
            { label: labels.telWind, value: "4 m/s" },
          ]
        : step === 2
          ? [
              { label: labels.telTemp, value: "12°C" },
              { label: labels.telVis, value: "0.3km" },
              { label: labels.telWind, value: "9 m/s" },
            ]
          : step === 3
            ? [
                { label: labels.telTemp, value: "20°C" },
                { label: labels.telDens, value: "1.20" },
                { label: labels.telWind, value: "14m/s" },
              ]
            : [
                { label: labels.telTemp, value: "20°C" },
                { label: labels.telDens, value: "1.20" },
                { label: labels.telSim, value: "≈80%" },
              ];

  return (
    <Sheet title={labels.title} dwg="DR-05 · SKY" view="SIDE" horizon telemetry={telemetry}>
      {step === 0 ? <StepDensity labels={labels} /> : null}
      {step === 1 ? <StepTemperature labels={labels} stepT={stepT} /> : null}
      {step === 2 ? <StepWeather labels={labels} /> : null}
      {step === 3 ? <StepWind labels={labels} stepT={stepT} /> : null}
      {step === 4 ? <StepDesign labels={labels} stepT={stepT} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: two air columns, two lift answers ---------- */

function StepDensity({ labels }: { labels: Record<string, string> }) {
  /* dense column: a packed grid — thin column: a few drifters */
  const dense = Array.from({ length: 20 }, (_, i) => ({
    x: 348 + (i % 4) * 32 + (i % 2) * 4,
    y: 166 + Math.floor(i / 4) * 33,
  }));
  const thin = [
    [534, 172],
    [588, 196],
    [622, 168],
    [556, 238],
    [604, 276],
    [532, 300],
    [626, 312],
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the two columns */}
      <rect x={330} y={150} width={140} height={180} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="5 6" opacity={0.7} />
      <rect x={520} y={150} width={120} height={180} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="5 6" opacity={0.7} />
      {dense.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.6} fill="var(--net-cyan)" opacity={0.85} />
      ))}
      {thin.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill="var(--net-cyan)" opacity={0.45} />
      ))}
      {/* same wing, different lift */}
      <WingSection x={400} y={298} w={110} />
      <WingSection x={580} y={298} w={110} />
      <ForceArrow x={400} y={272} dx={0} dy={-80} label={labels.liftBig} color="var(--net-green)" width={4} shaftClass="lift-dense" />
      <ForceArrow x={580} y={272} dx={0} dy={-34} label={labels.liftSmall} color="var(--danger)" width={4} shaftClass="lift-thin" />
      <Chip x={400} y={130} label={labels.chipDense} color="var(--net-green)" fontSize={13} h={30} />
      <Chip x={580} y={130} label={labels.chipThin} color="var(--danger)" fontSize={13} h={30} />
      <Note x={62} y={140} w={250} title={labels.densTitle} lines={[labels.densLine1, labels.densLine2]} color={DR_ACCENT} />
      <Note x={646} y={140} w={250} title={labels.dens2Title} lines={[labels.dens2Line1, labels.dens2Line2]} color="var(--net-cyan)" />
    </motion.g>
  );
}

/* ---------- Step 2: heat → density → force, as a live chain ---------- */

function StepTemperature({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  const h = 22 + t * 96;
  const tempVal = Math.round(20 + t * 18);
  const parts = Array.from({ length: 12 }, (_, i) => ({
    x: 495 + (i % 4) * 36 + t * ((i * 7) % 30),
    y: 172 + Math.floor(i / 4) * 40 + t * ((i * 5) % 28),
  }));
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={112} size={15} fill="var(--ink-2)">
        {labels.heatHint}
      </Lbl>
      {/* thermometer */}
      <g>
        <rect x={342} y={168} width={16} height={122} rx={8} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} className="dw-elev" />
        <rect x={345} y={290 - h} width={10} height={h} rx={5} fill={DR_ACCENT} className="thermometer-column" />
        <circle cx={350} cy={296} r={11} fill={DR_ACCENT} />
        <line x1={358} y1={224} x2={364} y2={224} stroke="var(--ink-3)" strokeWidth={1.2} />
        <line x1={358} y1={192} x2={364} y2={192} stroke="var(--ink-3)" strokeWidth={1.2} />
        <Lbl x={368} y={228} size={11} fill="var(--ink-3)" anchor="start">
          30°
        </Lbl>
        <Lbl x={368} y={196} size={11} fill="var(--ink-3)" anchor="start">
          35°
        </Lbl>
        <Lbl x={350} y={150} size={14} weight={700} fill={DR_ACCENT}>
          {`${tempVal}°C`}
        </Lbl>
      </g>
      {/* the expanding particle box */}
      <rect x={480} y={160} width={160} height={160} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="5 6" opacity={0.7} />
      {parts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.8} fill="var(--net-cyan)" opacity={0.8} />
      ))}
      {/* the chain of effect */}
      <Chip x={400} y={412} label={labels.chainHeat} color="var(--net-amber)" fontSize={13} h={30} />
      <Chip x={520} y={412} label={labels.chainDens} color="var(--net-cyan)" fontSize={13} h={30} />
      <Chip x={645} y={412} label={labels.chainLift} color={DR_ACCENT} fontSize={13} h={30} />
      <Wire d="M 441 412 L 480 412" color="var(--ink-3)" width={1.8} />
      <path d="M 483 412 l -8 -5 v 10 Z" fill="var(--ink-3)" />
      <Wire d="M 557 412 L 591 412" color="var(--ink-3)" width={1.8} />
      <path d="M 594 412 l -8 -5 v 10 Z" fill="var(--ink-3)" />
      <Note x={62} y={150} w={250} title={labels.heatTitle} lines={[labels.heatLine1, labels.heatLine2]} color="var(--net-amber)" />
      <Note x={646} y={150} w={250} title={labels.heat2Title} lines={[labels.heat2Line1, labels.heat2Line2]} color="var(--net-cyan)" />
    </motion.g>
  );
}

/* ---------- Step 3: rain, fog and snow against a small aircraft ---------- */

function StepWeather({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* rain — slanted streaks */}
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={`r${i}`}
          x1={460 + i * 20}
          y1={148}
          x2={448 + i * 20}
          y2={192}
          stroke="var(--net-cyan)"
          strokeWidth={1.6}
          opacity={0.55}
          strokeLinecap="round"
        />
      ))}
      {/* snow */}
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={`s${i}`} cx={480 + i * 36} cy={204 + (i % 2) * 8} r={2.6} fill="var(--net-violet)" opacity={0.8} />
      ))}
      {/* the aircraft in the weather */}
      <PlaneSide x={560} y={244} scale={0.8} label={labels.planeLabel} />
      {/* the fog band swallowing the landmarks */}
      <rect x={430} y={292} width={264} height={26} rx={8} fill="var(--net-violet)" opacity={0.16} />
      <rect x={452} y={306} width={220} height={16} rx={6} fill="var(--net-violet)" opacity={0.1} />
      {/* weather chips + gauges */}
      <Chip x={470} y={128} label={labels.chipRain} color="var(--net-cyan)" fontSize={13} h={30} />
      <Chip x={575} y={128} label={labels.chipFog} color="var(--net-violet)" fontSize={13} h={30} />
      <Chip x={680} y={128} label={labels.chipSnow} color="var(--net-violet)" fontSize={13} h={30} />
      <Readout x={700} y={160} w={160} label={labels.visLabel} value="0.3km" color="var(--danger)" />
      <Readout x={700} y={226} w={160} label={labels.resLabel} value="▲" color="var(--net-amber)" />
      <Note x={62} y={140} w={250} title={labels.wxTitle} lines={[labels.wxLine1, labels.wxLine2]} color="var(--net-cyan)" />
    </motion.g>
  );
}

/* ---------- Step 4: crosswind bends the track, thrust corrects ---------- */

function StepWind({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  /* S087: the wind strengthens with the beat and the compensating push
     grows WITH it — wind ↑ ⇒ correction ↑, the scene's monotonic law */
  const t = stepT ?? 1;
  const gust = 55 + t * 55;
  const push = 50 + t * 85;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={116} size={15} fill="var(--ink-2)">
        {labels.windHint}
      </Lbl>
      {/* wind arrows sweeping from the side */}
      <ForceArrow x={150} y={260} dx={gust} dy={0} color="var(--net-cyan)" width={3.5} />
      <ForceArrow x={150} y={305} dx={gust} dy={0} label={labels.windLabel} color="var(--net-cyan)" width={3.5} shaftClass="wind-vector" />
      <ForceArrow x={150} y={350} dx={gust} dy={0} color="var(--net-cyan)" width={3.5} />
      <PlaneSide x={480} y={290} scale={0.95} />
      {/* the bent track + the target */}
      <path d="M 579 290 C 650 300 684 338 676 388" fill="none" stroke="var(--net-amber)" strokeWidth={2.4} strokeDasharray="7 6" opacity={0.9} />
      <circle cx={676} cy={396} r={6} fill="none" stroke="var(--net-amber)" strokeWidth={2} />
      <line x1={670} y1={396} x2={682} y2={396} stroke="var(--net-amber)" strokeWidth={1.6} />
      <line x1={676} y1={390} x2={676} y2={402} stroke="var(--net-amber)" strokeWidth={1.6} />
      <Lbl x={676} y={424} size={12.5} fill="var(--net-amber)">
        {labels.targetLabel}
      </Lbl>
      {/* the correction arrow — length follows the wind */}
      <ForceArrow x={460} y={262} dx={push} dy={-(20 + t * 36)} label={labels.corrLabel} color="var(--net-green)" width={4} shaftClass="corr-vector" />
      <Note x={62} y={150} w={250} title={labels.windTitle} lines={[labels.windLine1, labels.windLine2]} color="var(--net-cyan)" />
      <Note x={646} y={150} w={250} title={labels.wind2Title} lines={[labels.wind2Line1, labels.wind2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 5: design answers — angle, materials, simulation ---------- */

function StepDesign({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  const t = stepT ?? 1;
  const ang = -5 + 12 * t;
  const aoa = Math.round(6 + t * 8);
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={116} size={15} fill="var(--ink-2)">
        {labels.designHint}
      </Lbl>
      {/* the wing pitches up as the beat plays */}
      <motion.g animate={{ rotate: ang }} transition={DR_EASE} style={{ transformOrigin: "400px 290px" }}>
        <WingSection x={400} y={290} w={230} />
      </motion.g>
      {/* the airstream feeding it */}
      <FlowDot path="M 160 268 C 220 266 250 264 272 262" dur={3.6} index={0} count={2} color="var(--net-cyan)" r={2.8} trail />
      <FlowDot path="M 160 268 C 220 266 250 264 272 262" dur={3.6} index={1} count={2} color="var(--net-cyan)" r={2.8} trail />
      <FlowDot path="M 160 288 C 220 286 250 284 272 282" dur={4.6} index={0} count={2} color="var(--ink-3)" r={2.6} />
      <FlowDot path="M 160 288 C 220 286 250 284 272 282" dur={4.6} index={1} count={2} color="var(--ink-3)" r={2.6} />
      {/* lift grows with the angle */}
      <ForceArrow x={400} y={250} dx={0} dy={-(55 + t * 45)} label={labels.liftLabel} color="var(--net-green)" width={4} shaftClass="design-lift-vector" />
      <Chip x={400} y={355} label={labels.chipAoA} color={DR_ACCENT} fontSize={13} h={30} />
      <Lbl x={400} y={386} size={14} weight={700} fill={DR_ACCENT}>
        {`${aoa}°`}
      </Lbl>
      {/* materials + the simulation chip — Q1.6: the chip stack starts at
          y=300, below the maximum grown extent of the right-hand note
          (y=140 + ~150 measured worst case), so no note line can ever
          reach the PLA chip regardless of language wrap count */}
      <Chip x={740} y={300} label={labels.chipPla} color="var(--net-amber)" fontSize={13} h={30} />
      <Chip x={740} y={345} label={labels.chipCarbon} color="var(--net-violet)" fontSize={13} h={30} />
      <Chip x={740} y={390} label={labels.chipAbs} color="var(--net-amber)" fontSize={13} h={30} />
      <Chip x={540} y={435} label={labels.chipAnsys} color="var(--net-green)" fontSize={13} h={30} />
      <Note x={62} y={140} w={250} title={labels.designTitle} lines={[labels.designLine1, labels.designLine2]} color={DR_ACCENT} />
      <Note x={646} y={140} w={250} title={labels.design2Title} lines={[labels.design2Line1, labels.design2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}
