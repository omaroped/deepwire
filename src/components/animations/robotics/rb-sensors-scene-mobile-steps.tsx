"use client";

/* split from rb-sensors-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import { motion } from "framer-motion";
import { Aura, Chip, clamp01m } from "../shared";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import { MobileRobotGlyph, Room, fmtAngle, fmtLen } from "./rb-kit";
import { CORRIDOR, OMEGA, START, V, camSees, encoderAt, imuAt, lidarAt, poseAlong, ultraAt } from "@/lib/sensors/sensors";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  ACC,
  AMBER,
  APPROACH_END,
  CYAN,
  D_TRUE,
  GREEN,
  IMU_AMP_DEG,
  INK3,
  LANDMARK,
  LANDMARK_ID,
  CAM_FOV_DEG,
  LIDAR_FAN,
  MCorridor,
  MHint,
  MLegendStrip,
  MPanel,
  MPill,
  MRow,
  MSwatch,
  MStage,
  MStepProps,
  SAMPLES,
  STATS,
  StageBg,
  T_STOP_S,
  VIOLET,
  VIEW,
  numIn,
} from "./rb-sensors-scene-mobile-chrome";
import { Beacon, Cone, Triad, pathPts } from "./rb-sensors-scene-mobile-corridor";
import { MCamCard, MScatterCard, MTriadCard, MWheelCard } from "./rb-sensors-scene-mobile-cards";

/* ---------- the teaching panel's head (FL63, ORDERS 22:28 item 2) ----------
   The caption-card chrome the stage band no longer carries: the DWG tag
   moved here from the MSensorsStage header (the svg owns the band — the
   accepted rb-fsm FCapHead pattern), and the five-sensor legend strip
   rides ABOVE it (strip first: the colour→field identity is the
   §5-critical surface and the narration card's own title + narration
   already fill its first band at 360). */
export function SCapHead({ labels: L }: { labels: RbSensorsLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">
        {L.title}
      </h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-06 · SENSOR SUITE</span>
    </div>
  );
}

/* ---------- s0 — inside out: all five fields, two families ---------- */

export function MStepInsideOut({ labels: L }: { labels: RbSensorsLabels }) {
  const lang = L.lang;
  const pose = START;
  const rover = VIEW.toScreen({ x: pose.x, y: pose.y });
  const enc0 = encoderAt(0);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the two family chips own the top lane */}
        <Chip x={240} y={60} label={L.chipIn} color={ACC} fontSize={38} h={52} />
        <Chip x={720} y={60} label={L.chipOut} color={ACC} fontSize={38} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          {/* the four world/body fields at once, each colour-keyed to
              the panel legend (names live in the panel at phone scale) */}
          <g data-dw-sensors-field>
            <Cone pose={pose} d={ultraAt(pose)} />
            <Triad pose={pose} faint />
            <g data-dw-sensors-rover>
              <MobileRobotGlyph pose={pose} view={VIEW} rays={{ walls: CORRIDOR, ...LIDAR_FAN }} fov={CAM_FOV_DEG} />
            </g>
            <Triad pose={pose} />
            <Beacon label={numIn(lang, String(LANDMARK_ID))} />
          </g>
          {/* below the corridor's bottom wall (wall y=456.5, chip box
              467.5..518.7): the old +112 seat sat ON the wall band and
              inside the ray fan (the born-RED s1 rows) — the fan ends
              at the wall, so below it nothing crosses */}
          <Chip x={rover.x + 56} y={rover.y + 179} label={L.nameRover} color={ACC} fontSize={38} h={52} />
        </MCorridor>
        <MWheelCard lang={lang} revs={enc0.revs} ticks={enc0.ticks} title={L.wheelTitle} unit={L.ticksWord} />
      </MStage>
      <MPanel>
        <MLegendStrip labels={L} />
        <SCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <p dir="auto" className="mb-2 text-[12px] text-[var(--ink-3)]">
          {L.inNote}
        </p>
        <MPill label={L.chipAllFive} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s1 — the encoder counts the drive ---------- */

export function MStepEncoder({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const tSec = t * T_STOP_S;
  const pose = poseAlong(tSec);
  const enc = encoderAt(tSec);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipIn} color={ACC} fontSize={38} h={52} />
        <MCorridor>
          {/* the wall ahead stays faint context (the desktop's 0.45) —
              the wheel is the subject */}
          <g opacity={0.45}>
            <Room walls={CORRIDOR} view={VIEW} />
          </g>
          <g data-dw-sensors-field>
            <polyline points={pathPts(t)} fill="none" stroke={ACC} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" opacity={0.35} />
          </g>
          <g data-dw-sensors-rover>
            <MobileRobotGlyph pose={pose} view={VIEW} />
          </g>
        </MCorridor>
        <MWheelCard lang={lang} revs={enc.revs} ticks={enc.ticks} title={L.wheelTitle} unit={L.ticksWord} />
      </MStage>
      <MPanel>
        <MLegendStrip labels={L} />
        <SCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <p dir="ltr" className="mb-1 font-mono text-[12.5px] tracking-tight text-[var(--ink-3)]">
          {`${L.encFormula} · v = ${numIn(lang, V.toFixed(2))} m/s · ω = ${numIn(lang, OMEGA.toFixed(2))} rad/s`}
        </p>
        <MRow label={L.encSWord} value={fmtLen(enc.s, lang)} color={ACC} />
        <MRow label={L.ticksWord} value={numIn(lang, String(Math.max(0, Math.floor(enc.ticks))))} color={ACC} />
        <MRow label={L.revsWord} value={numIn(lang, enc.revs.toFixed(2))} color={ACC} />
        <MRow label={L.encVWord} value={numIn(lang, V.toFixed(2))} color={ACC} />
        <div className="mt-2">
          <MPill label={L.encNote} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s2 — the IMU and the gentle wander ---------- */

export function MStepImu({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const tSec = t * T_STOP_S;
  const pose = poseAlong(tSec);
  const th = imuAt(tSec);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipIn} color={ACC} fontSize={38} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          {/* the drawn path IS the slight curve the wander produces — a
              straight line with a rotating triad would be false geometry */}
          <polyline points={pathPts(t)} fill="none" stroke="var(--ink-3)" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" opacity={0.7} />
          {/* the world triad stays fixed at the start; the body triad rides */}
          <g data-dw-sensors-field>
            <Triad pose={START} faint />
            <Triad pose={pose} />
          </g>
          <g data-dw-sensors-rover>
            <MobileRobotGlyph pose={pose} view={VIEW} />
          </g>
        </MCorridor>
        <MTriadCard lang={lang} th={th} title={L.nameImu} />
      </MStage>
      <MPanel>
        <MLegendStrip labels={L} />
        <SCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <div className="mb-1 flex flex-wrap gap-x-4 gap-y-1">
          <MSwatch color={VIOLET} label={L.frameBody} />
          <MSwatch color={INK3} label={L.frameWorld} />
        </div>
        <MRow label={L.thetaWord} value={fmtAngle(th, lang)} color={VIOLET} />
        <MRow label={L.thetaRange} value={`± ${numIn(lang, IMU_AMP_DEG.toFixed(0))}°`} color={VIOLET} />
        <div className="mt-2">
          <MPill label={L.imuNote} color={VIOLET} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s3 — the wide cheap pair: camera + ultrasonic ---------- */

export function MStepCamera({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const pose = poseAlong(Math.min(t * T_STOP_S, T_STOP_S));
  const seen = camSees(pose);
  const ultra = ultraAt(pose);
  const lm = VIEW.toScreen(LANDMARK);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipOut} color={ACC} fontSize={38} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          <g data-dw-sensors-field>
            <Cone pose={pose} d={ultra} />
            {seen ? <Aura x={lm.x} y={lm.y} r={40} color={AMBER} pulse peak={0.5} /> : null}
            <Beacon label={numIn(lang, String(LANDMARK_ID))} />
          </g>
          <g data-dw-sensors-rover>
            <MobileRobotGlyph pose={pose} view={VIEW} fov={CAM_FOV_DEG} />
          </g>
        </MCorridor>
        <MCamCard lang={lang} seen={seen} title={L.nameCam} />
      </MStage>
      <MPanel>
        <MLegendStrip labels={L} />
        <SCapHead labels={L} />
        <MHint text={L.s4Hint} />
        <div className="mb-1 flex flex-wrap gap-x-4 gap-y-1">
          <MSwatch color={AMBER} label={L.nameCam} />
          <MSwatch color={GREEN} label={L.nameUltra} />
        </div>
        <MRow label={L.camCount} value={numIn(lang, seen ? "1" : "0")} color={AMBER} />
        <MRow label={L.ultraRead} value={ultra != null ? fmtLen(ultra, lang) : L.noEcho} color={GREEN} />
        <p dir="auto" className="mb-2 text-[12px] text-[var(--ink-3)]">
          {`${L.ultraCoarse} · ${L.camFov} ${numIn(lang, `${CAM_FOV_DEG}°`)}`}
        </p>
        <MPill label={L.camNote} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s4 — lidar stops at the wall, then the noise ---------- */

export function MStepLidar({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const approach = clamp01m(t / APPROACH_END);
  const scatter = clamp01m((t - APPROACH_END) / (1 - APPROACH_END));
  const pose = poseAlong(Math.min(approach * T_STOP_S, T_STOP_S));
  const d = lidarAt(pose);
  const dots = Math.ceil(scatter * SAMPLES.length);
  const stopped = approach >= 1;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipOut} color={ACC} fontSize={38} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          <g data-dw-sensors-field>
            <g data-dw-sensors-rover>
              <MobileRobotGlyph pose={pose} view={VIEW} rays={{ walls: CORRIDOR, ...LIDAR_FAN }} />
            </g>
          </g>
        </MCorridor>
        <MScatterCard lang={lang} dots={dots} title={L.nameLidar} />
      </MStage>
      <MPanel>
        <MLegendStrip labels={L} />
        <SCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <MRow
          label={L.trialWord}
          value={`${numIn(lang, "1")} .. ${numIn(lang, String(SAMPLES.length))}`}
          color={CYAN}
        />
        <MRow label={L.dWord} value={d != null ? `${numIn(lang, d.toFixed(2))} ${L.mUnit}` : "—"} color={CYAN} />
        <MRow label={L.trueLine} value={fmtLen(D_TRUE, lang)} color={GREEN} />
        <MRow label={L.meanLine} value={dots > 0 ? fmtLen(STATS.mean, lang) : "—"} color={AMBER} />
        <MRow
          label={L.noiseMean}
          value={dots > 0 ? `${fmtLen(STATS.mean, lang)} ± ${fmtLen(STATS.std, lang)}` : "—"}
          color={AMBER}
        />
        {stopped ? (
          <div className="mt-2">
            <MPill label={`${L.stopWord} ${fmtLen(D_TRUE, lang)}`} color={AMBER} />
          </div>
        ) : null}
        <div className="mt-2">
          <MPill label={L.oneReadChip} color={ACC} />
        </div>
        <p dir="auto" className="mt-2 text-[12px] text-[var(--ink-3)]">
          {L.noiseNote}
        </p>
      </MPanel>
    </motion.div>
  );
}
