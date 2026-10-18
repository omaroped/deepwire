"use client";

/* ============================================================
   Rb-localization guided scene (960×540)
   1. where am I? — the known map DRAWS itself (pathLength),
      recognized segments pop on its walls; unknown corridor + "?"
   2. counting from the gate — stepT glide (smoothstep) while
      drift accumulates quadratically; trail label + note leader
      TRACK the robot (label-yield law)
   3. why GPS fails indoors — satellite signals DRAW themselves,
      the outdoor fix PINGS (framer rings), roof Crosses stamp
      in sequence, the error balloon grows with the clock
   4. the particle cloud — 26 HAND-AUTHORED scatter hypotheses
      swell with motion, then converge on the belief pose as
      stepT runs (weak ones fade); the belief dot rides a
      waypoint route (linear + times) that DRAWS itself; the
      four landmark beacons ping; the verdict pops on landing
   5. AMCL — the flow arrows DRAW themselves, map + scan dots
      FLOW into the node (stepT), a live pose flows out + pings

   Determinism: every continuous pose is a pure function of
   (step, stepT); scatter tables are hand-authored constants
   in the kit, no PRNG, no clock reads; ALL trig-derived
   coords pass through q2. Glyph kit: rb-localization-kit.tsx.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbLocalizationLabels } from "./rb-localization-labels";
import {
  AmclConsumer, AmclInputs, Chassis, CorridorWalls, OdoRobot, Ping, QuestionMedallion,
  Satellite, Stream, SCATTER, FLOW_IN_MAP, FLOW_IN_SCAN, FLOW_OUT, cubicAt,
  cloudSpread, frac, q2, smooth,
} from "./rb-localization-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function RbLocalizationScene({ step, stepT = 0, labels }: GuidedSceneProps<RbLocalizationLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-09 · LOCALIZATION" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepQuestion labels={L} /> : null}
      {step === 1 ? <StepOdometry labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepGps labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepParticles labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepAmcl labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: where am I? ---------- */

function StepQuestion({ labels: L }: { labels: RbLocalizationLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the known map (above) — walls DRAW themselves, recognized segments pop ON them */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={280} y={150} width={400} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={480} y={174} size={14} fill="var(--ink-2)">{L.knownMap}</Lbl>
        <motion.path
          d="M 320 200 L 560 200 L 560 240 L 640 240 M 320 270 L 460 270 L 460 220"
          fill="none" stroke="var(--ink-3)" strokeWidth={2.2} opacity={0.6}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.55, duration: 1.1, ease: "linear" }}
        />
        {[[350, 392], [440, 482]].map(([x1, x2], k) => (
          <motion.line key={`t${x1}`} x1={x1} y1={200} x2={x2} y2={200} stroke={GREEN} strokeWidth={3}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 + k * 0.25, duration: 0.3 }} />
        ))}
        <motion.line x1={380} y1={270} x2={422} y2={270} stroke={GREEN} strokeWidth={3}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.3 }} />
      </motion.g>

      {/* the unknown corridor (below) */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={280} y={340} width={400} height={150} rx={12} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <Lbl x={480} y={364} size={14} fill="var(--ink-2)">{L.unknownCorridor}</Lbl>
        {/* the physical robot, small, uncertain */}
        <Chassis cx={480} cy={408} eyes />
        {/* uncertainty halo — breathes on a keyframe opacity beat */}
        <motion.circle cx={480} cy={408} r={44} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="5 5"
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.75, 0.4, 0.7] }}
          transition={{ delay: 1.2, duration: 1.6, times: [0, 0.4, 0.7, 1], ease: "easeInOut" }}
        />
      </motion.g>

      {/* the linking question — a medallion that interrupts the connector */}
      <QuestionMedallion />
    </motion.g>
  );
}

/* ---------- Step 2: counting from the gate ---------- */

function StepOdometry({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* player-clock truth: the robot GLIDES (smoothstep) while encoder
     drift accumulates QUADRATICALLY — the gap grows slowly, then visibly */
  const travel = 300 * smooth(stepT);
  const drift = 52 * stepT * stepT;
  const robotX = 200 + travel;
  const robotY = 400 - drift;
  /* the trail label RIDES the robot's corridor, clear of chassis + curve */
  const trailLblX = robotX + 68;
  const trailLblY = robotY - 34;
  /* the note leader TRACKS its target: the encoder ticks on the wheels */
  const leaderEndX = robotX - 8;
  const leaderEndY = robotY + 24;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={170} width={680} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the true path (straight) */}
        <line x1={200} y1={400} x2={780} y2={400} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="3 7" opacity={0.6} />
        <Lbl x={720} y={388} size={14} fill="var(--ink-2)">{L.truthPath}</Lbl>
        {/* the odometry trail — diverging */}
        <path
          d={`M 200 400 C ${300 + travel * 0.2} ${400 - drift * 0.4} ${520 + travel * 0.35} ${380 - drift} ${robotX} ${robotY}`}
          fill="none" stroke={CYAN} strokeWidth={2.6}
        />
        {/* the robot at the trail end — wheels spin with the clock (kit, trig → q2) */}
        <OdoRobot x={robotX} y={robotY} stepT={stepT} />
        {/* the start gate */}
        <line x1={196} y1={370} x2={196} y2={430} stroke={GREEN} strokeWidth={3} />
        <Lbl x={216} y={440} size={14} fill={GREEN}>{L.gate}</Lbl>
        {/* drift gauge — the growing gap between estimate and truth */}
        <line x1={robotX} y1={robotY} x2={robotX} y2={400} stroke={DANGER} strokeWidth={1.6} strokeDasharray="3 3" />
        <line x1={robotX - 6} y1={400} x2={robotX + 6} y2={400} stroke={DANGER} strokeWidth={2} />
      </motion.g>

      {/* the encoders note — its leader tracks the moving wheels */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Note x={610} y={190} w={190} title={L.encoders} lines={[L.encoderTick, L.encoderAcc]} color={AMBER} size={14} />
        <line x1={630} y1={296} x2={leaderEndX} y2={leaderEndY} stroke={AMBER} strokeWidth={1} strokeDasharray="2 4" opacity={0.55} />
      </motion.g>
      {/* the drift verdict — stamps in with a keyframe beat */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: [0.7, 1.08, 1] }}
        transition={{ delay: 0.85, duration: 0.6, times: [0, 0.55, 1] }} style={{ transformOrigin: "660px 478px" }}>
        <Chip x={660} y={478} label={L.drift} color={DANGER} fontSize={14} h={28} />
      </motion.g>
      {/* the trail label rides the corridor, above the curve crest */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <Lbl x={trailLblX} y={trailLblY} size={14} fill={CYAN}>{L.odometryTrail}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: why GPS fails indoors ---------- */

/* satellite beacons + the fix point (the ping lands where signals converge) */
const SATS: Array<[number, number]> = [[180, 226], [290, 210], [400, 228]];
const FIX = { x: 280, y: 392 };

function StepGps({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* the indoor error radius grows with the player clock — capped
     inside the card (r ≤ 70 → y 322..462) */
  const errR = 54 + 16 * stepT;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* outdoors (left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={110} y={160} width={360} height={310} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={290} y={188} size={14} weight={600} fill={GREEN}>{L.outdoors}</Lbl>
        {/* satellites — signals DRAW themselves in, the fix PINGS (framer rings) */}
        {SATS.map(([sx, sy], k) => (
          <Satellite key={k} sx={sx} sy={sy} fx={FIX.x} fy={FIX.y} delay={0.6 + k * 0.3} />
        ))}
        <Ping x={FIX.x} y={FIX.y} delay={1.5} rMax={24} />
        {/* the robot with a clean fix */}
        <Chassis cx={FIX.x} cy={FIX.y} />
        <circle cx={FIX.x} cy={FIX.y} r={22} fill="none" stroke={GREEN} strokeWidth={1.4} strokeDasharray="3 4" />
        {/* the accuracy verdict — stamps where the story lands */}
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: [0.6, 1.15, 1] }}
          transition={{ delay: 1.9, duration: 0.55, times: [0, 0.55, 1] }} style={{ transformOrigin: "420px 250px" }}>
          <Check x={420} y={250} size={19} color={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.4 }}>
          <Lbl x={420} y={286} size={14} fill={GREEN}>{L.gpsAccuracy}</Lbl>
        </motion.g>
      </motion.g>

      {/* indoors (right) */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={510} y={160} width={340} height={310} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={680} y={188} size={14} weight={600} fill={DANGER}>{L.indoors}</Lbl>
        {/* the roof */}
        <rect x={530} y={216} width={300} height={14} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={548 + i * 52} y1={212} x2={556 + i * 52} y2={204} stroke="var(--ink-3)" strokeWidth={1.6} />
        ))}
        <Lbl x={680} y={254} size={14} fill={DANGER}>{L.roofBlocks}</Lbl>
        {/* blocked signals — dying at the roof, Crosses stamp in sequence */}
        {[600, 680, 760].map((sx, k) => (
          <g key={sx}>
            <motion.line x1={sx} y1={204} x2={sx} y2={230} stroke={DANGER} strokeWidth={1.6} strokeDasharray="2 4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 + k * 0.25, duration: 0.3 }} />
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1, 1] }}
              transition={{ delay: 1.15 + k * 0.25, duration: 0.4, times: [0, 0.5, 1] }}
              style={{ transformOrigin: `${sx}px 238px` }}>
              <Cross x={sx} y={238} size={12} />
            </motion.g>
          </g>
        ))}
        {/* the robot lost inside — the error balloon swells with the clock */}
        <Chassis cx={660} cy={392} />
        <circle cx={660} cy={392} r={errR} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.7} />
        <Lbl x={660} y={310} size={14} fill={DANGER}>{L.errorExplodes}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the particle cloud ---------- */

/* the belief pose (where sensing must land the cloud) */
const TRUTH = { x: 560, y: 330 };
const BELIEF_DUR = 2.4;
const BELIEF_DELAY = 1.15;
/* landmark beacons on the corridor walls (pings at fixed delays) */
const LANDMARKS: Array<[number, number]> = [[300, 194], [680, 194], [300, 425], [680, 425]];

function StepParticles({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  const spread = cloudSpread(stepT);
  /* improbable hypotheses die as the cluster collapses */
  const weakOp = Math.max(0.16, 0.62 * spread);
  /* the lidar beam sweeps one full turn with the player clock (trig → q2) */
  const beamA = -Math.PI / 2 + stepT * Math.PI * 2;
  const beamX = q2(TRUTH.x + Math.cos(beamA) * 96);
  const beamY = q2(TRUTH.y + Math.sin(beamA) * 96);
  /* hand-authored scatter table → belief pose, interpolated by the clock */
  const parts = SCATTER.map(([dx, dy, weak], i) => ({
    x: TRUTH.x + dx * spread,
    y: TRUTH.y + dy * spread,
    weak: weak === 1,
    i,
  }));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={160} width={680} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* corridor walls + landmark notches (what the lidar sees) */}
        <CorridorWalls />
        {/* landmark pings — expanding rings at fixed delays (framer keyframes, not SMIL) */}
        {LANDMARKS.map(([lx, ly], k) => (
          <Ping key={k} x={lx} y={ly} delay={0.6 + k * 0.45} />
        ))}
        {/* the belief route — DRAWS itself while the belief dot rides it */}
        <motion.path
          d="M 210 330 L 340 268 L 470 372 L 560 330"
          fill="none" stroke={VIOLET} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.55}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: BELIEF_DELAY, duration: BELIEF_DUR, times: [0, 0.35, 0.72, 1], ease: "linear" }}
        />
        {/* the particle cloud — hand-authored hypotheses converge with the clock */}
        {parts.map((p) => (
          <motion.circle
            key={p.i}
            cx={p.x} cy={p.y} r={p.weak ? 3.4 : 5}
            fill={p.weak ? CYAN : VIOLET}
            opacity={p.weak ? weakOp : 0.95}
            initial={{ opacity: 0 }}
            animate={{ opacity: p.weak ? weakOp : 0.95 }}
            transition={{ delay: 0.15 + p.i * 0.012, duration: 0.3 }}
          />
        ))}
        {/* the belief dot travels the waypoint route (linear + times), lands on the truth */}
        <motion.g
          initial={{ opacity: 0, x: 210, y: 330 }}
          animate={{ opacity: [0, 1, 1, 1, 1], x: [210, 340, 470, 560, 560], y: [330, 268, 372, 330, 330] }}
          transition={{
            delay: BELIEF_DELAY, duration: BELIEF_DUR, times: [0, 0.32, 0.66, 0.92, 1], ease: "linear",
            opacity: { delay: BELIEF_DELAY, duration: 0.25 },
          }}
        >
          <circle r={6} fill={VIOLET} className="dw-glow-robotics" />
        </motion.g>
        {/* the landing Aura (behind the chassis) + the true pose */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: BELIEF_DELAY + BELIEF_DUR + 0.2, duration: 0.5 }}>
          <Aura x={TRUTH.x} y={TRUTH.y} r={40} color={VIOLET} pulse={false} />
        </motion.g>
        <Chassis cx={TRUTH.x} cy={TRUTH.y} big dot={GREEN} />
        {/* the lidar sweep ring + the beam that turns with the clock */}
        <circle cx={TRUTH.x} cy={TRUTH.y} r={96} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="2 8" opacity={0.6} />
        <line x1={TRUTH.x} y1={TRUTH.y} x2={beamX} y2={beamY} stroke={GREEN} strokeWidth={1.6} opacity={0.7} />
      </motion.g>

      {/* the two forces — raised clear of the DWG title block */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <Chip x={290} y={478} label={L.motionScatters} color={AMBER} fontSize={14} h={28} />
        <Chip x={670} y={478} label={L.sensingWeighs} color={GREEN} fontSize={14} h={28} />
        <line x1={455} y1={478} x2={495} y2={478} stroke="var(--ink-3)" strokeWidth={1.6} />
      </motion.g>
      {/* the verdict — Check pops where the belief lands */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: [0.6, 1.15, 1] }}
        transition={{ delay: BELIEF_DELAY + BELIEF_DUR, duration: 0.55, times: [0, 0.55, 1] }}
        style={{ transformOrigin: "600px 296px" }}>
        <Check x={600} y={296} size={18} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <Chip x={260} y={236} label={L.hypotheses} color={VIOLET} fontSize={14} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: AMCL in the navigation stack ---------- */

const flowD = (f: typeof FLOW_IN_MAP): string =>
  `M ${f.p0[0]} ${f.p0[1]} C ${f.c1[0]} ${f.c1[1]} ${f.c2[0]} ${f.c2[1]} ${f.p3[0]} ${f.p3[1]}`;

function StepAmcl({ labels: L, stepT }: { labels: RbLocalizationLabels; stepT: number }) {
  /* flow dots ride the player clock around each path (2 per path,
     phase-offset so the three streams never pulse in unison) */
  const streamB = (phase: number) => [0, 0.5].map((o) => frac(stepT * 0.9 + phase + o));
  const mapDots = streamB(0).map((b) => cubicAt(FLOW_IN_MAP.p0, FLOW_IN_MAP.c1, FLOW_IN_MAP.c2, FLOW_IN_MAP.p3, b));
  const scanDots = streamB(0.33).map((b) => cubicAt(FLOW_IN_SCAN.p0, FLOW_IN_SCAN.c1, FLOW_IN_SCAN.c2, FLOW_IN_SCAN.p3, b));
  const outDots = streamB(0.66).map((b) => {
    const x = FLOW_OUT[0][0] + (FLOW_OUT[1][0] - FLOW_OUT[0][0]) * b;
    return [x, FLOW_OUT[0][1]] as [number, number];
  });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* inputs (left) — the map + the lidar scan */}
      <AmclInputs mapTitle={L.mapIn} scanTitle={L.scanIn} />

      {/* the AMCL node (center) */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, ...EASE }} style={{ transformOrigin: "480px 310px" }}>
        <rect x={390} y={240} width={180} height={140} rx={16} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <Chip x={480} y={276} label={L.amclChip} color={ACC} fontSize={15} h={32} w={110} />
        {/* the live estimate readout — a pose triple */}
        <rect x={400} y={300} width={160} height={54} rx={8} fill="var(--panel)" />
        <Lbl x={480} y={317} size={14} anchor="middle" fill="var(--ink-2)">{L.liveEstimate}</Lbl>
        <text x={480} y={341} className="svg-lbl" fontSize={14} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN} style={{ fontVariantNumeric: "tabular-nums" }}>
          {L.poseReadout}
        </text>
      </motion.g>

      {/* the flows — each DRAWS itself, then its dots ride the clock */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <motion.path d={flowD(FLOW_IN_MAP)} fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.7, ease: "linear" }} />
        <motion.path d={flowD(FLOW_IN_SCAN)} fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="6 5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05, duration: 0.7, ease: "linear" }} />
        <motion.path d="M 570 310 L 660 310" fill="none" stroke={CYAN} strokeWidth={2.4}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.45, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1, 1] }}
          transition={{ delay: 1.65, duration: 0.45, times: [0, 0.5, 1] }} style={{ transformOrigin: "665px 310px" }}>
          <path d="M 672 310 L 658 303 L 658 317 Z" fill={CYAN} />
        </motion.g>
        {/* payload dots riding each flow with the player clock */}
        <Stream dots={mapDots} color={VIOLET} />
        <Stream dots={scanDots} color={GREEN} />
        <Stream dots={outDots} color={CYAN} />
      </motion.g>

      {/* the output consumer — the live pose pings where the story lands */}
      <AmclConsumer poseTitle={L.poseOut} />
    </motion.g>
  );
}
