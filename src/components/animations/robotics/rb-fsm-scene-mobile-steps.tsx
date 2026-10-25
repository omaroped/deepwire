"use client";

/* ============================================================
   Rb-fsm scene — MOBILE steps (D13 390 redo, < 640 px).
   Five M-steps, ids/count identical to the desktop's five. The
   machine is authored VERTICAL at phone width; the corridor the
   desktop strips under the map is a full-width mini-strip here.
   Every metre number comes from src/lib/fsm/fsm.ts; every chip
   renders at ≥ 32 u (≥ 12 px at 390); prose lives in the panel.
   ============================================================ */

import { motion } from "framer-motion";
import { Aura, Chip, Cross } from "../shared";
import type { RbFsmLabels } from "./rb-fsm-scene-labels";
import { MobileRobotGlyph, fitView, makeView, type View } from "./rb-kit";
import {
  BOUNDS, DETOUR, FREEZE, LOOP_SEQUENCE, OBS, ROUTE_LEN,
  STATES, missionPose, ridePose,
  type FsmEvent, type FsmState,
} from "@/lib/fsm/fsm";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MStage, StageBg, MPanel, MHint, MSwatch, MPill, type MStepProps } from "./rb-mobile-stage";

/* ---------- palette (module tokens only) ---------- */

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;

/* ---------- the vertical machine layout ----------
   Five fixed-width pills (every edge lands true) stacked down the
   x=330 centreline: idle → patrol → obstacle → avoid → resume,
   the module's STATES order. The four forward transitions run as
   rounded elbows out the right rail (x=700); resume→patrol and
   patrol→idle loop back up two left rails (x=76 / x=40); the
   entry arrow drops into idle from above. Two layouts: the
   full-stage map (s0 moods / s4 loop) and the map compressed
   over the corridor strip (s1/s2/s3). */
const PILL_X = 330;
const PILL_W = 420;
const PILL_H = 44;
const FULL_YS = [100, 176, 252, 328, 404] as const;
const STRIP_YS = [76, 140, 204, 268, 332] as const;

/* the corridor strip: the module's metre BOUNDS (8.4 × 1.0 m)
   fitted into the band y 380..528 — ONE strip view, the desktop's
   fit-into-a-band pattern (≈ 110 px/m, the 0.4 m chassis ≈ 44 u) */
const STRIP_Y = 380;
const STRIP_H = 148;
const _stripFit = fitView(BOUNDS, 960, STRIP_H, 16);
const STRIP_VIEW: View = makeView({ x: _stripFit.origin.x, y: _stripFit.origin.y + STRIP_Y }, _stripFit.pxPerM);

/* the pills' colour key + label keys (the desktop map's own) */
const PILL_COLOR: Record<FsmState, string> = { idle: INK3, patrol: ACC, obstacle: AMBER, avoid: VIOLET, resume: CYAN };
const PILL_LABEL: Record<FsmState, keyof RbFsmLabels> = {
  idle: "stIdle", patrol: "stPatrol", obstacle: "stObstacle", avoid: "stAvoid", resume: "stResume",
};
const EV_COLOR: Record<FsmEvent, string> = { start: ACC, see: AMBER, avoidCmd: VIOLET, clear: CYAN, resume: ACC, done: INK2 };

function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 11) {
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} />;
}

/* point at fraction u along a waypoint route (deterministic) */
function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}

/* the rounded elbow: out the pill's right edge, down the x=700
   rail, back in (forward transitions, table order) */
const elbowD = (y1: number, y2: number) =>
  `M 556 ${y1} H 688 Q 700 ${y1} 700 ${y1 + 12} V ${y2 - 12} Q 700 ${y2} 688 ${y2} H 556`;
/* the inner left rail: resume → patrol (the re-acquisition hop) */
const railAD = (y5: number, y2: number) =>
  `M 112 ${y5 - 12} H 88 Q 76 ${y5 - 12} 76 ${y5 - 24} V ${y2 + 24} Q 76 ${y2 + 12} 88 ${y2 + 12} H 104`;
/* the outer left rail: patrol → idle (mission done closes the cycle) */
const railBD = (y2: number, y1: number) =>
  `M 112 ${y2 - 12} H 52 Q 40 ${y2 - 12} 40 ${y2 - 24} V ${y1 + 24} Q 40 ${y1 + 12} 52 ${y1 + 12} H 104`;
/* the entry arrow into idle (the machine powers on) */
const entryD = (y1: number) => `M 330 ${y1 - 62} V ${y1 - 36}`;

/* the seven arrows + heads of the mobile map: the entry arrow +
   one per module TRANSITIONS entry, in table order (the desktop
   MapArrows, re-stacked) */
function MMapArrows({ ys }: { ys: readonly number[] }) {
  const [y1, y2, y3, y4, y5] = ys;
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }}>
      <g fill="none" stroke={INK3} strokeWidth={2.4}>
        <path d={entryD(y1)} />
        <path d={elbowD(y1, y2)} />
        <path d={elbowD(y2, y3)} />
        <path d={elbowD(y3, y4)} />
        <path d={elbowD(y4, y5)} />
        <path d={railAD(y5, y2)} />
        <path d={railBD(y2, y1)} />
      </g>
      {arrowHead(330, y1 - 28, 90, INK3)}
      {arrowHead(548, y2, 180, INK3)}
      {arrowHead(548, y3, 180, INK3)}
      {arrowHead(548, y4, 180, INK3)}
      {arrowHead(548, y5, 180, INK3)}
      {arrowHead(112, y2 + 12, 0, INK3)}
      {arrowHead(112, y1 + 12, 0, INK3)}
    </motion.g>
  );
}

/* the five state pills — fixed width so every arrow lands true */
function MPills({ labels: L, ys, pop = false }: { labels: RbFsmLabels; ys: readonly number[]; pop?: boolean }) {
  return (
    <g>
      {STATES.map((s, i) => (
        <motion.g
          key={s}
          initial={pop ? { opacity: 0, scale: 0.7 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: pop ? 0.1 + i * 0.25 : 0, ...EASE }}
          style={{ transformOrigin: `${PILL_X}px ${ys[i]}px` }}
        >
          <Chip x={PILL_X} y={ys[i]} label={L[PILL_LABEL[s]]} color={PILL_COLOR[s]} fontSize={32} h={PILL_H} w={PILL_W} />
        </motion.g>
      ))}
    </g>
  );
}

/* the event chip's ride route per module event (s4 runs the table
   in order; forward events ride the elbows, loop-backs the rails) */
const [F1, F2, F3, F4, F5] = FULL_YS;
const HOP_ROUTES: Record<FsmEvent, Array<[number, number]>> = {
  start: [[600, F1], [700, F1], [700, F2], [600, F2]],
  see: [[600, F2], [700, F2], [700, F3], [600, F3]],
  avoidCmd: [[600, F3], [700, F3], [700, F4], [600, F4]],
  clear: [[600, F4], [700, F4], [700, F5], [600, F5]],
  resume: [[PILL_X, F5 - 12], [PILL_X, F3], [PILL_X, F2 + 12]],
  done: [[PILL_X, F2 - 12], [PILL_X, F1 + 12]],
};
const HOPS = LOOP_SEQUENCE.map((h) => ({ ...h, route: HOP_ROUTES[h.event] }));

/* the strip's metre furniture through the ONE strip view */
const routeD = (): string => {
  const a = STRIP_VIEW.toScreen({ x: 0, y: 0 });
  const b = STRIP_VIEW.toScreen({ x: ROUTE_LEN, y: 0 });
  return `M ${a.x} ${a.y} H ${b.x}`;
};
const obstacleRect = (): { x: number; y: number; w: number; h: number } => {
  const tl = STRIP_VIEW.toScreen({ x: OBS.x0, y: OBS.h });
  const br = STRIP_VIEW.toScreen({ x: OBS.x1, y: 0 });
  return { x: tl.x, y: tl.y, w: br.x - tl.x, h: br.y - tl.y };
};
const detourD = (): string =>
  DETOUR.map((w, i) => {
    const p = STRIP_VIEW.toScreen({ x: w[0], y: w[1] });
    return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
  }).join(" ");

/* ---------- M-step 1: five moods, none active ---------- */

export function MStepMoods({ labels: L }: MStepProps<RbFsmLabels>) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={FULL_YS} />
        <MPills labels={L} ys={FULL_YS} pop />
      </MStage>
      <MPanel>
        <MHint text={L.s1Hint} />
        <MPill label={L.footerChip} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 2: mission start ---------- */

export function MStepMission({ labels: L, stepT }: MStepProps<RbFsmLabels>) {
  const pose = missionPose(stepT ?? 0);
  const [y1, y2] = STRIP_YS;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={STRIP_YS} />
        <Aura x={PILL_X} y={y1} r={48} color={ACC} pulse={false} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
          <Aura x={PILL_X} y={y2} r={48} color={ACC} pulse={false} />
        </motion.g>
        <MPills labels={L} ys={STRIP_YS} />
        {/* the event chip rides the idle→patrol elbow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: [600, 700, 700, 600], y: [y1, y1, y2, y2] }}
          transition={{
            delay: 0.9, duration: 1.7, times: [0, 0.1, 0.85, 1], ease: "linear",
            x: { delay: 0.9, duration: 1.5, times: [0, 0.33, 0.66, 1], ease: "linear" },
            y: { delay: 0.9, duration: 1.5, times: [0, 0.33, 0.66, 1], ease: "linear" },
          }}
        >
          <Chip x={0} y={0} label={L.evStart} color={ACC} fontSize={32} h={PILL_H} />
        </motion.g>
        {/* the corridor strip: the patrol route + the rover driving it */}
        <path d={routeD()} fill="none" stroke={INK3} strokeWidth={2.4} strokeDasharray="9 9" opacity={0.7} />
        <MobileRobotGlyph pose={pose} view={STRIP_VIEW} />
      </MStage>
      <MPanel>
        <MHint text={L.s2Hint} />
        <MSwatch color={INK3} label={L.patrolPath} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 3: the event flips everything ---------- */

export function MStepEvent({ labels: L }: MStepProps<RbFsmLabels>) {
  const centre = STRIP_VIEW.toScreen({ x: FREEZE.x, y: FREEZE.y });
  const seen = STRIP_VIEW.toScreen({ x: (OBS.x0 + OBS.x1) / 2, y: OBS.h });
  const ob = obstacleRect();
  const [, y2, y3] = STRIP_YS;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={STRIP_YS} />
        {/* obstacle-detected flashes amber */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.3, 1] }} transition={{ delay: 0.6, duration: 1.2 }}>
          <Aura x={PILL_X} y={y3} r={50} color={AMBER} pulse={false} />
        </motion.g>
        <MPills labels={L} ys={STRIP_YS} />
        {/* the strip: box, the frozen rover, radar arcs out of its centre */}
        <rect x={ob.x} y={ob.y} width={ob.w} height={ob.h} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
        <MobileRobotGlyph pose={FREEZE} view={STRIP_VIEW} />
        {[0, 1, 2].map((k) => (
          <motion.circle key={k} cx={centre.x} cy={centre.y} r={10} fill="none" stroke={CYAN} strokeWidth={2.4}
            initial={{ opacity: 0.7, r: 10 }} animate={{ opacity: 0, r: 52 }}
            transition={{ duration: 1.4, repeat: Infinity, delay: k * 0.35, ease: "linear" }} />
        ))}
        {/* the detection mark sits on the obstacle itself */}
        <Cross x={seen.x} y={seen.y} size={32} color={DANGER} />
        {/* the patrol→obstacle arrow fires amber */}
        <motion.path d={elbowD(y2, y3)} fill="none" stroke={AMBER} strokeWidth={3.2}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.2 }}>
          {arrowHead(548, y3, 180, AMBER)}
        </motion.g>
        {/* the event chip rides it */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: [600, 700, 700, 600], y: [y2, y2, y3, y3] }}
          transition={{
            delay: 1.0, duration: 1.5, times: [0, 0.1, 0.85, 1], ease: "linear",
            x: { delay: 1.0, duration: 1.3, times: [0, 0.33, 0.66, 1], ease: "linear" },
            y: { delay: 1.0, duration: 1.3, times: [0, 0.33, 0.66, 1], ease: "linear" },
          }}
        >
          <Chip x={0} y={0} label={L.evSee} color={AMBER} fontSize={32} h={PILL_H} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.s3Hint} />
        <MPill label={L.freezeChip} color={DANGER} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 4: avoid, then resume ---------- */

export function MStepReact({ labels: L, stepT }: MStepProps<RbFsmLabels>) {
  const { pose, op } = ridePose(stepT ?? 0);
  const ob = obstacleRect();
  const [, y2, y3, y4, y5] = STRIP_YS;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={STRIP_YS} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <Aura x={PILL_X} y={y4} r={48} color={VIOLET} pulse={false} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.5 }}>
          <Aura x={PILL_X} y={y5} r={48} color={CYAN} pulse={false} />
        </motion.g>
        <MPills labels={L} ys={STRIP_YS} />
        {/* the strip: route + box + the self-drawing detour + the rover on it */}
        <path d={routeD()} fill="none" stroke={INK3} strokeWidth={2.4} strokeDasharray="9 9" opacity={0.7} />
        <rect x={ob.x} y={ob.y} width={ob.w} height={ob.h} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
        <motion.path d={detourD()} fill="none" stroke={VIOLET} strokeWidth={3} strokeDasharray="8 8" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2, ease: "linear" }} />
        <g opacity={op}>
          <MobileRobotGlyph pose={pose} view={STRIP_VIEW} />
        </g>
        {/* event chips: avoid command, path clear, route re-acquired */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [600, 700, 700, 600], y: [y3, y3, y4, y4] }}
          transition={{ delay: 0.5, duration: 1.3, times: [0, 0.1, 0.85, 1], ease: "linear",
            x: { delay: 0.5, duration: 1.1, times: [0, 0.33, 0.66, 1], ease: "linear" },
            y: { delay: 0.5, duration: 1.1, times: [0, 0.33, 0.66, 1], ease: "linear" } }}>
          <Chip x={0} y={0} label={L.evAvoidCmd} color={VIOLET} fontSize={32} h={PILL_H} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [600, 700, 700, 600], y: [y4, y4, y5, y5] }}
          transition={{ delay: 2.0, duration: 1.3, times: [0, 0.1, 0.85, 1], ease: "linear",
            x: { delay: 2.0, duration: 1.1, times: [0, 0.33, 0.66, 1], ease: "linear" },
            y: { delay: 2.0, duration: 1.1, times: [0, 0.33, 0.66, 1], ease: "linear" } }}>
          <Chip x={0} y={0} label={L.evClear} color={CYAN} fontSize={32} h={PILL_H} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [PILL_X, PILL_X, PILL_X, PILL_X], y: [y5 - 12, y4, y3, y2 + 12] }}
          transition={{ delay: 2.6, duration: 1.6, times: [0, 0.1, 0.85, 1], ease: "linear",
            y: { delay: 2.6, duration: 1.4, times: [0, 0.33, 0.66, 1], ease: "linear" } }}>
          <Chip x={0} y={0} label={L.evResume} color={ACC} fontSize={32} h={PILL_H} />
        </motion.g>
        {/* the re-acquisition arrow redraws cyan */}
        <motion.path d={railAD(y5, y2)} fill="none" stroke={CYAN} strokeWidth={3.2}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.4 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.2 }}>
          {arrowHead(112, y2 + 12, 0, CYAN)}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.s4Hint} />
        <MPill label={L.detourNote} color={VIOLET} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 5: the map runs itself ---------- */

export function MStepLoop({ labels: L, stepT }: MStepProps<RbFsmLabels>) {
  const t = clamp01(stepT ?? 0);
  const k = Math.min(5, Math.floor(t * 6));
  const u = clamp01(t * 6 - k);
  const ys = FULL_YS;
  const hop = HOPS[k];
  const glow: FsmState = u < 0.5 ? hop.from : hop.to;
  const chipPos = routeAt(hop.route, u);
  const chipOp = clamp01(6 * Math.min(u, 1 - u));
  const evLabel: Record<FsmEvent, string> = {
    start: L.evStart, see: L.evSee, avoidCmd: L.evAvoidCmd, clear: L.evClear, resume: L.evResume, done: L.evDone,
  };
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={ys} />
        {/* the glow hops the table: from-state for the first half of the
            hop, to-state for the second (the desktop's own beat) */}
        <Aura x={PILL_X} y={ys[STATES.indexOf(glow)]} r={50} color={ACC} pulse={false} />
        <MPills labels={L} ys={ys} />
        <g transform={`translate(${chipPos[0]} ${chipPos[1]})`} opacity={chipOp}>
          <Chip x={0} y={0} label={evLabel[hop.event]} color={EV_COLOR[hop.event]} fontSize={32} h={PILL_H} />
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.s5Hint} />
        <MPill label={L.footerChip} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}
