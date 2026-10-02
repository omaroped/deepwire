"use client";

/* ============================================================
   DR-GCS — guided scene (960×540, VIEW: SYSTEM)
   The ground control station: the desk trio (computer + USB
   ground telemetry + the airborne twin), the interface's live
   readings (attitude, ground/vertical speed, battery, map),
   route planning with a no-fly zone and RTL, the open-source
   software families, and the manual RC as the safety valve
   (course p6).

   Q4.7e — worst-first primitive migration #5 (Q2 rank after
   the 7a–7d re-ranks): every text floor 13.5 (≥12.3 px
   effective under the k=2.6 phone camera cap, ≥13.4 at 1440)
   and each step frames a ≤360×196 active core for the spring
   camera — s1 the desk pair (laptop + USB ground unit), s2 the
   mission-planner screen's title/attitude/readings/battery
   band (the map strip rides step 3), s3 the route + no-fly +
   home band, s4 the three software families re-composed into
   one measured panel of stacked rows, s5 the manual pair (RC
   + quad + the strong link) — focus-rects.ts →
   docs/adr/0013-phone-strategy.md.
   ============================================================ */

export { DR_GCS_SCENE_LABELS } from "./dr-gcs-labels";

import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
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

/** cubic-bezier sample — the LinkDot's position law (P03-B2) */
function cubicAt(t: number, a: number, b: number, c: number, d: number): number {
  const s = 1 - t;
  return s * s * s * a + 3 * s * s * t * b + 3 * s * t * t * c + t * t * t * d;
}

/** P03-B2 — a data dot riding a cubic link. Replaces the scene's SMIL
    animate-motion rider: a framer motion value drives the curve parameter
    0→1 (linear, seamless restart, same 3.2s period) and cx/cy sample the
    exact geometry the dashed link draws. Pure framer — no offset-path
    browser dependency, no SMIL. */
function LinkDot({
  p0,
  p1,
  p2,
  p3,
  dur = 3.2,
  color,
  r = 3.4,
}: {
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  dur?: number;
  color: string;
  r?: number;
}) {
  const u = useMotionValue(0);
  const cx = useTransform(u, (v) => cubicAt(v, p0[0], p1[0], p2[0], p3[0]));
  const cy = useTransform(u, (v) => cubicAt(v, p0[1], p1[1], p2[1], p3[1]));
  useEffect(() => {
    const controls = animate(u, 1, { duration: dur, repeat: Infinity, ease: "linear" });
    return () => controls.stop();
  }, [dur, u]);
  return <motion.circle r={r} fill={color} cx={cx} cy={cy} />;
}

function StepComponents({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.deskHint}
      </Lbl>
      {/* the aircraft, airborne, top left (rides the narration
         panel on phone — the desk pair owns the framed core) */}
      <QuadTop x={280} y={196} arm={42} motorSpeeds={[0.75, 0.75, 0.75, 0.75]} spin={false} />
      {/* air telemetry unit, riding on the aircraft. P03-B1: the label
          moved out of the glyph — AntennaGlyph paints a flip label at
          (0,16), ON the downward mast, and the old spot also met the
          dashed link's approach (VLM en-1440). The new anchor sits
          below-right of the mast tip (384,224): the link curve stays
          ≥11px above the text box, the quad rotors end at x=348, and
          the s1 camera rect (top 254) clears the text bottom by 5px. */}
      <AntennaGlyph x={384} y={196} flip color="var(--net-violet)" />
      <Lbl x={442} y={242} size={13.5} weight={700} fill="var(--net-violet)">
        {labels.tmAir}
      </Lbl>
      {/* the laptop on the desk */}
      <g>
        <rect x={420} y={384} width={190} height={16} rx={4} fill="var(--ink-3)" opacity={0.7} />
        <rect x={436} y={300} width={158} height={84} rx={8} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
        <rect x={446} y={310} width={138} height={64} rx={4} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        {/* the interface glowing inside the screen */}
        <line x1={456} y1={330} x2={574} y2={330} stroke={DR_ACCENT} strokeWidth={2} opacity={0.7} />
        <circle cx={515} cy={352} r={9} fill="none" stroke={DR_ACCENT} strokeWidth={1.6} />
      </g>
      {/* ground telemetry unit beside the laptop, USB-linked
         (Q4.7e: unit pulled left so the desk pair frames ≤360) */}
      <g>
        <rect x={640} y={330} width={56} height={44} rx={8} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
        <AntennaGlyph x={668} y={322} color="var(--net-violet)" />
        <Chip x={668} y={396} label={labels.usbTag} color="var(--net-amber)" fontSize={13.5} h={26} w={64} />
        <line x1={610} y1={352} x2={640} y2={352} stroke="var(--net-amber)" strokeWidth={2.4} />
      </g>
      <Lbl x={668} y={430} size={13.5} weight={700} fill="var(--net-violet)">
        {labels.tmGround}
      </Lbl>
      {/* the radio link between the two telemetry twins — P03-B2: the
          marching dashes were SMIL dashoffset 24;0 dur=1.6s (24 = two
          12-unit dash periods, seamless framer loop) */}
      <motion.path
        d="M 648 296 C 595 258 515 226 420 208"
        fill="none"
        stroke="var(--net-violet)"
        strokeWidth={2}
        strokeDasharray="6 6"
        animate={{ strokeDashoffset: [24, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
      />
      {/* waypoints of data rising down the link — P03-B2: was a SMIL
          motion-path circle riding the same curve (3.2s); now a framer
          LinkDot sampling the identical cubic */}
      <LinkDot p0={[420, 208]} p1={[515, 226]} p2={[595, 258]} p3={[648, 296]} dur={3.2} color="var(--net-violet)" r={3.4} />
      <Note x={62} y={150} w={250} title={labels.deskTitle} lines={[labels.deskLine1, labels.deskLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.uiTitle} lines={[labels.uiLine1, labels.uiLine2]} color="var(--net-violet)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 2: the interface readings ---------- */

function StepReadings({ labels }: { labels: Record<string, string> }) {
  /* the GCS screen: attitude indicator tilting, speeds ticking,
     battery bar sinking, map scrolling under the drone icon.
     Q4.7e: screen tightened to 360 and the framed core keeps
     the title/attitude/readings/battery band — the map strip
     below belongs to step 3's subject. */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the screen */}
      <rect x={300} y={190} width={360} height={230} rx={14} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={480} y={182} size={13.5} fill="var(--ink-3)">
        {"MISSION PLANNER"}
      </Lbl>
      {/* attitude indicator — the aircraft symbol tilts with the horizon */}
      <g>
        <circle cx={370} cy={252} r={36} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={1.6} />
        <clipPath id="gcs-att-clip">
          <circle cx={370} cy={252} r={34} />
        </clipPath>
        <g clipPath="url(#gcs-att-clip)">
          {/* P03-B2: the tilting horizon was SMIL rotate -10;12;-10 around
              (370,252) dur=6s — same bank swing on a framer loop (the
              ancestor's clip keeps the horizon inside the dial) */}
          <motion.g
            animate={{ rotate: [-10, 12, -10] }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            style={{ transformOrigin: "370px 252px" }}
          >
            <rect x={322} y={216} width={96} height={36} fill="var(--mod-networking)" opacity={0.25} />
            <rect x={322} y={252} width={96} height={36} fill="var(--ink-3)" opacity={0.2} />
            <line x1={322} y1={252} x2={418} y2={252} stroke="var(--ink-2)" strokeWidth={1.6} />
          </motion.g>
        </g>
        {/* the fixed aircraft symbol */}
        <line x1={352} y1={252} x2={388} y2={252} stroke="var(--net-amber)" strokeWidth={3} strokeLinecap="round" />
        <line x1={376} y1={244} x2={388} y2={252} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
        <line x1={376} y1={260} x2={388} y2={252} stroke="var(--net-amber)" strokeWidth={2.4} strokeLinecap="round" />
      </g>
      <Lbl x={370} y={312} size={13.5} fill="var(--ink-3)">
        {labels.attitudeTag}
      </Lbl>
      {/* speed readouts */}
      <Lbl x={525} y={226} size={13.5} weight={700} fill="var(--mod-drones-text)" anchor="start">
        {labels.gsTag}
      </Lbl>
      <Lbl x={525} y={250} size={16} weight={700} fill={DR_ACCENT} anchor="start">
        {"14 m/s"}
      </Lbl>
      <Lbl x={525} y={284} size={13.5} weight={700} fill="var(--mod-drones-text)" anchor="start">
        {labels.vsTag}
      </Lbl>
      <Lbl x={525} y={308} size={16} weight={700} fill="var(--net-green)" anchor="start">
        {"+1.2 m/s"}
      </Lbl>
      {/* battery bar sinking */}
      <Lbl x={525} y={336} size={13.5} weight={700} fill="var(--mod-drones-text)" anchor="start">
        {labels.batTag}
      </Lbl>
      <rect x={525} y={344} width={100} height={12} rx={6} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
      {/* S098: battery is non-increasing in flight — the old breathing animation taught a recharge that never happens */}
      <rect x={525} y={344} width={64} height={12} rx={6} fill="var(--net-green)" opacity={0.75} className="gcs-battery-bar" />
      {/* the map strip scrolling beneath the drone icon */}
      <g>
        <clipPath id="gcs-map-clip">
          <rect x={316} y={366} width={330} height={42} rx={8} />
        </clipPath>
        <rect x={316} y={366} width={330} height={42} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        <g clipPath="url(#gcs-map-clip)">
          {/* P03-B2: the scrolling map strip was SMIL translate
              0 0 → -80 0 → 0 0 dur=7s — same pan on a framer loop */}
          <motion.g animate={{ x: [0, -80, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "linear" }}>
            <path d="M 340 390 L 400 378 L 460 398 L 520 384 L 580 396" fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="2 6" />
            <circle cx={400} cy={378} r={4} fill="var(--ink-3)" />
            <circle cx={520} cy={384} r={4} fill="var(--ink-3)" />
          </motion.g>
        </g>
        {/* the drone icon fixed over the scrolling map */}
        <g transform="translate(480 388)">
          <path d="M -12 -2 L 12 -2 L 9 6 L -9 6 Z" fill={DR_ACCENT} stroke={DR_ACCENT} strokeWidth={1.2} />
          <circle r={2.4} fill="var(--card)" />
        </g>
      </g>
      <Note x={62} y={150} w={250} title={labels.uiTitle} lines={[labels.uiLine1, labels.uiLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.mapTitle} lines={[labels.mapLine1, labels.mapLine2]} color="var(--net-green)" size={13.5} />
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
      {/* the route: waypoints + connecting line, drawn one by one.
          P03-B2: the D-010 draw → hold → erase cycle (no empty-route snap
          at restart) was SMIL stroke-dasharray keyTimes 0/0.4/0.8/1 — the
          framer keyframes keep the exact same times */}
      <motion.path
        d={`M ${wps.map((p) => p.join(" ")).join(" L ")}`}
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={2.4}
        animate={{ strokeDasharray: ["0 760", "760 0", "760 0", "0 760"] }}
        transition={{ duration: 6, times: [0, 0.4, 0.8, 1], repeat: Infinity, ease: "linear" }}
      />
      {wps.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r={9} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} />
          <circle cx={p[0]} cy={p[1]} r={3.4} fill={DR_ACCENT} />
        </g>
      ))}
      {/* the no-fly zone — red circle around a sensitive area */}
      <g>
        <circle cx={470} cy={330} r={38} fill="var(--danger)" opacity={0.12} />
        {/* P03-B2: the pulsing ring was SMIL opacity 1;0.45;1 dur=2.8s —
            same pulse on a framer loop. Q6.3 motion review: the beacon
            re-period-locked 2.8s → 6s — one breath per route draw/erase
            cycle instead of 2.14 racing pulses (quiet, not removed). */}
        <motion.circle
          cx={470}
          cy={330}
          r={38}
          fill="none"
          stroke="var(--danger)"
          strokeWidth={2}
          strokeDasharray="7 5"
          animate={{ opacity: [1, 0.45, 1] }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        />
      </g>
      <Lbl x={470} y={384} size={13.5} weight={700} fill="var(--danger)">
        {labels.noFlyTag}
      </Lbl>
      {/* the launch point + RTL return line */}
      <g>
        <path d="M 240 410 L 244 402 L 248 410 Z" fill="var(--net-green)" />
        <circle cx={244} cy={414} r={2.5} fill="var(--net-green)" />
        <Lbl x={244} y={436} size={13.5} fill="var(--net-green)">
          {labels.homeTag}
        </Lbl>
        {/* P03-B2: the RTL return line's flow was SMIL dashoffset 28;0
            dur=1.8s (28 = two 14-unit dash periods, seamless framer loop) */}
        <motion.path
          d="M 595 330 C 500 430 320 445 250 416"
          fill="none"
          stroke="var(--net-green)"
          strokeWidth={2}
          strokeDasharray="8 6"
          animate={{ strokeDashoffset: [28, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
        />
      </g>
      {/* the RTL + waypoint buttons — inside the map, top band */}
      <ModeButton x={370} y={196} w={80} label={labels.rtlBtn} active index={0} color="var(--net-green)" h={30} />
      <ModeButton x={470} y={196} w={96} label={labels.wpBtn} active={false} index={1} />
      <Note x={62} y={150} w={250} title={labels.mapTitle} lines={[labels.mapLine1, labels.mapLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.swTitle} lines={[labels.swLine1, labels.swLine2]} color="var(--net-green)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: the open-source software ---------- */

function StepSoftware({ labels }: { labels: Record<string, string> }) {
  /* Q4.7e: the three side-by-side cards re-compose into ONE
     measured panel of stacked rows (portrait-friendly) — each
     row pairs the family caption with the open-source stamp. */
  const sw = [
    { name: "Mission Planner", fam: labels.familyApm, y: 208 },
    { name: "QGroundControl", fam: labels.familyPx4, y: 262 },
    { name: "BetaFlight", fam: labels.familyBeta, y: 316 },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <g>
        <rect x={300} y={196} width={360} height={182} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
        <rect x={300} y={196} width={4} height={182} rx={2} fill={DR_ACCENT} />
      </g>
      {sw.map((s, i) => (
        <g key={s.name}>
          {i > 0 ? (
            <line x1={316} y1={s.y - 8} x2={644} y2={s.y - 8} stroke="var(--hairline)" strokeWidth={1} />
          ) : null}
          <Lbl x={445} y={s.y + 20} size={14.5} weight={700} fill="var(--mod-drones-text)">
            {s.name}
          </Lbl>
          <Lbl x={445} y={s.y + 44} size={13.5} fill="var(--ink-2)">
            {s.fam}
          </Lbl>
          {/* the open-source stamp */}
          <Chip x={598} y={s.y + 31} label={labels.openTag} color="var(--net-green)" fontSize={13.5} h={26} w={92} />
        </g>
      ))}
      <Lbl x={480} y={458} size={13.5} fill="var(--ink-3)">
        {labels.swLine1}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.swTitle} lines={[labels.swLine1, labels.swLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.safetyTitle} lines={[labels.safetyLine1, labels.safetyLine2]} color="var(--net-amber)" size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: manual — the safety valve ---------- */

function StepManual({ labels }: { labels: Record<string, string> }) {
  /* Q4.7e: the manual pair pulled together — RC left, quad
     right, the strong link between them; the dimmed station
     stays right (narration carries it on phone). */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* the RC transmitter in the pilot's hand — bright */}
      <RcGlyph x={250} y={330} scale={1.3} stickL={{ x: 0.5, y: -0.6 }} stickR={{ x: -0.3, y: 0.4 }} label={labels.pilotTag} />
      {/* the aircraft above, answering the sticks */}
      <QuadTop x={455} y={272} arm={32} motorSpeeds={[0.85, 0.6, 0.85, 0.6]} />
      {/* the RC link — strong. P03-B2: the flow was SMIL dashoffset
          26;0 dur=1.4s (26 = two 13-unit dash periods, seamless) */}
      <motion.path
        d="M 296 302 C 330 300 350 292 384 284"
        fill="none"
        stroke={DR_ACCENT}
        strokeWidth={2.4}
        strokeDasharray="7 6"
        animate={{ strokeDashoffset: [26, 0] }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
      />
      <Chip x={352} y={256} label={labels.rcLinkTag} color={DR_ACCENT} fontSize={13.5} h={26} w={110} />
      {/* the station dimmed on the right — still watching */}
      <g opacity={0.55}>
        <rect x={620} y={270} width={220} height={140} rx={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <rect x={640} y={290} width={180} height={70} rx={6} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        <line x1={660} y1={314} x2={700} y2={314} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={660} y1={334} x2={680} y2={334} stroke="var(--ink-3)" strokeWidth={2} />
        <rect x={660} y={356} width={140} height={12} rx={6} fill="var(--ink-3)" opacity={0.4} />
      </g>
      <Chip x={730} y={438} label={labels.gcsLinkTag} color="var(--net-violet)" fontSize={13.5} h={26} w={110} />
      {/* the emergency beat: the sticks decide */}
      <Lbl x={480} y={460} size={13.5} fill="var(--ink-3)">
        {labels.safetyLine2}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.safetyTitle} lines={[labels.safetyLine1, labels.safetyLine2]} color={DR_ACCENT} size={13.5} />
      <Note x={646} y={150} w={250} title={labels.swTitle} lines={[labels.swLine1, labels.swLine2]} color="var(--net-violet)" size={13.5} />
    </motion.g>
  );
}
