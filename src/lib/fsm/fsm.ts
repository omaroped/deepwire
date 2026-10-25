/* ============================================================
   RB-FSM — the ONE pure state-machine + corridor module (D13,
   Director §5 / 09:37 order). No React, no prose, no palette —
   bun-test importable and render-safe (every exported float
   passes q2, the hydration law). The scene draws ONLY from
   these exports, so the drawn geometry, the drawn machine and
   the CI laws cannot disagree (the slam pattern: src/lib/slam/
   slam.ts).

   WORLD: an 8 m patrol corridor along y = 0 (y-up metres, R4).
   One 0.5 × 0.30 m obstacle box sits ON the route at
   x 4.0..4.5 — a fact of the world from the event step on
   (the mission step drives a still-empty corridor; from the
   event step on the rover never overlaps the box: the freeze
   stops 0.10 m short of it — front edge, not centre — and the
   0.6 m detour path clears the box top by the chassis
   half-width + a further 0.15 m).

   MACHINE: five states (idle, patrol, obstacle, avoid, resume)
   and six transitions as a DATA table — guards are pure
   predicates over a small FsmInput, the same six beats the
   scene's five steps teach: mission start → sensor sees →
   avoid command → path clear → route re-acquired → mission
   done. The loop step runs the table in order; mission done
   closes the cycle back to idle, so no state is terminal.

   All angles rad CCW from +x (R4). U+2212 and Arabic-Indic
   rendering happen at the display boundary in the scenes via
   rb-kit fmtLen/fmtAngle/arDigits — never here.
   ============================================================ */

import { q2 } from "@/components/animations/robotics/rb-kit/units";

/* ---------- public shapes ---------- */

export interface FsmPose { x: number; y: number; th: number }

export type FsmState = "idle" | "patrol" | "obstacle" | "avoid" | "resume";

export type FsmEvent = "start" | "see" | "avoidCmd" | "clear" | "resume" | "done";

/** the small input the guards read — one bit per named event */
export interface FsmInput {
  started: boolean; /* mission start arrives */
  obstacleAhead: boolean; /* the sensor sees an obstacle */
  avoidCommanded: boolean; /* the avoid command arrives */
  pathClear: boolean; /* the path is clear again */
  routeReacquired: boolean; /* the route is re-acquired */
  missionDone: boolean; /* the mission closes */
}

export interface FsmTransition {
  from: FsmState;
  to: FsmState;
  event: FsmEvent;
  guard: (input: FsmInput) => boolean;
}

/* ---------- the metre corridor (true geometry, y-up metres) ---------- */

/** the patrol route: a straight 8 m line from (0, 0) to (8, 0) */
export const ROUTE_LEN = 8;

/** the rb-kit MobileRobotGlyph chassis, 0.40 × 0.30 m */
export const CHASSIS_LEN = 0.4;
export const CHASSIS_WID = 0.3;
export const HALF_LEN = 0.2;
export const HALF_W = 0.15;

/** the obstacle box: x 4.0..4.5, base on the route (y 0), top at h */
export const OBS = { x0: 4.0, x1: 4.5, h: 0.3 } as const;

/** the detour path height: the chassis bottom (path − HALF_W) clears
 *  the box top by a further HALF_W (0.15 m) */
export const DETOUR_Y = q2(OBS.h + HALF_W + HALF_W); /* 0.6 m */

/** the detour polyline: leave the route before the box, cross above
 *  it, rejoin after it (the drawn dashed violet path) */
export const DETOUR: ReadonlyArray<readonly [number, number]> = [
  [2.9, 0],
  [3.2, DETOUR_Y],
  [4.8, DETOUR_Y],
  [5.1, 0],
];

/** world margin + the view bounds the scene fits its ONE view into */
export const MARGIN = 0.2;
export const BOUNDS = {
  minX: -MARGIN,
  minY: -MARGIN,
  maxX: ROUTE_LEN + MARGIN,
  maxY: DETOUR_Y + MARGIN,
} as const;

/** step 3 (event): frozen ON the route, 0.10 m short of the box —
 *  measured at the front edge (centre + HALF_LEN), not the centre */
export const FREEZE: FsmPose = { x: 3.7, y: 0, th: 0 };
export const FREEZE_GAP_M = q2(OBS.x0 - (FREEZE.x + HALF_LEN)); /* 0.10 m */

/* ---------- the rides (pure functions of a progress parameter) ---------- */

/* step 2 (mission): drive the corridor east with a 5 cm suspension
   bob — the patrol beat, over the still-empty corridor */
export const MISSION_X0 = 0.3;
export const MISSION_X1 = 6.5;
export const BOB_M = 0.05;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** mission beat pose at stepT ∈ [0,1]: an eastward run with a bob.
 *  Deterministic, q2-safe. */
export function missionPose(stepT: number): FsmPose {
  const t = clamp01(stepT);
  return {
    x: q2(MISSION_X0 + t * (MISSION_X1 - MISSION_X0)),
    y: q2(BOB_M * Math.abs(Math.sin(t * Math.PI * 4))),
    th: 0,
  };
}

/* step 4 (react): the detour ride. The old wall-clock keyframes
   (delay 0.2 s, ride 3.2 s, times [0, .12, .3, .55, .7, .85] in the
   12 s react step) become stepT fractions — RIDE_START = 0.2/12 and
   RIDE_SPAN = 3.2/12 stay private exact fractions (the hydration law
   covers EXPORTED floats only). The waypoints: hold at the detour
   entry, climb, cross above the box, rejoin, roll east. Headings
   snap at the waypoints (in-place turns, the slam-loop pattern). */
const RIDE_START = 0.2 / 12;
const RIDE_SPAN = 3.2 / 12;
export const RIDE_TIMES: readonly number[] = [0, 0.12, 0.3, 0.55, 0.7, 0.85];
export const RIDE_WAYPOINTS: ReadonlyArray<readonly [number, number]> = [
  DETOUR[0],
  DETOUR[0],
  DETOUR[1],
  DETOUR[2],
  DETOUR[3],
  [5.9, 0],
];

/** react beat pose + ink opacity at stepT ∈ [0,1]. Deterministic,
 *  q2-safe; the pose rides the detour waypoints above. */
export function ridePose(stepT: number): { pose: FsmPose; op: number } {
  const u = clamp01((stepT - RIDE_START) / RIDE_SPAN);
  let i = 0;
  while (i < RIDE_TIMES.length - 2 && u >= RIDE_TIMES[i + 1]) i++;
  const f = clamp01((u - RIDE_TIMES[i]) / (RIDE_TIMES[i + 1] - RIDE_TIMES[i]));
  const [x0, y0] = RIDE_WAYPOINTS[i];
  const [x1, y1] = RIDE_WAYPOINTS[i + 1];
  return {
    pose: {
      x: q2(x0 + f * (x1 - x0)),
      y: q2(y0 + f * (y1 - y0)),
      th: q2(Math.atan2(y1 - y0, x1 - x0)),
    },
    op: q2(clamp01((stepT - RIDE_START) / (0.3 / 12))),
  };
}

/* ---------- the machine: STATES + TRANSITIONS as data ---------- */

/** the five states, in the order the scene's pills pop in */
export const STATES: readonly FsmState[] = ["idle", "patrol", "obstacle", "avoid", "resume"];

export const INITIAL_STATE: FsmState = "idle";

/* the map runs forever — mission done closes the cycle back to
   idle, so no state is terminal */
export const TERMINAL_STATES: readonly FsmState[] = [];

/** the transition table: six arrows, each with its guard over
 *  FsmInput (the beats the scene's steps teach) */
export const TRANSITIONS: readonly FsmTransition[] = [
  { from: "idle", to: "patrol", event: "start", guard: (i) => i.started },
  { from: "patrol", to: "obstacle", event: "see", guard: (i) => i.obstacleAhead },
  { from: "obstacle", to: "avoid", event: "avoidCmd", guard: (i) => i.avoidCommanded },
  { from: "avoid", to: "resume", event: "clear", guard: (i) => i.pathClear },
  { from: "resume", to: "patrol", event: "resume", guard: (i) => i.routeReacquired },
  { from: "patrol", to: "idle", event: "done", guard: (i) => i.missionDone },
];

/** the ONE input bit each event's guard listens to */
export const EVENT_FLAG: Record<FsmEvent, keyof FsmInput> = {
  start: "started",
  see: "obstacleAhead",
  avoidCmd: "avoidCommanded",
  clear: "pathClear",
  resume: "routeReacquired",
  done: "missionDone",
};

/** the state the machine moves to when `input` arrives at `from` —
 *  the FIRST table transition whose from matches and whose guard
 *  fires; null when the machine holds. Deterministic table order. */
export function nextState(from: FsmState, input: FsmInput): FsmState | null {
  const t = TRANSITIONS.find((tr) => tr.from === from && tr.guard(input));
  return t ? t.to : null;
}

/** the loop beat runs the whole table in order — the hop sequence
 *  the scene's step 5 draws (event chips ride every arrow) */
export const LOOP_SEQUENCE: ReadonlyArray<{
  from: FsmState;
  to: FsmState;
  event: FsmEvent;
}> = TRANSITIONS.map(({ from, to, event }) => ({ from, to, event }));
