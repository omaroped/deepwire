"use client";

/* ============================================================
   Py-loops MOBILE parts (W6-P6.1 barrel) — the shared phone
   primitives (wrapLines, Hint, MCard) + step 4 (the two control
   levers) + step 5 (the safe-failure branch). One importer:
   py-loops-scene-mobile.tsx.

   D15-line (FINISH-LINE 20, w1i round 7): the phone steps run
   the SHARED PyCodePanel (bar on the running statement) and the
   bindings ride the SHARED PyVarsTable (size 16) — the accepted
   py-operators/py-types/py-variables/py-conditions phone
   pattern. s4: the desktop 4-row levers program (the bar on
   `if ch == "d": break`) lands beside the ch table; the track
   compresses beneath. s5: the two fake MCode bands retire into
   ONE panel (the for line + the else print row as its Q3.5
   CodeTspan island, the bar on the else row — the desktop
   truth); the else glow rides the panel row; the item table
   lands top-right. Disclosed, never a shrink — the information
   moves into the machine-readable surface. File budget ≤ 400.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import type { PyLoopsLabels } from "./py-loops-labels";
import { PY_LOOPS_SCENE_X2, PY_LOOPS_SCENE_T1 } from "./py-loops-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const CYAN = "var(--net-cyan)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

export const wrapLines = (s: string): string[] => {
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

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* ---------- step 4: the two control levers ---------- */

export function StepLevers({ labels: L }: { labels: PyLoopsLabels }) {
  const track = ["a", "b", "c", "d", "e"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the desktop 4-row levers program — the bar on the
          break line; the ch table beside it */}
      <PyCodePanel x={16} y={110} w={250} lineNumbers={false} size={16} active={2} lines={[
        [["for ", AMBER], ["ch", VIOLET], [" in ", AMBER], ['"abcde"', GREEN], [":", INK2]],
        [["    if ", AMBER], ["ch", VIOLET], [' == "c": ', INK2], ["continue", AMBER]],
        [["    if ", AMBER], ["ch", VIOLET], [' == "d": ', INK2], ["break", DANGER]],
        [["    print", CYAN], ["(ch)", INK2]],
      ]} />
      <PyVarsTable x={278} y={110} w={96} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "ch", value: '"d"', fresh: true }]} />
      {/* the continue chip above the leap arc it names */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <Chip x={175} y={230} label={L.continueChip} color={AMBER} fontSize={16} h={28} />
      </motion.g>
      <rect x={20} y={252} width={350} height={112} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      <line x1={40} y1={314} x2={350} y2={314} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
      {track.map((t, i) => (
        <g key={t} opacity={i === 4 ? 0.55 : 1}>
          <circle cx={55 + i * 60} cy={314} r={16} fill={i === 2 ? AMBER : "var(--card)"} opacity={i === 2 ? 0.15 : 1} />
          <circle cx={55 + i * 60} cy={314} r={16} fill="none" stroke={i === 2 ? AMBER : "var(--ink-3)"} strokeWidth={1.8} strokeDasharray={i === 4 ? "4 4" : undefined} />
          <Lbl x={55 + i * 60} y={315} size={16} weight={700} fill={i === 4 ? "var(--ink-3)" : "var(--stage-ink)"}>{t}</Lbl>
        </g>
      ))}
      {/* the continue leap arc draws over c */}
      <motion.path d="M 122 294 C 158 250 192 250 228 294" fill="none" stroke={AMBER} strokeWidth={2.4} strokeDasharray="6 4" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.7, ease: "linear" }} />
      {/* the break chip + the wall that shakes on impact */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <Chip x={261} y={260} label={L.breakChip} color={DANGER} fontSize={16} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, ...EASE }} style={{ transformOrigin: "261px 314px" }}>
        <motion.g initial={{ x: 0 }} animate={{ x: [0, 3, -3, 2, 0] }} transition={{ delay: 1.9, duration: 0.3, times: [0, 0.25, 0.5, 0.75, 1] }}>
          <rect x={253} y={280} width={16} height={64} rx={4} fill="var(--panel)" stroke={DANGER} strokeWidth={2.2} />
          {[290, 306, 322].map((ry) => <line key={ry} x1={257} y1={ry} x2={265} y2={ry} stroke={DANGER} strokeWidth={1.6} />)}
        </motion.g>
      </motion.g>
      {/* the runner: a→b, LEAPS c, slams the wall at d, stops — e is never reached */}
      <g transform="translate(0 314)">
        <motion.g initial={{ opacity: 0, x: 36 }} animate={{ opacity: [0, 1, 1, 1], x: [36, 55, 115, 175, 235, 238, 222], y: [0, 0, 0, -28, 0, 0, 0] }}
          transition={{ delay: 0.5, duration: 2.4, times: [0, 0.08, 0.28, 0.5, 0.68, 0.8, 1], ease: "linear", opacity: { delay: 0.5, duration: 0.25 } }}>
          <circle r={9} fill={VIOLET} className="dw-glow-python" />
          <circle r={15} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0.5} />
        </motion.g>
      </g>
      {/* the output lane: kept / skipped / break / never reached */}
      <MCard>
        {[
          { t: "a", s: L.kept, c: GREEN, d: 0.9 },
          { t: "c", s: L.skipped, c: AMBER, d: 1.5 },
          { t: "d", s: L.breakChip, c: DANGER, d: 2.3 },
          { t: "e", s: L.neverReached, c: "var(--ink-3)", d: 2.7 },
        ].map((r, i) => (
          <motion.g key={r.t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: r.d, ...EASE }}>
            <g data-dw-code="true"><Lbl x={36} y={478 + i * 32} size={16} anchor="start" fill={i === 3 ? "var(--ink-3)" : INK2}>{r.t}</Lbl></g>
            <Lbl x={354} y={478 + i * 32} size={16} anchor="end" fill={r.c}>{r.s}</Lbl>
          </motion.g>
        ))}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the safe-failure branch ---------- */

export function StepElse({ labels: L }: { labels: PyLoopsLabels }) {
  const items = PY_LOOPS_SCENE_T1;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: ONE panel — the for line + the else print row (its
          Q3.5 CodeTspan island); the bar on the else row (the desktop
          truth); the two fake MCode bands retire */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={1} lines={[
        [["for ", AMBER], ["item", VIOLET], [" in ", AMBER], ["box", CYAN], [" …", VIOLET]],
        <text key="else-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>else</tspan><tspan fill={INK2}>: </tspan><tspan fill={CYAN}>print(</tspan>
          <tspan fill={GREEN}><CodeTspan text={PY_LOOPS_SCENE_X2} /></tspan><tspan fill={CYAN}>)</tspan>
        </text>,
      ]} />
      <PyVarsTable x={246} y={110} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "item", value: `\u2066"${items[3]}"\u2069`, fresh: true }]} />
      {/* the else line glows when the hunt ends without break (rides panel row 1) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.5 }}>
        <rect x={16} y={139} width={218} height={20} rx={6} fill={GREEN} opacity={0.12} />
        <rect x={16} y={139} width={218} height={20} rx={6} fill="none" stroke={GREEN} strokeWidth={1.3} opacity={0.55} />
      </motion.g>
      {/* the inspected items — each gets its Cross stamp in sequence */}
      {items.map((it, i) => (
        <motion.g key={it} initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...EASE, delay: 0.4 + i * 0.15 }} style={{ transformOrigin: `${51 + i * 88}px 308px` }}>
          <rect x={13 + i * 88} y={280} width={76} height={56} rx={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <Lbl x={51 + i * 88} y={308} size={16} fill={INK2}>{it}</Lbl>
        </motion.g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <motion.g key={`x-${i}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 + i * 0.38, duration: 0.3, ...EASE }} style={{ transformOrigin: `${69 + i * 88}px 292px` }}>
          <Cross x={69 + i * 88} y={292} size={16} />
        </motion.g>
      ))}
      {/* the magnifier hunts along the lane below the cells */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [51, 139, 227, 315], y: [372, 372, 372, 372] }}
        transition={{ delay: 0.7, duration: 1.7, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.7, duration: 1.7, times: [0, 0.1, 0.9, 1] } }}>
        <circle r={24} fill={ACC} opacity={0.08} />
        <circle r={24} fill="none" stroke={ACC} strokeWidth={2.2} />
        <line x1={17} y1={17} x2={30} y2={30} stroke={ACC} strokeWidth={2.6} strokeLinecap="round" />
      </motion.g>
      <MCard>
        {/* the verdict: noBreak → else runs, then the else body's printed output */}
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.2, ...EASE }}>
          <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={AMBER}>{L.noBreak}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.45, duration: 0.3 }}>
          <line x1={163} y1={478} x2={197} y2={478} stroke={GREEN} strokeWidth={2} strokeLinecap="round" />
          <polygon points="209 478 195 471 195 485" fill={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.6, ...EASE }}>
          <Lbl x={221} y={478} size={16} weight={700} anchor="start" fill={GREEN}>{L.elseRuns}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.9, duration: 0.3, ...EASE }} style={{ transformOrigin: "330px 478px" }}>
          <Check x={330} y={478} size={18} color={GREEN} />
        </motion.g>
        <g data-dw-code="true"><Lbl x={36} y={516} size={16} anchor="start" fill="var(--stage-ink)"><tspan fill={GREEN}>print(</tspan><tspan fill={GREEN}><CodeTspan text={PY_LOOPS_SCENE_X2} /></tspan><tspan fill={GREEN}>)</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}
