"use client";

/* ============================================================
   DR-RC-CHAIN — guided scene (960×540, VIEW: SYSTEM)
   The command chain: pilot's sticks → radio waves → receiver →
   FC → ESCs → motors, five stations in a blink. Then pairing
   and the six FlySky channels, the PWM/PPM languages with the
   PPM Encoder bridge, the telemetry flowing back to the
   pilot's screen, and the closing beat — why manual control
   stays the emergency path.

   Q4.7c — worst-first primitive migration #3 (Q2 rank after the
   7a/7b re-ranks): every text floor 13.5 (≥12.3 px effective
   under the k=2.6 phone cap, ≥13.4 at 1440), ESC pills widened
   for the larger digits, station medallions r11, and each step
   frames a ≤360×200 core for the spring camera
   (focus-rects.ts → docs/adr/0013-phone-strategy.md).
   ============================================================ */

export { DR_RC_CHAIN_SCENE_LABELS } from "./dr-rc-chain-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire, Cross } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  QuadTop,
  RcGlyph,
  Rotor,
  MotorGlyph,
  AntennaGlyph,
  PwmTrace,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrRcChainScene({ step, labels }: GuidedSceneProps) {
  return (
    <Sheet
      title={labels.title}
      dwg="DR-13 · RC CHAIN"
      view="SYSTEM"
      telemetry={[
        { label: labels.telCh, value: "6" },
        { label: labels.telLink, value: "OK" },
        { label: labels.telPwm, value: "50Hz" },
      ]}
    >
      {step === 0 ? <StepChain labels={labels} /> : null}
      {step === 1 ? <StepPairing labels={labels} /> : null}
      {step === 2 ? <StepSignals labels={labels} /> : null}
      {step === 3 ? <StepDownlink labels={labels} /> : null}
      {step === 4 ? <StepManual labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the full chain, hand to motor ---------- */

function StepChain({ labels }: { labels: Record<string, string> }) {
  /* P03-B1 — the whole diagram drops 56px and the callout note rises
     to the top band: the note card (~136px tall when its two lines
     wrap) used to be cut by the Tx glyph body and the first antenna
     mast (VLM: callout clips the Tx · 6CH outline). New clearance:
     note bottom ≈244 vs antenna tip 256 / body top 280. */
  const escY = [241, 291, 341, 391];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* station 1 — the pilot's transmitter */}
      <RcGlyph x={130} y={316} scale={1.5} stickL={{ x: 0.4, y: -0.3 }} stickR={{ x: -0.3, y: 0.4 }} />
      <Lbl x={130} y={378} size={13.5} weight={700} fill="var(--ink-2)">
        Tx · 6CH
      </Lbl>

      {/* station 2 — the air waves */}
      <AntennaGlyph x={250} y={302} radiating={false} />
      <AntennaGlyph x={368} y={302} radiating={false} flip />
      {/* P03-B2: the radio waves were SMIL opacity 0.75;0.25;0.75
          dur=(2.2+i·0.5)s — same stagger of periods on framer loops */}
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M 278 298 a 12 12 0 0 1 0 16 M 292 292 a 20 20 0 0 1 0 28 M 306 284 a 30 30 0 0 1 0 44`}
          fill="none"
          stroke="var(--net-violet)"
          strokeWidth={1.8}
          opacity={0.75}
          animate={{ opacity: [0.75, 0.25, 0.75] }}
          transition={{ repeat: Infinity, duration: 2.2 + i * 0.5, ease: "linear" }}
        />
      ))}

      {/* stations 3 & 4 — receiver then flight controller */}
      <Chip x={420} y={306} label="RC Rx" color={DR_ACCENT} fontSize={13.5} h={28} />
      <rect x={500} y={282} width={80} height={48} rx={10} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
      <Lbl x={540} y={307} size={15} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>

      {/* station 5 — the ESC column and its motors */}
      {escY.map((y, i) => (
        <g key={y}>
          <Wire d={`M 580 306 C 600 306 612 ${y} 630 ${y}`} color="var(--net-violet)" width={1.6} />
          <Chip x={655} y={y} label={`ESC${i + 1}`} color="var(--net-amber)" fontSize={13.5} h={24} w={58} />
          <Wire d={`M 678 ${y} L 744 ${y}`} color="var(--net-amber)" width={1.8} flow flowSpeed={2.2} />
          <Rotor x={765} y={y} r={13} dir={i % 2 === 0 ? 1 : -1} dur={1.5 + i * 0.2} color="var(--net-amber)" />
        </g>
      ))}

      {/* the command dots ride the whole chain */}
      <FlowDot path="M 178 311 C 230 308 320 306 388 306" dur={2.6} index={0} count={3} color="var(--net-violet)" r={3.4} trail />
      <FlowDot path="M 178 311 C 230 308 320 306 388 306" dur={2.6} index={1} count={3} color="var(--net-violet)" r={3.4} trail />
      <FlowDot path="M 178 311 C 230 308 320 306 388 306" dur={2.6} index={2} count={3} color="var(--net-violet)" r={3.4} trail />
      <FlowDot path="M 455 306 L 498 306" dur={1.2} index={0} count={1} color="var(--net-violet)" r={3} />

      {/* the five numbered stations */}
      {[
        [130, 436],
        [309, 436],
        [420, 436],
        [540, 436],
        [655, 436],
      ].map(([x], i) => (
        <g key={x}>
          <circle cx={x} cy={436} r={11} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <Lbl x={x} y={436} size={13.5} weight={700} fill="var(--ink-3)">
            {`${i + 1}`}
          </Lbl>
        </g>
      ))}
      <Lbl x={795} y={436} size={13.5} fill="var(--ink-3)">
        1→5
      </Lbl>

      <Lbl x={430} y={486} size={13.5} fill="var(--ink-2)">
        {labels.chainHint}
      </Lbl>
      <Note x={62} y={108} w={250} title={labels.chainTitle} lines={[labels.chainLine1, labels.chainLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 2: channels and pairing ---------- */

function StepPairing({ labels }: { labels: Record<string, string> }) {
  const chans = [0, 1, 2, 3, 4, 5];
  /* P03-B2: the six channel bars were SMIL width loops over the fills
     strings — now plain numeric keyframes, same per-channel periods
     dur=(3+c·0.4)s (channels 1-6 each march 240→lo→240) */
  const fills: Array<[number, number, number]> = [
    [240, 150, 240],
    [180, 260, 180],
    [210, 210, 210],
    [150, 250, 150],
    [230, 170, 230],
    [190, 220, 190],
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* one box around transmitter and receiver = pairing */}
      <rect x={150} y={180} width={320} height={150} rx={16} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} strokeDasharray="10 7" opacity={0.8} />
      <Chip x={310} y={163} label={labels.pairTag} color={DR_ACCENT} fontSize={13.5} h={28} />
      <RcGlyph x={240} y={255} scale={1.3} stickL={{ x: -0.35, y: 0.25 }} stickR={{ x: 0.3, y: -0.35 }} />
      <Chip x={385} y={255} label="RC Rx" color={DR_ACCENT} fontSize={13.5} h={28} />
      <Wire d="M 285 255 C 310 255 340 255 352 255" color={DR_ACCENT} width={2} dash="4 4" />

      {/* the pairing lock */}
      <g transform="translate(310 205)">
        <rect x={-13} y={-4} width={26} height={20} rx={4} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={2} />
        <path d="M -7 -4 v -5 a 7 7 0 0 1 14 0 v 5" fill="none" stroke="var(--net-amber)" strokeWidth={2} />
        <circle cx={0} cy={6} r={3} fill="var(--net-amber)" />
      </g>

      {/* the six channel bars on the transmitter panel */}
      <rect x={540} y={150} width={350} height={200} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
      <Chip x={715} y={176} label="FlySky · 6CH" color="var(--net-violet)" fontSize={13.5} h={26} />
      {chans.map((c) => (
        <g key={c}>
          <Lbl x={580} y={215 + c * 22} size={13.5} fill="var(--ink-3)" anchor="start">
            {`CH${c + 1}`}
          </Lbl>
          <rect x={620} y={210 + c * 22} width={240} height={10} rx={5} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
          <motion.rect
            x={620}
            y={210 + c * 22}
            width={200}
            height={10}
            rx={5}
            fill="var(--net-violet)"
            animate={{ width: fills[c] }}
            transition={{ repeat: Infinity, duration: 3 + c * 0.4, ease: "linear" }}
          />
        </g>
      ))}
      <Lbl x={715} y={375} size={13.5} fill="var(--ink-3)">
        {labels.chTag}
      </Lbl>

      <Note x={62} y={340} w={250} title={labels.pairTitle} lines={[labels.pairLine1, labels.pairLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 3: PWM, PPM and the converter ---------- */

function StepSignals({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* top row: Rx — encoder — FC */}
      <Chip x={200} y={150} label="RC Rx" color={DR_ACCENT} fontSize={13.5} h={28} />
      <Chip x={480} y={150} label="PPM Encoder" color="var(--net-violet)" fontSize={13.5} h={28} />
      <Chip x={760} y={150} label="FC" color={DR_ACCENT} fontSize={13.5} h={28} />
      <Wire d="M 236 150 L 419 150" color="var(--net-violet)" width={2} flow flowSpeed={3} />
      <Wire d="M 541 150 L 735 150" color="var(--net-violet)" width={2} flow flowSpeed={3} />
      <Chip x={620} y={196} label={labels.serialTag} color="var(--net-violet)" fontSize={13.5} h={24} />

      {/* the PPM train — packed, precise pulses */}
      <PwmTrace x={250} y={218} w={300} h={40} cycles={6} duty={0.12} color="var(--net-violet)" />
      <Chip x={430} y={248} label={labels.ppmTag} color="var(--net-violet)" fontSize={13.5} h={24} />

      {/* the PWM train — fast, wide pulses to the motor */}
      <Chip x={240} y={400} label="ESC" color="var(--net-amber)" fontSize={13.5} h={28} />
      <PwmTrace x={320} y={385} w={300} h={44} cycles={5} duty={0.5} />
      <Chip x={470} y={412} label={labels.pwmTag} color="var(--net-amber)" fontSize={13.5} h={24} />
      <Wire d="M 275 400 L 316 400" color="var(--net-amber)" width={2} flow flowSpeed={2} />
      <Wire d="M 628 400 C 660 400 690 400 722 400" color="var(--net-amber)" width={2.4} flow flowSpeed={2} glowClass="dw-glow-amber" />
      <MotorGlyph x={760} y={400} spinning label="BLDC" />

      <Note x={62} y={240} w={250} title={labels.sigTitle} lines={[labels.sigLine1, labels.sigLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: telemetry returns to the ground ---------- */

function StepDownlink({ labels }: { labels: Record<string, string> }) {
  const up = "M 222 248 C 340 216 480 210 622 232";
  const down = "M 622 288 C 480 318 340 312 226 300";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <RcGlyph x={170} y={265} scale={1.4} label="Tx" />
      <QuadTop x={700} y={252} arm={50} motorSpeeds={[0.62, 0.62, 0.62, 0.62]} />

      {/* commands climb toward the aircraft */}
      <Wire d={up} color="var(--net-violet)" width={2} flow flowSpeed={3.4} />
      <FlowDot path={up} dur={2.6} index={0} count={3} color="var(--net-violet)" r={3.2} trail />
      <FlowDot path={up} dur={2.6} index={1} count={3} color="var(--net-violet)" r={3.2} trail />
      <FlowDot path={up} dur={2.6} index={2} count={3} color="var(--net-violet)" r={3.2} trail />
      <path d="M 636 230 l -14 -8 l 3 16 Z" fill="var(--net-violet)" />
      <Chip x={420} y={182} label={labels.cmdTag} color="var(--net-violet)" fontSize={13.5} h={24} />

      {/* GPS data descends back to the pilot */}
      <Wire d={down} color="var(--net-green)" width={2} flow flowSpeed={3.4} />
      <FlowDot path={down} dur={2.6} index={0} count={3} color="var(--net-green)" r={3.2} trail />
      <FlowDot path={down} dur={2.6} index={1} count={3} color="var(--net-green)" r={3.2} trail />
      <FlowDot path={down} dur={2.6} index={2} count={3} color="var(--net-green)" r={3.2} trail />
      <path d="M 214 303 l 14 8 l -3 -16 Z" fill="var(--net-green)" />
      <Chip x={420} y={345} label={labels.dataTag} color="var(--net-green)" fontSize={13.5} h={24} />

      {/* the pilot's little screen showing live coordinates */}
      <g>
        <rect x={68} y={380} width={200} height={46} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} className="dw-elev" />
        <rect x={68} y={380} width={3.5} height={46} rx={2} fill="var(--net-green)" />
        <Lbl x={82} y={395} size={13.5} fill="var(--ink-3)" anchor="start">
          GPS
        </Lbl>
        <Lbl x={82} y={413} size={15} weight={700} fill="var(--net-green)" anchor="start">
          24.7 · 46.7
        </Lbl>
      </g>

      <Note x={62} y={128} w={250} title={labels.downTitle} lines={[labels.downLine1, labels.downLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: manual stays — the override ---------- */

function StepManual({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the transmitter, bright and large */}
      <RcGlyph x={200} y={270} scale={1.6} stickL={{ x: 0.45, y: -0.4 }} stickR={{ x: -0.45, y: 0.4 }} />
      <Lbl x={200} y={330} size={13.5} weight={700} fill="var(--ink-2)">
        {labels.pilotTag}
      </Lbl>

      {/* the aircraft waits mid-frame */}
      <QuadTop x={480} y={250} arm={62} motorSpeeds={[0.75, 0.75, 0.75, 0.75]} />

      {/* the automated systems dim; their link fades out */}
      <g opacity={0.38}>
        <Chip x={740} y={290} label={labels.autoDim} color="var(--net-cyan)" fontSize={13.5} h={26} />
        <Wire d="M 672 285 C 640 280 610 272 578 262" color="var(--net-cyan)" width={1.8} dash="4 6" />
      </g>
      <Cross x={620} y={273} size={20} />

      {/* the manual override arrow — bold and instant */}
      <Wire d="M 258 268 L 386 264" color="var(--net-amber)" width={4} glowClass="dw-glow-amber" />
      <path d="M 398 263 l -16 -9 l 2 18 Z" fill="var(--net-amber)" />
      <Chip x={322} y={230} label={labels.overrideTag} color="var(--net-amber)" fontSize={13.5} h={26} />

      <Note x={646} y={130} w={250} title={labels.manualTitle} lines={[labels.manualLine1, labels.manualLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}
