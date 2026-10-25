"use client";

/* ============================================================
   Rb-sensors scene parts — the shared drawing half of the D10
   rebuild (the accepted D7 pattern: ONE derived metre view, kit
   math only). One importer: rb-sensors-scene.tsx. Contents:

   - VIEW: the ONE metre view, derived ONCE with fitView from
     the corridor bounds (the sensors module CORRIDOR segments
     + 0.18 m label margin), fitted into the teaching area
     BELOW the header band (title + hint, y ≤ 140) and ABOVE
     the bottom furniture lane (64 px) — no hand-placed
     origins. MAP_RECT / LANE_L_X / LANE_R_X / FOOTER_Y /
     NOTE_Y are layout lanes read off VIEW (no world↔screen
     math happens anywhere else).
   - the display boundary: num — U+2212 for any minus,
     Arabic-Indic digits in AR, and an LTR isolate
     (U+2066 … U+2069) around every numeric run so a readout
     like "0.40 m" keeps its order inside RTL prose.
     fmtLen / fmtAngle / q2 come straight from rb-kit.
   - module-honest derived quantities: STOP_GAP (the contract's
     0.40 m hold gap), T_STOP (the drive's real seconds at the
     module's V — the module's poseAlong/encoderAt/imuAt take
     SECONDS; the CI test's T_STOP = (1.6 − 0.4)/V pins it),
     STOP (poseAlong(T_STOP) — the 0.40 m-gap stop pose), D_TRUE
     (the true wall gap at the stop), IMU_AMP_DEG (the wander's
     amplitude, scanned off imuAt over the drive — never
     hand-typed), travelled (the driven trail, sampled from
     poseAlong so the drawn path IS the driven path), driveSec
     (the s4 approach→stop→measure phase split).
   - drawing parts: UltrasoundCone (the 20° cone polygon to the
     module's 0.60 m range), Triad (a body/world axis pair in
     world metres through VIEW — x forward amber, y left
     green), MiniTriad (screen-space legend twin), WheelGlyph +
     WheelRegister (the zoom inset: WHEEL_R at WHEEL_ZOOM, 12
     ticks at the module's ω), NoiseChart (the seeded 20-sample
     scatter: dots + true line + mean line, deterministic),
     LandmarkPulse (the camera detection box).
   - the sensors module + rb-kit unit helpers are re-exported
     through HERE: the scene imports its math from this one
     surface (nothing reaches past it into either module).
   ============================================================ */

import {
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
} from "@/lib/sensors/sensors";

export {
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
};
export { fmtLen, fmtAngle, q2 } from "./rb-kit";
export {
  ACC,
  AMBER,
  APPROACH_END,
  CARD_W,
  CAM_FOV_DEG,
  CARD_X,
  driveSec,
  travelled,
  CHART_PAD,
  CYAN,
  D_TRUE,
  FOOTER_Y,
  GREEN,
  IMU_AMP_DEG,
  INK3,
  LANDMARK,
  LANE_L_X,
  LANE_R_X,
  LIDAR_RANGE,
  MAP_RECT,
  NOISE_N,
  NOTE_Y,
  RAY_COUNT,
  RAY_FOV_DEG,
  START_S,
  STOP,
  STOP_GAP,
  T_STOP,
  TRIAD_LEN,
  ULTRA_FOV_DEG,
  ULTRA_RANGE,
  VIEW,
  VIOLET,
  WHEEL_R_PX,
  WHEEL_ZOOM,
  num,
  type RobotPose,
} from "./rb-sensors-scene-parts-view";
export {
  LandmarkPulse,
  MiniTriad,
  NoiseChart,
  Triad,
  UltrasoundCone,
  WheelGlyph,
  WheelRegister,
} from "./rb-sensors-scene-parts-draw";
