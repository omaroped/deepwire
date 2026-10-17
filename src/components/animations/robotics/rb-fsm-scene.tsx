"use client";

/* ============================================================
   Rb-fsm guided scene (960×540) — DWG RBT-03 · STATE MAP
   The through-line: one map, five islands, events as ferries.
   1. moods — five state pills pop in (none active); rounded
      orthogonal transition arrows + the entry arrow into idle
   2. mission — idle glows, the "mission start" chip rides the
      idle→patrol arrow, patrol activates, and a rover bobs
      along the mini patrol route (position driven by stepT)
   3. event — radar arcs from the frozen rover, obstacle-detected
      flashes amber, the patrol→obstacle arrow fires
   4. react — the dashed detour draws itself around the box, the
      rover follows it keyframe-by-keyframe, then resume activates
      and the route re-acquisition arrow carries it home
   5. loop — the whole map runs on stepT: the glow hops
      idle→patrol→obstacle→avoid→resume→patrol→idle with event
      chips riding every arrow in sequence
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbFsmLabels } from "./rb-fsm-scene-labels";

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

/* state pill centers + the transition routes (waypoints) */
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

/* the patrol rover (absolute coords, group translated by caller) */
function RoverMini() {
  return (
    <g>
      <rect x={-22} y={416} width={44} height={24} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <circle cx={-11} cy={446} r={6} fill="var(--card)" stroke={INK3} strokeWidth={1.5} />
      <circle cx={11} cy={446} r={6} fill="var(--card)" stroke={INK3} strokeWidth={1.5} />
      <circle cx={13} cy={427} r={2.6} fill={CYAN} />
    </g>
  );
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
      {step === 3 ? <StepReact labels={L} /> : null}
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
  const x = 150 + clamp01(stepT) * 560;
  const bob = -5 * Math.abs(Math.sin(clamp01(stepT) * Math.PI * 4));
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

      {/* the mini patrol route + the rover bobbing along (stepT drives it) */}
      <path d="M 120 452 H 840" fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" opacity={0.7} />
      <Lbl x={480} y={480} size={12} fill="var(--ink-2)">{L.patrolPath}</Lbl>
      <g transform={`translate(${x} ${bob})`}>
        <RoverMini />
      </g>
    </motion.g>
  );
}

/* ---------- Step 3: the event flips everything ---------- */

function StepEvent({ labels: L }: { labels: RbFsmLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      <MapArrows />
      <StatePills labels={L} pop={false} />

      {/* the rover freezes mid-route; radar arcs sweep out of it */}
      <g transform="translate(458 0)">
        <RoverMini />
        {[0, 1, 2].map((k) => (
          <motion.circle key={k} cx={0} cy={440} r={10} fill="none" stroke={CYAN} strokeWidth={1.8}
            initial={{ opacity: 0.7, r: 10 }} animate={{ opacity: 0, r: 46 }}
            transition={{ duration: 1.4, repeat: Infinity, delay: k * 0.35, ease: "linear" }} />
        ))}
      </g>
      <Cross x={516} y={424} size={16} color={DANGER} />
      <Chip x={458} y={492} label={L.freezeChip} color={DANGER} fontSize={12} h={26} />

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

function StepReact({ labels: L }: { labels: RbFsmLabels }) {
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

      {/* patrol route + the obstacle box + the self-drawing detour */}
      <path d="M 120 452 H 840" fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="7 7" opacity={0.7} />
      <rect x={448} y={426} width={44} height={26} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
      <motion.path
        d="M 380 452 C 380 424 396 412 416 412 L 524 412 C 544 412 560 424 560 452"
        fill="none" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="6 6"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2, ease: "linear" }}
      />

      {/* the rover rides the detour, then rejoins behind the box */}
      <motion.g
        initial={{ opacity: 0, x: 300, y: 0 }}
        animate={{ opacity: 1, x: [380, 380, 416, 524, 560, 640], y: [0, -28, -40, -40, -28, 0] }}
        transition={{
          delay: 0.2, duration: 3.2, times: [0, 0.12, 0.3, 0.55, 0.7, 0.85], ease: "linear",
          opacity: { delay: 0.2, duration: 0.3 },
        }}
      >
        <RoverMini />
      </motion.g>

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
