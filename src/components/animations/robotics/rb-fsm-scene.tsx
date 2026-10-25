"use client";

/* ============================================================
   Rb-fsm guided scene (960×540) — DWG RBT-03 · STATE MAP
   The through-line: one map, five islands, events as ferries.
   The rover is the rb-kit MobileRobotGlyph (a 0.40 × 0.30 m
   chassis) living in a METRE corridor world through ONE
   derived view (fitView — the view block below); the state
   pills + arrows stay the screen-space diagram they always
   were, and every rover placement is a metre pose through
   that view (D13 swap: the retired 44 px box rover is gone).
   1. moods — five state pills pop in (none active); rounded
      orthogonal transition arrows + the entry arrow into idle
   2. mission — idle glows, the "mission start" chip rides the
      idle→patrol arrow, patrol activates, and the rover drives
      the patrol corridor (a metre pose driven by stepT)
   3. event — the rover freezes just short of the obstacle box,
      radar arcs sweep out of its true centre, obstacle-detected
      flashes amber, the patrol→obstacle arrow fires
   4. react — the dashed detour draws itself around the box,
      the rover rides it waypoint-by-waypoint (in-place turns),
      then resume activates and the route re-acquisition arrow
      carries it home
   5. loop — the whole map runs on stepT: the glow hops
      idle→patrol→obstacle→avoid→resume→patrol→idle with event
      chips riding every arrow in sequence
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbFsmLabels } from "./rb-fsm-scene-labels";
import { MobileRobotGlyph, fitView, makeView, type MobileRobotPose, type View } from "./rb-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK3 = "var(--ink-3)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;

/* ---------- D13: the metre corridor + the ONE derived view ----------
   The rover's world in metres (y-up): an 8 m patrol corridor along
   y = 0, one 0.5 × 0.30 m obstacle box sitting on it (a fact of the
   world from the event step on — the box is drawn in the react step,
   and from that step on the rover never overlaps it: the freeze
   stops 0.10 m short of the box, and the 0.6 m detour clears the
   box top by the chassis half-width + 0.15 m). ONE view, derived
   ONCE with fitView over the world bounds (+0.2 m margin) fitted
   into the corridor strip of the stage — the strip that keeps the
   route line on the spot where the retired pixel rover drove
   (y 452, world x 0..8 → 120..840) at the corridor scale (90 px/m;
   the 0.40 m chassis draws 36 px vs the retired 44 px box). Scale
   and origin come from fitView; only the strip's place is
   composition (the slam parts pattern: AREA band + fitView). */
const ROUTE_LEN = 8;
const HALF_W = 0.15;
const OBS = { x0: 4.0, x1: 4.5, h: 0.3 } as const;
const DETOUR_Y = OBS.h + HALF_W + HALF_W; /* 0.6 m — clears the box by 0.15 m */
const DETOUR: Array<[number, number]> = [[2.9, 0], [3.2, DETOUR_Y], [4.8, DETOUR_Y], [5.1, 0]];
const MARGIN = 0.2;
const BOUNDS = { minX: -MARGIN, minY: -MARGIN, maxX: ROUTE_LEN + MARGIN, maxY: DETOUR_Y + MARGIN };
const BAND_Y = 356; /* the corridor strip: y 356..494 of the stage */
const BAND_H = 138; /* the world's 1.0 m height + the 24 px fit pad on both sides */
const _fit = fitView(BOUNDS, 960, BAND_H, 24);
const VIEW: View = makeView({ x: _fit.origin.x, y: _fit.origin.y + BAND_Y }, _fit.pxPerM);

/* ---------- state pill centers + the transition routes (waypoints) ---------- */
const POS = {
  idle: [170, 290],
  patrol: [480, 170],
  obstacle: [790, 290],
  avoid: [640, 405],
  resume: [320, 405],
} as const;

function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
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

/* ---------- the rover's metre poses (every frame a pure function
   of stepT — the same role poseAlongPath plays in the slam scene) ---------- */

/* step 2 (mission): drive the corridor east with a 5 cm suspension
   bob — screen 147→705, where the retired rover patrolled */
const MISSION_X0 = 0.3;
const MISSION_X1 = 6.5;
const BOB_M = 0.05;
function missionPose(stepT: number): MobileRobotPose {
  const t = clamp01(stepT);
  return {
    x: MISSION_X0 + t * (MISSION_X1 - MISSION_X0),
    y: BOB_M * Math.abs(Math.sin(t * Math.PI * 4)),
    th: 0,
  };
}

/* step 3 (event): frozen on the route, 0.10 m short of the box
   (screen 453 — the retired rover froze at 458) */
const FREEZE: MobileRobotPose = { x: 3.7, y: 0, th: 0 };

/* step 4 (react): the detour ride. The old wall-clock keyframes
   (delay 0.2 s, ride 3.2 s, times [0, .12, .3, .55, .7, .85] in the
   12 s react step) become stepT fractions; the waypoints are the
   metre detour — hold where it froze, climb, cross above the box,
   rejoin, roll east. Headings snap at waypoints (in-place turns,
   the slam-loop pattern). */
const RIDE_START = 0.2 / 12;
const RIDE_SPAN = 3.2 / 12;
const RIDE_TIMES = [0, 0.12, 0.3, 0.55, 0.7, 0.85];
/* hold at the freeze point, climb, cross above the box, rejoin, roll east */
const RIDE_WAYPOINTS: Array<[number, number]> = [DETOUR[0], DETOUR[0], DETOUR[1], DETOUR[2], DETOUR[3], [5.9, 0]];
function ridePose(stepT: number): { pose: MobileRobotPose; op: number } {
  const u = clamp01((stepT - RIDE_START) / RIDE_SPAN);
  let i = 0;
  while (i < RIDE_TIMES.length - 2 && u >= RIDE_TIMES[i + 1]) i++;
  const f = clamp01((u - RIDE_TIMES[i]) / (RIDE_TIMES[i + 1] - RIDE_TIMES[i]));
  const [x0, y0] = RIDE_WAYPOINTS[i];
  const [x1, y1] = RIDE_WAYPOINTS[i + 1];
  return {
    pose: { x: x0 + f * (x1 - x0), y: y0 + f * (y1 - y0), th: Math.atan2(y1 - y0, x1 - x0) },
    op: clamp01((stepT - RIDE_START) / (0.3 / 12)),
  };
}

export function RbFsmScene({ step, stepT = 0, labels }: GuidedSceneProps<RbFsmLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-03 · STATE MAP" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepMoods labels={L} /> : null}
      {step === 1 ? <StepMission labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepEvent labels={L} /> : null}
      {step === 3 ? <StepReact labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepLoop labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- shared map furniture ---------- */

function StatePills({ labels: L, pop = true }: { labels: RbFsmLabels; pop?: boolean }) {
  const pills = [
    { p: POS.idle, label: L.stIdle, color: INK3, d: 0.1 },
    { p: POS.patrol, label: L.stPatrol, color: ACC, d: 0.35 },
    { p: POS.obstacle, label: L.stObstacle, color: AMBER, d: 0.6 },
    { p: POS.avoid, label: L.stAvoid, color: VIOLET, d: 0.85 },
    { p: POS.resume, label: L.stResume, color: CYAN, d: 1.1 },
  ];
  return (
    <g>
      {pills.map((s, i) => (
        <motion.g key={s.label} initial={pop ? { opacity: 0, scale: 0.7 } : false} animate={{ opacity: 1, scale: 1 }} transition={{ delay: pop ? s.d : 0, ...EASE }} style={{ transformOrigin: `${s.p[0]}px ${s.p[1]}px` }}>
          <Chip x={s.p[0]} y={s.p[1]} label={s.label} color={s.color} fontSize={13} h={30} />
        </motion.g>
      ))}
    </g>
  );
}

/* the six transition arrows (rounded orthogonal routes) + entry arrow */
function MapArrows() {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }}>
      <g fill="none" stroke={INK3} strokeWidth={1.8}>
        <path d="M 78 290 H 116" />
        <path d="M 196 272 C 280 225 370 202 440 194" />
        <path d="M 452 212 C 380 244 290 264 210 288" />
        <path d="M 526 170 H 770 Q 790 170 790 190 V 258" />
        <path d="M 790 312 V 393 Q 790 405 778 405 H 682" />
        <path d="M 594 405 H 370" />
        <path d="M 320 386 V 348 Q 320 338 330 338 H 494 Q 506 338 506 326 V 200" />
      </g>
      {arrowHead(134, 290, 0, INK3)}
      {arrowHead(444, 192, -22, INK3)}
      {arrowHead(206, 288, 170, INK3)}
      {arrowHead(790, 266, 90, INK3)}
      {arrowHead(676, 405, 180, INK3)}
      {arrowHead(364, 405, 180, INK3)}
      {arrowHead(506, 194, -90, INK3)}
    </motion.g>
  );
}

/* the patrol route ink + the metre obstacle + the metre detour,
   all placed through the one view (steps 2 and 4 share them) */
function routeLineD(): string {
  const a = VIEW.toScreen({ x: 0, y: 0 });
  const b = VIEW.toScreen({ x: ROUTE_LEN, y: 0 });
  return `M ${a.x} ${a.y} H ${b.x}`;
}

function obstacleRect(): { x: number; y: number; w: number; h: number } {
  const tl = VIEW.toScreen({ x: OBS.x0, y: OBS.h });
  const br = VIEW.toScreen({ x: OBS.x1, y: 0 });
  return { x: tl.x, y: tl.y, w: br.x - tl.x, h: br.y - tl.y };
}

function detourPathD(): string {
  return DETOUR.map((w) => VIEW.toScreen({ x: w[0], y: w[1] }))
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
}

/* ---------- Step 1: five moods, none active ---------- */

function StepMoods({ labels: L }: { labels: RbFsmLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <MapArrows />
      <StatePills labels={L} />
    </motion.g>
  );
}

/* ---------- Step 2: mission start ---------- */

function StepMission({ labels: L, stepT }: { labels: RbFsmLabels; stepT: number }) {
  const pose = missionPose(stepT);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <MapArrows />
      <Aura x={POS.idle[0]} y={POS.idle[1]} r={46} color={ACC} pulse={false} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
        <Aura x={POS.patrol[0]} y={POS.patrol[1]} r={46} color={ACC} pulse={false} />
      </motion.g>
      <StatePills labels={L} pop={false} />

      {/* the event chip rides the idle→patrol arrow */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0], x: [200, 320, 432, 432], y: [264, 226, 198, 198] }}
        transition={{ delay: 0.9, duration: 1.7, times: [0, 0.1, 0.85, 1], ease: "linear", x: { delay: 0.9, duration: 1.5, times: [0, 0.5, 1], ease: "linear" }, y: { delay: 0.9, duration: 1.5, times: [0, 0.5, 1], ease: "linear" } }}
      >
        <Chip x={0} y={0} label={L.evStart} color={ACC} fontSize={12} h={26} />
      </motion.g>

      {/* the patrol route + the kit rover driving it (stepT drives it) */}
      <path d={routeLineD()} fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" opacity={0.7} />
      <Lbl x={480} y={480} size={12} fill="var(--ink-2)">{L.patrolPath}</Lbl>
      <MobileRobotGlyph pose={pose} view={VIEW} />
    </motion.g>
  );
}

/* ---------- Step 3: the event flips everything ---------- */

function StepEvent({ labels: L }: { labels: RbFsmLabels }) {
  const centre = VIEW.toScreen({ x: FREEZE.x, y: FREEZE.y });
  const seen = VIEW.toScreen({ x: (OBS.x0 + OBS.x1) / 2, y: OBS.h });
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      <MapArrows />
      <StatePills labels={L} pop={false} />

      {/* the rover freezes short of the box; radar arcs sweep out of
          its true centre (the glyph is centred on the metre pose) */}
      <MobileRobotGlyph pose={FREEZE} view={VIEW} />
      {[0, 1, 2].map((k) => (
        <motion.circle key={k} cx={centre.x} cy={centre.y} r={10} fill="none" stroke={CYAN} strokeWidth={1.8}
          initial={{ opacity: 0.7, r: 10 }} animate={{ opacity: 0, r: 46 }}
          transition={{ duration: 1.4, repeat: Infinity, delay: k * 0.35, ease: "linear" }} />
      ))}
      {/* the detection mark sits on the obstacle itself (through the view) */}
      <Cross x={seen.x} y={seen.y} size={16} color={DANGER} />
      <Chip x={centre.x} y={492} label={L.freezeChip} color={DANGER} fontSize={12} h={26} />

      {/* obstacle-detected flashes amber; the arrow fires */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.3, 1] }} transition={{ delay: 0.6, duration: 1.2 }}>
        <Aura x={POS.obstacle[0]} y={POS.obstacle[1]} r={50} color={AMBER} pulse={false} />
      </motion.g>
      <motion.path d="M 526 170 H 770 Q 790 170 790 190 V 258" fill="none" stroke={AMBER} strokeWidth={2.5}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.2 }}>
        {arrowHead(790, 266, 90, AMBER)}
      </motion.g>
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0], x: [540, 700, 788, 788], y: [170, 170, 246, 246] }}
        transition={{ delay: 1.0, duration: 1.5, times: [0, 0.1, 0.85, 1], ease: "linear", x: { delay: 1.0, duration: 1.3, times: [0, 0.5, 1], ease: "linear" }, y: { delay: 1.0, duration: 1.3, times: [0, 0.5, 1], ease: "linear" } }}
      >
        <Chip x={0} y={0} label={L.evSee} color={AMBER} fontSize={12} h={26} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: avoid, then resume ---------- */

function StepReact({ labels: L, stepT = 0 }: { labels: RbFsmLabels; stepT?: number }) {
  const { pose, op } = ridePose(stepT);
  const ob = obstacleRect();
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      <MapArrows />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
        <Aura x={POS.avoid[0]} y={POS.avoid[1]} r={46} color={VIOLET} pulse={false} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.5 }}>
        <Aura x={POS.resume[0]} y={POS.resume[1]} r={46} color={CYAN} pulse={false} />
      </motion.g>
      <StatePills labels={L} pop={false} />

      {/* patrol route + the metre obstacle box + the self-drawing detour */}
      <path d={routeLineD()} fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" opacity={0.7} />
      <rect x={ob.x} y={ob.y} width={ob.w} height={ob.h} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
      <motion.path
        d={detourPathD()}
        fill="none" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="6 6" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2, ease: "linear" }}
      />

      {/* the rover rides the detour (stepT-driven metre pose through
          the view), then rejoins east of the box */}
      <g opacity={op}>
        <MobileRobotGlyph pose={pose} view={VIEW} />
      </g>

      {/* event chips: avoid command, path clear, route re-acquired */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [790, 790, 738, 738], y: [340, 386, 405, 405] }}
        transition={{ delay: 0.5, duration: 1.3, times: [0, 0.1, 0.85, 1], ease: "linear" }}>
        <Chip x={0} y={0} label={L.evAvoidCmd} color={VIOLET} fontSize={12} h={26} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [588, 480, 376, 376], y: [405, 405, 405, 405] }}
        transition={{ delay: 2.0, duration: 1.3, times: [0, 0.1, 0.85, 1], ease: "linear" }}>
        <Chip x={0} y={0} label={L.evClear} color={CYAN} fontSize={12} h={26} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [320, 430, 514, 514], y: [372, 338, 300, 210] }}
        transition={{ delay: 2.6, duration: 1.6, times: [0, 0.35, 0.7, 1], ease: "linear" }}>
        <Chip x={0} y={0} label={L.evResume} color={ACC} fontSize={12} h={26} />
      </motion.g>
      <motion.path d="M 320 386 V 348 Q 320 338 330 338 H 494 Q 506 338 506 326 V 200" fill="none" stroke={CYAN} strokeWidth={2.5}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.4 }} />

      <Lbl x={480} y={492} size={12} fill="var(--ink-2)">{L.detourNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: the map runs itself ---------- */

const HOPS: Array<{ src: keyof typeof POS; dst: keyof typeof POS; route: Array<[number, number]>; ev: 0 | 1 | 2 | 3 | 4 | 5 }> = [
  { src: "idle", dst: "patrol", route: [[200, 264], [320, 226], [432, 198]], ev: 0 },
  { src: "patrol", dst: "obstacle", route: [[540, 170], [700, 170], [788, 246]], ev: 1 },
  { src: "obstacle", dst: "avoid", route: [[790, 340], [790, 386], [738, 405]], ev: 2 },
  { src: "avoid", dst: "resume", route: [[588, 405], [480, 405], [376, 405]], ev: 3 },
  { src: "resume", dst: "patrol", route: [[320, 372], [320, 338], [430, 338], [514, 300], [514, 210]], ev: 4 },
  { src: "patrol", dst: "idle", route: [[436, 206], [320, 242], [210, 284]], ev: 5 },
];

function StepLoop({ labels: L, stepT }: { labels: RbFsmLabels; stepT: number }) {
  const t = clamp01(stepT);
  const k = Math.min(5, Math.floor(t * 6));
  const u = clamp01(t * 6 - k);
  const hop = HOPS[k];
  const glowKey: keyof typeof POS = u < 0.5 ? hop.src : hop.dst;
  const chipPos = routeAt(hop.route, u);
  const chipOp = clamp01(6 * Math.min(u, 1 - u));
  const evLabels = [L.evStart, L.evSee, L.evAvoidCmd, L.evClear, L.evResume, L.evDone];
  const evColors = [ACC, AMBER, VIOLET, CYAN, ACC, "var(--ink-2)"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      <MapArrows />
      <Aura x={POS[glowKey][0]} y={POS[glowKey][1]} r={48} color={ACC} pulse={false} />
      <StatePills labels={L} pop={false} />
      <g transform={`translate(${chipPos[0]} ${chipPos[1]})`} opacity={chipOp}>
        <Chip x={0} y={0} label={evLabels[hop.ev]} color={evColors[hop.ev]} fontSize={12} h={26} />
      </g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <Chip x={480} y={478} label={L.footerChip} color={GREEN} fontSize={13} />
      </motion.g>
    </motion.g>
  );
}
