"use client";

/* ============================================================
   DR-RADIO-LINK — guided scene (960×540, VIEW: SYSTEM)
   The RF bridge — the most common air-ground link: commands
   climb while data descends. The frequency panel explains
   2.4/5.8GHz as cycles per second; the directional antenna
   focuses a cone instead of a spreading circle; interference
   shatters the waves into static; and the two-way split shows
   readings going down, commands going up, with FPV video on
   its own separate side link.
   ============================================================ */

export { DR_RADIO_LINK_SCENE_LABELS } from "./dr-radio-link-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip, Wire, Cross, Device } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  QuadTop,
  AntennaGlyph,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrRadioLinkScene({ step, stepT, labels }: GuidedSceneProps) {
  return (
    <Sheet
      title={labels.title}
      dwg="DR-15 · RADIO LINK"
      view="SYSTEM"
      telemetry={[
        { label: labels.telRf, value: "2.4" },
        { label: labels.telCh, value: "2" },
        { label: labels.telPwr, value: "-60dB" },
      ]}
    >
      {step === 0 ? <StepRf labels={labels} /> : null}
      {step === 1 ? <StepFreq labels={labels} /> : null}
      {step === 2 ? <StepAntenna labels={labels} stepT={stepT} /> : null}
      {step === 3 ? <StepInterference labels={labels} /> : null}
      {step === 4 ? <StepTwoWay labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: RF, the widest bridge ---------- */

function StepRf({ labels }: { labels: Record<string, string> }) {
  const up = "M 348 338 C 420 305 540 280 645 252";
  const down = "M 645 262 C 540 292 420 322 348 332";
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the aircraft, top right. P03-B2 (B1 handoff): the flip label
          painted at local (0,16) sat ON the downward mast and on the
          dashed link's approach — same geometry bug B1 fixed on the gcs
          twin. Re-anchored as a separate Lbl below-right of the mast tip
          (660,268): link ends (645,252/262) stay ≥11px clear of the text
          box, and the quad's lowest rotor edge (y=236) clears it by ~40px. */}
      {/* Q6.3 motion review: rotors quieted (spin={false}) — the parked
          aircraft's 4 rotor loops competed with the step's single focal
          claim, the two-directional signal flow (same opt-out dr-gcs s1
          uses for its parked quad). */}
      <QuadTop x={740} y={170} arm={44} motorSpeeds={[0.6, 0.6, 0.6, 0.6]} spin={false} />
      <AntennaGlyph x={660} y={240} flip />
      <Lbl x={714} y={290} size={13.5} fill="var(--ink-2)">
        AIR
      </Lbl>

      {/* the ground station, bottom left */}
      <Device x={220} y={420} kind="laptop" scale={1.5} color="var(--net-cyan)" />
      <AntennaGlyph x={330} y={360} color="var(--net-cyan)" label="GND" />

      {/* the wide RF bridge — both directions at once */}
      <Wire d={up} color="var(--net-violet)" width={2.6} flow flowSpeed={3.4} />
      <FlowDot path={up} dur={2.6} index={0} count={2} color="var(--net-violet)" r={3.4} trail />
      <FlowDot path={up} dur={2.6} index={1} count={2} color="var(--net-violet)" r={3.4} trail />
      <Wire d={down} color="var(--net-cyan)" width={2.6} flow flowSpeed={3.4} />
      <FlowDot path={down} dur={2.6} index={0} count={2} color="var(--net-cyan)" r={3.4} trail />
      <FlowDot path={down} dur={2.6} index={1} count={2} color="var(--net-cyan)" r={3.4} trail />
      <Chip x={505} y={258} label={labels.cmdTag} color="var(--net-violet)" fontSize={12} h={24} />
      <Chip x={505} y={348} label={labels.dataTag} color="var(--net-cyan)" fontSize={12} h={24} />

      {/* secondary bridges — Wi-Fi and friends, faded beside the main span */}
      <g opacity={0.45}>
        <path d="M 470 392 a 24 24 0 0 1 48 0" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 5" />
        <path d="M 452 404 a 42 42 0 0 1 84 0" fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 6" />
        <Chip x={560} y={392} label={labels.wifiTag} color="var(--ink-3)" fontSize={12} h={24} />
      </g>

      <Note x={62} y={128} w={250} title={labels.rfTitle} lines={[labels.rfLine1, labels.rfLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 2: the frequencies and their meaning ---------- */

function StepFreq({ labels }: { labels: Record<string, string> }) {
  /* six full sine cycles between the two frequency chips */
  let wave = "M 400 180";
  for (let i = 0; i < 6; i++) {
    wave += " q 13 -20 27 0 q 13 20 27 0";
  }
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Chip x={330} y={180} label="2.4GHz" color={DR_ACCENT} fontSize={14} h={30} />
      <Chip x={610} y={180} label="5.8GHz" color="var(--net-amber)" fontSize={14} h={30} />

      {/* the wave completing its cycles, travelling — P03-B2: was SMIL
          stroke-dashoffset 0;-32 dur=1.2s; the dash period (9+7=16) makes
          -32 two full periods, so the framer loop wraps seamlessly */}
      <motion.path
        d={wave}
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={2.2}
        strokeDasharray="9 7"
        strokeLinecap="round"
        animate={{ strokeDashoffset: [0, -32] }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
      />
      <line x1={392} y1={180} x2={568} y2={180} stroke="var(--ink-3)" strokeWidth={1} opacity={0.5} strokeDasharray="3 5" />
      <Lbl x={480} y={132} size={13} fill="var(--ink-2)">
        {labels.cyclesTag}
      </Lbl>

      {/* the cycle dial spins once per second */}
      <g transform="translate(480 268)">
        <circle r={34} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} className="dw-elev" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1={0} y1={-28} x2={0} y2={-24} stroke="var(--ink-3)" strokeWidth={1.6} transform={`rotate(${a})`} />
        ))}
        {/* P03-B2: was SMIL rotate 0;360 dur=1s — the "one rev per second"
            teaching claim keeps its exact period on a framer loop */}
        <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ transformOrigin: "0px 0px" }}>
          <line x1={0} y1={0} x2={0} y2={-24} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
        </motion.g>
        <circle r={3.4} fill="var(--net-amber)" />
      </g>
      <Lbl x={480} y={318} size={12.5} weight={700} fill="var(--ink-2)">
        GHz = 10⁹ Hz
      </Lbl>

      {/* telemetry usually settles on 5.8 */}
      <Chip x={610} y={268} label={labels.tmTag} color="var(--net-cyan)" fontSize={12} h={24} />
      <Lbl x={610} y={310} size={12} fill="var(--net-cyan)">
        TM
      </Lbl>

      <Note x={62} y={128} w={250} title={labels.freqTitle} lines={[labels.freqLine1, labels.freqLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 3: antennas and range ---------- */

function StepAntenna({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  /* S097: the aircraft recedes with the beat and the signal bar follows —
     strength ↓ as distance ↑, the range law rendered as geometry */
  const t = stepT ?? 1;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the directional antenna focuses a cone at the aircraft */}
      <g>
        <path d="M 310 270 L 640 160 L 640 380 Z" fill={DR_ACCENT} opacity={0.12} />
        <path d="M 310 270 L 640 160" stroke={DR_ACCENT} strokeWidth={1.6} strokeDasharray="8 6" opacity={0.7} />
        <path d="M 310 270 L 640 380" stroke={DR_ACCENT} strokeWidth={1.6} strokeDasharray="8 6" opacity={0.7} />
      </g>
      <rect x={294} y={262} width={32} height={16} rx={4} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
      <rect x={308} y={238} width={4} height={26} rx={2} fill={DR_ACCENT} />
      <Chip x={475} y={270} label={labels.dirTag} color={DR_ACCENT} fontSize={12} h={24} />

      {/* versus the spreading circle — P03-B2: was SMIL r 40;62;40 dur=4s,
          same breathing period on a framer keyframe loop */}
      <motion.circle
        cx={310}
        cy={270}
        r={54}
        fill="none"
        stroke="var(--ink-3)"
        strokeWidth={1.4}
        strokeDasharray="4 6"
        opacity={0.6}
        animate={{ r: [40, 62, 40] }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
      />
      <Lbl x={310} y={348} size={12} fill="var(--ink-3)">
        {labels.omniTag}
      </Lbl>

      {/* the aircraft receiving the focused cone — it recedes with the beat */}
      <QuadTop x={700 + 120 * t} y={250} arm={40} motorSpeeds={[0.6, 0.6, 0.6, 0.6]} />

      {/* the two live gauges and the range bar they drive */}
      <Lbl x={545} y={400} size={12} fill="var(--ink-2)" anchor="end">
        {labels.gaugeSignal}
      </Lbl>
      <rect x={560} y={392} width={300} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
      {/* the signal bar falls as the aircraft recedes (S097 law) */}
      <rect x={560} y={392} width={240 - 160 * t} height={16} rx={8} fill="var(--net-green)" className="signal-bar" />
      <Lbl x={545} y={440} size={12} fill="var(--ink-2)" anchor="end">
        {labels.gaugeAnt}
      </Lbl>
      <rect x={560} y={432} width={300} height={16} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
      {/* P03-B2: the antenna-quality gauge now reads the SAME stepT beat as
          the signal bar above (was a free-running SMIL width 200;280;200
          loop) — the narration's joint range law, both bars fall as the
          aircraft recedes; at t=0 it holds the old 220 base width */}
      <rect x={560} y={432} width={220 - 120 * t} height={16} rx={8} fill={DR_ACCENT} />
      <Chip x={710} y={487} label={labels.rangeTag} color={DR_ACCENT} fontSize={12.5} h={26} />

      <Note x={62} y={120} w={250} title={labels.antTitle} lines={[labels.antLine1, labels.antLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

/* ---------- Step 4: interference ---------- */

function StepInterference({ labels }: { labels: Record<string, string> }) {
  const leftWave = "M 270 365 C 340 318 420 310 468 304";
  const rightWave = "M 690 365 C 620 318 540 310 492 304";
  let staticPath = "M 672 195";
  for (let i = 0; i < 10; i++) {
    staticPath += ` L ${684 + i * 18} ${i % 2 === 0 ? 172 : 195}`;
  }
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the aircraft above, the station below — the link broken mid-air */}
      {/* Q6.3 motion review: rotors quieted — the shatter/static flicker
          is the step's focal story; the hovering quad is set dressing. */}
      <QuadTop x={480} y={160} arm={40} motorSpeeds={[0.45, 0.45, 0.45, 0.45]} spin={false} />
      <Chip x={480} y={430} label="GCS" color="var(--net-cyan)" fontSize={13} h={28} />
      <Wire d="M 480 228 L 480 340" color="var(--net-cyan)" width={1.8} dash="4 6" opacity={0.55} />

      {/* two signals collide on the channel */}
      <Wire d={leftWave} color="var(--net-violet)" width={2} flow flowSpeed={1.6} />
      <Wire d={rightWave} color="var(--danger)" width={2} flow flowSpeed={1.6} />
      <Chip x={240} y={395} label="TX 1" color="var(--net-violet)" fontSize={12} h={24} />
      <Chip x={720} y={395} label="TX 2" color="var(--danger)" fontSize={12} h={24} />
      <Chip x={800} y={340} label={labels.intruderTag} color="var(--danger)" fontSize={12} h={24} />

      {/* the shatter point (positioned burst — see staticRays group below) */}
      <g transform="translate(480 304)">
        {staticRays()}
      </g>
      <Cross x={480} y={304} size={22} />
      <Lbl x={480} y={352} size={12.5} weight={700} fill="var(--danger)">
        {labels.staticTag}
      </Lbl>

      {/* the readings behind static lines — P03-B2: was SMIL opacity
          0.75;0.25;0.75 dur=0.9s, same flicker on a framer loop */}
      <rect x={660} y={160} width={210} height={56} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} className="dw-elev" />
      <motion.path
        d={staticPath}
        fill="none"
        stroke="var(--danger)"
        strokeWidth={1.6}
        animate={{ opacity: [0.75, 0.25, 0.75] }}
        transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
      />
      <Lbl x={765} y={202} size={12} fill="var(--ink-3)">
        RSSI · -92dB
      </Lbl>

      <Note x={62} y={128} w={250} title={labels.intTitle} lines={[labels.intLine1, labels.intLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}

function staticRays() {
  /* P03-B2: was SMIL opacity 0.85;0.3;0.85 dur=1.4s per ray (all in
     phase) — identical framer loop */
  return (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <motion.line
          key={`r-${a}`}
          x1={0}
          y1={-14}
          x2={0}
          y2={-30}
          stroke="var(--danger)"
          strokeWidth={2.2}
          strokeLinecap="round"
          transform={`rotate(${a})`}
          animate={{ opacity: [0.85, 0.3, 0.85] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
        />
      ))}
    </g>
  );
}

/* ---------- Step 5: two-way split + FPV ---------- */

function StepTwoWay({ labels }: { labels: Record<string, string> }) {
  const down = "M 445 222 C 420 280 410 340 425 394";
  const up = "M 515 222 C 540 280 550 340 535 394";
  const fpv = "M 390 195 C 460 300 560 380 636 412";
  const dataChips = [labels.dataSpd, labels.dataPrs, "GPS", labels.dataBat, labels.dataAlt];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the aircraft and the station */}
      {/* Q6.3 motion review: rotors quieted — the two-way cascade + FPV
          blink already fill the step; a fifth loop family pulled focus. */}
      <QuadTop x={480} y={170} arm={44} motorSpeeds={[0.6, 0.6, 0.6, 0.6]} spin={false} />
      <rect x={390} y={400} width={180} height={50} rx={10} fill="var(--card)" stroke="var(--net-cyan)" strokeWidth={1.8} className="dw-elev" />
      <Lbl x={480} y={426} size={15} weight={700} fill="var(--net-cyan)">
        GCS
      </Lbl>

      {/* down path — readings descend */}
      <Wire d={down} color="var(--net-cyan)" width={2.2} flow flowSpeed={3} />
      <FlowDot path={down} dur={2.8} index={0} count={2} color="var(--net-cyan)" r={3.2} trail />
      <FlowDot path={down} dur={2.8} index={1} count={2} color="var(--net-cyan)" r={3.2} trail />
      {dataChips.map((tag, i) => (
        <g key={tag}>
          {/* P03-B2: the telemetry cascade was SMIL opacity 0.12;0.5;0.12
              dur=2.8s begin=i·0.55s — the framer loop keeps the same
              period and the same 0.55s cascade offset (delay applies once,
              like the SMIL begin; before it the fill rect shows its base
              opacity, exactly as the SMIL did) */}
          <motion.rect
            x={310}
            y={222 + i * 36}
            width={60}
            height={22}
            rx={11}
            fill="var(--net-cyan)"
            animate={{ opacity: [0.12, 0.5, 0.12] }}
            transition={{ repeat: Infinity, duration: 2.8, delay: i * 0.55, ease: "linear" }}
          />
          <rect x={310} y={222 + i * 36} width={60} height={22} rx={11} fill="var(--card)" stroke="var(--net-cyan)" strokeWidth={1.2} />
          <Lbl x={340} y={233 + i * 36} size={11.5} fill="var(--net-cyan)">
            {tag}
          </Lbl>
        </g>
      ))}
      <Chip x={335} y={432} label={labels.downTag} color="var(--net-cyan)" fontSize={12} h={24} />

      {/* up path — commands climb */}
      <Wire d={up} color="var(--net-violet)" width={2.2} flow flowSpeed={3} />
      <FlowDot path={up} dur={2.8} index={0} count={2} color="var(--net-violet)" r={3.2} trail />
      <FlowDot path={up} dur={2.8} index={1} count={2} color="var(--net-violet)" r={3.2} trail />
      <Chip x={620} y={250} label={labels.cmdSpd} color="var(--net-violet)" fontSize={12} h={24} />
      <Chip x={620} y={312} label={labels.cmdAlt} color="var(--net-violet)" fontSize={12} h={24} />
      <Chip x={620} y={374} label={labels.upTag} color="var(--net-violet)" fontSize={12} h={24} />

      {/* FPV — a separate side link into its own receiver */}
      <g>
        <rect x={325} y={155} width={60} height={30} rx={6} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={2} className="dw-elev" />
        <circle cx={385} cy={170} r={9} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={2} />
        <circle cx={385} cy={170} r={3.5} fill="var(--net-amber)" />
        <Lbl x={355} y={208} size={11} fill="var(--ink-3)">
          CAM
        </Lbl>
      </g>
      <Wire d={fpv} color="var(--net-amber)" width={2} dash="8 6" />
      <rect x={640} y={390} width={190} height={60} rx={10} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.8} className="dw-elev" />
      {/* P03-B2: was SMIL opacity 0.85;0.4;0.85 dur=2s — same blink on a
          framer loop */}
      <motion.path
        d="M 728 412 l 22 13 l -22 13 Z"
        fill="var(--net-amber)"
        animate={{ opacity: [0.85, 0.4, 0.85] }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
      <Chip x={735} y={470} label={labels.fpvTag} color="var(--net-amber)" fontSize={12} h={24} />

      <Note x={62} y={128} w={250} title={labels.twoTitle} lines={[labels.twoLine1, labels.twoLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}
