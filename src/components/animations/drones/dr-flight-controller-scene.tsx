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

   Q4.7h — worst-first primitive migration #8, the last of the
   camera-free eight (Q2 rank): every text floor 13.5 (≥12.3 px
   effective under the k=2.6 phone camera cap, ≥13.4 at 1440)
   and each step frames a ≤360×203 active core — s1 the FC
   board itself (the firmware stack rides the narration panel),
   s2 the four duties tightened around the core, s3 the two
   sensor streams flowing into the FC (glyphs stay outside),
   s4 the position crew as four tight columns, s5 the two form
   factors (brand shelf rides the panel) — focus-rects.ts →
   docs/adr/0013-phone-strategy.md.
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

/** smooth 0..1 ramp — the stepT beat for the four-duties sequence */
function sm(t: number, a: number, b: number): number {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

export function DrFlightControllerScene({ step, stepT, labels }: GuidedSceneProps) {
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
      {step === 1 ? <StepFunctions labels={labels} stepT={stepT} /> : null}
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
      {/* the FC board — the framed core */}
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
      {/* sensor rings around the MCU — P03-B2: the marching dash rings
          were SMIL dashoffset 0;-40 dur=6s / 0;40 dur=5s and the halo was
          SMIL opacity 0.35;0;0.35 dur=3.6s; dash period (4+6=10) makes
          ±40 four full periods, so all three framer loops wrap seamlessly */}
      <motion.circle
        cx={480}
        cy={290}
        r={84}
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={1.2}
        strokeDasharray="4 6"
        opacity={0.55}
        animate={{ strokeDashoffset: [0, -40] }}
        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
      />
      <motion.circle
        cx={480}
        cy={290}
        r={62}
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={1.2}
        strokeDasharray="4 6"
        opacity={0.4}
        animate={{ strokeDashoffset: [0, 40] }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
      />
      {/* the MCU heart with a breathing core */}
      <rect x={430} y={260} width={100} height={60} rx={8} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={2} />
      <Lbl x={480} y={282} size={16} weight={700} fill="var(--stage-ink)">
        MCU
      </Lbl>
      <Lbl x={480} y={304} size={13.5} fill="var(--ink-3)">
        ≈ Arduino
      </Lbl>
      {/* the MCU heart's breathing halo — P03-B2: was SMIL opacity
          0.35;0;0.35 dur=3.6s, same period on a framer loop */}
      <motion.circle
        cx={480}
        cy={290}
        r={96}
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={1}
        animate={{ opacity: [0.35, 0, 0.35] }}
        transition={{ repeat: Infinity, duration: 3.6, ease: "linear" }}
      />

      {/* the three layers stacked to the side (desktop; the
         narration panel carries them on phone) */}
      <Wire d="M 630 290 C 652 290 664 290 688 290" color="var(--ink-3)" width={1.6} dash="4 5" />
      {layers.map((name, i) => (
        <motion.g key={name} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.18, ...DR_EASE }}>
          <rect x={690} y={206 + i * 56} width={160} height={40} rx={9} fill="var(--card)" stroke={i === 2 ? DR_ACCENT : "var(--hairline)"} strokeWidth={1.6} />
          <rect x={690} y={206 + i * 56} width={4} height={40} rx={2} fill={DR_ACCENT} opacity={0.8} />
          <Lbl x={770} y={227 + i * 56} size={13.5} weight={700} fill="var(--ink-2)">
            {name}
          </Lbl>
        </motion.g>
      ))}

      <Note x={62} y={128} w={250} title={labels.brainTitle} lines={[labels.brainLine1, labels.brainLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 2: the four functions around the FC ---------- */

function StepFunctions({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  /* P03-B2: the four duties light IN TURN on the step beat and stay lit
     (was a free-running SMIL highlight loop 0;0.42;0 dur=4.4s begin=i·1.1s
     that restarted mid-step, so a learner entering at t=3s saw duty 3
     first). Ramp windows: duty i lights at t=0.16+i·0.2 → 0.3+i·0.2.
     Frozen stepT (t=1) shows all four lit at the old 0.42 peak. */
  const t = stepT ?? 1;
  const fns = [
    { x: 370, y: 175, name: labels.fnCmd },
    { x: 590, y: 175, name: labels.fnPos },
    { x: 370, y: 345, name: labels.fnAlt },
    { x: 590, y: 345, name: labels.fnAuto },
  ];
  const wires = [
    "M 370 193 C 370 214 402 216 424 232",
    "M 590 193 C 590 214 558 216 536 232",
    "M 370 327 C 370 306 402 304 424 288",
    "M 590 327 C 590 306 558 304 536 288",
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the FC core */}
      <rect x={380} y={228} width={200} height={64} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.4} className="dw-elev" />
      <Lbl x={480} y={261} size={17} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <Lbl x={480} y={283} size={13.5} fill="var(--ink-3)">
        {labels.functionsHint}
      </Lbl>

      {fns.map((f, i) => {
        const lit = 0.42 * sm(t, 0.16 + i * 0.2, 0.3 + i * 0.2);
        return (
          <g key={f.name}>
            <Wire d={wires[i]} color={DR_ACCENT} width={1.8} />
            {/* the duty lights up in turn, one beat apart (stepT-anchored) */}
            <rect x={f.x - 52} y={f.y - 14} width={104} height={28} rx={14} fill={DR_ACCENT} opacity={lit} />
            <Chip x={f.x} y={f.y} label={f.name} color={DR_ACCENT} fontSize={13.5} h={28} w={104} />
            <Lbl x={f.x + 64} y={f.y - 8} size={13.5} fill="var(--ink-3)">
              {`${i + 1}`}
            </Lbl>
          </g>
        );
      })}

      <Note x={62} y={340} w={250} title={labels.fnTitle} lines={[labels.fnLine1, labels.fnLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 3: the motion sensors ---------- */

function StepMotion({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the gyroscope — three rotating axis rings (left of the
         core; its stream enters the frame) */}
      <g>
        {/* P03-B2: the gyro rings were SMIL rotate 0→dir·360 around
            (300,300) dur=7/5/3.4s — same CW/CCW law and periods on framer
            loops (0≡360 seamless) */}
        {[
          { r: 66, dur: 7, dir: 1 },
          { r: 48, dur: 5, dir: -1 },
          { r: 30, dur: 3.4, dir: 1 },
        ].map((ring, i) => (
          <motion.g
            key={i}
            animate={{ rotate: ring.dir * 360 }}
            transition={{ repeat: Infinity, duration: ring.dur, ease: "linear" }}
            style={{ transformOrigin: "300px 300px" }}
          >
            <circle cx={300} cy={300} r={ring.r} fill="none" stroke={DR_ACCENT} strokeWidth={1.8} opacity={0.75} strokeDasharray={i === 0 ? "60 22" : undefined} />
            <line x1={300} y1={300 - ring.r} x2={300} y2={300 - ring.r + 12} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
          </motion.g>
        ))}
        <circle cx={300} cy={300} r={7} fill={DR_ACCENT} />
      </g>
      <Chip x={300} y={398} label="GYRO" color={DR_ACCENT} fontSize={13.5} h={26} />

      {/* the accelerometer — three acceleration arrows (right of
         the core; its stream enters the frame) */}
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
      <Chip x={680} y={398} label="ACCEL" color={DR_ACCENT} fontSize={13.5} h={26} />

      {/* both streams flow into the FC — the framed core */}
      <rect x={420} y={250} width={120} height={60} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={480} y={272} size={16} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <Lbl x={480} y={294} size={13.5} fill="var(--ink-3)">
        1kHz
      </Lbl>
      <Wire d="M 366 292 C 386 290 400 286 420 282" color="var(--net-violet)" width={2} flow flowSpeed={2.6} />
      <FlowDot path="M 366 292 C 386 290 400 286 420 282" dur={1.8} index={0} count={2} color="var(--net-violet)" r={3} trail />
      <FlowDot path="M 366 292 C 386 290 400 286 420 282" dur={1.8} index={1} count={2} color="var(--net-violet)" r={3} trail />
      <Wire d="M 658 296 C 620 292 580 292 540 288" color="var(--net-violet)" width={2} flow flowSpeed={2.6} />
      <FlowDot path="M 658 296 C 620 292 580 292 540 288" dur={1.8} index={0} count={2} color="var(--net-violet)" r={3} trail />
      <FlowDot path="M 658 296 C 620 292 580 292 540 288" dur={1.8} index={1} count={2} color="var(--net-violet)" r={3} trail />

      <Lbl x={480} y={212} size={13.5} weight={700} fill="var(--net-violet)">
        {labels.updateTag}
      </Lbl>
      <Lbl x={480} y={352} size={13.5} fill="var(--ink-3)">
        X · Y · Z
      </Lbl>
      <Note x={62} y={128} w={250} title={labels.motionTitle} lines={[labels.motionLine1, labels.motionLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: the altitude & position crew ---------- */

function StepPosition({ labels }: { labels: Record<string, string> }) {
  /* Q4.7h: the crew as four tight columns (pitch 90) — the FC
     stays above the core, its wires entering from the top */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* FC at the top of the sensing web */}
      <rect x={400} y={153} width={160} height={54} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={480} y={181} size={16} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>

      {/* barometer — a living pressure column */}
      <Wire d="M 440 207 C 390 235 330 260 306 288" color="var(--net-cyan)" width={1.8} />
      <rect x={299} y={290} width={22} height={80} rx={5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      {/* a living pressure column — P03-B2: was SMIL y 330;318;330;338;330
          + height 37;49;37;29;37 dur=5s (bottom edge fixed at 367); both
          tracks ride one framer loop, first==last = seamless */}
      <motion.rect
        x={302}
        y={330}
        width={16}
        height={37}
        rx={3}
        fill="var(--net-cyan)"
        animate={{ y: [330, 318, 330, 338, 330], height: [37, 49, 37, 29, 37] }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
      />
      <line x1={292} y1={290} x2={328} y2={290} stroke="var(--ink-3)" strokeWidth={1.6} />
      <Lbl x={310} y={392} size={13.5} weight={700} fill="var(--mod-drones-text)">
        BARO
      </Lbl>
      <Lbl x={310} y={414} size={13.5} fill="var(--ink-3)">
        {labels.baroCap}
      </Lbl>

      {/* magnetometer — a compass needle seeking north */}
      <Wire d="M 462 207 C 440 240 410 265 388 294" color="var(--net-cyan)" width={1.8} />
      <circle cx={395} cy={330} r={36} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} className="dw-elev" />
      <Lbl x={415} y={306} size={13.5} fill="var(--ink-3)">
        N
      </Lbl>
      {/* P03-B2: the seeking needle was SMIL rotate -18;14;-18 around
          (395,330) dur=6s — same swing on a framer loop */}
      <motion.g animate={{ rotate: [-18, 14, -18] }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }} style={{ transformOrigin: "395px 330px" }}>
        <path d="M 395 300 L 403 330 L 395 360 L 387 330 Z" fill="var(--net-violet)" opacity={0.8} />
        <circle cx={395} cy={330} r={4} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.4} />
      </motion.g>
      <Lbl x={395} y={392} size={13.5} weight={700} fill="var(--mod-drones-text)">
        MAG
      </Lbl>
      <Lbl x={395} y={414} size={13.5} fill="var(--ink-3)">
        {labels.magCap}
      </Lbl>

      {/* GPS — satellite above a pinned position dot */}
      <Wire d="M 486 207 C 486 220 486 235 486 248" color="var(--net-cyan)" width={1.8} />
      <g>
        <rect x={470} y={250} width={30} height={18} rx={4} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} />
        <rect x={452} y={252} width={14} height={14} rx={2} fill={DR_ACCENT} opacity={0.6} />
        <rect x={504} y={252} width={14} height={14} rx={2} fill={DR_ACCENT} opacity={0.6} />
      </g>
      <line x1={485} y1={268} x2={486} y2={352} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" />
      <circle cx={486} cy={362} r={11} fill="none" stroke={DR_ACCENT} strokeWidth={1.4} opacity={0.6} />
      {/* P03-B2: the pinned position dot was SMIL r 5;7;5 dur=2.6s — same
          pulse on a framer loop */}
      <motion.circle cx={486} cy={362} r={5} fill={DR_ACCENT} animate={{ r: [5, 7, 5] }} transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }} />
      <Lbl x={486} y={392} size={13.5} weight={700} fill="var(--mod-drones-text)">
        GPS
      </Lbl>
      <Lbl x={486} y={414} size={13.5} fill="var(--ink-3)">
        {labels.gpsCap}
      </Lbl>

      {/* airspeed — optional, drawn faded */}
      <Wire d="M 510 207 C 540 240 560 280 572 314" color="var(--ink-3)" width={1.4} dash="4 5" opacity={0.55} />
      <g opacity={0.45}>
        <Chip x={575} y={330} label="ASPD" color={DR_ACCENT} fontSize={13.5} h={26} />
        <Lbl x={575} y={392} size={13.5} weight={700} fill="var(--mod-drones-text)">
          AIR
        </Lbl>
      </g>
      <Lbl x={575} y={414} size={13.5} fill="var(--ink-3)">
        {labels.airCap}
      </Lbl>

      <Note x={62} y={128} w={250} title={labels.posTitle} lines={[labels.posLine1, labels.posLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: form factors + the brand shelf ---------- */

function StepModels({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* square board — the multirotor shape */}
      <rect x={350} y={205} width={100} height={100} rx={10} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      {[
        [364, 219],
        [436, 219],
        [364, 291],
        [436, 291],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.4} />
      ))}
      <rect x={377} y={240} width={46} height={30} rx={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <Lbl x={400} y={335} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.shapeSquare}
      </Lbl>

      {/* rectangular board — both families */}
      <rect x={500} y={215} width={140} height={80} rx={10} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      {[
        [514, 229],
        [626, 229],
        [514, 279],
        [626, 279],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.4} />
      ))}
      <rect x={545} y={239} width={50} height={30} rx={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <Lbl x={570} y={335} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.shapeRect}
      </Lbl>

      {/* the brand shelf (desktop; narration carries it on phone) */}
      <Chip x={385} y={405} label="Pixhawk · 150–200$" color={DR_ACCENT} fontSize={13.5} h={30} />
      <Chip x={540} y={405} label="BetaFlight" color="var(--net-cyan)" fontSize={13.5} h={30} />
      <Chip x={680} y={405} label="DJI NAZA" color="var(--net-violet)" fontSize={13.5} h={30} />

      <Lbl x={480} y={460} size={13.5} fill="var(--ink-2)">
        {labels.choiceHint}
      </Lbl>
      <Note x={62} y={128} w={250} title={labels.modelsTitle} lines={[labels.modelsLine1, labels.modelsLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}
