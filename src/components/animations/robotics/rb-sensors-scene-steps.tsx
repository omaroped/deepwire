"use client";

/* split from rb-sensors-scene.tsx (file-size ratchet) — verbatim move, no behavior change */

import { motion } from "framer-motion";
import { Chip, Lbl, clamp01m } from "../shared";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  ACC,
  AMBER,
  APPROACH_END,
  CAM_FOV_DEG,
  CARD_W,
  CARD_X,
  CYAN,
  D_TRUE,
  FOOTER_Y,
  GREEN,
  IMU_AMP_DEG,
  INK3,
  LANE_L_X,
  LANE_R_X,
  MiniTriad,
  NOTE_Y,
  NOISE_N,
  NoiseChart,
  OMEGA,
  START_S,
  T_STOP,
  TICKS,
  V,
  VIOLET,
  WHEEL_R_PX,
  WheelGlyph,
  WheelRegister,
  camSees,
  encoderAt,
  fmtAngle,
  fmtLen,
  imuAt,
  lidarAt,
  noiseSamples,
  noiseStats,
  num,
  poseAlong,
  q2,
  ultraAt,
} from "./rb-sensors-scene-parts";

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

export function StepSuite({ labels: L }: { labels: RbSensorsLabels }) {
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
      {/* the subject, labelled once — the seat is BELOW the corridor's
          bottom wall (wall y=420.1, label box 428.7..444.7): the old
          +44 seat sat inside the lidar ray fan (5 EN / 3 AR rays
          crossed the 12 u label at 1440 — the born-RED rb-sensors
          labelx rows); below the wall the fan cannot reach (every ray
          terminates ON the wall), nothing hidden or shrunk */}
      <Lbl x={START_S.x} y={START_S.y + 124} size={12} weight={700} fill={ACC}>{L.nameRover}</Lbl>
      <Chip x={480} y={FOOTER_Y} label={L.chipAllFive} color={ACC} fontSize={12.5} h={28} />
      <Lbl x={480} y={NOTE_Y} size={11.5} fill={INK3}>{L.inNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 1 (idx 1): the encoder counts the drive ---------- */

export function StepEncoder({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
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

export function StepImu({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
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

export function StepCamera({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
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
      {/* the camNote is the one bottom note long enough to reach the
          DWG stamp's text band at 1440 (the born-RED s4 en pair,
          23x13 px): it rides a raised lane (NOTE_Y-17 = 487) — its box
          clears the stamp text by ~4 css px; the other four notes are
          shorter than the stamp band and keep NOTE_Y */}
      <Lbl x={480} y={NOTE_Y - 17} size={11.5} fill={INK3}>{L.camNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4 (idx 4): lidar — approach, stop, and the noise ---------- */

export function StepLidar({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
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
