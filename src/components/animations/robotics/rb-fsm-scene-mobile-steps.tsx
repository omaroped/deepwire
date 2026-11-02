"use client";

/* ============================================================
   Rb-fsm scene — MOBILE steps (D13 390 redo v2, per the 12:20 verdict).
   Measured at 390×844: the 960 u stage renders 338 px (scale ≈ 0.352), so
   text needs ≥ 34 u for 12 px rendered — pills 40–44 u, chips 40 u. Full
   map (steps 1/5): 640 u pills, elbows on x 840, loop-backs on x 112/60.
   Strip steps (2/3/4): the map compressed over a ZOOM corridor strip — a
   4.0 m window of BOUNDS at 234 px/m (chassis ≈ 33 px, box ≈ 25 px — the
   ≥ 24 px body law); the window rides the rover in the mission step, pins
   the box zone in event/react. Metre numbers from src/lib/fsm/fsm.ts;
   prose in the HTML panel. One importer: rb-fsm-scene.tsx.
   ============================================================ */

import { motion } from "framer-motion";
import { Aura, Chip, Cross } from "../shared";
import type { RbFsmLabels } from "./rb-fsm-scene-labels";
import { MobileRobotGlyph, fitView, makeView, type View } from "./rb-kit";
import {
  BOUNDS, DETOUR, FREEZE, LOOP_SEQUENCE, MARGIN, OBS, ROUTE_LEN,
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

/* ---------- the teaching panel's head row (FL63-fsm) ----------
   Title + DWG tag (15 px / 12 px): the caption-card chrome the stage
   band no longer carries — the svg owns the band, the panel owns the
   head (the accepted rb-see-think-act MCapHead pattern). */
export function FCapHead({ labels: L }: { labels: RbFsmLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-03 · STATE MAP</span>
    </div>
  );
}

/* ---------- the vertical machine layout (scaled to the card) ----------
   Five pills stacked down x=480 (idle → patrol → obstacle → avoid → resume,
   the module's STATES order); four forward elbows out the x=840 rail, two
   loop-backs up the left rails, the entry arrow (full map only). Two
   layouts: full-stage 640 u pills (steps 1/5) vs the map compressed over
   the zoom strip, 600 u pills (steps 2/3/4). */
const PILL_X = 480;
const FULL_W = 640;
const FULL_H = 64;
const FULL_FONT = 44;
const FULL_YS = [84, 180, 276, 372, 468] as const;
const STRIP_W = 600;
const STRIP_H_PILL = 44;
const STRIP_FONT = 40;
const STRIP_YS = [34, 86, 138, 190, 248] as const; /* the 360 rebalance (w8's rb-label-crossing birth rows): AR glyphs ride 29.7 u high / 23.3 deep (تفادي 29.5) — the 52 u rhythm grazed every pair and «تفادي»∩«استئناف» crossed 2.4 px at 360; gaps 52×3 + 58 put every pair ≤ 0.4 px at 360 with the frame line 2.8 u clear and the chip band (303.4) 8 u off pill 5 */
const CHIP_FONT = 40;
const CHIP_H = 48;

/* the zoom corridor strip: a 4.0 m window of BOUNDS in the band y 276..536 (pad 12) —
   234 px/m: the 0.40 m chassis ≈ 33 px, the 0.30 m box ≈ 25 px rendered at 390 (the ≥ 24 px body law). */
export const MOBILE_SCALE_390 = 0.352; /* measured: 960 u → 338 px at 390 */
const STRIP_Y = 276;
const STRIP_H = 260;
const STRIP_PAD = 12;
const STRIP_WIN_M = 4.0;
const stripView = (win0: number): View => {
  const f = fitView({ minX: win0, minY: BOUNDS.minY, maxX: win0 + STRIP_WIN_M, maxY: BOUNDS.maxY }, 960, STRIP_H, STRIP_PAD);
  return makeView({ x: f.origin.x, y: f.origin.y + STRIP_Y }, f.pxPerM);
};
export const STRIP_PXM = stripView(BOUNDS.minX).pxPerM; /* 234 — width-bound, win-independent */
/* law-facing exports: the real composition constants the CI reads */
export const PILL_FONT_U = FULL_FONT, STRIP_PILL_FONT_U = STRIP_FONT, CHIP_FONT_U = CHIP_FONT;
export const PILL_W_U = FULL_W, STRIP_PILL_W_U = STRIP_W;

/* window starts: mission rides the rover; event/react pin the box zone */
const missionWin0 = (roverX: number) =>
  Math.max(BOUNDS.minX, Math.min(roverX - STRIP_WIN_M / 2, ROUTE_LEN + MARGIN - STRIP_WIN_M));
const EVENT_WIN0 = FREEZE.x - STRIP_WIN_M / 2; /* 1.7 — freeze + box in frame */
const REACT_WIN0 = 2.25; /* detour 2.9..5.1 + the rejoin roll to 5.9 in frame */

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
/* the rounded elbow: out the pill's right edge, down the x=840 rail, back in (forward transitions) */
const elbowD = (y1: number, y2: number, x0: number) =>
  `M ${x0} ${y1} H 828 Q 840 ${y1} 840 ${y1 + 12} V ${y2 - 12} Q 840 ${y2} 828 ${y2} H ${x0}`;
/* the inner left rail: resume → patrol (the re-acquisition hop) */
const railAD = (y5: number, y2: number, x0: number, rail: number) =>
  `M ${x0} ${y5 - 12} H ${rail + 12} Q ${rail} ${y5 - 12} ${rail} ${y5 - 24} V ${y2 + 24} Q ${rail} ${y2 + 12} ${rail + 12} ${y2 + 12} H ${x0}`;
/* the outer left rail: patrol → idle (mission done closes the cycle) */
const railBD = (y2: number, y1: number, x0: number, rail: number) =>
  `M ${x0} ${y2 - 12} H ${rail + 16} Q ${rail} ${y2 - 12} ${rail} ${y2 - 24} V ${y1 + 24} Q ${rail} ${y1 + 12} ${rail + 16} ${y1 + 12} H ${x0}`;
/* the entry arrow into idle (the machine powers on) — full map only */
const entryD = (y1: number) => `M ${PILL_X} ${y1 - 62} V ${y1 - 36}`;

/* the ACTIVE state's ring: a ~2 px accent border at 360 (5.5 u at the strip scale) in the step's own
   accent — 4.8:1 on card white (the 3:1 non-text rule), so the lit pill READS at 360 where the halo
   sliver alone does not (ORDERS 14:45); the halo stays painted as the extra */
function ActiveRing({ y, color }: { y: number; color: string }) {
  const pad = 5;
  return <rect x={PILL_X - STRIP_W / 2 - pad} y={y - STRIP_H_PILL / 2 - pad} width={STRIP_W + pad * 2}
    height={STRIP_H_PILL + pad * 2} rx={STRIP_H_PILL / 2 + pad} fill="none" stroke={color} strokeWidth={5.5} />;
}

/* the map's arrows: the entry arrow (full map) + one per module TRANSITIONS entry, in table order */
function MMapArrows({ ys, full }: { ys: readonly number[]; full: boolean }) {
  const [y1, y2, y3, y4, y5] = ys;
  const pl = PILL_X - (full ? FULL_W : STRIP_W) / 2;
  const pr = PILL_X + (full ? FULL_W : STRIP_W) / 2;
  const ra = full ? 112 : 132;
  const rb = full ? 60 : 76;
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }}>
      <g fill="none" stroke={INK3} strokeWidth={2.4}>
        {full ? <path d={entryD(y1)} /> : null}
        <path d={elbowD(y1, y2, pr + 12)} />
        <path d={elbowD(y2, y3, pr + 12)} />
        <path d={elbowD(y3, y4, pr + 12)} />
        <path d={elbowD(y4, y5, pr + 12)} />
        <path d={railAD(y5, y2, pl - 8, ra)} />
        <path d={railBD(y2, y1, pl - 8, rb)} />
      </g>
      {full ? arrowHead(PILL_X, y1 - 28, 90, INK3) : null}
      {arrowHead(pr + 8, y2, 180, INK3)}
      {arrowHead(pr + 8, y3, 180, INK3)}
      {arrowHead(pr + 8, y4, 180, INK3)}
      {arrowHead(pr + 8, y5, 180, INK3)}
      {arrowHead(pl - 4, y2 + 12, 0, INK3)}
      {arrowHead(pl - 4, y1 + 12, 0, INK3)}
    </motion.g>
  );
}

/* one event chip riding its arrow (x/y keyframe pairs, the shared pop-in envelope) */
function RideChip({ label, color, xs, ys, delay, dur }: {
  label: string; color: string; xs: number[]; ys: number[]; delay: number; dur: number;
}) {
  return (
    <motion.g initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0], x: xs, y: ys }}
      transition={{ delay, duration: dur, times: [0, 0.1, 0.85, 1], ease: "linear",
        x: { delay, duration: dur - 0.2, times: [0, 0.33, 0.66, 1], ease: "linear" },
        y: { delay, duration: dur - 0.2, times: [0, 0.33, 0.66, 1], ease: "linear" } }}>
      <Chip x={0} y={0} label={label} color={color} fontSize={CHIP_FONT} h={CHIP_H} />
    </motion.g>
  );
}

/* the five state pills — fixed width so every arrow lands true */
function MPills({ labels: L, ys, font, w, h, pop = false }: {
  labels: RbFsmLabels; ys: readonly number[]; font: number; w: number; h: number; pop?: boolean;
}) {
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
          <Chip x={PILL_X} y={ys[i]} label={L[PILL_LABEL[s]]} color={PILL_COLOR[s]} fontSize={font} h={h} w={w} />
        </motion.g>
      ))}
    </g>
  );
}

/* the event chip's ride route per module event (s5 runs the table in order; loop-backs ride the rails) */
const [F1, F2, F3, F4, F5] = FULL_YS;
const CHIP_RX = [780, 796]; /* out of the pill, inside the stage edge: the WHOLE ride window (start AND pause) clears 960−8 for every chip label in BOTH locales (the rb-fsm chip-fit law takes max(xs); was [820, 840] — the rail tip — where the long chips poked up to 1066 past 960) */
const HOP_ROUTES: Record<FsmEvent, Array<[number, number]>> = {
  start: [[CHIP_RX[0], F1], [CHIP_RX[1], F1], [CHIP_RX[1], F2], [CHIP_RX[0], F2]],
  see: [[CHIP_RX[0], F2], [CHIP_RX[1], F2], [CHIP_RX[1], F3], [CHIP_RX[0], F3]],
  avoidCmd: [[CHIP_RX[0], F3], [CHIP_RX[1], F3], [CHIP_RX[1], F4], [CHIP_RX[0], F4]],
  clear: [[CHIP_RX[0], F4], [CHIP_RX[1], F4], [CHIP_RX[1], F5], [CHIP_RX[0], F5]],
  resume: [[PILL_X, F5 - 12], [PILL_X, F3], [PILL_X, F2 + 12]],
  done: [[PILL_X, F2 - 12], [PILL_X, F1 + 12]],
};
const HOPS = LOOP_SEQUENCE.map((h) => ({ ...h, route: HOP_ROUTES[h.event] }));

/* the strip's metre furniture through the step's zoom view */
const routeD = (v: View, win0: number): string => {
  const a = v.toScreen({ x: win0, y: 0 });
  const b = v.toScreen({ x: win0 + STRIP_WIN_M, y: 0 });
  return `M ${a.x} ${a.y} H ${b.x}`;
};
const obstacleRect = (v: View): { x: number; y: number; w: number; h: number } => {
  const tl = v.toScreen({ x: OBS.x0, y: OBS.h });
  const br = v.toScreen({ x: OBS.x1, y: 0 });
  return { x: tl.x, y: tl.y, w: br.x - tl.x, h: br.y - tl.y };
};
const detourD = (v: View): string =>
  DETOUR.map((w, i) => {
    const p = v.toScreen({ x: w[0], y: w[1] });
    return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`;
  }).join(" ");

/* ---------- M-step 1: five moods, none active ---------- */

export function MStepMoods({ labels: L }: MStepProps<RbFsmLabels>) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={FULL_YS} full />
        <MPills labels={L} ys={FULL_YS} font={FULL_FONT} w={FULL_W} h={FULL_H} pop />
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s1Hint} />
        <MPill label={L.footerChip} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 2: mission start (the window rides the rover) ---------- */

export function MStepMission({ labels: L, stepT }: MStepProps<RbFsmLabels>) {
  const pose = missionPose(stepT ?? 0);
  const win0 = missionWin0(pose.x);
  const v = stripView(win0);
  const [, y2] = STRIP_YS;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={STRIP_YS} full={false} />
        <Aura x={PILL_X} y={STRIP_YS[0]} r={48} color={ACC} pulse={false} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
          <ActiveRing y={y2} color={ACC} />
          <Aura x={PILL_X} y={y2} r={48} color={ACC} pulse={false} />
        </motion.g>
        <MPills labels={L} ys={STRIP_YS} font={STRIP_FONT} w={STRIP_W} h={STRIP_H_PILL} />
        {/* the event chip rides the idle→patrol elbow */}
        <RideChip label={L.evStart} color={ACC} xs={[480, 480, 480, 480]}
          ys={[303.4, 303.4, 303.4, 303.4]} delay={0.9} dur={1.7} />
        {/* the zoom strip: the patrol route + the rover driving it */}
        <path d={routeD(v, win0)} fill="none" stroke={INK3} strokeWidth={2.4} strokeDasharray="9 9" opacity={0.7} />
        <MobileRobotGlyph pose={pose} view={v} />
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s2Hint} />
        <MSwatch color={INK3} label={L.patrolPath} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 3: the event flips everything ---------- */

export function MStepEvent({ labels: L }: MStepProps<RbFsmLabels>) {
  const centre = stripView(EVENT_WIN0).toScreen({ x: FREEZE.x, y: FREEZE.y });
  const v = stripView(EVENT_WIN0);
  const seen = v.toScreen({ x: (OBS.x0 + OBS.x1) / 2, y: OBS.h });
  const ob = obstacleRect(v);
  const [, y2, y3] = STRIP_YS;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={STRIP_YS} full={false} />
        {/* obstacle-detected flashes amber */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.3, 1] }} transition={{ delay: 0.6, duration: 1.2 }}>
          <ActiveRing y={y3} color={AMBER} />
          <Aura x={PILL_X} y={y3} r={50} color={AMBER} pulse={false} />
        </motion.g>
        <MPills labels={L} ys={STRIP_YS} font={STRIP_FONT} w={STRIP_W} h={STRIP_H_PILL} />
        {/* the strip: box, the frozen rover, radar arcs out of its centre */}
        <rect x={ob.x} y={ob.y} width={ob.w} height={ob.h} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
        <MobileRobotGlyph pose={FREEZE} view={v} />
        {[0, 1, 2].map((k) => (
          <motion.circle key={k} cx={centre.x} cy={centre.y} r={10} fill="none" stroke={CYAN} strokeWidth={2.4}
            initial={{ opacity: 0.7, r: 10 }} animate={{ opacity: 0, r: 52 }}
            transition={{ duration: 1.4, repeat: Infinity, delay: k * 0.35, ease: "linear" }} />
        ))}
        {/* the detection mark sits on the obstacle itself */}
        <Cross x={seen.x} y={seen.y} size={32} color={DANGER} />
        {/* the patrol→obstacle arrow fires amber */}
        <motion.path d={elbowD(y2, y3, PILL_X + STRIP_W / 2 + 12)} fill="none" stroke={AMBER} strokeWidth={3.2}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.2 }}>
          {arrowHead(PILL_X + STRIP_W / 2 + 8, y3, 180, AMBER)}
        </motion.g>
        {/* the event chip rides it */}
        <RideChip label={L.evSee} color={AMBER} xs={[480, 480, 480, 480]}
          ys={[303.4, 303.4, 303.4, 303.4]} delay={1.0} dur={1.5} />
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s3Hint} />
        <MPill label={L.freezeChip} color={DANGER} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- M-step 4: avoid, then resume ---------- */

export function MStepReact({ labels: L, stepT }: MStepProps<RbFsmLabels>) {
  const { pose, op } = ridePose(stepT ?? 0);
  const v = stripView(REACT_WIN0);
  const ob = obstacleRect(v);
  const [, y2, y3, y4, y5] = STRIP_YS;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MMapArrows ys={STRIP_YS} full={false} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <ActiveRing y={y4} color={VIOLET} />
          <Aura x={PILL_X} y={y4} r={48} color={VIOLET} pulse={false} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.5 }}>
          <Aura x={PILL_X} y={y5} r={48} color={CYAN} pulse={false} />
        </motion.g>
        <MPills labels={L} ys={STRIP_YS} font={STRIP_FONT} w={STRIP_W} h={STRIP_H_PILL} />
        {/* the strip: route + box + the self-drawing detour + the rover on it */}
        <path d={routeD(v, REACT_WIN0)} fill="none" stroke={INK3} strokeWidth={2.4} strokeDasharray="9 9" opacity={0.7} />
        <rect x={ob.x} y={ob.y} width={ob.w} height={ob.h} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={2} />
        <motion.path d={detourD(v)} fill="none" stroke={VIOLET} strokeWidth={3} strokeDasharray="8 8" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2, ease: "linear" }} />
        <g opacity={op}>
          <MobileRobotGlyph pose={pose} view={v} />
        </g>
        {/* event chips: avoid cmd, path clear, route re-acquired */}
        <RideChip label={L.evAvoidCmd} color={VIOLET} xs={[175, 175, 175, 175]}
          ys={[303.4, 303.4, 303.4, 303.4]} delay={0.5} dur={1.3} />
        <RideChip label={L.evClear} color={CYAN} xs={[440, 440, 440, 440]}
          ys={[303.4, 303.4, 303.4, 303.4]} delay={2.0} dur={1.3} />
        <RideChip label={L.evResume} color={ACC} xs={[765, 765, 765, 765]}
          ys={[303.4, 303.4, 303.4, 303.4]} delay={2.6} dur={1.6} />
        {/* the re-acquisition arrow redraws cyan */}
        <motion.path d={railAD(y5, y2, PILL_X - STRIP_W / 2 - 8, 132)} fill="none" stroke={CYAN} strokeWidth={3.2}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.4 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.2 }}>
          {arrowHead(PILL_X - STRIP_W / 2 - 4, y2 + 12, 0, CYAN)}
        </motion.g>
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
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
        <MMapArrows ys={ys} full />
        {/* the glow hops the table: from-state for the first half of the
            hop, to-state for the second (the desktop's own beat) */}
        <Aura x={PILL_X} y={ys[STATES.indexOf(glow)]} r={50} color={ACC} pulse={false} />
        <MPills labels={L} ys={ys} font={FULL_FONT} w={FULL_W} h={FULL_H} />
        <g transform={`translate(${chipPos[0]} ${chipPos[1]})`} opacity={chipOp}>
          <Chip x={0} y={0} label={evLabel[hop.event]} color={EV_COLOR[hop.event]} fontSize={CHIP_FONT} h={CHIP_H} />
        </g>
      </MStage>
      <MPanel>
        <FCapHead labels={L} />
        <MHint text={L.s5Hint} />
        <MPill label={L.footerChip} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}
