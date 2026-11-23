"use client";
/* py-functions MOBILE scene — PARTS module (the ≤400-line split).
   The shared mobile primitives + the five steps live here; the mobile
   scene file imports them back. Same 390×680 truth, same clocks, zero
   copied data (TEAM §12): the desktop steps re-stacked, the SAME typed
   labels ride through (PyFunctionsLabels) + the verbatim Arabic code
   constants (py-functions-scene-texts); code rows stay LTR islands
   (Q3.5). One importer: py-functions-scene-mobile.tsx.

   D15-line (FINISH-LINE 20, round 12 — ORDERS 14:3x): every step RUNS
   its line and carries its variables — the SHARED PyCodePanel (bar on
   the running statement, size 16, lineNumbers off) + PyVarsTable
   (rowH 22, size 16, titleSize 16) replace the fake MCode bands, the
   py-dicts/py-sets phone idiom. Panel y110, table below, the geometry
   re-stacked under the cell; the MCard stays 446..636. s4 mirrors the
   desktop's TWO-panel idiom (the def line sits idle — the default
   lives there — active={-1} explicit, the call row runs); s3/s4 tables
   GROW exactly like the desktop's ReturnVars/ScopeVars (result docks
   with the ribbon; cups/total land at 2.75/2.9 s). s1/s5 have no
   variable state — NO table renders (the census n/a rule). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFunctionsLabels } from "./py-functions-labels";
import { PY_FUNCTIONS_SCENE_X1, PY_FUNCTIONS_SCENE_T2, PY_FUNCTIONS_SCENE_X4, PY_FUNCTIONS_SCENE_X5, PY_FUNCTIONS_SCENE_X6, PY_FUNCTIONS_SCENE_X7 } from "./py-functions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, Fade, Pop, Gear, funnelD, routeAt, arrowHead, clamp01 } from "./py-functions-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

const INK2 = "var(--ink-2)";

/* trimmed views of the verbatim Arabic code constants (rendering hygiene) */
const RESULT = PY_FUNCTIONS_SCENE_X5.trim();
const DOC = PY_FUNCTIONS_SCENE_X6.trim();
const PRINT_LN = PY_FUNCTIONS_SCENE_X4.trim();
/* Python's repr quotes a str with single quotes (the desktop's own
   RESULT_REPR — the oracle's s3 value) */
const RESULT_REPR = `'${RESULT.slice(1, -1)}'`;

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string, max = 40): string[] => {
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

/* note-card foot row y: below the wrapped prose lines */
const noteFootY = (text: string): number => 508 + wrapLines(text).slice(0, 3).length * 24;

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text, 36).slice(0, 2);
  const ys = lines.length >= 2 ? [14.5, 32.5] : [27];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

function MNote({ title, text, color = ACC, foot }: { title: string; text: string; color?: string; foot?: React.ReactNode }) {
  const lines = wrapLines(text).slice(0, 3);
  return (
    <>
      <Lbl x={195} y={478} size={16} weight={700} fill={color}>{title}</Lbl>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
      ))}
      {foot ? <g>{foot}</g> : null}
    </>
  );
}

/* the name plate — phone-scale stamp (16 u law) */
function MPlate({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 70} y={y - 15} width={140} height={30} rx={9} fill={ACC} />
      <Lbl x={x} y={y + 1} size={16} weight={800} fill="var(--card)">{label}</Lbl>
    </g>
  );
}

/* the full machine, phone-scale: chassis + funnel + slot + gear + plate */
function MMachine({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      <path d={funnelD(x, y, w)} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      <rect x={x + w / 2 - 4} y={y - 14} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
      <Gear x={x - 60} y={y} />
      <MPlate x={x} y={y - h / 2} label={label} />
    </g>
  );
}

export function StepDef({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the def line RUNS (bar on it); s1 has no variable
          state — no table renders (the census n/a rule) */}
      <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={0}
        lines={[[["def ", AMBER], ["greet", CYAN], ["(", INK2], ["name", VIOLET], ["):", INK2]]]} />
      {/* the chassis draws itself, piece by piece (pathLength) */}
      <motion.rect x={70} y={240} width={250} height={140} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.85, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 1.35, duration: 0.35 } }} />
      <motion.path d={funnelD(195, 310, 250)} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.55, duration: 0.45, ease: "linear" }, fillOpacity: { delay: 1.8, duration: 0.3 } }} />
      <motion.rect x={316} y={296} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.8, duration: 0.35, ease: "linear" }, fillOpacity: { delay: 2.0, duration: 0.25 } }} />
      <Fade delay={2.05}><Gear x={135} y={310} /></Fade>
      {/* the name plate stamps */}
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.3, ...EASE }} style={{ transformOrigin: "195px 240px" }}>
        <MPlate x={195} y={240} label={L.machineName} />
      </motion.g>
      <Pop x={195} y={405} delay={2.6}>
        <Chip x={195} y={405} label={L.param} color={VIOLET} fontSize={16} h={28} />
      </Pop>
      {/* IDLE — only a dust shimmer crosses the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.9, 0], x: [100, 160, 225, 285], y: [352, 340, 356, 346] }}
        transition={{ delay: 2.9, duration: 1.5, times: [0, 0.35, 0.7, 1], ease: "linear" }}>
        <circle r={2.6} fill="var(--ink-3)" />
        <circle cx={10} cy={-7} r={1.8} fill="var(--ink-3)" opacity={0.7} />
      </motion.g>
      <MCard>
        <MNote title={L.defBadge} text={L.idleCaption} />
      </MCard>
    </motion.g>
  );
}

export function StepCall({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the call row RUNS (its Q3.5 CodeTspan island rides a
          ReactNode row, the desktop idiom) + the §8 table carries the
          binding the call just made */}
      <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={0}
        lines={[
          <text key="call-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={CYAN}>greet</tspan><tspan fill={INK2}>(</tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan><tspan fill={INK2}>)</tspan>
          </text>,
        ]} />
      <PyVarsTable x={16} y={98} w={358} rowH={20} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "name", value: PY_FUNCTIONS_SCENE_X1, fresh: true }]} />
      <Fade delay={0.4} y={14}>
        <MMachine x={195} y={305} w={250} h={130} label={L.machineName} />
      </Fade>
      {/* the argument chip rides into the funnel (linear + times) */}
      <motion.g initial={{ opacity: 0, x: 219, y: 164 }}
        animate={{ opacity: [0, 1, 1, 0], x: [219, 160, 105, 70], y: [164, 225, 275, 305] }}
        transition={{ delay: 0.75, duration: 1.15, times: [0, 0.4, 0.75, 1], ease: "linear", opacity: { delay: 0.75, duration: 1.15, times: [0, 0.06, 0.9, 1] } }}>
        <Chip x={0} y={0} label={PY_FUNCTIONS_SCENE_T2} color={GREEN} fontSize={16} h={28} lift />
      </motion.g>
      {/* the call arrow draws itself into the funnel */}
      <motion.path d="M 219 170 C 185 208 130 260 78 295" fill="none" stroke={GREEN} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.55, ease: "linear" }} />
      <Pop x={78} y={295} delay={1.72}>{arrowHead(78, 295, 135, GREEN)}</Pop>
      {/* the machine flashes as the call lands */}
      <motion.rect x={70} y={240} width={250} height={130} rx={14} fill={ACC}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.4, 1] }} />
      {/* a fresh stack frame pops open under the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={195} y={407} r={48} color={VIOLET} pulse={false} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, ...EASE }} style={{ transformOrigin: "195px 407px" }}>
        <rect x={70} y={378} width={250} height={58} rx={10} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={195} y={396} size={16} fill={VIOLET}>{L.frame}</Lbl>
        <CodeTspanRow y={420} parts={<>
          <tspan fill={VIOLET}>name</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan>
        </>} />
      </motion.g>
      <Pop x={330} y={226} delay={2.9}><Check x={330} y={226} size={18} color={GREEN} /></Pop>
      <MCard>
        <MNote title={L.frame} color={VIOLET} text={L.frameOpens} />
        <Lbl x={195} y={532} size={16} fill={INK2}>{L.argument}{L.flowArrow}{L.param}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* one centered code row (16 u) — the frame readouts. The 18:30 order:
   x is a PROP (default 195) — text centers inside its OWN rect, never
   mid-stage across borders */
function CodeTspanRow({ x = 195, y, parts }: { x?: number; y: number; parts: React.ReactNode }) {
  return (
    <text className="svg-lbl" fontSize={16} textAnchor="middle" x={x} y={y} dominantBaseline="middle" fill="var(--stage-ink)" style={{ direction: "ltr", unicodeBidi: "isolate" }}>
      {parts}
    </text>
  );
}

/* ---------- step 3: return ends execution (stepT drives the ribbon) ---------- */

const RIBBON_ROUTE: Array<[number, number]> = [[262, 330], [280, 316], [290, 300], [295, 290]];

export function StepReturn({ labels: L, stepT }: { labels: PyFunctionsLabels; stepT: number }) {
  const s = clamp01(stepT);
  const u = clamp01((s - 0.08) / 0.26);
  const pos = routeAt(RIBBON_ROUTE, u);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the body RUNS — the bar marks the return line, the
          line after it dims to 0.35 as return stops execution (the
          desktop panel's own choreography) */}
      <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={0} rowH={22}
        lines={[
          [["return ", AMBER], ["greeting", CYAN]],
          <g key="dead" opacity={1 - 0.65 * clamp01((s - 0.32) / 0.04)}>
            <text className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={INK2}><CodeTspan text={PRINT_LN} /></text>
          </g>,
        ]} />
      {/* D15 §8: result binds the moment the ribbon docks (the desktop
          ReturnVars growth, mirrored) */}
      <PyVarsTable x={16} y={114} w={358} rowH={20} size={16} titleSize={16} title={L.varsTitle} rows={[{
        name: "result", value: RESULT_REPR, fresh: s >= 0.36,
        valueNode: <CodeTspan text={RESULT_REPR} />,
      }]} />
      {/* the call-site dock, waiting for the result */}
      <Fade delay={0.35}>
        <Lbl x={295} y={252} size={16} fill={INK2}>{L.callNow}</Lbl>
        <rect x={225} y={266} width={140} height={48} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.7} />
      </Fade>
      <Fade delay={0.5} y={14}>
        {/* x 70..270 — inside the player's prev/next arrow-free band
            (the circles occupy x ≤ 64 / x ≥ 326 at svg y ≈ 348..392) */}
        <MMachine x={170} y={380} w={200} h={110} label={L.machineName} />
      </Fade>
      {/* return shuts the machine down on the spot */}
      <motion.rect x={70} y={325} width={200} height={110} rx={14} fill={AMBER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 0.9, duration: 0.5, times: [0, 0.4, 1] }} />
      {/* the result ribbon flies OUT to the dock (pure function of
          stepT) — the whole ribbon TRANSLATES (the desktop idiom), so
          the value rides INSIDE its box and the dock is never empty */}
      <g transform={`translate(${pos[0] - 59} ${pos[1] - 18})`} opacity={clamp01(u / 0.05)}>
        {/* route point = ribbon CENTER; the box anchors top-left (+59/+18 half-extents) — authored coords stay inside 0..390 × 0..680 */}
        <rect x={0} y={0} width={118} height={36} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-glow-green" />
        <CodeTspanRow x={59} y={19} parts={<tspan fill={GREEN}><CodeTspan text={RESULT} /></tspan>} />
      </g>
      <g opacity={clamp01((s - 0.36) / 0.06)}>
        <Lbl x={306} y={330} size={16} fill={GREEN}>{L.result}</Lbl>
        <Check x={352} y={254} size={16} color={GREEN} />
      </g>
      <MCard>
        <MNote title={L.result} color={GREEN} text={L.returnEnds} />
        <Lbl x={195} y={532} size={16} fill={INK2}>{L.linesAfter}</Lbl>
        <CodeTspanRow y={560} parts={<tspan fill={GREEN}><CodeTspan text={RESULT} /></tspan>} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: a default & the local scope ---------- */

export function StepScope({ labels: L }: { labels: PyFunctionsLabels }) {
  /* the local frame grows with the clocks: cups lands 2.75 s, total 2.9 s
     (the desktop ScopeVars phases, mirrored) */
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const a = setTimeout(() => setPhase(1), 2750);
    const b = setTimeout(() => setPhase(2), 2900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: TWO panels (the desktop idiom) — the def line sits
          IDLE (the default lives there, active={-1} explicit), the call
          line RUNS; the §8 table grows count → cups → total */}
      <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={-1} rowH={20}
        lines={[[["def ", AMBER], ["tea", CYAN], ["(", INK2], ["count", VIOLET], [", ", INK2], ["cups", VIOLET], [" = ", INK2], ["3", CYAN], ["):", INK2]]]} />
      <PyCodePanel x={16} y={86} w={358} lineNumbers={false} size={16} active={0} rowH={20}
        lines={[[["tea", CYAN], ["(", INK2], ["2", CYAN], [")", INK2], ["   # cups = 3", GREEN]]]} />
      <PyVarsTable x={16} y={124} w={358} rowH={18} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "count", value: "2", fresh: phase === 0 },
        ...(phase >= 1 ? [{ name: "cups", value: "3", fresh: phase === 1 }] : []),
        ...(phase >= 2 ? [{ name: "total", value: "5", fresh: true }] : []),
      ]} />
      <Fade delay={0.65}>
        <Lbl x={195} y={297} size={16} fill={AMBER}>{L.gapEmpty}</Lbl>
      </Fade>
      {/* The scopes — global holds no trace of the inner names; every
          drawn row's text is centered inside its OWN rect (rows never
          straddle a border, the chip hides nothing, ✓ covers nothing),
          both boxes inside the arrow-free band x 64..326 (svg y 348..392). */}
      <Fade delay={0.7} y={12}>
        <rect x={68} y={310} width={118} height={126} rx={14} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <Lbl x={127} y={328} size={16} fill={INK2}>{L.globalScope}</Lbl>
        <rect x={204} y={310} width={118} height={126} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
        <Lbl x={263} y={328} size={16} fill={VIOLET}>{L.localScope}</Lbl>
        <line x1={195} y1={310} x2={195} y2={436} stroke="var(--hairline)" strokeWidth={2} strokeDasharray="6 6" />
      </Fade>
      <Pop x={127} y={356} delay={0.95}><Chip x={127} y={356} label="tea" color={ACC} fontSize={16} h={26} /></Pop>
      <Fade delay={1.1}>
        <rect x={74} y={374} width={106} height={26} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" opacity={0.7} />
        <CodeTspanRow x={118} y={387} parts={<tspan fill={INK2}>count = 2</tspan>} />
        <Cross x={166} y={387} size={16} />
      </Fade>
      <Fade delay={0.85}>
        <rect x={210} y={340} width={88} height={26} rx={8} fill="var(--panel)" />
        <CodeTspanRow x={254} y={353} parts={<><tspan fill={VIOLET}>count</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>2</tspan></>} />
      </Fade>
      {/* the missing-argument gap glows */}
      <motion.rect x={210} y={374} width={88} height={26} rx={8} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ opacity: 0.25 }} animate={{ opacity: [0.25, 0.7, 0.25] }} transition={{ delay: 1.0, duration: 1.2, repeat: Infinity, ease: "linear" }} />
      {/* the default cup slides in from the def line and fills the gap
          (the chip IS the fill — no second outline, the 'doubled
          outline' red) */}
      <motion.g initial={{ opacity: 0, x: 278, y: 140 }} animate={{ opacity: [0, 1, 1, 1], x: [278, 272, 264, 252], y: [140, 235, 320, 387] }}
        transition={{ delay: 1.7, duration: 0.9, times: [0, 0.45, 0.75, 1], ease: "linear", opacity: { delay: 1.7, duration: 0.2 } }}>
        <Chip x={0} y={0} label="cups = 3" color={GREEN} fontSize={16} h={26} lift />
      </motion.g>
      <Pop x={311} y={387} delay={2.85}><Check x={311} y={387} size={16} color={GREEN} /></Pop>
      {/* a local total is born inside the frame… and ghosts away at close */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.45] }} transition={{ delay: 2.9, duration: 1.0, times: [0, 0.3, 0.65, 1] }}>
        <rect x={210} y={408} width={88} height={22} rx={8} fill="var(--panel)" />
        <CodeTspanRow x={254} y={419} parts={<><tspan fill={GREEN}>total</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>5</tspan></>} />
      </motion.g>
      <MCard>
        <MNote title={L.defaultValue} color={GREEN} text={L.diesWithFrame} foot={
          <Lbl x={195} y={noteFootY(L.diesWithFrame)} size={16} fill={GREEN}>cups = 3</Lbl>
        } />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the docstring ---------- */

export function StepDoc({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: 4 rows, the docstring line is the running line (the
          bar on row 1 — the desktop panel's own state); s5 has no
          variable state — no table renders */}
      <PyCodePanel x={16} y={48} w={358} lineNumbers={false} size={16} active={1} rowH={22}
        lines={[
          [["def ", AMBER], ["greet", CYAN], ["(", INK2], ["name", VIOLET], ["):", INK2]],
          <text key="doc-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={GREEN}><CodeTspan text={DOC} /></text>,
          <text key="msg-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>msg</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X7} /></tspan><tspan fill={INK2}> + </tspan><tspan fill={VIOLET}>name</tspan>
          </text>,
          [["return ", AMBER], ["msg", VIOLET]],
        ]} />
      <Pop x={195} y={258} delay={0.5}>
        <Chip x={195} y={258} label={L.docstring} color={GREEN} fontSize={16} h={26} />
      </Pop>
      {/* the help() lens slides in along the doc line */}
      <motion.g initial={{ opacity: 0, x: 352, y: 116 }} animate={{ opacity: [0, 1, 1], x: [352, 340, 330], y: [116, 134, 150] }}
        transition={{ delay: 1.4, duration: 0.9, times: [0, 0.55, 1], ease: "linear", opacity: { delay: 1.4, duration: 0.25 } }}>
        <circle cx={0} cy={0} r={20} fill="none" stroke={GREEN} strokeWidth={2.5} />
        <line x1={14} y1={14} x2={26} y2={26} stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
      </motion.g>
      {/* the magnified text card pops */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.5, duration: 0.5, ease: CURVE.standard }} style={{ transformOrigin: "195px 343px" }}>
        <rect x={80} y={278} width={230} height={130} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-elev" />
        <g data-dw-code="true"><Lbl x={195} y={306} size={16} weight={700} fill={GREEN}>help(greet)</Lbl></g>
        <CodeTspanRow y={340} parts={<tspan fill={INK2}><CodeTspan text={DOC} /></tspan>} />
        <Check x={195} y={374} size={18} color={GREEN} />
      </motion.g>
      <MCard>
        <MNote title={L.docFace} text={L.helpReads} />
        <g data-dw-code="true"><Lbl x={195} y={532} size={16} weight={700} fill={GREEN}>help(greet)</Lbl></g>
      </MCard>
    </motion.g>
  );
}
