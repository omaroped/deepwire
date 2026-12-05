"use client";
/* py-functions MOBILE scene — PARTS module: the five COMPACT steps.
   Phone fit (the py-dicts FL52 bounded-fit pattern): the 390x680
   canvas rendered ~620 css tall inside the 240 px phone stage frame,
   so the greet machine below the code was cut off. Every step is
   re-authored on the 390x230 canvas (rendered ~200 px at 390, ~183 at 360 — the
   whole svg inside the frame): hint <= 2 lines at y 19/36, geometry in
   y 50..182 above the DWG plate (top 186), every Lbl/fontSize >= 16 u.
   Same truth, zero copied data (TEAM §12): the SAME typed labels
   (PyFunctionsLabels) + the verbatim Arabic code constants
   (py-functions-scene-texts); code rows stay LTR islands (Q3.5).

   D15-line: every step RUNS its line in the shared PyCodePanel; the
   variables ride g[data-dw-vars] (the compact one-row VarsRow on s2/s3,
   the shared PyVarsTable on s4, which grows count -> cups -> total);
   s1/s5 have no variable state — no table renders (census n/a rule).

   Disclosed retires (the narration below the stage carries each one
   verbatim, the py-dicts precedent): s1 idleCaption card (the idle dust
   shimmer + defBadge beside the machine carry it); s2 frameOpens card +
   the argument->param line (the frame box carries «الإطار المحلي» +
   name = "سارة"); s3 returnEnds card title (the dimmed line + linesAfter
   carry it); s4 gapEmpty/defaultValue/diesWithFrame card (the amber gap
   glow, the flying cups = 3 chip and the ghosted total carry them);
   s5 docstring chip + helpReads + docFace card (the help(greet) card
   carries it); s3 the ribbon IS the result row (it shows the repr).
   One importer: py-functions-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFunctionsLabels } from "./py-functions-labels";
import { PY_FUNCTIONS_SCENE_X1, PY_FUNCTIONS_SCENE_T2, PY_FUNCTIONS_SCENE_X4, PY_FUNCTIONS_SCENE_X5, PY_FUNCTIONS_SCENE_X6, PY_FUNCTIONS_SCENE_X7 } from "./py-functions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, Fade, Pop, Gear, funnelD, routeAt, arrowHead, clamp01 } from "./py-functions-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* trimmed views of the verbatim Arabic code constants (rendering hygiene) */
const RESULT = PY_FUNCTIONS_SCENE_X5.trim();
const DOC = PY_FUNCTIONS_SCENE_X6.trim();
const PRINT_LN = PY_FUNCTIONS_SCENE_X4.trim();
/* Python's repr quotes a str with single quotes (the oracle's s3 value) */
const RESULT_REPR = `'${RESULT.slice(1, -1)}'`;

/* greedy wrap at 42 chars — every hint fits 2 lines (none is cut) */
const wrapLines = (s: string, max = 42): string[] => {
  if (s.length <= max) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > max && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text);
  const ys = lines.length >= 2 ? [19, 36] : [26];
  return (
    <>
      {lines.slice(0, 2).map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the one-binding §8 row (data-dw-vars; green fresh bar) — name and
   value ride SEPARATE text nodes, the value an LTR island */
/* the one-binding §8 row (data-dw-vars) — name and value ride SEPARATE
   text nodes, the value an LTR island; x positions are props so a row
   can sit in a column */
function VarsRow({ y, name, value, valueNode, nameX = 52, valueX = 300, bar = true }: {
  y: number; name: string; value: string; valueNode: React.ReactNode; nameX?: number; valueX?: number; bar?: boolean;
}) {
  return (
    <g data-dw-vars="true">
      {bar ? <rect x={nameX - 16} y={y - 11} width={4} height={22} rx={2} fill={GREEN} /> : null}
      <g data-dw-code="true">
        <Lbl x={nameX} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{name}</Lbl>
      </g>
      <text x={valueX} y={y} className="svg-lbl" fontSize={16} textAnchor="end" dominantBaseline="middle" fill={GREEN}
        style={{ whiteSpace: "pre", direction: "ltr", unicodeBidi: "isolate" }} data-dw-code="true" aria-label={value}>
        {valueNode}
      </text>
    </g>
  );
}

function MPlate({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 70} y={y - 15} width={140} height={30} rx={9} fill={ACC} />
      <Lbl x={x} y={y + 1} size={16} weight={800} fill="var(--card)">{label}</Lbl>
    </g>
  );
}

/* the compact machine: chassis + funnel + slot + gear + plate */
function MMachine({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <path d={funnelD(x, y, w)} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      <rect x={x + w / 2 - 4} y={y - 14} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
      <Gear x={x - 40} y={y + 6} />
      <MPlate x={x} y={y - h / 2} label={label} />
    </g>
  );
}

/* one centered code row (16 u), centered inside its OWN rect; Python source,
   so it carries the Q3.5 data-dw-code contract (forced ltr, Arabic literals isolated) */
function CodeTspanRow({ x = 195, y, parts }: { x?: number; y: number; parts: React.ReactNode }) {
  return (
    <text className="svg-lbl" fontSize={16} textAnchor="middle" x={x} y={y} dominantBaseline="middle" fill="var(--stage-ink)" style={{ direction: "ltr", unicodeBidi: "isolate" }} data-dw-code="true">
      {parts}
    </text>
  );
}


/* ---------- s1: def builds the machine (idle) ---------- */

export function StepDef({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <PyCodePanel x={16} y={50} w={358} lineNumbers={false} size={16} active={0}
        lines={[[["def ", AMBER], ["greet", CYAN], ["(", INK2], ["name", VIOLET], ["):", INK2]]]} />
      {/* the chassis draws itself, piece by piece (pathLength) */}
      <motion.rect x={66} y={102} width={120} height={66} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.85, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 1.35, duration: 0.35 } }} />
      <motion.path d={funnelD(126, 135, 120)} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.55, duration: 0.45, ease: "linear" }, fillOpacity: { delay: 1.8, duration: 0.3 } }} />
      <motion.rect x={182} y={121} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.8, duration: 0.35, ease: "linear" }, fillOpacity: { delay: 2.0, duration: 0.25 } }} />
      <Fade delay={2.05}><Gear x={92} y={144} /></Fade>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.3, ...EASE }} style={{ transformOrigin: "126px 102px" }}>
        <MPlate x={126} y={102} label={L.machineName} />
      </motion.g>
      {/* the parameter slot inside the chassis */}
      <Pop x={148} y={146} delay={2.6}>
        <Chip x={148} y={146} label={L.param} color={VIOLET} fontSize={16} h={24} />
      </Pop>
      {/* IDLE — only a dust shimmer crosses the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.9, 0], x: [110, 128, 146, 170], y: [162, 160, 163, 161] }}
        transition={{ delay: 2.9, duration: 1.5, times: [0, 0.35, 0.7, 1], ease: "linear" }}>
        <circle r={2} fill={INK3} />
      </motion.g>
      <Fade delay={2.7}>
        <Lbl x={288} y={135} size={16} weight={700} fill={ACC}>{L.defBadge}</Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- s2: the call passes the argument into a fresh frame ---------- */

export function StepCall({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <PyCodePanel x={16} y={50} w={358} lineNumbers={false} size={16} active={0}
        lines={[
          <text key="call-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={CYAN}>greet</tspan><tspan fill={INK2}>(</tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan><tspan fill={INK2}>)</tspan>
          </text>,
        ]} />
      <Fade delay={0.4} y={8}>
        <MMachine x={160} y={134} w={120} h={60} label={L.machineName} />
      </Fade>
      {/* the argument chip rides from the code row into the funnel */}
      <motion.g initial={{ opacity: 0, x: 110, y: 66 }}
        animate={{ opacity: [0, 1, 1, 0], x: [110, 80, 60, 70], y: [66, 96, 120, 134] }}
        transition={{ delay: 0.75, duration: 1.15, times: [0, 0.4, 0.75, 1], ease: "linear", opacity: { delay: 0.75, duration: 1.15, times: [0, 0.06, 0.9, 1] } }}>
        <Chip x={0} y={0} label={PY_FUNCTIONS_SCENE_T2} color={GREEN} fontSize={16} h={24} lift />
      </motion.g>
      <Pop x={56} y={134} delay={1.72}>{arrowHead(64, 134, 0, GREEN)}</Pop>
      {/* the machine flashes as the call lands */}
      <motion.rect x={100} y={104} width={120} height={60} rx={12} fill={ACC}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.4, 1] }} />
      {/* a fresh stack frame pops open beside the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={305} y={126} r={34} color={VIOLET} pulse={false} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, ...EASE }} style={{ transformOrigin: "305px 126px" }}>
        <rect x={236} y={94} width={138} height={64} rx={10} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={305} y={112} size={16} fill={VIOLET}>{L.frame}</Lbl>
        <CodeTspanRow x={305} y={140} parts={<>
          <tspan fill={VIOLET}>name</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan>
        </>} />
      </motion.g>
      {/* D15 §8: the binding the call just made */}
      <VarsRow y={172} name="name" value={PY_FUNCTIONS_SCENE_X1} valueNode={<CodeTspan text={PY_FUNCTIONS_SCENE_X1} />} valueX={366} />
    </motion.g>
  );
}

/* ---------- s3: return ends execution (stepT drives the ribbon) ---------- */

const RIBBON_ROUTE: Array<[number, number]> = [[180, 146], [220, 136], [270, 140], [309, 143]];

export function StepReturn({ labels: L, stepT }: { labels: PyFunctionsLabels; stepT: number }) {
  const s = clamp01(stepT);
  const u = clamp01((s - 0.08) / 0.26);
  const pos = routeAt(RIBBON_ROUTE, u);
  const dead = clamp01((s - 0.32) / 0.04);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* the bar marks the return line; the line after it dims */}
      <PyCodePanel x={16} y={50} w={358} lineNumbers={false} size={16} active={0} rowH={20}
        lines={[
          [["return ", AMBER], ["greeting", CYAN]],
          <g key="dead" opacity={1 - 0.65 * dead}>
            <text className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={INK2}><CodeTspan text={PRINT_LN} /></text>
          </g>,
        ]} />
      {/* «ما بعده لا يعمل» annotates the dead line */}
      <g opacity={dead}>
        <Lbl x={296} y={84} size={16} fill={AMBER}>{L.linesAfter}</Lbl>
      </g>
      {/* the call-site dock, waiting for the result */}
      <Fade delay={0.35}>
        <Lbl x={309} y={110} size={16} fill={INK2}>{L.callNow}</Lbl>
        <rect x={244} y={122} width={130} height={42} rx={10} fill="none" stroke={INK3} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.7} />
      </Fade>
      <Fade delay={0.5} y={8}>
        <MMachine x={115} y={146} w={110} h={60} label={L.machineName} />
      </Fade>
      {/* return shuts the machine down on the spot */}
      <motion.rect x={60} y={116} width={110} height={60} rx={12} fill={AMBER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 0.9, duration: 0.5, times: [0, 0.4, 1] }} />
      {/* D15 §8: result = the ribbon — the ribbon flies OUT to the dock
          (pure function of stepT); route point = ribbon CENTER */}
      <g data-dw-vars="true">
        <g data-dw-code="true" opacity={clamp01((s - 0.36) / 0.06)}>
          <Lbl x={186} y={143} size={16} anchor="start" fill={VIOLET} weight={700}>result</Lbl>
        </g>
        <g transform={`translate(${pos[0] - 59} ${pos[1] - 18})`} opacity={clamp01(u / 0.05)}>
          <rect x={0} y={0} width={118} height={36} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-glow-green" />
          <text x={59} y={19} className="svg-lbl" fontSize={16} textAnchor="middle" dominantBaseline="middle" fill={GREEN}
            style={{ whiteSpace: "pre", direction: "ltr", unicodeBidi: "isolate" }} data-dw-code="true" aria-label={RESULT_REPR}>
            <CodeTspan text={RESULT_REPR} />
          </text>
        </g>
      </g>
      <g opacity={clamp01((s - 0.36) / 0.06)}>
        <Check x={362} y={110} size={16} color={GREEN} />
      </g>
    </motion.g>
  );
}

/* ---------- s4: a default value & the local scope ---------- */

export function StepScope({ labels: L }: { labels: PyFunctionsLabels }) {
  /* the local frame grows with the clocks: cups lands 2.75 s, total 2.9 s */
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const a = setTimeout(() => setPhase(1), 2750);
    const b = setTimeout(() => setPhase(2), 2900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  const rows: Array<[string, string, boolean]> = [
    ["count", "2", phase === 0],
    ...(phase >= 1 ? [["cups", "3", phase === 1] as [string, string, boolean]] : []),
    ...(phase >= 2 ? [["total", "5", true] as [string, string, boolean]] : []),
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the def line sits IDLE (the default lives there), the call RUNS */}
      <PyCodePanel x={16} y={50} w={358} lineNumbers={false} size={16} active={1} rowH={20}
        lines={[
          [["def ", AMBER], ["tea", CYAN], ["(", INK2], ["count", VIOLET], [", ", INK2], ["cups", VIOLET], [" = ", INK2], ["3", CYAN], ["):", INK2]],
          [["tea", CYAN], ["(", INK2], ["2", CYAN], [")", INK2], ["   # cups = 3", GREEN]],
        ]} />
      {/* D15 §8: the compact variables column grows count -> cups -> total */}
      <rect x={16} y={102} width={112} height={80} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1} />
      <g data-dw-vars="true">
        {rows.map(([n, v, fresh], i) => (
          <g key={n}>
            {fresh ? <rect x={20} y={110 + i * 22} width={3} height={18} rx={1.5} fill={GREEN} /> : null}
            <g data-dw-code="true"><Lbl x={30} y={119 + i * 22} size={16} anchor="start" fill={VIOLET}>{n}</Lbl></g>
            <g data-dw-code="true"><Lbl x={118} y={119 + i * 22} size={16} anchor="end" fill={GREEN}>{v}</Lbl></g>
          </g>
        ))}
      </g>
      {/* the global scope holds no trace of the inner names */}
      <Fade delay={0.7} y={6}>
        <rect x={136} y={102} width={238} height={30} rx={10} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
        <Lbl x={192} y={117} size={16} fill={INK2}>{L.globalScope}</Lbl>
        <g opacity={0.6}><CodeTspanRow x={296} y={118} parts={<tspan fill={INK2}>count = 2</tspan>} /></g>
        <Cross x={356} y={117} size={16} />
      </Fade>
      {/* the local frame */}
      <Fade delay={0.8} y={6}>
        <rect x={136} y={136} width={238} height={46} rx={10} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <rect x={142} y={140} width={100} height={20} rx={6} fill="var(--panel)" />
        <CodeTspanRow x={192} y={151} parts={<><tspan fill={VIOLET}>count</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>2</tspan></>} />
        <Lbl x={192} y={170} size={16} fill={VIOLET}>{L.localScope}</Lbl>
      </Fade>
      {/* the missing-argument gap glows until the default lands in it */}
      <motion.rect x={262} y={140} width={106} height={20} rx={6} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ opacity: 0.25 }} animate={{ opacity: [0.25, 0.7, 0.25, 0.7, 0] }} transition={{ delay: 1.0, duration: 1.6, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" }} />
      {/* the default cup slides down from the def line and fills the gap */}
      <motion.g initial={{ opacity: 0, x: 250, y: 61 }} animate={{ opacity: [0, 1, 1, 1], x: [250, 280, 304, 315], y: [61, 100, 130, 150] }}
        transition={{ delay: 1.7, duration: 0.9, times: [0, 0.45, 0.75, 1], ease: "linear", opacity: { delay: 1.7, duration: 0.2 } }}>
        <Chip x={0} y={0} label="cups = 3" color={GREEN} fontSize={16} h={20} lift />
      </motion.g>
      {/* a local total is born inside the frame… and ghosts away at close */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.45] }} transition={{ delay: 2.9, duration: 1.0, times: [0, 0.3, 0.65, 1] }}>
        <rect x={262} y={162} width={106} height={18} rx={6} fill="var(--panel)" />
        <CodeTspanRow x={315} y={172} parts={<><tspan fill={GREEN}>total</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>5</tspan></>} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- s5: the docstring + the help() lens ---------- */

export function StepDoc({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* 4 rows, the docstring line is the running line */}
      <PyCodePanel x={16} y={50} w={358} lineNumbers={false} size={16} active={1} rowH={20}
        lines={[
          [["def ", AMBER], ["greet", CYAN], ["(", INK2], ["name", VIOLET], ["):", INK2]],
          <text key="doc-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={GREEN}><CodeTspan text={DOC} /></text>,
          <text key="msg-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>msg</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X7} /></tspan><tspan fill={INK2}> + </tspan><tspan fill={VIOLET}>name</tspan>
          </text>,
          [["return ", AMBER], ["msg", VIOLET]],
        ]} />
      {/* the help() lens slides in along the doc line */}
      <motion.g initial={{ opacity: 0, x: 352, y: 70 }} animate={{ opacity: [0, 1, 1], x: [352, 342, 334], y: [70, 76, 80] }}
        transition={{ delay: 1.4, duration: 0.9, times: [0, 0.55, 1], ease: "linear", opacity: { delay: 1.4, duration: 0.25 } }}>
        <circle cx={0} cy={0} r={10} fill="none" stroke={GREEN} strokeWidth={2.2} />
        <line x1={7} y1={7} x2={14} y2={14} stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" />
      </motion.g>
      {/* the magnified card: help(greet) -> the docstring */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.5, duration: 0.5, ease: CURVE.standard }} style={{ transformOrigin: "195px 161px" }}>
        <rect x={16} y={142} width={358} height={38} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-elev" />
        <g data-dw-code="true"><Lbl x={82} y={161} size={16} weight={700} fill={GREEN}>help(greet)</Lbl></g>
        <CodeTspanRow x={262} y={162} parts={<tspan fill={INK2}><CodeTspan text={DOC} /></tspan>} />
      </motion.g>
    </motion.g>
  );
}
