"use client";

/* ============================================================
   Rb-sensors guided scene (960×540) — REBUILT per Director §5
   D10 on the accepted D7 pattern (rb-slam-scene): ONE derived
   metre view (parts VIEW — fitView over the corridor bounds,
   below the header band), ONE persistent rover + ONE persistent
   corridor at scene level tweened by useStepMorph (T1/T2/T5 —
   every step keeps the rover, so the morph is always a pose
   tween), steps swapping over-layers with the 200 ms leave fade
   + staggered enter, every number through the formatters
   (num / fmtLen / fmtAngle — U+2212, Arabic-Indic in AR, never
   hand-typed digits), all prose from rb-sensors-scene-labels.ts.
   The math is the pure sensors module (src/lib/sensors/sensors.ts)
   via the parts surface, so the drawing cannot disagree with the
   CI laws (L5/R4).
   FIVE steps: 0 inside-out · 1 encoder · 2 imu · 3 camera ·
   4 lidar.
   - 0 inside-out: ALL FIVE fields at once on the rover at the
     start (lidar rays via the glyph's rays option, the 20°
     ultrasonic cone, the 60° camera wedge via fov, the IMU
     body+world triads, the wheel zoom inset) + the two family
     chips — proprioceptive vs exteroceptive (labels keys
     chipIn/chipOut) — one label lane per field.
   - 1 encoder: the rover drives (trail option), the wheel inset
     ticks rotate at the module's ω, the tick register fills, the
     live s = v·t readout in metres.
   - 2 imu: the module's wander folded into the driven pose (the
     trail shows the curve — truthful); body triad rotates with
     the rover, world triad stays pinned; live θ via fmtAngle.
   - 3 camera: the 60° wedge + the numbered landmark — a detection
     box pulses while camSees holds (with the bearing line that
     explains it) — AND the ultrasonic cone with its coarse cm
     reading; two live readouts in two lanes.
   - 4 lidar: the rover approaches and STOPS at the 0.40 m gap —
     lidar rays + the live d readout in metres — then the seeded
     20-sample scatter draws (dots + true line + mean line) with
     the mean ± spread readout. One reading is never the truth.
   ============================================================ */

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, clamp01m, lerp, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import { MSensorsStage, MStepInsideOut, MStepEncoder, MStepImu, MStepCamera, MStepLidar } from "./rb-sensors-scene-mobile";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MobileRobotGlyph, Landmark, Room } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  ACC,
  AMBER,
  CYAN,
  GREEN,
  INK3,
  VIOLET,
  VIEW,
  LANE_L_X,
  LANE_R_X,
  FOOTER_Y,
  NOTE_Y,
  CARD_W,
  CARD_X,
  num,
  fmtLen,
  fmtAngle,
  q2,
  CORRIDOR,
  START,
  poseAlong,
  encoderAt,
  imuAt,
  lidarAt,
  ultraAt,
  camSees,
  noiseSamples,
  noiseStats,
  V,
  TICKS,
  OMEGA,
  T_STOP,
  D_TRUE,
  driveSec,
  travelled,
  APPROACH_END,
  NOISE_N,
  CAM_FOV_DEG,
  LANDMARK,
  START_S,
  IMU_AMP_DEG,
  WHEEL_R_PX,
  RAY_COUNT,
  RAY_FOV_DEG,
  LIDAR_RANGE,
  UltrasoundCone,
  Triad,
  MiniTriad,
  WheelGlyph,
  WheelRegister,
  NoiseChart,
  LandmarkPulse,
  type RobotPose,
} from "./rb-sensors-scene-parts";

/* ---------- §7 D3: the step-morph adoption (T1/T2/T5) ----------
   The rover is ONE persistent MobileRobotGlyph — every step keeps
   it, so the morph is always the pose tween: live pose at press
   time → the next step's anchor over 600 ms. The leaving step
   subtree fades out across the first 200 ms; the entering subtree
   mounts after the morph settles and plays its own staggered
   intro. Back = the same tween reversed. The corridor (Room) is
   persistent too — s1 dims it (the wall ahead faint, for
   context) while the encoder owns the stage. */

/* the rover's live pose per step — the morph's anchors come from
   here. 0 holds the start; 1–3 drive the module's poseAlong over
   the whole drive (driveSec maps the step clock to module
   SECONDS); 4 approaches over the first part of the step then
   holds the stop. */
function livePose(step: number, stepT: number): RobotPose {
  if (step === 0) return poseAlong(0);
  return poseAlong(driveSec(step, stepT));
}

const roomOpOf = (s: number): number => (s === 1 ? 0.45 : 1);

export function RbSensorsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSensorsLabels>) {
  const L = labels;
  /* the phone branch (D10 10-e): SSR-safe, first render matches the server */
  const narrow = useNarrowViewport(640);
  /* the rover's live pose, stashed AFTER the morph hook's effect — so
     on a step-change commit the hook still reads the pre-change pose */
  const liveRef = useRef<RobotPose | null>(null);
  const m = useStepMorph(step, () => liveRef.current);
  useEffect(() => {
    liveRef.current = livePose(step, stepT);
  });

  /* ---------- the persistent rover (T1 pose tween) ---------- */
  let pose: RobotPose = livePose(step, stepT);
  if (m.active) {
    const fromPose = (m.snap as RobotPose | null) ?? livePose(m.from, 1);
    const toPose = livePose(m.to, 0);
    pose = {
      x: lerp(fromPose.x, toPose.x, m.t),
      y: lerp(fromPose.y, toPose.y, m.t),
      th: lerp(fromPose.th, toPose.th, m.t),
    };
  }

  /* the step whose fields ride the rover (the TO step during a morph) */
  const effStep = m.active ? m.to : step;
  const rays = effStep === 0 || effStep === 4 ? { walls: CORRIDOR, count: RAY_COUNT, fov: RAY_FOV_DEG, range: LIDAR_RANGE } : undefined;
  const fovWedge = effStep === 0 || effStep === 3 ? CAM_FOV_DEG : undefined;
  const trail = !m.active && step > 0 ? travelled(driveSec(step, stepT)) : undefined;

  /* persistent field layers */
  const coneStep = effStep === 0 || effStep === 3;
  const triadStep = effStep === 0 || effStep === 2;
  const camStep = effStep === 3;
  const seen = camStep && camSees(pose);
  const roomOp = m.active ? lerp(roomOpOf(m.from), roomOpOf(m.to), m.t) : roomOpOf(step);

  const stepContent = (s: number, liveT: number) => {
    switch (s) {
      case 0: return <StepSuite labels={L} />;
      case 1: return <StepEncoder labels={L} stepT={liveT} />;
      case 2: return <StepImu labels={L} stepT={liveT} />;
      case 3: return <StepCamera labels={L} stepT={liveT} />;
      case 4: return <StepLidar labels={L} stepT={liveT} />;
      default: return null;
    }
  };

  /* [w2-merge: narrow-viewport switch wired] — the rb-ik/rb-slam pattern:
     the mobile composition is authored stacked at phone width (D10 10-e) */
  if (narrow) {
    return (
      <MSensorsStage labels={L}>
        {step === 0 ? <MStepInsideOut labels={L} /> : null}
        {step === 1 ? <MStepEncoder labels={L} stepT={stepT} /> : null}
        {step === 2 ? <MStepImu labels={L} stepT={stepT} /> : null}
        {step === 3 ? <MStepCamera labels={L} stepT={stepT} /> : null}
        {step === 4 ? <MStepLidar labels={L} stepT={stepT} /> : null}
      </MSensorsStage>
    );
  }

  return (
    <Scene title={L.title} dwg="DWG RBT-06 · SENSOR SUITE" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {/* T2 leave: the outgoing step fades across the first 200 ms */}
      {m.active ? <g opacity={1 - clamp01m(m.u / LEAVE_END)}>{stepContent(m.from, 1)}</g> : null}
      {/* the persistent corridor (s1 dims it for context) */}
      <g opacity={roomOp}>
        <Room walls={CORRIDOR} view={VIEW} />
      </g>
      {/* the ultrasonic cone rides the rover on its field steps */}
      {coneStep ? <UltrasoundCone pose={pose} /> : null}
      {/* the camera landmark + its detection pulse while camSees */}
      {camStep ? (
        <g>
          {seen ? (
            <line
              x1={q2(VIEW.toScreen(pose).x)}
              y1={q2(VIEW.toScreen(pose).y)}
              x2={q2(VIEW.toScreen(LANDMARK).x)}
              y2={q2(VIEW.toScreen(LANDMARK).y)}
              stroke={VIOLET}
              strokeWidth={1.4}
              strokeDasharray="4 4"
              opacity={0.75}
            />
          ) : null}
          <Landmark id={1} pos={LANDMARK} view={VIEW} />
          <LandmarkPulse pos={LANDMARK} active={seen} />
        </g>
      ) : null}
      {/* the IMU frames: world pinned at the start, body on the rover */}
      {triadStep ? (
        <g>
          <Triad x={START.x} y={START.y} th={0} colorX={INK3} colorY={INK3} opacity={0.55} dash="3 3" />
          <Triad x={pose.x} y={pose.y} th={pose.th} />
        </g>
      ) : null}
      {/* T1: the persistent rover — one glyph, tweened by the clock */}
      <MobileRobotGlyph pose={pose} view={VIEW} rays={rays} fov={fovWedge} trail={trail} />
      {/* T2 enter: the incoming step mounts after the morph settles */}
      {!m.active ? stepContent(step, stepT) : null}
    </Scene>
  );
}

/* ---------- the shared wheel zoom-inset card (s0 rest · s1 live) ---------- */

const WHEEL_CARD_Y = 276;

function WheelCard({ labels: L, tSec }: { labels: RbSensorsLabels; tSec: number }) {
  const enc = encoderAt(tSec);
  const shown = Math.max(0, Math.floor(enc.ticks));
  const angleDeg = q2((OMEGA * tSec * 180) / Math.PI);
  return (
    <g>
      <rect x={CARD_X(LANE_L_X)} y={WHEEL_CARD_Y} width={CARD_W} height={198} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_L_X} y={WHEEL_CARD_Y + 24} size={13} weight={700} fill={ACC}>{L.wheelTitle}</Lbl>
      <WheelGlyph cx={LANE_L_X} cy={WHEEL_CARD_Y + 84} r={WHEEL_R_PX} angleDeg={angleDeg} />
      <WheelRegister laneX={LANE_L_X} y={WHEEL_CARD_Y + 128} filled={shown % TICKS} />
      <Lbl x={LANE_L_X} y={WHEEL_CARD_Y + 156} size={16} weight={800} fill={ACC}>
        {[num(String(shown), L.lang), " ", L.ticksWord]}
      </Lbl>
      <Lbl x={LANE_L_X} y={WHEEL_CARD_Y + 180} size={11.5} fill="var(--ink-2)">
        {[L.revsWord, " ", num(enc.revs.toFixed(2), L.lang)]}
      </Lbl>
    </g>
  );
}

/* a lane field label with its color dot (one lane row per field) */
function FieldLbl({ laneX, y, color, label }: { laneX: number; y: number; color: string; label: string }) {
  return (
    <g>
      <circle cx={laneX - 74} cy={y} r={4.5} fill={color} />
      <Lbl x={laneX} y={y} size={13} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/* ---------- Step 0 (idx 0): inside-out — five fields, two families ---------- */

function StepSuite({ labels: L }: { labels: RbSensorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      {/* left lane: the proprio family + the wheel inset at rest */}
      <Chip x={LANE_L_X} y={182} label={L.chipIn} color={ACC} fontSize={12.5} h={27} />
      <FieldLbl laneX={LANE_L_X} y={224} color={ACC} label={L.nameEnc} />
      <FieldLbl laneX={LANE_L_X} y={252} color={GREEN} label={L.nameImu} />
      <WheelCard labels={L} tSec={0} />
      {/* right lane: the extero family, one label lane per field */}
      <Chip x={LANE_R_X} y={182} label={L.chipOut} color={ACC} fontSize={12.5} h={27} />
      <FieldLbl laneX={LANE_R_X} y={236} color={CYAN} label={L.nameLidar} />
      <FieldLbl laneX={LANE_R_X} y={266} color={GREEN} label={L.nameUltra} />
      <FieldLbl laneX={LANE_R_X} y={296} color={AMBER} label={L.nameCam} />
      {/* the subject, labelled once */}
      <Lbl x={START_S.x} y={START_S.y + 44} size={12} weight={700} fill={ACC}>{L.nameRover}</Lbl>
      <Chip x={480} y={FOOTER_Y} label={L.chipAllFive} color={ACC} fontSize={12.5} h={28} />
      <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>{L.inNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 1 (idx 1): the encoder counts the drive ---------- */

function StepEncoder({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
  const tSec = clamp01m(stepT) * T_STOP;
  const enc = encoderAt(tSec);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      {/* left: the same inset card, now alive — ticks rotate, register fills */}
      <WheelCard labels={L} tSec={tSec} />
      {/* right: the physics readout */}
      <rect x={CARD_X(LANE_R_X)} y={240} width={CARD_W} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_R_X} y={270} size={13} weight={700} fill={CYAN}>{L.encFormula}</Lbl>
      <Lbl x={LANE_R_X} y={318} size={26} weight={800} fill={ACC}>
        {[num(enc.s.toFixed(2), L.lang), " ", L.mUnit]}
      </Lbl>
      <Lbl x={LANE_R_X} y={344} size={11.5} fill="var(--ink-2)">{L.encSWord}</Lbl>
      <Lbl x={LANE_R_X} y={370} size={11.5} fill="var(--ink-2)">
        {[L.encVWord, " ", num(V.toFixed(2), L.lang)]}
      </Lbl>
      <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>{L.encNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2 (idx 2): the IMU — two frames, one wander ---------- */

function StepImu({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
  const tSec = clamp01m(stepT) * T_STOP;
  const th = imuAt(tSec);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {/* left: the two frames legend (the triads ride the rover, scene level) */}
      <rect x={CARD_X(LANE_L_X)} y={254} width={CARD_W} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_L_X} y={282} size={13} weight={700} fill={GREEN}>{L.nameImu}</Lbl>
      <MiniTriad cx={CARD_X(LANE_L_X) + 44} cy={318} th={-0.42} />
      <Lbl x={CARD_X(LANE_L_X) + 158} y={318} size={11.5} fill="var(--ink-2)">{L.frameBody}</Lbl>
      <MiniTriad cx={CARD_X(LANE_L_X) + 44} cy={358} th={0} colorX={INK3} colorY={INK3} />
      <Lbl x={CARD_X(LANE_L_X) + 158} y={358} size={11.5} fill="var(--ink-2)">{L.frameWorld}</Lbl>
      {/* right: the live heading */}
      <rect x={CARD_X(LANE_R_X)} y={254} width={CARD_W} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_R_X} y={282} size={13} weight={700} fill={GREEN}>{L.thetaWord}</Lbl>
      <Lbl x={LANE_R_X} y={324} size={30} weight={800} fill={GREEN}>{fmtAngle(th, L.lang)}</Lbl>
      <Lbl x={LANE_R_X} y={356} size={11.5} fill="var(--ink-2)">
        {[L.thetaRange, " ", num(`±${IMU_AMP_DEG.toFixed(0)}°`, L.lang)]}
      </Lbl>
      <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>{L.imuNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3 (idx 3): the wide cheap pair ---------- */

function StepCamera({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
  const pose = poseAlong(clamp01m(stepT) * T_STOP);
  const u = ultraAt(pose);
  const sees = camSees(pose);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      {/* left lane: the ultrasonic coarse reading */}
      <rect x={CARD_X(LANE_L_X)} y={244} width={CARD_W} height={138} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_L_X} y={272} size={13} weight={700} fill={GREEN}>{L.nameUltra}</Lbl>
      <Lbl x={LANE_L_X} y={314} size={24} weight={800} fill={GREEN}>{u != null ? fmtLen(u, L.lang) : L.noEcho}</Lbl>
      <Lbl x={LANE_L_X} y={348} size={11} fill="var(--ink-2)">{[L.ultraRead, " · ", L.ultraCoarse]}</Lbl>
      {/* right lane: the camera landmark count — the contract's
          stage reading is the word + colon + the counted digit,
          composed at the display boundary */}
      <rect x={CARD_X(LANE_R_X)} y={244} width={CARD_W} height={138} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_R_X} y={272} size={13} weight={700} fill={VIOLET}>{L.nameCam}</Lbl>
      <Lbl x={LANE_R_X} y={314} size={26} weight={800} fill={VIOLET}>
        {[L.lmWord, ": ", num(sees ? "1" : "0", L.lang)]}
      </Lbl>
      <Lbl x={LANE_R_X} y={348} size={11} fill="var(--ink-2)">
        {[L.camCount, " · ", L.camFov, " ", num(`${CAM_FOV_DEG}°`, L.lang)]}
      </Lbl>
      <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>{L.camNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4 (idx 4): lidar — approach, stop, and the noise ---------- */

function StepLidar({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
  const u = clamp01m(stepT);
  const approachT = clamp01m(u / APPROACH_END);
  const pose = poseAlong(approachT * T_STOP);
  const d = lidarAt(pose);
  /* the seeded scatter draws across the hold phase */
  const noiseU = clamp01m((u - APPROACH_END) / (1 - APPROACH_END));
  const samples = noiseSamples(NOISE_N);
  const stats = noiseStats(samples);
  const visible = Math.ceil(noiseU * samples.length);
  const stopped = approachT >= 1;
  const CX = CARD_X(LANE_R_X);
  /* the plot sits 56 px into the card so the y-axis numbers
     (fmtLen, end-anchored) stay inside the card border */
  const plot = { x: CX + 56, y: 262, w: CARD_W - 72, h: 132 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {/* left: the live d readout (metres, 2 decimals) + the stop + the lesson */}
      <rect x={CARD_X(LANE_L_X)} y={232} width={CARD_W} height={150} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_L_X} y={262} size={13} weight={700} fill={CYAN}>{L.nameLidar}</Lbl>
      <Lbl x={LANE_L_X} y={308} size={26} weight={800} fill={CYAN}>
        {d != null ? [num(d.toFixed(2), L.lang), " ", L.mUnit] : "—"}
      </Lbl>
      <Lbl x={LANE_L_X} y={342} size={11.5} fill="var(--ink-2)">{L.dWord}</Lbl>
      {stopped ? <Chip x={LANE_L_X} y={404} label={`${L.stopWord} ${fmtLen(D_TRUE, L.lang)}`} color={AMBER} fontSize={11.5} h={27} /> : null}
      <Chip x={LANE_L_X} y={442} label={L.oneReadChip} color={ACC} fontSize={11.5} h={27} />
      {/* right: the seeded noise scatter — title / plot / axis /
          trials caption / legend / reading, one row each (the
          lanes law: nothing overlaps) */}
      <rect x={CX} y={232} width={CARD_W} height={240} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={LANE_R_X} y={250} size={12.5} weight={700} fill={AMBER}>{L.noiseMean}</Lbl>
      <NoiseChart x={plot.x} y={plot.y} w={plot.w} h={plot.h} samples={samples} dTrue={D_TRUE} mean={stats.mean} visible={visible} lang={L.lang} />
      <Lbl x={LANE_R_X} y={424} size={10.5} fill={INK3}>
        {[num("1", L.lang), " .. ", num(String(NOISE_N), L.lang), " ", L.trialWord]}
      </Lbl>
      {/* legend: truth vs mean */}
      <line x1={CX + 20} y1={443} x2={CX + 44} y2={443} stroke={GREEN} strokeWidth={2} strokeDasharray="5 4" />
      <Lbl x={CX + 92} y={443} size={10.5} fill={GREEN}>{L.trueLine}</Lbl>
      <line x1={CX + 150} y1={443} x2={CX + 174} y2={443} stroke={AMBER} strokeWidth={2} />
      <Lbl x={CX + 204} y={443} size={10.5} fill={AMBER}>{L.meanLine}</Lbl>
      {/* the reading: mean ± spread, real lengths */}
      <Lbl x={LANE_R_X} y={464} size={12.5} weight={700} fill={AMBER}>
        {[fmtLen(stats.mean, L.lang), " ± ", fmtLen(stats.std, L.lang)]}
      </Lbl>
      <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>{L.noiseNote}</Lbl>
    </motion.g>
  );
}
