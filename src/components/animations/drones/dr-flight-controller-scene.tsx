"use client";

/* ============================================================
   DR-FLIGHT-CONTROLLER — guided scene (960×540, VIEW: SYSTEM)
   The drone's brain: an Arduino-like board carrying sensors
   and factory firmware. The four functions light around it,
   the motion sensors (gyro + accelerometer) stream into it,
   the position crew (barometer, magnetometer, GPS, optional
   airspeed) feeds it from below, and the closing beat weighs
   the two form factors and the brand shelf (Pixhawk,
   BetaFlight, DJI NAZA).
   ============================================================ */

export { DR_FLIGHT_CONTROLLER_SCENE_LABELS } from "./dr-flight-controller-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrFlightControllerScene({ step, labels }: GuidedSceneProps) {
  return (
    <Sheet
      title={labels.title}
      dwg="DR-12 · FLIGHT CONTROLLER"
      view="SYSTEM"
      telemetry={[
        { label: labels.telAxes, value: "3" },
        { label: labels.telGps, value: "3D" },
        { label: labels.telFc, value: "OK" },
      ]}
    >
      {step === 0 ? <StepBrain labels={labels} /> : null}
      {step === 1 ? <StepFunctions labels={labels} /> : null}
      {step === 2 ? <StepMotion labels={labels} /> : null}
      {step === 3 ? <StepPosition labels={labels} /> : null}
      {step === 4 ? <StepModels labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the brain — board, MCU, layer stack ---------- */

function StepBrain({ labels }: { labels: Record<string, string> }) {
  const layers = [labels.layer1, labels.layer2, labels.layer3];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the FC board */}
      <Lbl x={480} y={178} size={20} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <rect x={330} y={200} width={300} height={180} rx={14} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.4} className="dw-elev" />
      {/* header pins along top and bottom edges */}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={352 + i * 33} y={194} width={8} height={12} rx={2} fill="var(--net-amber)" opacity={0.85} />
          <rect x={352 + i * 33} y={374} width={8} height={12} rx={2} fill="var(--net-amber)" opacity={0.85} />
        </g>
      ))}
      {/* sensor rings around the MCU */}
      <circle cx={480} cy={290} r={84} fill="none" stroke={DR_ACCENT} strokeWidth={1.2} strokeDasharray="4 6" opacity={0.55}>
        <animate attributeName="stroke-dashoffset" values="0;-40" dur="6s" repeatCount="indefinite" />
      </circle>
      <circle cx={480} cy={290} r={62} fill="none" stroke={DR_ACCENT} strokeWidth={1.2} strokeDasharray="4 6" opacity={0.4}>
        <animate attributeName="stroke-dashoffset" values="0;40" dur="5s" repeatCount="indefinite" />
      </circle>
      {/* the MCU heart with a breathing core */}
      <rect x={430} y={260} width={100} height={60} rx={8} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={2} />
      <Lbl x={480} y={282} size={16} weight={700} fill="var(--stage-ink)">
        MCU
      </Lbl>
      <Lbl x={480} y={304} size={11} fill="var(--ink-3)">
        ≈ Arduino
      </Lbl>
      <circle cx={480} cy={290} r={96} fill="none" stroke={DR_ACCENT} strokeWidth={1}>
        <animate attributeName="opacity" values="0.35;0;0.35" dur="3.6s" repeatCount="indefinite" />
      </circle>

      {/* the three layers stacked to the side */}
      <Wire d="M 630 290 C 652 290 664 290 688 290" color="var(--ink-3)" width={1.6} dash="4 5" />
      {layers.map((name, i) => (
        <motion.g key={name} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.18, ...DR_EASE }}>
          <rect x={690} y={206 + i * 56} width={160} height={40} rx={9} fill="var(--card)" stroke={i === 2 ? DR_ACCENT : "var(--hairline)"} strokeWidth={1.6} />
          <rect x={690} y={206 + i * 56} width={4} height={40} rx={2} fill={DR_ACCENT} opacity={0.8} />
          <Lbl x={770} y={227 + i * 56} size={13} weight={700} fill="var(--ink-2)">
            {name}
          </Lbl>
        </motion.g>
      ))}

      <Note x={62} y={128} w={250} title={labels.brainTitle} lines={[labels.brainLine1, labels.brainLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 2: the four functions around the FC ---------- */

function StepFunctions({ labels }: { labels: Record<string, string> }) {
  const fns = [
    { x: 370, y: 170, name: labels.fnCmd },
    { x: 590, y: 170, name: labels.fnPos },
    { x: 370, y: 350, name: labels.fnAlt },
    { x: 590, y: 350, name: labels.fnAuto },
  ];
  const wires = [
    "M 370 188 C 370 214 402 216 424 232",
    "M 590 188 C 590 214 558 216 536 232",
    "M 370 332 C 370 306 402 304 424 288",
    "M 590 332 C 590 306 558 304 536 288",
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the FC core */}
      <rect x={380} y={228} width={200} height={64} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.4} className="dw-elev" />
      <Lbl x={480} y={261} size={17} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <Lbl x={480} y={283} size={12} fill="var(--ink-3)">
        {labels.functionsHint}
      </Lbl>

      {fns.map((f, i) => (
        <g key={f.name}>
          <Wire d={wires[i]} color={DR_ACCENT} width={1.8} />
          {/* the duty lights up in turn, one second apart */}
          <rect x={f.x - 52} y={f.y - 14} width={104} height={28} rx={14} fill={DR_ACCENT}>
            <animate attributeName="opacity" values="0;0.42;0" begin={`${i * 1.1}s`} dur="4.4s" repeatCount="indefinite" />
          </rect>
          <Chip x={f.x} y={f.y} label={f.name} color={DR_ACCENT} fontSize={13} h={28} w={104} />
          <Lbl x={f.x + 64} y={f.y - 8} size={11} fill="var(--ink-3)">
            {`${i + 1}`}
          </Lbl>
        </g>
      ))}

      <Note x={62} y={340} w={250} title={labels.fnTitle} lines={[labels.fnLine1, labels.fnLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: the motion sensors ---------- */

function StepMotion({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the gyroscope — three rotating axis rings */}
      <g>
        {[
          { r: 66, dur: 7, dir: 1 },
          { r: 48, dur: 5, dir: -1 },
          { r: 30, dur: 3.4, dir: 1 },
        ].map((ring, i) => (
          <g key={i}>
            <animateTransform attributeName="transform" type="rotate" from={`0 300 300`} to={`${ring.dir * 360} 300 300`} dur={`${ring.dur}s`} repeatCount="indefinite" />
            <circle cx={300} cy={300} r={ring.r} fill="none" stroke={DR_ACCENT} strokeWidth={1.8} opacity={0.75} strokeDasharray={i === 0 ? "60 22" : undefined} />
            <line x1={300} y1={300 - ring.r} x2={300} y2={300 - ring.r + 12} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
          </g>
        ))}
        <circle cx={300} cy={300} r={7} fill={DR_ACCENT} />
      </g>
      <Chip x={300} y={398} label="GYRO" color={DR_ACCENT} fontSize={12.5} h={26} />

      {/* the accelerometer — three acceleration arrows */}
      <rect x={660} y={280} width={40} height={40} rx={7} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
      <g stroke={DR_ACCENT} strokeWidth={2.4} strokeLinecap="round">
        <line x1={700} y1={300} x2={748} y2={300} />
        <line x1={680} y1={280} x2={680} y2={234} />
        <line x1={660} y1={310} x2={628} y2={342} />
      </g>
      <g fill={DR_ACCENT}>
        <path d="M 756 300 l -10 -6 v 12 Z" />
        <path d="M 680 226 l -6 10 h 12 Z" />
        <path d="M 622 348 l 10 -3.5 l -3.5 10 Z" />
      </g>
      <Chip x={680} y={398} label="ACCEL" color={DR_ACCENT} fontSize={12.5} h={26} />

      {/* both streams flow into the FC */}
      <rect x={420} y={250} width={120} height={60} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={480} y={272} size={16} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <Lbl x={480} y={294} size={11} fill="var(--ink-3)">
        1kHz
      </Lbl>
      <Wire d="M 366 292 C 386 290 400 286 420 282" color="var(--net-violet)" width={2} flow flowSpeed={2.6} />
      <FlowDot path="M 366 292 C 386 290 400 286 420 282" dur={1.8} index={0} count={2} color="var(--net-violet)" r={3} trail />
      <FlowDot path="M 366 292 C 386 290 400 286 420 282" dur={1.8} index={1} count={2} color="var(--net-violet)" r={3} trail />
      <Wire d="M 658 296 C 620 292 580 292 540 288" color="var(--net-violet)" width={2} flow flowSpeed={2.6} />
      <FlowDot path="M 658 296 C 620 292 580 292 540 288" dur={1.8} index={0} count={2} color="var(--net-violet)" r={3} trail />
      <FlowDot path="M 658 296 C 620 292 580 292 540 288" dur={1.8} index={1} count={2} color="var(--net-violet)" r={3} trail />

      <Lbl x={480} y={212} size={13} weight={700} fill="var(--net-violet)">
        {labels.updateTag}
      </Lbl>
      <Lbl x={480} y={352} size={12} fill="var(--ink-3)">
        X · Y · Z
      </Lbl>
      <Note x={62} y={128} w={250} title={labels.motionTitle} lines={[labels.motionLine1, labels.motionLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 4: the altitude & position crew ---------- */

function StepPosition({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* FC at the top of the sensing web */}
      <rect x={400} y={153} width={160} height={54} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={480} y={181} size={16} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>

      {/* barometer — a living pressure column */}
      <Wire d="M 440 207 C 392 240 310 240 252 276" color="var(--net-cyan)" width={1.8} />
      <rect x={230} y={280} width={22} height={110} rx={5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      <rect x={233} y={330} width={16} height={57} rx={3} fill="var(--net-cyan)">
        <animate attributeName="y" values="330;312;330;344;330" dur="5s" repeatCount="indefinite" />
        <animate attributeName="height" values="57;75;57;43;57" dur="5s" repeatCount="indefinite" />
      </rect>
      <line x1={222} y1={280} x2={260} y2={280} stroke="var(--ink-3)" strokeWidth={1.6} />
      <Lbl x={240} y={388} size={12} weight={700} fill="var(--mod-drones-text)">
        BARO
      </Lbl>
      <Lbl x={240} y={414} size={12} fill="var(--ink-3)">
        {labels.baroCap}
      </Lbl>

      {/* magnetometer — a compass needle seeking north */}
      <Wire d="M 470 207 C 448 236 424 256 406 288" color="var(--net-cyan)" width={1.8} />
      <circle cx={400} cy={330} r={40} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} className="dw-elev" />
      <Lbl x={426} y={300} size={11} fill="var(--ink-3)">
        N
      </Lbl>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-18 400 330; 14 400 330; -18 400 330" dur="6s" repeatCount="indefinite" />
        <path d="M 400 298 L 408 330 L 400 362 L 392 330 Z" fill="var(--net-violet)" opacity={0.8} />
        <circle cx={400} cy={330} r={4} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.4} />
      </g>
      <Lbl x={400} y={388} size={12} weight={700} fill="var(--mod-drones-text)">
        MAG
      </Lbl>
      <Lbl x={400} y={414} size={12} fill="var(--ink-3)">
        {labels.magCap}
      </Lbl>

      {/* GPS — satellite above a pinned position dot */}
      <Wire d="M 500 207 C 520 228 540 238 556 246" color="var(--net-cyan)" width={1.8} />
      <g>
        <rect x={546} y={248} width={30} height={18} rx={4} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} />
        <rect x={528} y={250} width={14} height={14} rx={2} fill={DR_ACCENT} opacity={0.6} />
        <rect x={580} y={250} width={14} height={14} rx={2} fill={DR_ACCENT} opacity={0.6} />
      </g>
      <line x1={556} y1={266} x2={560} y2={358} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" />
      <circle cx={560} cy={368} r={11} fill="none" stroke={DR_ACCENT} strokeWidth={1.4} opacity={0.6} />
      <circle cx={560} cy={368} r={5} fill={DR_ACCENT}>
        <animate attributeName="r" values="5;7;5" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <Lbl x={560} y={388} size={12} weight={700} fill="var(--mod-drones-text)">
        GPS
      </Lbl>
      <Lbl x={560} y={414} size={12} fill="var(--ink-3)">
        {labels.gpsCap}
      </Lbl>

      {/* airspeed — optional, drawn faded */}
      <Wire d="M 520 207 C 600 232 680 262 718 312" color="var(--ink-3)" width={1.4} dash="4 5" opacity={0.55} />
      <g opacity={0.45}>
        <Chip x={720} y={330} label="ASPD" color={DR_ACCENT} fontSize={12.5} h={26} />
        <Lbl x={720} y={388} size={12} weight={700} fill="var(--mod-drones-text)">
          AIR
        </Lbl>
      </g>
      <Lbl x={720} y={414} size={12} fill="var(--ink-3)">
        {labels.airCap}
      </Lbl>

      <Note x={62} y={128} w={250} title={labels.posTitle} lines={[labels.posLine1, labels.posLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 5: form factors + the brand shelf ---------- */

function StepModels({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* square board — the multirotor shape */}
      <rect x={325} y={205} width={110} height={110} rx={10} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      {[
        [341, 221],
        [419, 221],
        [341, 299],
        [419, 299],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.4} />
      ))}
      <rect x={358} y={244} width={44} height={32} rx={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <Lbl x={380} y={345} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.shapeSquare}
      </Lbl>

      {/* rectangular board — both families */}
      <rect x={560} y={222} width={160} height={84} rx={10} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      {[
        [576, 238],
        [704, 238],
        [576, 290],
        [704, 290],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.4} />
      ))}
      <rect x={608} y={248} width={64} height={32} rx={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <Lbl x={640} y={345} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.shapeRect}
      </Lbl>

      {/* the brand shelf */}
      <Chip x={330} y={410} label="Pixhawk · 150–200$" color={DR_ACCENT} fontSize={13} h={30} />
      <Chip x={520} y={410} label="BetaFlight" color="var(--net-cyan)" fontSize={13} h={30} />
      <Chip x={700} y={410} label="DJI NAZA" color="var(--net-violet)" fontSize={13} h={30} />

      <Lbl x={480} y={465} size={13} fill="var(--ink-2)">
        {labels.choiceHint}
      </Lbl>
      <Note x={62} y={128} w={250} title={labels.modelsTitle} lines={[labels.modelsLine1, labels.modelsLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}
