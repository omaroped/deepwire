"use client";

/* ============================================================
   Py-operators scene — MOBILE composition (D14-py phone lane).
   The worst py P1 (39 nodes under 12 px) → authored AT the phone
   width, de-densified: Scene 390×680 = title, ≤3-line hint lane
   (wrap 40), geometry y 110..430, note/readout card y 446..636;
   nothing under 16 u (≈14.7 px @390 / 13.5 px @360). Same truth,
   zero copied data (TEAM §12): desktop steps re-stacked, the SAME
   typed labels ride through (PyOperatorsLabels), code lines stay
   LTR islands under data-dw-code (Q3.5). One importer:
   py-operators-scene.tsx (useNarrowViewport(640)).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { Stamp, Dot, clamp01, q2, smooth } from "./py-operators-kit";
import type { PyOperatorsLabels } from "./py-operators-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

export function PyOperatorsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyOperatorsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepArith labels={L} /> : null}
      {step === 1 ? <StepFloor labels={L} /> : null}
      {step === 2 ? <StepPower labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepLogic labels={L} /> : null}
      {step === 4 ? <StepParens labels={L} /> : null}
    </Scene>
  );
}

const ARITH = [
  { y: 150, op: "+", res: "9", c: GREEN, at: 0.3 }, { y: 204, op: "-", res: "5", c: AMBER, at: 0.55 },
  { y: 258, op: "*", res: "14", c: VIOLET, at: 0.8 }, { y: 312, op: "/", res: "3.5", c: DANGER, at: 1.05 },
];

function StepArith({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {ARITH.map((t) => (
        <g key={t.op}>
          <motion.rect x={16} y={t.y - 26} width={358} height={52} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: t.at, ...EASE }} />
          <motion.g initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: [-24, -6, 0] }} transition={{ delay: t.at + 0.15, duration: 0.5, times: [0, 0.7, 1], ease: "linear", opacity: { delay: t.at + 0.15, duration: 0.2 } }}>
            <Lbl x={62} y={t.y + 1} size={17} weight={700} fill={CYAN}>7</Lbl>
          </motion.g>
          <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: [24, 6, 0] }} transition={{ delay: t.at + 0.15, duration: 0.5, times: [0, 0.7, 1], ease: "linear", opacity: { delay: t.at + 0.15, duration: 0.2 } }}>
            <Lbl x={146} y={t.y + 1} size={17} weight={700} fill={CYAN}>2</Lbl>
          </motion.g>
          <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.4, 1] }} transition={{ delay: t.at + 0.45, duration: 0.55, times: [0, 0.5, 1], ease: "linear" }} style={{ transformOrigin: `104px ${t.y}px` }}>
            <Lbl x={104} y={t.y + 1} size={18} weight={800} fill={t.c}>{t.op}</Lbl>
          </motion.g>
          <Stamp at={t.at + 0.8} ox={244} oy={t.y} from={0.6}>
            <Lbl x={186} y={t.y + 1} size={16} fill={INK3}>=</Lbl>
            <rect x={210} y={t.y - 19} width={68} height={38} rx={9} fill="var(--panel)" stroke={t.c} strokeWidth={1.8} /><Lbl x={244} y={t.y + 1} size={17} weight={800} fill={t.c}>{t.res}</Lbl>
          </Stamp>
        </g>
      ))}
      <Stamp at={2.05} ox={330} oy={312} from={0.6}><Chip x={330} y={312} label="float" color={DANGER} fontSize={16} h={28} /></Stamp>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.resultSlot}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={CYAN}>7</tspan><tspan fill={INK2}> + </tspan><tspan fill={GREEN}>9</tspan><tspan fill={INK3}>   ·   </tspan><tspan fill={CYAN}>7</tspan><tspan fill={INK2}> - </tspan><tspan fill={AMBER}>5</tspan>
          </Lbl>
          <Lbl x={195} y={544} size={16} fill="var(--stage-ink)">
            <tspan fill={CYAN}>7</tspan><tspan fill={INK2}> * </tspan><tspan fill={VIOLET}>14</tspan><tspan fill={INK3}>   ·   </tspan><tspan fill={CYAN}>7</tspan><tspan fill={INK2}> / </tspan><tspan fill={DANGER}>3.5</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

const DROP_D = 3.6;
const dropTimes = (s: number): number[] => {
  const t0 = s / DROP_D, t1 = (s + 0.5) / DROP_D;
  return [0, t0, t0 + (t1 - t0) * 0.6, t1, t1 + 0.1 / DROP_D, t1 + 0.18 / DROP_D, 1];
};
const PLATES = [62, 162, 262];
const dropY = (py: number) => [137, 137, 220, py, py, py - 7, py];

function StepFloor({ labels: L }: { labels: PyOperatorsLabels }) {
  const dots = [0, 1, 2, 3, 4, 5].map((i) => {
    const p = Math.floor(i / 2), s2 = i % 2;
    return { qx: 48 + i * 42, px: PLATES[p] + (s2 === 0 ? -16 : 16), py: 308, s: 0.55 + p * 0.55 + s2 * 0.14 };
  });
  const last = { qx: 300, px: 343, py: 308, s: 2.45 };
  const dropX = (d: { qx: number; px: number }) => [d.qx, d.qx, (d.qx + d.px) / 2, d.px, d.px, d.px, d.px];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <rect x={16} y={118} width={358} height={38} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <Lbl x={352} y={141} size={16} anchor="end" fill={INK2}>7</Lbl>
      {PLATES.map((cx, p) => (
        <g key={cx}>
          <ellipse cx={cx} cy={308} rx={44} ry={15} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
          <motion.ellipse cx={cx} cy={308} rx={44} ry={15} fill={GREEN} stroke={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.22, 0.05] }} transition={{ duration: 0.55, delay: 1.19 + p * 0.55, times: [0, 0.15, 0.5, 1] }} />
        </g>
      ))}
      <rect x={312} y={284} width={62} height={48} rx={10} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 5" />
      {dots.map((d, i) => (
        <motion.g key={i} initial={{ x: d.qx, y: 137 }} animate={{ x: dropX(d), y: dropY(d.py) }} transition={{ duration: DROP_D, times: dropTimes(d.s), ease: "linear" }}>
          <Dot x={0} y={0} r={10} color={GREEN} />
        </motion.g>
      ))}
      <motion.g initial={{ x: last.qx, y: 137 }} animate={{ x: dropX(last), y: dropY(last.py) }} transition={{ duration: DROP_D, times: dropTimes(last.s), ease: "linear" }}>
        <Dot x={0} y={0} r={10} color={AMBER} glow />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.35, 0.85] }} transition={{ delay: 3.0, duration: 1.2, times: [0, 0.3, 0.7, 1] }}>
        <circle cx={343} cy={308} r={16} fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 4" />
        <circle cx={343} cy={308} r={24} fill="none" stroke={AMBER} strokeWidth={1.1} strokeDasharray="4 4" opacity={0.6} />
      </motion.g>
      <Lbl x={162} y={350} size={16} fill={GREEN}>{`${L.groupsOf} · 3`}</Lbl>
      <Lbl x={374} y={350} size={16} anchor="end" fill={AMBER}>{`${L.remainderLeft} · 1`}</Lbl>
      <Stamp at={3.2} ox={112} oy={398} from={0.6}><Chip x={112} y={398} label="7 // 2 = 3" color={GREEN} fontSize={16} h={30} /></Stamp>
      <Stamp at={3.35} ox={278} oy={398} from={0.6}><Chip x={278} y={398} label="7 % 2 = 1" color={AMBER} fontSize={16} h={30} /></Stamp>
      <MCard>
        <g data-dw-code="true">
          <Lbl x={195} y={478} size={16} fill="var(--stage-ink)">
            <tspan fill={GREEN}>7 // 2 = 3</tspan><tspan fill={INK3}>   ·   </tspan><tspan fill={AMBER}>7 % 2 = 1</tspan>
          </Lbl>
        </g>
        {wrapLines(L.floorHint).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={512 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}

const rungY = (i: number) => q2(332 - i * (160 / 6));
const HOP_W: Array<[number, number]> = [[0.3, 0.38], [0.42, 0.5], [0.54, 0.62]];
const RUNGS = ["2", "4", "8", "16", "64", "256", "1024"]; /* 7 of 10 — 16 u pitch */

function climberPose(t: number): [number, number] {
  let lvl = 0, u = 0;
  for (let k = 0; k < 3; k++) {
    if (t >= HOP_W[k][1]) lvl = k + 1;
    else if (t >= HOP_W[k][0]) { lvl = k; u = clamp01((t - HOP_W[k][0]) / (HOP_W[k][1] - HOP_W[k][0])); }
  }
  const y = rungY(lvl) - 12 + (rungY(Math.min(lvl + 1, 6)) - rungY(lvl)) * smooth(u);
  return [q2(102 - 12 * Math.sin(Math.PI * u)), q2(y)];
}

function StepPower({ labels: L, stepT }: { labels: PyOperatorsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const pose = climberPose(t);
  const gates = [
    { y: 368, expr: "7 == 7", op: "==", ok: true, res: "True", at: 1.7 }, { y: 406, expr: "7 < 3", op: "<", ok: false, res: "False", at: 2.25 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      <MCode>
        <g opacity={clamp01((t - 0.8) / 0.15)}><Aura x={250} y={146} r={18} color={VIOLET} pulse={false} /></g>
        <Lbl x={195} y={146} size={16} weight={700} fill={VIOLET}>2 ** 10 = 1024</Lbl>
      </MCode>
      <motion.path d="M 56 172 L 56 332" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: clamp01(t * 5) }} transition={{ duration: 0 }} />
      <motion.path d="M 148 172 L 148 332" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: clamp01(t * 5) }} transition={{ duration: 0 }} />
      {RUNGS.map((v, i) => {
        const y = rungY(i), s = 0.2 + i * 0.075;
        return (
          <g key={v}>
            <motion.path d={`M 56 ${y} L 148 ${y}`} fill="none" stroke={i === 3 ? ACC : VIOLET} strokeWidth={i === 3 ? 3 : 2.4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: clamp01((t - s) / 0.1) }} transition={{ duration: 0 }} />
            <Lbl x={160} y={y + 1} size={16} anchor="start" fill={INK2} opacity={clamp01((t - s) / 0.07)}>{v}</Lbl>
          </g>
        );
      })}
      <g transform={`translate(${pose[0]} ${pose[1]})`}>
        <Aura x={0} y={0} r={18} color={ACC} pulse={false} />
        <circle cx={0} cy={0} r={10} fill={ACC} className="dw-glow-python" />
      </g>
      {gates.map((r) => (
        <g key={r.op}>
          <Lbl x={124} y={r.y + 1} size={16} weight={700} anchor="end" fill="var(--stage-ink)">{r.expr}</Lbl>
          <Stamp at={r.at} ox={154} oy={r.y} from={0.6}><Chip x={154} y={r.y} label={r.op} color={VIOLET} fontSize={16} h={28} /></Stamp>
          <motion.path d={`M 180 ${r.y} L 204 ${r.y}`} fill="none" stroke={INK3} strokeWidth={1.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: r.at + 0.35, duration: 0.35, ease: "linear" }} />
          <Stamp at={r.at + 0.7} ox={244} oy={r.y}><Chip x={244} y={r.y} label={r.res} color={r.ok ? GREEN : DANGER} fontSize={16} h={28} /></Stamp>
          <Stamp at={r.at + 0.95} ox={302} oy={r.y} from={0.3}>{r.ok ? <Check x={302} y={r.y} size={17} color={GREEN} /> : <Cross x={302} y={r.y} size={17} color={DANGER} />}</Stamp>
        </g>
      ))}
      <MCard>
        <g data-dw-code="true">
          <Lbl x={195} y={478} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>7 == 7 → </tspan><tspan fill={GREEN}>True</tspan><tspan fill={INK3}>   ·   </tspan><tspan fill={INK2}>{"7 < 3 → "}</tspan><tspan fill={DANGER}>False</tspan>
          </Lbl>
          <Lbl x={195} y={508} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>{"7 >= 7 → "}</tspan><tspan fill={GREEN}>True</tspan>
          </Lbl>
        </g>
        {wrapLines(L.climbRest).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={542 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}

function StepLogic({ labels: L }: { labels: PyOperatorsLabels }) {
  const rows = [
    { y: 170, op: "and", gateColor: CYAN, ins: [{ label: "True", ok: true }, { label: "False", ok: false }], res: "False", ok: false, at: 0.4 },
    { y: 260, op: "or", gateColor: GREEN, ins: [{ label: "True", ok: true }, { label: "False", ok: false }], res: "True", ok: true, at: 1.25 },
    { y: 350, op: "not", gateColor: AMBER, ins: [{ label: "True", ok: true }], res: "False", ok: false, at: 2.1 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {rows.map((r) => {
        const resC = r.ok ? GREEN : DANGER;
        const dotYs = r.ins.length === 2 ? [r.y - 17, r.y + 17] : [r.y];
        return (
          <g key={r.op}>
            {dotYs.map((dy, i) => <line key={`w${i}`} x1={80} y1={dy} x2={104} y2={dy} stroke={INK3} strokeWidth={1.4} />)}
            <line x1={192} y1={r.y} x2={224} y2={r.y} stroke={INK3} strokeWidth={1.4} />
            <rect x={108} y={r.y - 26} width={84} height={52} rx={12} fill="var(--panel)" stroke={r.gateColor} strokeWidth={2} />
            <motion.rect x={108} y={r.y - 26} width={84} height={52} rx={12} fill={resC} initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.22, 0.1] }} transition={{ delay: r.at + 0.72, duration: 0.5, times: [0, 0.25, 0.6, 1] }} />
            <Lbl x={150} y={r.y + 1} size={16} weight={800} fill={r.gateColor}>{r.op}</Lbl>
            {r.ins.map((v, i) => <Stamp key={v.label + i} at={r.at + i * 0.12} ox={46} oy={dotYs[i]} from={0.5}><Chip x={46} y={dotYs[i]} label={v.label} color={v.ok ? GREEN : DANGER} fontSize={16} h={26} /></Stamp>)}
            <motion.g initial={{ opacity: 0, x: 196 }} animate={{ opacity: [0, 1, 1, 0], x: [196, 196, 218, 218] }} transition={{ delay: r.at + 0.95, duration: 0.55, times: [0, 0.12, 0.88, 1], ease: "linear" }}>
              <Dot x={0} y={r.y} r={9} color={resC} glow />
            </motion.g>
            <Stamp at={r.at + 1.45} ox={262} oy={r.y}><Chip x={262} y={r.y} label={r.res} color={resC} fontSize={16} h={28} /></Stamp>
          </g>
        );
      })}
      <MCard>
        {wrapLines(L.truthyNote).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={478 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
        ))}
        <g data-dw-code="true">
          <Lbl x={195} y={540} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>{'0 · "" · [] → '}</tspan><tspan fill={DANGER}>False</tspan>
          </Lbl>
          <Lbl x={195} y={572} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>{'"hi" · 1 → '}</tspan><tspan fill={GREEN}>True</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

type PTNode = { x: number; y: number; label: string; color: string; at: number };
type PTEdge = { x1: number; y1: number; x2: number; y2: number; at: number };

function PT({ x0, stroke, title, cardAt, nodes, edges, evals, result, bubble }: {
  x0: number; stroke: string; title: string; cardAt: number;
  nodes: PTNode[]; edges: PTEdge[];
  evals: Array<{ label: string; color: string; at: number }>;
  result: { label: string; color: string; at: number };
  bubble?: { x: number; y: number; rx: number; ry: number; at: number };
}) {
  const cx = x0 + 92;
  return (
    <g>
      <motion.rect x={x0} y={126} width={184} height={304} rx={14} fill="var(--card)" stroke={stroke} strokeWidth={stroke === GREEN ? 2 : 1.6} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: cardAt, ...EASE }} />
      <g data-dw-code="true">
        <Lbl x={cx} y={152} size={16} weight={700} fill="var(--stage-ink)">{title}</Lbl>
      </g>
      {edges.map((e, i) => (
        <motion.path key={`e${i}`} d={`M ${e.x1} ${e.y1} L ${e.x2} ${e.y2}`} fill="none" stroke={INK3} strokeWidth={1.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: e.at, duration: 0.35, ease: "linear" }} />
      ))}
      {bubble ? (
        <motion.ellipse cx={bubble.x} cy={bubble.y} rx={bubble.rx} ry={bubble.ry} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 5" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ delay: bubble.at, duration: 0.5, ease: "linear" }} />
      ) : null}
      {nodes.map((n) => (
        <Stamp key={`${n.label}-${n.x}`} at={n.at} ox={n.x} oy={n.y} from={0.6}><Chip x={n.x} y={n.y} label={n.label} color={n.color} fontSize={16} h={28} /></Stamp>
      ))}
      <g data-dw-code="true">
        {evals.map((v, i) => (
          <Stamp key={`v${i}`} at={v.at} ox={cx} oy={344 + i * 32} from={0.6}><Chip x={cx} y={344 + i * 32} label={v.label} color={v.color} fontSize={16} h={26} /></Stamp>
        ))}
        <Stamp at={result.at} ox={cx} oy={412}>
          <Aura x={cx} y={412} r={26} color={result.color} pulse={false} />
          <Chip x={cx} y={412} label={result.label} color={result.color} fontSize={16} h={30} glow />
        </Stamp>
      </g>
    </g>
  );
}

const TREE_L = {
  x0: 8, stroke: "var(--hairline)", title: "2 + 3 * 4", cardAt: 0.05,
  nodes: [
    { x: 100, y: 196, label: "+", color: VIOLET, at: 0.3 }, { x: 55, y: 254, label: "2", color: CYAN, at: 0.65 },
    { x: 145, y: 254, label: "*", color: AMBER, at: 0.85 }, { x: 117, y: 312, label: "3", color: CYAN, at: 1.2 },
    { x: 167, y: 312, label: "4", color: CYAN, at: 1.35 },
  ] as PTNode[],
  edges: [
    { x1: 100, y1: 210, x2: 55, y2: 240, at: 0.45 }, { x1: 100, y1: 210, x2: 145, y2: 240, at: 0.65 },
    { x1: 145, y1: 268, x2: 117, y2: 298, at: 1.0 }, { x1: 145, y1: 268, x2: 167, y2: 298, at: 1.15 },
  ] as PTEdge[],
  evals: [
    { label: "3*4=12", color: VIOLET, at: 1.6 }, { label: "2+12=14", color: AMBER, at: 1.85 },
  ],
  result: { label: "14", color: GREEN, at: 2.15 },
};
const TREE_R = {
  x0: 198, stroke: GREEN, title: "(2 + 3) * 4", cardAt: 0.35,
  nodes: [
    { x: 290, y: 196, label: "*", color: VIOLET, at: 1.3 }, { x: 248, y: 254, label: "+", color: AMBER, at: 1.65 },
    { x: 338, y: 254, label: "4", color: CYAN, at: 1.85 }, { x: 223, y: 312, label: "2", color: CYAN, at: 2.2 },
    { x: 273, y: 312, label: "3", color: CYAN, at: 2.35 },
  ] as PTNode[],
  edges: [
    { x1: 290, y1: 210, x2: 248, y2: 240, at: 1.45 }, { x1: 290, y1: 210, x2: 338, y2: 240, at: 1.65 },
    { x1: 248, y1: 268, x2: 223, y2: 298, at: 2.0 }, { x1: 248, y1: 268, x2: 273, y2: 298, at: 2.15 },
  ] as PTEdge[],
  evals: [
    { label: "2+3=5", color: AMBER, at: 2.7 }, { label: "5*4=20", color: VIOLET, at: 2.95 },
  ],
  result: { label: "20", color: GREEN, at: 3.25 },
  bubble: { x: 248, y: 254, rx: 48, ry: 28, at: 2.45 },
};

function StepParens({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <PT {...TREE_L} />
      <PT {...TREE_R} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.precedence}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>2 + 3 * 4 = </tspan><tspan fill={GREEN} fontWeight={700}>14</tspan>
          </Lbl>
          <Lbl x={195} y={544} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>(2 + 3) * 4 = </tspan><tspan fill={GREEN} fontWeight={700}>20</tspan>
          </Lbl>
        </g>
        <Stamp at={3.55} ox={195} oy={582}><Chip x={195} y={582} label={L.parenthesesWin} color={GREEN} fontSize={16} h={30} /></Stamp>
      </MCard>
    </motion.g>
  );
}
