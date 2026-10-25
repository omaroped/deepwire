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
import { Scene, Lbl, clamp01m, lerp, useStepMorph, LEAVE_END } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import { MSensorsStage, MStepInsideOut, MStepEncoder, MStepImu, MStepCamera, MStepLidar } from "./rb-sensors-scene-mobile";
import { StepSuite, StepEncoder, StepImu, StepCamera, StepLidar } from "./rb-sensors-scene-steps";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MobileRobotGlyph, Landmark, Room } from "./rb-kit";
import {
  ACC,
  CAM_FOV_DEG,
  CORRIDOR,
  INK3,
  LANDMARK,
  LIDAR_RANGE,
  RAY_COUNT,
  RAY_FOV_DEG,
  START,
  Triad,
  UltrasoundCone,
  VIEW,
  VIOLET,
  camSees,
  driveSec,
  poseAlong,
  q2,
  LandmarkPulse,
  travelled,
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
          <Landmark id={1} pos={LANDMARK} view={VIEW} lang={L.lang} />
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
