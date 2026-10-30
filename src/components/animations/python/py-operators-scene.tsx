"use client";

/* ============================================================
   Py-operators guided scene (960×540) — DWG PY-03 · OPERATORS
   The through-line: operators are small machines with exact laws.
   1. the arithmetic family — four tiles compute in sequence
      (operands slide together, the operator pulses, result stamps)
   2. floor & remainder — 7 dots drop onto 3 pair-plates two by
      two; the 7th lands alone in a glowing remainder lane
   3. power & comparison — the 2**10 ladder draws rung by rung
      (stepT-driven) while a climber hops 3 rungs and rests;
      comparison gates open/close beside it
   4. logic — truth dots flow through and / or / not; each gate
      lights green/red per its truth row (staggered)
   5. parentheses settle it — two evaluation trees draw top-down,
      leaves compute first, root results stamp 14 vs 20
   Phone (D14-py): below 640 px the same 5 steps render through
   PyOperatorsMobileScene — authored at 390×680, nothing under
   16 u, behind the SSR-safe useNarrowViewport(640) flip (D4l).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { PyCodePanel, PyVarsTable, type PyCodeTok } from "./py-code-panel";
import { ExprTile, Stamp, Dot, CmpRow, LogicRow, TreeEval, q2, clamp01, smooth } from "./py-operators-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyOperatorsMobileScene } from "./py-operators-scene-mobile";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* D15 §8: one code line per statement — name VIOLET, operator
   AMBER, literal CYAN (the kit semantics). Values in every
   PyVarsTable below were computed with python3, not by hand. */
const asg = (name: string, ...rest: Array<[string, "op" | "lit" | "var"]>): PyCodeTok[] => [
  [name, VIOLET],
  [" = ", INK2],
  ...rest.map(([t, k]): PyCodeTok => [t, k === "op" ? AMBER : k === "var" ? VIOLET : CYAN]),
];

export function PyOperatorsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyOperatorsLabels>) {
  const L = labels;
  /* D14-py phone (390): the authored-at-phone layout takes over
     below 640 px — server and first client render stay desktop. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyOperatorsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepArith labels={L} /> : null}
      {step === 1 ? <StepFloor labels={L} /> : null}
      {step === 2 ? <StepPower labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepLogic labels={L} /> : null}
      {step === 4 ? <StepParens labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the arithmetic family computes in sequence ---------- */

function StepArith({ labels: L }: { labels: PyOperatorsLabels }) {
  const tiles = [
    { i: 0, cx: 300, cy: 210, lhs: "7", op: "+", rhs: "2", res: "9", c: GREEN },
    { i: 1, cx: 660, cy: 210, lhs: "7", op: "-", rhs: "2", res: "5", c: AMBER },
    { i: 2, cx: 300, cy: 340, lhs: "7", op: "*", rhs: "2", res: "14", c: VIOLET },
    { i: 3, cx: 660, cy: 340, lhs: "7", op: "/", rhs: "2", res: "3.5", c: DANGER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      {tiles.map((t) => (
        <ExprTile key={t.op} cx={t.cx} cy={t.cy} lhs={t.lhs} op={t.op} rhs={t.rhs} res={t.res} color={t.c} at={0.3 + t.i * 0.25} />
      ))}
      {/* the float badge on the division tile (7 / 2 is always decimal) */}
      <motion.line x1={744} y1={376} x2={744} y2={382} stroke={DANGER} strokeWidth={1.6}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.2 }} />
      <Stamp at={2.05} ox={744} oy={396} from={0.6}>
        <Chip x={744} y={396} label="float" color={DANGER} fontSize={12} h={24} />
      </Stamp>
      <Lbl x={480} y={444} size={12.5} fill="var(--ink-2)">{L.resultSlot}</Lbl>
      {/* D15 §8: the program + its variables (python3: 7 / 2 == 3.5) */}
      <PyCodePanel x={822} y={170} w={120} lineNumbers={false} active={2}
        lines={[asg("a", ["7", "lit"]), asg("b", ["2", "lit"]), asg("r", ["a", "var"], [" / ", "op"], ["b", "var"])]} />
      <PyVarsTable x={822} y={270} w={120} title={L.varsTitle}
        rows={[{ name: "a", value: "7" }, { name: "b", value: "2" }, { name: "r", value: "3.5", fresh: true }]} />
    </motion.g>
  );
}

/* ---------- Step 2: floor & remainder — 7 dots onto 3 pair-plates ---------- */

const DROP_D = 3.6;
const dropTimes = (s: number): number[] => {
  const t0 = s / DROP_D;
  const t1 = (s + 0.5) / DROP_D;
  return [0, t0, t0 + (t1 - t0) * 0.6, t1, t1 + 0.1 / DROP_D, t1 + 0.18 / DROP_D, 1];
};

function StepFloor({ labels: L }: { labels: PyOperatorsLabels }) {
  const plates = [250, 420, 590];
  const dots = [0, 1, 2, 3, 4, 5].map((i) => {
    const p = Math.floor(i / 2);
    const s2 = i % 2;
    return { qx: 240 + i * 50, px: plates[p] + (s2 === 0 ? -20 : 20), py: 331, s: 0.55 + p * 0.55 + s2 * 0.14, c: GREEN, glow: false };
  });
  const last = { qx: 540, px: 740, py: 330, s: 2.45, c: AMBER };
  const dropX = (d: { qx: number; px: number }) => [d.qx, d.qx, (d.qx + d.px) / 2, d.px, d.px, d.px, d.px];
  const dropY = (py: number) => [180, 180, 258, py, py, py - 7, py];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the tray holding the 7 dots */}
      <rect x={214} y={160} width={352} height={38} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <Lbl x={590} y={181} size={13} anchor="start" fill="var(--ink-2)">7</Lbl>

      {/* three pair-plates + the fill flash on each landed pair */}
      {plates.map((cx, p) => (
        <g key={cx}>
          <ellipse cx={cx} cy={336} rx={56} ry={17} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
          <motion.ellipse cx={cx} cy={336} rx={56} ry={17} fill={GREEN} stroke={GREEN}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.22, 0.05] }}
            transition={{ duration: 0.55, delay: 1.19 + p * 0.55, times: [0, 0.15, 0.5, 1] }} />
        </g>
      ))}

      {/* the remainder lane */}
      <rect x={708} y={306} width={64} height={46} rx={10} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 5" />

      {/* the drops — two by two, then the lone 7th */}
      {dots.map((d, i) => (
        <motion.g key={i} initial={{ x: d.qx, y: 180 }}
          animate={{ x: dropX(d), y: dropY(d.py) }}
          transition={{ duration: DROP_D, times: dropTimes(d.s), ease: "linear" }}>
          <Dot x={0} y={0} r={9} color={d.c} glow={d.glow} />
        </motion.g>
      ))}
      <motion.g initial={{ x: last.qx, y: 180 }} animate={{ x: dropX(last), y: dropY(last.py) }}
        transition={{ duration: DROP_D, times: dropTimes(last.s), ease: "linear" }}>
        <Dot x={0} y={0} r={9} color={last.c} glow />
      </motion.g>

      {/* the remainder glows amber, alone */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35, 0.85] }}
        transition={{ delay: 3.0, duration: 1.2, times: [0, 0.3, 0.7, 1] }}>
        <circle cx={740} cy={330} r={16} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 4" />
        <circle cx={740} cy={330} r={24} fill="none" stroke={AMBER} strokeWidth={1.1} strokeDasharray="4 4" opacity={0.6} />
      </motion.g>

      {/* captions + the readout */}
      <Lbl x={420} y={376} size={12.5} fill={GREEN}>{`${L.groupsOf} · 3`}</Lbl>
      <Lbl x={740} y={376} size={12.5} fill={AMBER}>{`${L.remainderLeft} · 1`}</Lbl>
      <Stamp at={3.2} ox={330} oy={436}>
        <Chip x={330} y={436} label="7 // 2 = 3" color={GREEN} fontSize={13} h={28} />
      </Stamp>
      <Stamp at={3.35} ox={560} oy={436}>
        <Chip x={560} y={436} label="7 % 2 = 1" color={AMBER} fontSize={13} h={28} />
      </Stamp>
      <Lbl x={480} y={470} size={12.5} fill="var(--ink-2)">{L.floorHint}</Lbl>
      {/* D15 §8 (python3: 7 // 2 == 3, 7 % 2 == 1) */}
      <PyCodePanel x={800} y={150} w={140} lineNumbers={false} active={1}
        lines={[asg("q", ["7", "lit"], [" // ", "op"], ["2", "lit"]), asg("m", ["7", "lit"], [" % ", "op"], ["2", "lit"])]} />
      <PyVarsTable x={800} y={230} w={140} title={L.varsTitle}
        rows={[{ name: "q", value: "3" }, { name: "m", value: "1", fresh: true }]} />
    </motion.g>
  );
}

/* ---------- Step 3: power ladder (stepT-driven) + comparison gates ---------- */

const rungY = (i: number) => q2(430 - i * ((430 - 198) / 9));
const HOP_W: Array<[number, number]> = [[0.3, 0.38], [0.42, 0.5], [0.54, 0.62]];

/* the climber: rests on a rung, hops up 3 rungs, rests (deterministic) */
function climberPose(t: number): [number, number] {
  let lvl = 0;
  let u = 0;
  for (let k = 0; k < 3; k++) {
    if (t >= HOP_W[k][1]) lvl = k + 1;
    else if (t >= HOP_W[k][0]) {
      lvl = k;
      u = clamp01((t - HOP_W[k][0]) / (HOP_W[k][1] - HOP_W[k][0]));
    }
  }
  const y = rungY(lvl) - 12 + (rungY(Math.min(lvl + 1, 9)) - rungY(lvl)) * smooth(u);
  return [q2(270 - 14 * Math.sin(Math.PI * u)), q2(y)];
}

function StepPower({ labels: L, stepT }: { labels: PyOperatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const pose = climberPose(t);
  const vals = ["2", "4", "8", "16", "32", "64", "128", "256", "512", "1024"];
  const rows = [
    { y: 236, expr: "7 == 7", op: "==", ok: true, res: "True", at: 1.7 },
    { y: 306, expr: "7 < 3", op: "<", ok: false, res: "False", at: 2.25 },
    { y: 376, expr: "7 >= 7", op: ">=", ok: true, res: "True", at: 2.8 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* the doubling ladder — rails, then rungs, all stepT-driven */}
      <motion.rect x={140} y={160} width={380} height={312} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, ...EASE }} />
      <Lbl x={162} y={182} size={13.5} weight={700} anchor="start" fill={VIOLET}>2 ** 10 = 1024</Lbl>
      <g opacity={clamp01((t - 0.8) / 0.15)}>
        <Aura x={363} y={199} r={26} color={VIOLET} pulse={false} />
      </g>
      <motion.path d="M 216 198 L 216 430" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: clamp01(t * 5) }} transition={{ duration: 0 }} />
      <motion.path d="M 324 198 L 324 430" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: clamp01(t * 5) }} transition={{ duration: 0 }} />
      {vals.map((v, i) => {
        const y = rungY(i);
        const s = 0.2 + i * 0.055;
        return (
          <g key={v}>
            <motion.path d={`M 216 ${y} L 324 ${y}`} fill="none" stroke={i === 3 ? ACC : VIOLET} strokeWidth={i === 3 ? 3 : 2.4} strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: clamp01((t - s) / 0.1) }} transition={{ duration: 0 }} />
            <g opacity={clamp01((t - s) / 0.07)}>
              <Lbl x={348} y={y + 1} size={12.5} anchor="start" fill="var(--ink-2)">{v}</Lbl>
            </g>
          </g>
        );
      })}

      {/* the climber dot hops 3 rungs, then rests */}
      <g transform={`translate(${pose[0]} ${pose[1]})`}>
        <Aura x={0} y={0} r={20} color={ACC} pulse={false} />
        <circle cx={0} cy={0} r={10} fill={ACC} className="dw-glow-python" />
      </g>
      <Lbl x={310} y={456} size={12} fill="var(--ink-2)" opacity={clamp01((t - 0.68) / 0.15)}>{L.climbRest}</Lbl>

      {/* comparison gates open (True) / close (False) beside the ladder */}
      <motion.rect x={560} y={160} width={340} height={312} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }} />
      {rows.map((r) => (
        <CmpRow key={r.op} y={r.y} expr={r.expr} op={r.op} ok={r.ok} res={r.res} at={r.at} />
      ))}
      {/* D15 §8 (python3: 2 ** 10 == 1024, 7 >= 7 is True) */}
      <PyCodePanel x={8} y={160} w={126} lineNumbers={false} active={t < 0.5 ? 0 : 1}
        lines={[asg("x", ["2", "lit"], [" ** ", "op"], ["10", "lit"]), asg("ok", ["7", "lit"], [" >= ", "op"], ["7", "lit"])]} />
      <PyVarsTable x={8} y={240} w={126} title={L.varsTitle}
        rows={t < 0.5 ? [{ name: "x", value: "1024", fresh: true }] : [{ name: "x", value: "1024" }, { name: "ok", value: "True", fresh: true }]} />
    </motion.g>
  );
}

/* ---------- Step 4: logic — truth dots flow through the gates ---------- */

function StepLogic({ labels: L }: { labels: PyOperatorsLabels }) {
  const rows = [
    { y: 210, op: "and", gateColor: CYAN, ins: [{ label: "True", ok: true }, { label: "False", ok: false }], res: "False", ok: false, at: 0.4 },
    { y: 300, op: "or", gateColor: GREEN, ins: [{ label: "True", ok: true }, { label: "False", ok: false }], res: "True", ok: true, at: 1.25 },
    { y: 390, op: "not", gateColor: AMBER, ins: [{ label: "True", ok: true }], res: "False", ok: false, at: 2.1 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>
      <motion.rect x={60} y={150} width={680} height={296} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={EASE} />
      {rows.map((r) => (
        <LogicRow key={r.op} y={r.y} op={r.op} gateColor={r.gateColor} ins={r.ins} res={r.res} ok={r.ok} at={r.at} />
      ))}
      {/* D15 §8 (python3: True and False → False, True or False → True, not True → False) */}
      <PyCodePanel x={752} y={150} w={196} lineNumbers={false} active={3}
        lines={[
          [["p", VIOLET], [", ", INK2], ["q", VIOLET], [" = ", INK2], ["True", CYAN], [", ", INK2], ["False", CYAN]],
          asg("a", ["p", "var"], [" and ", "op"], ["q", "var"]),
          asg("o", ["p", "var"], [" or ", "op"], ["q", "var"]),
          asg("n", ["not ", "op"], ["p", "var"]),
        ]} />
      <PyVarsTable x={752} y={276} w={196} title={L.varsTitle} rowH={24}
        rows={[{ name: "p", value: "True" }, { name: "q", value: "False" }, { name: "a", value: "False" }, { name: "o", value: "True" }, { name: "n", value: "False", fresh: true }]} />
      <Lbl x={480} y={468} size={12.5} fill="var(--ink-2)">{L.truthyNote}</Lbl>
      <Lbl x={480} y={491} size={12} fill="var(--ink-3)">{'0 · "" · [] → False   ·   "hi" · 1 → True'}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: parentheses settle it — two evaluation trees ---------- */

function StepParens({ labels: L }: { labels: PyOperatorsLabels }) {
  const left = {
    x: 96, w: 376, stroke: "var(--hairline)", title: "2 + 3 * 4", cardAt: 0.05,
    nodes: [
      { x: 284, y: 236, label: "+", color: VIOLET, at: 0.3 },
      { x: 184, y: 306, label: "2", color: CYAN, at: 0.65 },
      { x: 384, y: 306, label: "*", color: AMBER, at: 0.85 },
      { x: 334, y: 376, label: "3", color: CYAN, at: 1.2 },
      { x: 434, y: 376, label: "4", color: CYAN, at: 1.35 },
    ],
    edges: [
      { x1: 284, y1: 252, x2: 184, y2: 290, at: 0.45 },
      { x1: 284, y1: 252, x2: 384, y2: 290, at: 0.65 },
      { x1: 384, y1: 322, x2: 334, y2: 360, at: 1.0 },
      { x1: 384, y1: 322, x2: 434, y2: 360, at: 1.15 },
    ],
    evals: [
      { x: 180, label: "3*4=12", color: VIOLET, at: 1.6 },
      { x: 300, label: "2+12=14", color: AMBER, at: 1.85 },
    ],
    result: { x: 415, label: "14", color: GREEN, at: 2.15 },
  };
  const right = {
    x: 484, w: 376, stroke: GREEN, title: "(2 + 3) * 4", cardAt: 0.35,
    nodes: [
      { x: 672, y: 236, label: "*", color: VIOLET, at: 1.3 },
      { x: 572, y: 306, label: "+", color: AMBER, at: 1.65 },
      { x: 772, y: 306, label: "4", color: CYAN, at: 1.85 },
      { x: 522, y: 376, label: "2", color: CYAN, at: 2.2 },
      { x: 622, y: 376, label: "3", color: CYAN, at: 2.35 },
    ],
    edges: [
      { x1: 672, y1: 252, x2: 572, y2: 290, at: 1.45 },
      { x1: 672, y1: 252, x2: 772, y2: 290, at: 1.65 },
      { x1: 572, y1: 322, x2: 522, y2: 360, at: 2.0 },
      { x1: 572, y1: 322, x2: 622, y2: 360, at: 2.15 },
    ],
    evals: [
      { x: 568, label: "2+3=5", color: AMBER, at: 2.7 },
      { x: 688, label: "5*4=20", color: VIOLET, at: 2.95 },
    ],
    result: { x: 800, label: "20", color: GREEN, at: 3.25 },
    bubble: { x: 572, y: 306, rx: 76, ry: 58, at: 2.45 },
  };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {/* D15 §8: the trees slide 80 u left to free the code column */}
      <g transform="translate(-80 0)">
        <TreeEval {...left} />
        <TreeEval {...right} />
      </g>
      {/* D15 §8 (python3: 2 + 3 * 4 == 14, (2 + 3) * 4 == 20) */}
      <PyCodePanel x={792} y={150} w={160} lineNumbers={false} active={1}
        lines={[asg("a", ["2", "lit"], [" + ", "op"], ["3", "lit"], [" * ", "op"], ["4", "lit"]), asg("b", ["(2", "lit"], [" + ", "op"], ["3)", "lit"], [" * ", "op"], ["4", "lit"])]} />
      <PyVarsTable x={792} y={230} w={160} title={L.varsTitle}
        rows={[{ name: "a", value: "14" }, { name: "b", value: "20", fresh: true }]} />
      <Lbl x={284} y={486} size={12.5} fill="var(--ink-2)">{L.precedence}</Lbl>
      <Stamp at={3.5} ox={390} oy={486} from={0.3}>
        <Check x={390} y={486} size={17} color={GREEN} />
      </Stamp>
      <Stamp at={3.55} ox={480} oy={486}>
        <Chip x={480} y={486} label={L.parenthesesWin} color={GREEN} fontSize={13} h={26} />
      </Stamp>
    </motion.g>
  );
}
