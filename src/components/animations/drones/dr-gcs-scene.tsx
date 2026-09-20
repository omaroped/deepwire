"use client";

/* ============================================================
   DR-GCS — guided scene (960×540, VIEW: SYSTEM)
   The ground control station: the desk trio (computer + USB
   ground telemetry + the airborne twin), the interface's live
   readings (attitude, ground/vertical speed, battery, map),
   route planning with a no-fly zone and RTL, the open-source
   software families, and the manual RC as the safety valve
   (course p6).
   ============================================================ */

export { DR_GCS_SCENE_LABELS } from "./dr-gcs-labels";

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Note, Chip } from "../shared";
import {
  Sheet,
  AntennaGlyph,
  RcGlyph,
  QuadTop,
  ModeButton,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrGcsScene({ step, labels }: GuidedSceneProps) {
  const telemetry =
    step === 0
      ? [
          { label: labels.telGs, value: "—" },
          { label: labels.telBat, value: "100%" },
        ]
      : step === 1
        ? [
            { label: labels.telGs, value: "14 m/s" },
            { label: labels.telVs, value: "+1.2" },
            { label: labels.telBat, value: "64%" },
          ]
        : step === 2
          ? [
              { label: labels.telGs, value: "18 m/s" },
              { label: labels.telBat, value: "41%" },
            ]
          : step === 3
            ? [
                { label: labels.telGs, value: "—", color: "var(--ink-3)" },
                { label: labels.telBat, value: "100%" },
              ]
            : [
                { label: labels.telGs, value: "12 m/s" },
                { label: labels.telVs, value: "0.0" },
                { label: labels.telBat, value: "28%" },
              ];

  return (
    <Sheet title={labels.title} dwg="DR-16 · GCS" view="SYSTEM" telemetry={telemetry}>
      {step === 0 ? <StepComponents labels={labels} /> : null}
      {step === 1 ? <StepReadings labels={labels} /> : null}
      {step === 2 ? <StepPlanning labels={labels} /> : null}
      {step === 3 ? <StepSoftware labels={labels} /> : null}
      {step === 4 ? <StepManual labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the station's components ---------- */

function StepComponents({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.deskHint}
      </Lbl>
      {/* the aircraft, airborne, top left */}
      <QuadTop x={280} y={196} arm={42} motorSpeeds={[0.75, 0.75, 0.75, 0.75]} spin={false} />
      {/* air telemetry unit, riding on the aircraft */}
      <AntennaGlyph x={384} y={196} flip label={labels.tmAir} color="var(--net-violet)" />
      {/* the laptop on the desk */}
      <g>
        <rect x={420} y={384} width={190} height={16} rx={4} fill="var(--ink-3)" opacity={0.7} />
        <rect x={436} y={300} width={158} height={84} rx={8} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
        <rect x={446} y={310} width={138} height={64} rx={4} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        {/* the interface glowing inside the screen */}
        <line x1={456} y1={330} x2={574} y2={330} stroke={DR_ACCENT} strokeWidth={2} opacity={0.7} />
        <circle cx={515} cy={352} r={9} fill="none" stroke={DR_ACCENT} strokeWidth={1.6} />
      </g>
      {/* ground telemetry unit beside the laptop, USB-linked */}
      <g>
        <rect x={660} y={330} width={56} height={44} rx={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
        <AntennaGlyph x={688} y={322} color="var(--net-violet)" />
        <Chip x={716} y={396} label={labels.usbTag} color="var(--net-amber)" fontSize={12} h={26} w={64} />
        <line x1={610} y1={352} x2={660} y2={352} stroke="var(--net-amber)" strokeWidth={2.4} />
      </g>
      <Lbl x={688} y={430} size={12.5} weight={700} fill="var(--net-violet)">
        {labels.tmGround}
      </Lbl>
      {/* the radio link between the two telemetry twins */}
      <path d="M 662 300 C 600 260 520 230 420 208" fill="none" stroke="var(--net-violet)" strokeWidth={2} strokeDasharray="6 6">
        <animate attributeName="stroke-dashoffset" values="24;0" dur="1.6s" repeatCount="indefinite" />
      </path>
      {/* waypoints of data rising down the link */}
      <circle r={3.4} fill="var(--net-violet)">
        <animateMotion dur="3.2s" repeatCount="indefinite" path="M 420 208 C 520 230 600 260 662 300" />
      </circle>
      <Note x={62} y={150} w={250} title={labels.deskTitle} lines={[labels.deskLine1, labels.deskLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.uiTitle} lines={[labels.uiLine1, labels.uiLine2]} color="var(--net-violet)" />
    </motion.g>
  );
}

/* ---------- Step 2: the interface readings ---------- */

function StepReadings({ labels }: { labels: Record<string, string> }) {
  /* the GCS screen: attitude indicator tilting, speeds ticking,
     battery bar sinking, map scrolling under the drone icon */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the screen */}
      <rect x={230} y={170} width={500} height={280} rx={14} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={480} y={148} size={12.5} fill="var(--ink-3)">
        {"MISSION PLANNER"}
      </Lbl>
      {/* attitude indicator — the aircraft symbol tilts with the horizon */}
      <g>
        <circle cx={330} cy={252} r={44} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
        <clipPath id="gcs-att-clip">
          <circle cx={330} cy={252} r={42} />
        </clipPath>
        <g clipPath="url(#gcs-att-clip)">
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-10 330 252;12 330 252;-10 330 252" keyTimes="0;0.5;1" dur="6s" repeatCount="indefinite" />
            <rect x={282} y={216} width={96} height={36} fill="var(--mod-networking)" opacity={0.25} />
            <rect x={282} y={252} width={96} height={36} fill="var(--ink-3)" opacity={0.2} />
            <line x1={282} y1={252} x2={378} y2={252} stroke="var(--ink-2)" strokeWidth={1.6} />
          </g>
        </g>
        {/* the fixed aircraft symbol */}
        <line x1={312} y1={252} x2={348} y2={252} stroke="var(--net-amber)" strokeWidth={3} strokeLinecap="round" />
        <line x1={336} y1={244} x2={348} y2={252} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
        <line x1={336} y1={260} x2={348} y2={252} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
      </g>
      <Lbl x={330} y={318} size={11.5} fill="var(--ink-3)">
        {labels.attitudeTag}
      </Lbl>
      {/* speed readouts */}
      <Lbl x={560} y={222} size={13} weight={700} fill="var(--mod-drones-text)" anchor="start">
        {labels.gsTag}
      </Lbl>
      <Lbl x={560} y={246} size={16} weight={700} fill={DR_ACCENT} anchor="start">
        {"14 m/s"}
      </Lbl>
      <Lbl x={560} y={276} size={13} weight={700} fill="var(--mod-drones-text)" anchor="start">
        {labels.vsTag}
      </Lbl>
      <Lbl x={560} y={300} size={16} weight={700} fill="var(--net-green)" anchor="start">
        {"+1.2 m/s"}
      </Lbl>
      {/* battery bar sinking */}
      <Lbl x={560} y={330} size={13} weight={700} fill="var(--mod-drones-text)" anchor="start">
        {labels.batTag}
      </Lbl>
      <rect x={560} y={340} width={130} height={14} rx={7} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
      {/* S098: battery is non-increasing in flight — the old breathing animation taught a recharge that never happens */}
      <rect x={560} y={340} width={84} height={14} rx={7} fill="var(--net-green)" opacity={0.75} className="gcs-battery-bar" />
      {/* the map strip scrolling beneath the drone icon */}
      <g>
        <clipPath id="gcs-map-clip">
          <rect x={262} y={372} width={396} height={56} rx={8} />
        </clipPath>
        <rect x={262} y={372} width={396} height={56} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        <g clipPath="url(#gcs-map-clip)">
          <animateTransform attributeName="transform" type="translate" values="0 0; -80 0; 0 0" keyTimes="0;0.5;1" dur="7s" repeatCount="indefinite" />
          <path d="M 300 400 L 380 384 L 460 412 L 540 392 L 620 408" fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="2 6" />
          <circle cx={380} cy={384} r={4} fill="var(--ink-3)" />
          <circle cx={540} cy={392} r={4} fill="var(--ink-3)" />
        </g>
        {/* the drone icon fixed over the scrolling map */}
        <g transform="translate(430 398)">
          <path d="M -12 -2 L 12 -2 L 9 6 L -9 6 Z" fill={DR_ACCENT} stroke={DR_ACCENT} strokeWidth={1.2} />
          <circle r={2.4} fill="var(--card)" />
        </g>
      </g>
      <Note x={62} y={150} w={250} title={labels.uiTitle} lines={[labels.uiLine1, labels.uiLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.mapTitle} lines={[labels.mapLine1, labels.mapLine2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 3: planning the route on the map ---------- */

function StepPlanning({ labels }: { labels: Record<string, string> }) {
  const wps: Array<[number, number]> = [
    [270, 392],
    [350, 310],
    [450, 360],
    [540, 260],
    [595, 330],
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the map — clear of both corner notes */}
      <rect x={190} y={170} width={440} height={280} rx={14} fill="var(--card)" className="dw-elev" />
      <rect x={190} y={170} width={440} height={280} rx={14} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      {/* terrain hints */}
      <path d="M 220 400 C 270 380 320 405 380 388" fill="none" stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      <path d="M 420 240 C 470 225 520 250 570 235" fill="none" stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      {/* the route: waypoints + connecting line, drawn one by one */}
      <path d={`M ${wps.map((p) => p.join(" ")).join(" L ")}`} fill="none" stroke={DR_ACCENT} strokeWidth={2.4}>
        {/* D-010: draw → hold → erase — no empty-route snap at restart */}
        <animate attributeName="stroke-dasharray" values="0 760;760 0;760 0;0 760" keyTimes="0;0.4;0.8;1" dur="6s" repeatCount="indefinite" />
      </path>
      {wps.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r={9} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} />
          <circle cx={p[0]} cy={p[1]} r={3.4} fill={DR_ACCENT} />
        </g>
      ))}
      {/* the no-fly zone — red circle around a sensitive area */}
      <g>
        <circle cx={470} cy={330} r={38} fill="var(--danger)" opacity={0.12} />
        <circle cx={470} cy={330} r={38} fill="none" stroke="var(--danger)" strokeWidth={2} strokeDasharray="7 5">
          <animate attributeName="opacity" values="1;0.45;1" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </g>
      <Lbl x={470} y={384} size={12} weight={700} fill="var(--danger)">
        {labels.noFlyTag}
      </Lbl>
      {/* the launch point + RTL return line */}
      <g>
        <path d="M 240 410 L 244 402 L 248 410 Z" fill="var(--net-green)" />
        <circle cx={244} cy={414} r={2.5} fill="var(--net-green)" />
        <Lbl x={244} y={436} size={11.5} fill="var(--net-green)">
          {labels.homeTag}
        </Lbl>
        <path d="M 595 330 C 500 430 320 445 250 416" fill="none" stroke="var(--net-green)" strokeWidth={2} strokeDasharray="8 6">
          <animate attributeName="stroke-dashoffset" values="28;0" dur="1.8s" repeatCount="indefinite" />
        </path>
      </g>
      {/* the RTL + waypoint buttons — inside the map, top band */}
      <ModeButton x={370} y={196} w={80} label={labels.rtlBtn} active index={0} color="var(--net-green)" h={30} />
      <ModeButton x={470} y={196} w={96} label={labels.wpBtn} active={false} index={1} />
      <Note x={62} y={150} w={250} title={labels.mapTitle} lines={[labels.mapLine1, labels.mapLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.swTitle} lines={[labels.swLine1, labels.swLine2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 4: the open-source software ---------- */

function StepSoftware({ labels }: { labels: Record<string, string> }) {
  const sw = [
    { name: "Mission Planner", fam: labels.familyApm, x: 228 },
    { name: "QGroundControl", fam: labels.familyPx4, x: 480 },
    { name: "BetaFlight", fam: labels.familyBeta, x: 732 },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {sw.map((s) => (
        <g key={s.name}>
          <rect x={s.x - 100} y={296} width={200} height={124} rx={14} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} className="dw-elev" />
          <rect x={s.x - 100} y={296} width={4} height={124} rx={2} fill={DR_ACCENT} />
          <Lbl x={s.x} y={322} size={14.5} weight={700} fill="var(--mod-drones-text)">
            {s.name}
          </Lbl>
          <Lbl x={s.x} y={352} size={12.5} fill="var(--ink-2)">
            {s.fam}
          </Lbl>
          {/* the open-source stamp */}
          <Chip x={s.x} y={388} label={labels.openTag} color="var(--net-green)" fontSize={11.5} h={26} w={120} />
        </g>
      ))}
      <Chip x={480} y={186} label="Mission Planner · QGC · BetaFlight" color="var(--net-violet)" fontSize={12.5} h={30} w={290} />
      <Lbl x={480} y={458} size={12.5} fill="var(--ink-3)">
        {labels.swLine1}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.swTitle} lines={[labels.swLine1, labels.swLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.safetyTitle} lines={[labels.safetyLine1, labels.safetyLine2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 5: manual — the safety valve ---------- */

function StepManual({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the RC transmitter in the pilot's hand — bright */}
      <RcGlyph x={300} y={320} scale={1.5} stickL={{ x: 0.5, y: -0.6 }} stickR={{ x: -0.3, y: 0.4 }} label={labels.pilotTag} />
      {/* the aircraft above, answering the sticks */}
      <QuadTop x={300} y={190} arm={44} motorSpeeds={[0.85, 0.6, 0.85, 0.6]} />
      {/* the RC link — strong */}
      <path d="M 300 236 C 300 270 300 270 300 288" fill="none" stroke={DR_ACCENT} strokeWidth={2.4} strokeDasharray="7 6">
        <animate attributeName="stroke-dashoffset" values="26;0" dur="1.4s" repeatCount="indefinite" />
      </path>
      <Chip x={170} y={310} label={labels.rcLinkTag} color={DR_ACCENT} fontSize={12} h={26} w={110} />
      {/* the station dimmed on the right — still watching */}
      <g opacity={0.55}>
        <rect x={620} y={270} width={220} height={140} rx={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <rect x={640} y={290} width={180} height={70} rx={6} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        <line x1={660} y1={314} x2={700} y2={314} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={660} y1={334} x2={680} y2={334} stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={660} y={356} width={140} height={12} rx={6} fill="var(--ink-3)" opacity={0.4} />
      </g>
      <Chip x={730} y={438} label={labels.gcsLinkTag} color="var(--net-violet)" fontSize={12} h={26} w={110} />
      {/* the emergency beat: the sticks decide */}
      <Lbl x={480} y={460} size={12.5} fill="var(--ink-3)">
        {labels.safetyLine2}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.safetyTitle} lines={[labels.safetyLine1, labels.safetyLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.swTitle} lines={[labels.swLine1, labels.swLine2]} color="var(--net-violet)" />
    </motion.g>
  );
}
