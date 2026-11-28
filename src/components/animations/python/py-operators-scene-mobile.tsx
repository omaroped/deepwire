"use client";

/* ============================================================
   Py-operators scene — MOBILE composition (D14-py phone lane).
   The worst py P1 (39 nodes under 12 px) → authored AT the phone
   width, de-densified: Scene 390×680 = title, ≤3-line hint lane
   (wrap 40), geometry below; nothing under 16 u (≈14.7 px @390 /
   13.5 px @360). Same truth, zero copied data (TEAM §12): desktop
   steps re-stacked, the SAME typed labels ride through
   (PyOperatorsLabels), code lines stay LTR islands under
   data-dw-code (Q3.5). One importer: py-operators-scene.tsx
   (useNarrowViewport(640)).
   D15-line (FINISH-LINE 20): every step RUNS its line inside the
   at-rest stage window (the measured ~270 u crop at 390) — the
   shared PyCodePanel (bar on the running statement) sits top-left,
   the bindings ride the SHARED PyVarsTable beside it (size 16,
   titleSize 16), and the concept geometry compresses underneath;
   the fake MCode readout bands retire. Shared primitives + step 5
   live in py-operators-scene-mobile-parts.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { Stamp, Dot, clamp01, q2, smooth } from "./py-operators-kit";
import { PyOperatorsArithFit, PyOperatorsPowerFit } from "./py-operators-scene-mobile-steps";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the running line + bar + the bindings table, same machinery as desktop */
import { Hint, HintC, MCard, wrapLines, asg, StepParens } from "./py-operators-scene-mobile-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

export function PyOperatorsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyOperatorsLabels;
}) {
  /* FL65-w8b: the census-red steps s1 + s3 ride the compact
     390x230 bounded-fit redraws (the FL27/w7c pattern) — the
     680 canvas keeps the uncensus'd s2/s4/s5 until their own order. */
  if (step === 0) return <PyOperatorsArithFit labels={L} />;
  if (step === 2) return <PyOperatorsPowerFit labels={L} stepT={stepT} />;
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 1 ? <StepFloor labels={L} /> : null}
      {step === 3 ? <StepLogic labels={L} /> : null}
      {step === 4 ? <StepParens labels={L} /> : null}
    </Scene>
  );
}

const ARITH = [
  { y: 166, op: "+", res: "9", c: GREEN, at: 0.3 }, { y: 210, op: "-", res: "5", c: AMBER, at: 0.55 },
  { y: 254, op: "*", res: "14", c: VIOLET, at: 0.8 }, { y: 298, op: "/", res: "3.5", c: DANGER, at: 1.05 },
];

const DROP_D = 3.6;
const dropTimes = (s: number): number[] => {
  const t0 = s / DROP_D, t1 = (s + 0.5) / DROP_D;
  return [0, t0, t0 + (t1 - t0) * 0.6, t1, t1 + 0.1 / DROP_D, t1 + 0.18 / DROP_D, 1];
};
const PLATES = [62, 162, 262];
const dropY = (py: number) => [194, 194, 226, py, py, py - 7, py];

function StepFloor({ labels: L }: { labels: PyOperatorsLabels }) {
  const dots = [0, 1, 2, 3, 4, 5].map((i) => {
    const p = Math.floor(i / 2), s2 = i % 2;
    return { qx: 48 + i * 30, px: PLATES[p] + (s2 === 0 ? -16 : 16), py: 258, s: 0.55 + p * 0.55 + s2 * 0.14 };
  });
  const last = { qx: 210, px: 343, py: 258, s: 2.45 };
  const dropX = (d: { qx: number; px: number }) => [d.qx, d.qx, (d.qx + d.px) / 2, d.px, d.px, d.px, d.px];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={1}
        lines={[asg("q", ["7", "lit"], [" // ", "op"], ["2", "lit"]), asg("m", ["7", "lit"], [" % ", "op"], ["2", "lit"])]} />
      <PyVarsTable x={246} y={110} w={128} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "q", value: "3" }, { name: "m", value: "1", fresh: true }]} />
      <rect x={16} y={178} width={218} height={32} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <Lbl x={226} y={199} size={16} anchor="end" fill={INK2}>7</Lbl>
      {PLATES.map((cx, p) => (
        <g key={cx}>
          <ellipse cx={cx} cy={258} rx={44} ry={15} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
          <motion.ellipse cx={cx} cy={258} rx={44} ry={15} fill={GREEN} stroke={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.22, 0.05] }} transition={{ duration: 0.55, delay: 1.19 + p * 0.55, times: [0, 0.15, 0.5, 1] }} />
        </g>
      ))}
      <rect x={312} y={234} width={62} height={48} rx={10} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 5" />
      {dots.map((d, i) => (
        <motion.g key={i} initial={{ x: d.qx, y: 194 }} animate={{ x: dropX(d), y: dropY(d.py) }} transition={{ duration: DROP_D, times: dropTimes(d.s), ease: "linear" }}>
          <Dot x={0} y={0} r={9} color={GREEN} />
        </motion.g>
      ))}
      <motion.g initial={{ x: last.qx, y: 194 }} animate={{ x: dropX(last), y: dropY(last.py) }} transition={{ duration: DROP_D, times: dropTimes(last.s), ease: "linear" }}>
        <Dot x={0} y={0} r={9} color={AMBER} glow />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35, 0.85] }} transition={{ delay: 3.0, duration: 1.2, times: [0, 0.3, 0.7, 1] }}>
        <circle cx={343} cy={258} r={14} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 4" />
        <circle cx={343} cy={258} r={21} fill="none" stroke={AMBER} strokeWidth={1.1} strokeDasharray="4 4" opacity={0.6} />
      </motion.g>
      <Lbl x={110} y={296} size={16} fill={GREEN}>{`${L.groupsOf} · 3`}</Lbl>
      <Lbl x={330} y={296} size={16} anchor="end" fill={AMBER}>{`${L.remainderLeft} · 1`}</Lbl>
      <MCard>
        <Stamp at={3.2} ox={112} oy={500} from={0.6}><Chip x={112} y={500} label="7 // 2 = 3" color={GREEN} fontSize={16} h={30} /></Stamp>
        <Stamp at={3.35} ox={278} oy={500} from={0.6}><Chip x={278} y={500} label="7 % 2 = 1" color={AMBER} fontSize={16} h={30} /></Stamp>
        {wrapLines(L.floorHint).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={544 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3 (compact 390x230): the value rows ---------- */

const HOP_W: Array<[number, number]> = [[0.3, 0.38], [0.42, 0.5], [0.54, 0.62]];
const RUNGS = ["2", "4", "8", "16", "64", "256", "1024"]; /* 7 of 10 */
const padX = (i: number) => 42 + i * 51;

function climberPose(t: number): [number, number] {
  let lvl = 0, u = 0;
  for (let k = 0; k < 3; k++) {
    if (t >= HOP_W[k][1]) lvl = k + 1;
    else if (t >= HOP_W[k][0]) { lvl = k; u = clamp01((t - HOP_W[k][0]) / (HOP_W[k][1] - HOP_W[k][0])); }
  }
  return [q2(padX(lvl) + (padX(lvl + 1) - padX(lvl)) * smooth(u)), q2(147 - 7 * Math.sin(Math.PI * u))];
}

function StepLogic({ labels: L }: { labels: PyOperatorsLabels }) {
  const rows = [
    { y: 240, op: "and", gateColor: CYAN, ins: [{ label: "True", ok: true }, { label: "False", ok: false }], res: "False", ok: false, at: 0.4 },
    { y: 272, op: "or", gateColor: GREEN, ins: [{ label: "True", ok: true }, { label: "False", ok: false }], res: "True", ok: true, at: 1.25 },
    { y: 304, op: "not", gateColor: AMBER, ins: [{ label: "True", ok: true }], res: "False", ok: false, at: 2.1 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={3}
        lines={[
          [["p", VIOLET], [", ", INK2], ["q", VIOLET], [" = ", INK2], ["True", CYAN], [", ", INK2], ["False", CYAN]],
          asg("a", ["p", "var"], [" and ", "op"], ["q", "var"]),
          asg("o", ["p", "var"], [" or ", "op"], ["q", "var"]),
          asg("n", ["not ", "op"], ["p", "var"]),
        ]} />
      <PyVarsTable x={246} y={110} w={128} size={16} titleSize={16} title={L.varsTitle} rowH={22}
        rows={[{ name: "p", value: "True" }, { name: "q", value: "False" }, { name: "a", value: "False" }, { name: "o", value: "True" }, { name: "n", value: "False", fresh: true }]} />
      {rows.map((r) => {
        const resC = r.ok ? GREEN : DANGER;
        const insXs = r.ins.length === 2 ? [30, 88] : [59];
        return (
          <g key={r.op}>
            {r.ins.map((v, i) => <Stamp key={v.label + i} at={r.at + i * 0.12} ox={insXs[i]} oy={r.y} from={0.5}><Chip x={insXs[i]} y={r.y} label={v.label} color={v.ok ? GREEN : DANGER} fontSize={16} h={26} /></Stamp>)}
            <Stamp at={r.at + 0.4} ox={148} oy={r.y} from={0.5}><Chip x={148} y={r.y} label={r.op} color={r.gateColor} fontSize={16} h={26} /></Stamp>
            <line x1={172} y1={r.y} x2={192} y2={r.y} stroke={INK3} strokeWidth={1.4} />
            <motion.g initial={{ opacity: 0, x: 176 }} animate={{ opacity: [0, 1, 1, 0], x: [176, 176, 194, 194] }} transition={{ delay: r.at + 0.6, duration: 0.5, times: [0, 0.12, 0.88, 1], ease: "linear" }}>
              <Dot x={0} y={r.y} r={8} color={resC} glow />
            </motion.g>
            <Stamp at={r.at + 0.85} ox={214} oy={r.y}><Chip x={214} y={r.y} label={r.res} color={resC} fontSize={16} h={26} /></Stamp>
          </g>
        );
      })}
      <MCard>
        {wrapLines(L.truthyNote).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={478 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}
