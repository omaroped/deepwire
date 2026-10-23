"use client";

/* ============================================================
   Rb-pid guided scene (960×540) — DWG RBT-02 · PID LOOP
   The through-line: one closed loop, run twice, then mastered.
   1. the ring — target → controller → rover → sensor → back;
      a command dot rides out, the rover nudges, a measurement
      dot rides home (two full cycles on the same path)
   2. error is the fuel — a gauge strip under a focus bracket:
      setpoint line vs measured bar, the gap bracketed in red,
      the gap number flying into the controller (stepT shrinks it)
   3. three correctors — P spring, I tank, D damper; each mini
      graph draws (spike / ramp / dip) and all merge into u(t)
   4. the strip-chart race — P-only overshoots and rings then
      fades; PID settles on the flag; the cart rides run B's tip
      (both runs gated deterministically by stepT)
   5. everywhere — fridge, balancer, Mars arm, valve: four vignettes
      pulsing in sequence under one summary chip
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, MotionTrail, DimLine } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbPidLabels } from "./rb-pid-scene-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (a: number) => (a * Math.PI) / 180;

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const a = rad(angleDeg);
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} />;
}

/* blueprint focus corners around a rect */
function FocusCorners({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const L = 22;
  return (
    <g stroke={ACC} strokeWidth={2.4} fill="none" strokeLinecap="square" opacity={0.85}>
      <path d={`M ${x + L} ${y} L ${x} ${y} L ${x} ${y + L}`} />
      <path d={`M ${x + w - L} ${y} L ${x + w} ${y} L ${x + w} ${y + L}`} />
      <path d={`M ${x + L} ${y + h} L ${x} ${y + h} L ${x} ${y + h - L}`} />
      <path d={`M ${x + w - L} ${y + h} L ${x + w} ${y + h} L ${x + w} ${y + h - L}`} />
    </g>
  );
}

function pathD(pts: Array<[number, number]>): string {
  return `M ${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map((p) => ` L ${p[0]} ${p[1]}`).join("");
}

/* point at fraction u along a polyline (deterministic cart placement) */
function pointAt(pts: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u);
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let d = t * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) {
      const f = lens[i] === 0 ? 0 : d / lens[i];
      return [pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1])];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
}

export function RbPidScene({ step, stepT = 0, labels }: GuidedSceneProps<RbPidLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-02 · PID LOOP" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepRing labels={L} /> : null}
      {step === 1 ? <StepError labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepLanes labels={L} /> : null}
      {step === 3 ? <StepRace labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEverywhere labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the ring ---------- */

function StepRing({ labels: L }: { labels: RbPidLabels }) {
  const dot = (delay: number, pts: number[][], color: string) => (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0], x: pts.map((p) => p[0]), y: pts.map((p) => p[1]) }}
      transition={{
        duration: 0.7, delay, times: [0, 0.12, 0.8, 1], ease: "linear",
        x: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
        y: { duration: 0.7, delay, times: [0, 0.5, 1], ease: "linear" },
      }}
    >
      <circle r={5} fill={color} className="dw-glow-robotics" />
    </motion.g>
  );
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the four edges (clockwise ring) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.7 }}>
        <path d="M 280 172 C 400 128 560 128 682 168" fill="none" stroke={CYAN} strokeWidth={2} />
        {arrowHead(688, 170, 17, CYAN)}
        <path d="M 800 220 C 856 262 856 318 796 356" fill="none" stroke={ACC} strokeWidth={2} />
        {arrowHead(794, 357, 148, ACC)}
        <path d="M 688 384 C 560 428 400 428 244 388" fill="none" stroke={ACC} strokeWidth={2} />
        {arrowHead(242, 387, 194, ACC)}
        <path d="M 190 330 C 130 292 130 232 178 196" fill="none" stroke={GREEN} strokeWidth={2} />
        {arrowHead(180, 194, -37, GREEN)}
        <Lbl x={481} y={124} size={12} fill="var(--ink-2)">{L.edgeSetpoint}</Lbl>
        <Lbl x={768} y={288} size={12} fill="var(--ink-2)">{L.edgeCommand}</Lbl>
        <Lbl x={481} y={446} size={12} fill="var(--ink-2)">{L.edgeMotion}</Lbl>
        <Lbl x={208} y={264} size={12} fill="var(--ink-2)">{L.edgeMeasure}</Lbl>
      </motion.g>

      {/* target card (top-left) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, ...EASE }}>
        <rect x={120} y={140} width={150} height={70} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <line x1={150} y1={156} x2={150} y2={190} stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 150 156 L 174 163 L 150 170 Z" fill={GREEN} />
        <Lbl x={224} y={175} size={14} weight={700} fill={GREEN}>{L.stTarget}</Lbl>
      </motion.g>

      {/* controller box (top-right) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={690} y={140} width={160} height={70} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <Lbl x={770} y={170} size={14} weight={700} fill={ACC}>{L.stController}</Lbl>
        <Lbl x={770} y={194} size={12} fill="var(--ink-2)">PID</Lbl>
      </motion.g>

      {/* rover (bottom-right) — nudges right on every command arrival */}
      <motion.g
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: [0, 0, 24, 24, 36, 36] }}
        transition={{
          delay: 0.1, duration: 4, times: [0, 0.25, 0.35, 0.5, 0.65, 1], ease: "linear",
          opacity: { delay: 0.6, duration: 0.4 },
        }}
      >
        <MotionTrail x={704} y={357} dir="right" len={24} color={ACC} width={4} />
        <rect x={712} y={342} width={64} height={30} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <circle cx={730} cy={378} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={758} cy={378} r={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={760} cy={356} r={3} fill={CYAN} />
        <Lbl x={744} y={424} size={13} weight={700} fill={ACC}>{L.stRobot}</Lbl>
      </motion.g>

      {/* sensor disc (bottom-left) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <circle cx={195} cy={370} r={36} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
        <circle cx={195} cy={370} r={5} fill={CYAN} />
        <path d="M 217 352 A 26 26 0 0 1 217 388" fill="none" stroke={CYAN} strokeWidth={1.6} opacity={0.7} />
        <Lbl x={195} y={428} size={13} weight={700} fill={CYAN}>{L.stSensor}</Lbl>
      </motion.g>

      {/* two loop cycles on the same path: command out, measurement home */}
      {dot(0.3, [[280, 172], [480, 140], [682, 168]], CYAN)}
      {dot(1.4, [[195, 332], [440, 252], [686, 206]], GREEN)}
      {dot(2.3, [[280, 172], [480, 140], [682, 168]], CYAN)}
      {dot(3.4, [[195, 332], [440, 252], [686, 206]], GREEN)}

      <Lbl x={481} y={486} size={12.5} fill="var(--ink-2)">{L.loopNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: error is the fuel ---------- */

function StepError({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const err = Math.max(0, 1 - stepT * 0.85);
  const barY = 272 + err * 70;
  const midY = (250 + barY + 9) / 2;
  const num = Math.round(err * 100);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <FocusCorners x={168} y={138} w={624} h={244} />
      <rect x={180} y={150} width={600} height={220} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {/* legend: two-line field, swatch + label */}
      <line x1={210} y1={182} x2={232} y2={182} stroke={GREEN} strokeWidth={3} strokeDasharray="7 5" />
      <Lbl x={332} y={182} size={12.5} fill="var(--ink-2)">{L.setpointLabel}</Lbl>
      <line x1={210} y1={208} x2={232} y2={208} stroke={CYAN} strokeWidth={4} />
      <Lbl x={330} y={208} size={12.5} fill="var(--ink-2)">{L.measuredLabel}</Lbl>

      {/* the gauge: setpoint line above, measured bar below (stepT closes the gap) */}
      <line x1={220} y1={250} x2={640} y2={250} stroke={GREEN} strokeWidth={2.5} strokeDasharray="8 6" />
      <rect x={220} y={barY} width={420} height={18} rx={9} fill={CYAN} opacity={0.85} />

      {/* the bracketed gap */}
      <DimLine x1={672} y1={250} x2={672} y2={barY + 9} label={L.gapLabel} color={DANGER} />

      {/* the gap number: big, red→amber, flies into the controller chip */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 1], x: [0, 0, -35, -35], y: [0, 0, 392 - midY, 392 - midY] }}
        transition={{ duration: 2.4, times: [0, 0.12, 0.58, 1], ease: "linear" }}
      >
        <Lbl x={735} y={midY} size={26} weight={800} anchor="middle" fill={err > 0.45 ? DANGER : AMBER}>
          {`${num}%`}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.4 }}>
        <Chip x={700} y={428} label={L.controllerChip} color={ACC} fontSize={12.5} h={28} />
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.gaugeNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: three correctors at once ---------- */

function StepLanes({ labels: L }: { labels: RbPidLabels }) {
  const lanes = [
    { x: 240, letter: "P", color: AMBER, role: L.pRole },
    { x: 480, letter: "I", color: CYAN, role: L.iRole },
    { x: 720, letter: "D", color: VIOLET, role: L.dRole },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      {lanes.map((ln, i) => (
        <motion.g key={ln.letter} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
          <rect x={ln.x - 100} y={150} width={200} height={200} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Lbl x={ln.x} y={188} size={22} weight={800} fill={ln.color}>{ln.letter}</Lbl>
          <Lbl x={ln.x} y={216} size={12} fill="var(--ink-2)">{ln.role}</Lbl>
        </motion.g>
      ))}

      {/* P spring / I tank / D damper glyphs */}
      <g stroke={AMBER} strokeWidth={2.5} fill="none" strokeLinecap="round">
        <path d="M 210 252 L 218 238 L 226 266 L 234 238 L 242 266 L 250 238 L 258 266 L 266 252" />
        <line x1={202} y1={252} x2={210} y2={252} />
        <line x1={266} y1={252} x2={274} y2={252} />
      </g>
      <rect x={464} y={228} width={32} height={48} rx={4} fill="none" stroke={CYAN} strokeWidth={2} />
      <motion.rect
        x={467} y={231} width={26} height={42} fill={CYAN} opacity={0.7}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.9, duration: 1.6, ease: "linear" }}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      />
      <g stroke={VIOLET} strokeWidth={2.5} fill="none" strokeLinecap="round">
        <rect x={694} y={240} width={40} height={24} rx={4} />
        <line x1={726} y1={240} x2={726} y2={264} strokeWidth={4} />
        <line x1={734} y1={252} x2={756} y2={252} />
      </g>

      {/* the three mini graphs: spike / ramp / dip */}
      <motion.path d="M 170 330 L 205 292 L 222 316 L 244 306 L 274 310 L 300 308" fill="none" stroke={AMBER} strokeWidth={2.5}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.1, ease: "linear" }} />
      <motion.path d="M 410 334 C 450 330 490 314 540 292" fill="none" stroke={CYAN} strokeWidth={2.5}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.75, duration: 1.1, ease: "linear" }} />
      <motion.path d="M 650 298 L 676 324 L 706 296 L 800 302" fill="none" stroke={VIOLET} strokeWidth={2.5}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 1.1, ease: "linear" }} />

      {/* merge into one command */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.5 }}>
        <path d="M 240 352 C 300 392 380 406 448 410 M 480 352 L 480 406 M 720 352 C 660 392 580 406 512 410" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
        {arrowHead(480, 418, 90, ACC)}
        <Chip x={480} y={444} label="u(t)" color={ACC} fontSize={13} h={28} />
      </motion.g>
      <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">{L.mergeNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: the strip-chart race ---------- */

const PTS_A: Array<[number, number]> = [[130, 335], [250, 280], [350, 210], [430, 180], [520, 292], [600, 224], [670, 268], [730, 240], [790, 256]];
const PTS_B: Array<[number, number]> = [[130, 335], [300, 290], [480, 258], [640, 240], [740, 246], [800, 250]];

function StepRace({ labels: L, stepT }: { labels: RbPidLabels; stepT: number }) {
  const tA = clamp01(stepT / 0.45);
  const tB = clamp01((stepT - 0.5) / 0.45);
  const tip = pointAt(PTS_B, tB);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      <Chip x={320} y={134} label={L.legendA} color={AMBER} fontSize={12} h={26} />
      <Chip x={470} y={134} label={L.legendB} color={GREEN} fontSize={12} h={26} />

      <rect x={100} y={150} width={760} height={270} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <line x1={130} y1={250} x2={810} y2={250} stroke={GREEN} strokeWidth={2} strokeDasharray="8 6" />
      <Lbl x={210} y={232} size={12} fill={GREEN}>{L.legendSP}</Lbl>
      <line x1={820} y1={224} x2={820} y2={262} stroke={GREEN} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M 820 224 L 846 232 L 820 240 Z" fill={GREEN} />

      {/* run A — P only: overshoot + 2.5 ringing oscillations, then fades */}
      <motion.path d={pathD(PTS_A)} fill="none" stroke={AMBER} strokeWidth={2.5}
        pathLength={tA} opacity={tB > 0.02 ? 0.25 : 0.95} />
      <Lbl x={430} y={162} size={12} fill={AMBER} opacity={tA > 0.55 ? 1 : 0}>{L.overshootLabel}</Lbl>

      {/* run B — PID: clean settle on the flag */}
      <motion.path d={pathD(PTS_B)} fill="none" stroke={GREEN} strokeWidth={2.8} pathLength={tB} />
      <Lbl x={690} y={286} size={12} fill={GREEN} opacity={tB > 0.7 ? 1 : 0}>{L.settledLabel}</Lbl>

      {/* the cart rides run B's tip */}
      {tB > 0 ? (
        <g transform={`translate(${tip[0]} ${tip[1] - 14})`}>
          <MotionTrail x={-20} y={0} dir="right" len={20} color={GREEN} width={4} />
          <rect x={-17} y={-9} width={34} height={18} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={-8} cy={11} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={8} cy={11} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        </g>
      ) : null}

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.tuningNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: everywhere ---------- */

function StepEverywhere({ labels: L }: { labels: RbPidLabels }) {
  const cards = [
    { x: 80, name: L.vgFridge, color: CYAN },
    { x: 290, name: L.vgBalancer, color: VIOLET },
    { x: 500, name: L.vgMars, color: AMBER },
    { x: 710, name: L.vgValve, color: GREEN },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {cards.map((c, i) => {
        const cx = c.x + 95;
        return (
          <motion.g key={c.x} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.25, ...EASE }}>
            <Aura x={cx} y={218} r={44} color={c.color} pulse={false} />
            <rect x={c.x} y={150} width={190} height={220} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <circle cx={cx} cy={218} r={26} fill="none" stroke={c.color} strokeWidth={2} strokeDasharray="132 32" opacity={0.9} />
            {arrowHead(cx + 19, 218 - 18, -45, c.color, 7)}
            {i === 0 ? (
              <g fill="none" stroke={c.color} strokeWidth={1.8}>
                <rect x={cx - 7} y={205} width={14} height={26} rx={2} />
                <line x1={cx - 7} y1={215} x2={cx + 7} y2={215} />
              </g>
            ) : null}
            {i === 1 ? (
              /* self-balancing robot, SIDE view: ONE wheel, the body pivoting
                 on the axle, and the tilt arc it keeps fighting (D1e) */
              <g stroke={c.color} strokeWidth={1.8} fill="none" strokeLinecap="round">
                <circle cx={cx} cy={230} r={6} />
                <circle cx={cx} cy={230} r={1.6} fill={c.color} stroke="none" />
                <line x1={cx} y1={212} x2={cx} y2={230} strokeDasharray="2 3" opacity={0.45} />
                <line x1={cx} y1={230} x2={cx + 12} y2={202} />
                <circle cx={cx + 12} cy={199} r={2.4} fill={c.color} stroke="none" />
                <path d={`M ${cx} 214 A 16 16 0 0 1 ${cx + 6.3} 215.3`} strokeDasharray="2.5 3" />
              </g>
            ) : null}
            {i === 2 ? (
              <g stroke={c.color} strokeWidth={2} fill="none" strokeLinecap="round">
                <path d={`M ${cx - 11} 227 L ${cx - 2} 211 L ${cx + 8} 219`} />
                <circle cx={cx - 11} cy={227} r={2.6} fill={c.color} />
              </g>
            ) : null}
            {i === 3 ? (
              <g stroke={c.color} strokeWidth={1.8} fill="none">
                <circle cx={cx} cy={218} r={8} />
                <line x1={cx} y1={210} x2={cx} y2={226} />
                <line x1={cx - 7} y1={214} x2={cx + 7} y2={222} />
              </g>
            ) : null}
            <Lbl x={cx} y={296} size={13} weight={600} fill="var(--ink)">{c.name}</Lbl>
          </motion.g>
        );
      })}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, ...EASE }}>
        <Chip x={480} y={474} label={L.summaryChip} color={ACC} fontSize={13} />
      </motion.g>
    </motion.g>
  );
}

