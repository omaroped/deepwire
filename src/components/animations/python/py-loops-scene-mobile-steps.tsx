"use client";

/* ============================================================
   Py-loops scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size >= 16 u, labels by
   reference (PyLoopsLabels; zero inline bilingual), the SAME truth
   re-laid-out.

   s1 (for): the running line (bar on it) + the shared item table ride
   the top row; the bead wire compresses to the left column (3 beads,
   the hand keeps its grip/lift/drop as a pure fn of stepT); the
   print console (3 lines, the per-beat opacities kept) rides the
   right column at the proven 22 u pitch. Disclosed retire: the
   MCard's "current" flash readout (the §8 row IS the current item —
   the value rides the grip with the fresh edge; the narration card
   carries «يظهر في بطاقة "الحالي"» verbatim).
   s3 (while): the 3-row program (bar on the while line) + the count
   table; the count card (the DISCRETE 3→2→1→0 ticks, one clock), the
   condition lamp (checked first; green pulses then the danger flip at
   zero), the body glow beats (the body's code IS panel rows 2-3 — the
   old body box's code line duplicated the panel verbatim, disclosed),
   the return arc + the exit beat. Disclosed retire: the MCard's
   exitLoop caption (narration: «...يتوقف في الحال...» + the count
   card's danger 0 IS the exit).
   Steps 2/4/5 (the uncensus'd s2/s4/s5) stay on the 680 composition.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl } from "../shared";
import type { PyLoopsLabels } from "./py-loops-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { WORDS } from "./py-loops-scene-texts";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { wrapHintLines as wrapLines } from "./py-hint-wrap";

const ACC = "var(--mod-python)", CYAN = "var(--net-cyan)", GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)", VIOLET = "var(--net-violet)", DANGER = "var(--danger)";
const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));



function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18.7, 37.7] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the bead on the wire (the mobile MBead, compact) */
function MBead({ word, state }: { word: string; state: "idle" | "visited" | "active" }) {
  const c = state === "active" ? ACC : state === "visited" ? GREEN : INK3;
  return (
    <g>
      <g transform="translate(-30 -13)">
        <rect x={0} y={0} width={60} height={26} rx={13} fill="var(--card)" stroke={c} strokeWidth={state === "idle" ? 1.5 : 2.2} opacity={state === "idle" ? 0.75 : 1} />
        <Lbl x={30} y={13.5} size={16} weight={state === "idle" ? 500 : 700} fill={c}>{word}</Lbl>
      </g>
    </g>
  );
}

/* ---------- s1 (census rows 1..4): for, redrawn ---------- */

export function PyLoopsForFit({ labels: L, stepT = 1 }: { labels: PyLoopsLabels; stepT?: number }) {
  const u = clamp01(stepT);
  const idx = Math.min(2, Math.floor(u * 3));
  const sub = u * 3 - idx;
  const lift = -12 * Math.sin(Math.min(1, sub * 2.2) * Math.PI);
  const stateOf = (i: number): "idle" | "visited" | "active" => (i < idx ? "visited" : i === idx ? "active" : "idle");
  const opsOf = (i: number): [number, number, number] => {
    if (i < idx) return [1, 1, 1];
    if (i > idx) return [0, 0, 0];
    const p = win(sub, 0.25, 0.8);
    return [p > 0.1 ? 1 : 0, p > 0.5 ? 1 : 0, p > 0.85 ? 1 : 0];
  };
  const hx = 62 + idx * 68;
  const hy = 134 + lift;
  return (
    <Scene title={L.title} dwg="DWG PY-02 · LOOPS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the for line runs (the bar ON it) + the item table */}
        <PyCodePanel x={16} y={52} w={218} lineNumbers={false} size={16} active={0}
          lines={[[["for ", AMBER], ["item", VIOLET], [" in ", AMBER], ["basket", CYAN], [":", INK2]]]} />
        <PyVarsTable x={246} y={52} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: L.loopVar, value: WORDS[idx], fresh: sub > 0.55 }]} />
        {/* the bead wire + the item hand (grips, lifts, drops — pure fn) */}
        <line x1={28} y1={134} x2={232} y2={134} stroke={INK3} strokeWidth={2} />
        {WORDS.map((w, i) => <g key={w} transform={`translate(${62 + i * 68} 134)`}><MBead word={w} state={stateOf(i)} /></g>)}
        <g>
          <rect x={hx - 30} y={hy - 42} width={60} height={22} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
          <Lbl x={hx} y={hy - 30} size={16} weight={700} fill={VIOLET}>{L.loopVar}</Lbl>
          {/* the 01:38 reopen: the stem ran to hy-4 = 130 — 9 u INTO the
              bead (top 121), across the word. It now ends at a FIXED
              118 (3 u above the bead top) whatever the lift is, and the
              grip cradle rides the 114..119 gap under the chip — both
              clear of the bead's text at every stepT. */}
          <line x1={hx} y1={hy - 15} x2={hx} y2={118} stroke={VIOLET} strokeWidth={2} />
          <path d={`M ${hx - 14} ${hy - 18} C ${hx - 9} ${hy - 12} ${hx + 9} ${hy - 12} ${hx + 14} ${hy - 18}`} fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
        </g>
        {/* the print console — print(word) types per visited bead */}
        <g data-dw-code="true">
          {WORDS.map((w, i) => (
            <motion.g key={w} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.3 }}>
              <Lbl x={250} y={125 + i * 22} size={16} anchor="start" fill={STAGE}><tspan fill={GREEN} opacity={Math.max(opsOf(i)[0], 0.35)}>print(</tspan><tspan fill={VIOLET} opacity={Math.max(opsOf(i)[1], 0.35)}>{w}</tspan><tspan fill={GREEN} opacity={Math.max(opsOf(i)[2], 0.35)}>)</tspan></Lbl>
            </motion.g>
          ))}
        </g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): while, redrawn ---------- */

export function PyLoopsWhileFit({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-02 · LOOPS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the 3-row while program runs (the bar ON the while line) */}
        <PyCodePanel x={16} y={52} w={218} size={16} numSize={16} active={0} lines={[
          [["while ", AMBER], ["count > 0", CYAN], [":", INK2]],
          [["    print", CYAN], ["(count)", INK2]],
          [["    count", VIOLET], [" -= ", INK2], ["1", AMBER]],
        ]} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 0.35 }}>
          <PyVarsTable x={246} y={52} w={128} rowH={22} size={16} titleSize={16} title={L.varsTitle}
            rows={[{ name: "count", value: "0", fresh: true }]} />
        </motion.g>
        {/* the count card — the DISCRETE 3→2→1→0 ticks (one clock) */}
        <rect x={246} y={120} width={128} height={48} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={272} y={140} size={16} fill={INK2}>count</Lbl>
        {([["3", VIOLET, [1, 1, 0, 0], [0, 0.52, 0.535, 1]],
          ["2", VIOLET, [0, 0, 1, 1, 0, 0], [0, 0.535, 0.55, 0.69, 0.705, 1]],
          ["1", VIOLET, [0, 0, 1, 1, 0, 0], [0, 0.705, 0.72, 0.86, 0.875, 1]],
          ["0", DANGER, [0, 0, 1, 1], [0, 0.875, 0.89, 1]]] as const).map(([v, c, keys, times]) => (
          <motion.g key={v} initial={{ opacity: keys[0] }} animate={{ opacity: [...keys] }} transition={{ duration: 4, times: [...times], ease: "linear" }}>
            <Lbl x={340} y={149} size={20} weight={800} fill={c}>{v}</Lbl>
          </motion.g>
        ))}
        {/* the condition lamp — checked FIRST (green pulses), danger at zero */}
        <Lbl x={70} y={146} size={16} fill={INK2}>{L.checkedFirst}</Lbl>
        <motion.g initial={{ scale: 1 }} animate={{ scale: [1, 1.18, 1, 1.18, 1] }} transition={{ delay: 0.25, duration: 0.9, times: [0, 0.25, 0.5, 0.75, 1] }} style={{ transformOrigin: "70px 172px" }}>
          <circle cx={70} cy={172} r={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          <circle cx={70} cy={172} r={6.5} fill={GREEN} opacity={0.8} />
        </motion.g>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 4, times: [0, 0.86, 0.875, 1], ease: "linear" }}>
          <circle cx={70} cy={172} r={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 4, times: [0, 0.875, 0.89, 1], ease: "linear" }}>
          <circle cx={70} cy={172} r={14} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} />
          <circle cx={70} cy={172} r={6.5} fill={DANGER} opacity={0.8} />
        </motion.g>
        {/* the body: its glow beats ride here (the code IS panel rows 2-3) */}
        <Lbl x={175} y={166} size={16} weight={700} fill={VIOLET}>{L.bodyRuns}</Lbl>
        <rect x={128} y={148} width={104} height={30} rx={10} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        {/* the flow: lamp -> body, the return arc, the exit beat */}
        <path d="M 88 168 L 122 168" stroke={GREEN} strokeWidth={2.2} />
        <path d="M 122 168 L 114 163 L 114 173 Z" fill={GREEN} />
        <motion.path d="M 232 170 C 220 182 110 182 88 174" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="6 5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.8, ease: "linear" }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 1, 1, 1, 0], x: [70, 180, 70, 180, 70, 180, 70, 70], y: [172, 172, 172, 172, 172, 172, 172, 172] }}
          transition={{ delay: 0.9, duration: 3.0, times: [0, 0.06, 0.16, 0.27, 0.38, 0.49, 0.6, 1], ease: "linear", opacity: { delay: 0.9, duration: 3.0, times: [0, 0.03, 0.6, 0.97, 1] } }}>
          <circle r={9} fill={VIOLET} opacity={0.25} />
          <circle r={5.5} fill={VIOLET} className="dw-glow-python" />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [70, 140, 230, 230], y: [172, 190, 178, 178] }}
          transition={{ delay: 3.7, duration: 0.9, times: [0, 0.3, 0.85, 1], ease: "linear", opacity: { delay: 3.7, duration: 0.9, times: [0, 0.1, 0.8, 1] } }}>
          <circle r={8} fill={DANGER} opacity={0.25} />
          <circle r={5} fill={DANGER} />
        </motion.g>
      </motion.g>
    </Scene>
  );
}
