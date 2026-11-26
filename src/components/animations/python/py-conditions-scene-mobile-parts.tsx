"use client";

/* ============================================================
   Py-conditions MOBILE parts (W6-P6.1 barrel) — the shared phone
   primitives (Hint lane, MCard, CRow, GlowRect, MStamp, MDot,
   MBulb, MCell) + step 4 (the nested dive) + step 5 (the one-line
   ternary). One importer: py-conditions-scene-mobile.tsx.

   D15-line (FINISH-LINE 20, w1i round 6): the phone steps run the
   SHARED PyCodePanel (bar on the running statement) and the
   bindings ride the SHARED PyVarsTable (size 16) — the accepted
   py-operators/py-types/py-variables phone pattern. s4: the full
   nested program lives in the panel (the bar follows the dive,
   the desktop truth) and the badge MCell retires into the table
   row (the fresh edge marks the landing). s5: the wrapped 2-row
   ternary retires into the panel's SINGLE row — the statement is
   one line of Python and the bar needs the whole line; the label
   MCell keeps its dock beside the live table. Disclosed, never a
   shrink — the information moves into the machine-readable
   surface. File budget ≤ 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Check, Aura } from "../shared";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import type { PyConditionsLabels } from "./py-conditions-labels";
import { PY_CONDITIONS_SCENE_X2, PY_CONDITIONS_SCENE_X3, PY_CONDITIONS_SCENE_X4, PY_CONDITIONS_SCENE_X5, PY_CONDITIONS_SCENE_T8, PY_CONDITIONS_SCENE_T9 } from "./py-conditions-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)", CYAN = "var(--net-cyan)", GREEN = "var(--net-green)", AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)", DANGER = "var(--danger)", INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/* window: 0→1 across [a,b] of stepT (deterministic) */
export const win = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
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
  /* air fix: the hint lane sits 4 u lower than before. Line 1 used to ride
     y 58 — its text box reaches up past the top corner-bracket bottom (y 40)
     on the wide s2/s4/s5 lines (the bracket spans x 14..40 and 350..376, so
     a long centred line overlaps it horizontally). y 62 clears that by
     >= 4 px at 390 and 360. The lane is at most 2 lines here, so line 2 at
     y 84 keeps its bottom above the card top (y 110) with air to spare. */
  const ys = lines.length >= 3 ? [62, 84, 106] : lines.length === 2 ? [62, 84] : [66];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />{children}
    </motion.g>
  );
}

/* one LTR code line at 16 u — tspans keep mixed Latin/Arabic literals in
   reading order (Q3.5); `delay` adds the staggered slide-in row entrance */
export function CRow({ x, y, parts, delay }: { x: number; y: number; parts: Array<[string, string]>; delay?: number }) {
  const row = (
    <g data-dw-code="true">
      <Lbl x={x} y={y} size={16} anchor="start" fill="var(--stage-ink)">{parts.map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}</Lbl>
    </g>
  );
  return delay === undefined ? row : (
    <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, ...EASE }}>{row}</motion.g>
  );
}

/* translucent block glow (the desktop kit's GlowBox) */
export function GlowRect({ x, y, w, h, color, tint = 0.14 }: { x: number; y: number; w: number; h: number; color: string; tint?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={color} opacity={tint} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={1.3} opacity={0.55} />
    </g>
  );
}

/* stamp-in wrapper (scale 1.5 → 1) */
export function MStamp({ x, y, delay, dur = 0.45, children }: { x: number; y: number; delay: number; dur?: number; children: React.ReactNode }) {
  return (<motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...EASE, delay, duration: dur }} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</motion.g>);
}

/* the execution dot (mobile scale) */
export function MDot() {
  return (
    <g>
      <circle r={11} fill={ACC} opacity={0.25} /><circle r={6.5} fill={ACC} className="dw-glow-python" /><circle r={2.2} fill="var(--card)" opacity={0.85} />
    </g>
  );
}

/* the condition lamp bulb (pulse overlays are written by the steps) */
export function MBulb({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={12} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <path d={`M ${x - 3.5} ${y + 4.5} L ${x} ${y - 4.5} L ${x + 3.5} ${y + 4.5}`} fill="none" stroke={INK2} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* memory cell with an empty dashed slot — the name renders at 16 u
   (the kit cell's 12 u name is exactly the P1 class we are killing) */
export function MCell({ x, y, w = 200, h = 76, name }: { x: number; y: number; w?: number; h?: number; name: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
      <Lbl x={x + w / 2} y={y + 24} size={16} fill={INK2}>{name}</Lbl>
      <rect x={x + 30} y={y + h - 46} width={w - 60} height={26} rx={7} fill="none" stroke={INK3} strokeWidth={1.2} strokeDasharray="4 4" />
    </g>
  );
}

/* ---------- step 4: a condition within a condition (stepT dive) ---------- */
const LANES_M = [28, 60, 92], ROWS_M = [240, 274, 308];
const SEG = [
  { a: 0, b: 0.16, from: 0, to: 0 }, { a: 0.16, b: 0.32, from: 0, to: 1 }, { a: 0.32, b: 0.5, from: 1, to: 1 },
  { a: 0.5, b: 0.64, from: 1, to: 2 }, { a: 0.64, b: 0.86, from: 2, to: 2 }, { a: 0.86, b: 1.001, from: 2, to: 0 },
];
/* the indent tokens (3 spaces per depth level — the desktop panel idiom) */
const IND1: Array<[string, string]> = [["   ", INK2]], IND2: Array<[string, string]> = [["      ", INK2]];

export function StepNested({ labels: L, stepT }: { labels: PyConditionsLabels; stepT: number }) {
  const t = clamp01(stepT);
  const s = SEG.find((g) => t >= g.a && t < g.b) ?? SEG[SEG.length - 1];
  const u = win(t, s.a, s.b);
  const dx = lerp(LANES_M[s.from], LANES_M[s.to], u);
  const dy = lerp(ROWS_M[s.from], ROWS_M[s.to], u);
  const vWin = win(t, 0.66, 0.76);
  const rows: Array<{ x: number; y: number; parts: Array<[string, string]> }> = [
    { x: 44, y: 240, parts: [["if ", AMBER], ["logged_in", CYAN], [":", INK2]] }, { x: 76, y: 274, parts: [["if ", AMBER], ["score >= 90", CYAN], [":", INK2]] },
    { x: 108, y: 308, parts: PY_CONDITIONS_SCENE_T8 }, { x: 76, y: 342, parts: [["else", AMBER], [":", INK2]] },
    { x: 108, y: 376, parts: PY_CONDITIONS_SCENE_T9 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the whole nested program, the bar follows the dive
          (the desktop truth) + the bindings — badge lands when stamped */}
      <PyCodePanel x={16} y={110} w={200} lineNumbers={false} size={16} active={t < 0.16 ? 0 : t < 0.5 ? 1 : 2}
        lines={[rows[0].parts, [...IND1, ...rows[1].parts], [...IND2, ...rows[2].parts], [...IND1, ...rows[3].parts], [...IND2, ...rows[4].parts]]} />
      <PyVarsTable x={228} y={110} w={146} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "logged_in", value: "True" }, { name: "score", value: "95" },
          ...(vWin > 0 ? [{ name: "badge", value: `\u2066${PY_CONDITIONS_SCENE_X2.trim()}\u2069`, fresh: true }] : [])]} />
      {/* the indentation ruler — depth lanes 1..3 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.2, duration: 0.5 }}>
        <Lbl x={325} y={240} size={16} fill={INK2}>{L.indentation}</Lbl>
        {[44, 76, 108].map((x, i) => (
          <g key={x}>
            <line x1={x} y1={246} x2={x} y2={390} stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="3 6" />
            <Lbl x={x} y={240} size={16} fill={INK2}>{`${i + 1}`}</Lbl>
          </g>
        ))}
      </motion.g>
      {/* the nested code — the inner else stays dim (not taken) */}
      {rows.map((r, i) => (
        <g key={i} opacity={i >= 3 ? 0.45 : 1}>
          <CRow x={r.x} y={r.y} delay={0.25 + i * 0.25} parts={r.parts} />
        </g>
      ))}
      {/* nested blocks light per depth */}
      <g opacity={0.35 + 0.65 * win(t, 0.24, 0.34)}>
        <GlowRect x={60} y={254} w={270} h={100} color={GREEN} />
      </g>
      <g opacity={win(t, 0.58, 0.68)}>
        <GlowRect x={92} y={294} w={230} h={30} color={GREEN} tint={0.2} />
      </g>
      <Lbl x={258} y={308} size={16} fill={ACC}>{L.deeper}</Lbl>
      {/* the badge value stamps below the ladder (the cell retired into
          the table row — the fresh edge there marks the landing) */}
      <g transform={`translate(195 412) scale(${1.4 - 0.4 * vWin}) translate(-195 -412)`} opacity={vWin}>
        <Lbl x={195} y={412} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X2.trim()}</Lbl>
      </g>
      <g opacity={win(t, 0.76, 0.84)}>
        <Check x={310} y={412} size={16} color={GREEN} />
      </g>
      {/* the dot dives one level deeper per beat, then climbs back */}
      <g transform={`translate(${dx} ${dy})`}><MDot /></g>
      <MCard>
        <Lbl x={195} y={518} size={16} weight={700} fill={ACC}>{L.s4Return}</Lbl>
        <Lbl x={195} y={550} size={16} fill={INK2}>{`${L.indentation} · ${L.deeper}`}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: choosing in one line ---------- */
export function StepTernary({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the ternary is ONE line of Python — the panel carries
          the score line + the whole statement in a single bar row (the
          old wrapped 2-row island retired; the bar needs the whole line) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={1} lines={[
        [["score", VIOLET], [" = ", INK2], ["72", AMBER]],
        <text key="ternary-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>label</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_CONDITIONS_SCENE_X3}</tspan>
          <tspan fill={AMBER}> if </tspan><tspan fill={CYAN}>score {">="} 60</tspan><tspan fill={AMBER}> else </tspan><tspan fill={DANGER}>{PY_CONDITIONS_SCENE_X4}</tspan>
        </text>,
      ]} />
      <PyVarsTable x={86} y={176} w={218} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "score", value: "72" }, { name: "label", value: `\u2066${PY_CONDITIONS_SCENE_X5.trim()}\u2069`, fresh: true }]} />
      {/* the lamp feeds the relay */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <MBulb x={195} y={272} />
        <motion.circle cx={195} cy={272} r={12} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.6] }} transition={{ delay: 0.9, duration: 0.9, times: [0, 0.45, 1] }} />
        <line x1={195} y1={284} x2={195} y2={300} stroke={INK3} strokeWidth={1.6} />
        <polygon points="195 296, 179 324, 211 324" fill={ACC} opacity={0.9} />
      </motion.g>
      {/* the flip — the beam tilts and settles on the true side */}
      <motion.g initial={{ rotate: 0 }} animate={{ rotate: [0, -9, 5, -9] }} transition={{ delay: 1.5, duration: 1.3, times: [0, 0.4, 0.7, 1], ease: "easeInOut" }} style={{ transformOrigin: "195px 330px" }}>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.5 }}>
          <Aura x={95} y={330} r={22} color={GREEN} pulse={false} />
        </motion.g>
        <line x1={95} y1={330} x2={295} y2={330} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
        <circle cx={95} cy={330} r={13} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <motion.circle cx={95} cy={330} r={13} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 2.0, duration: 0.4 }} />
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.4 }} transition={{ delay: 2.0, duration: 0.4 }}>
          <circle cx={295} cy={330} r={13} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <Lbl x={95} y={360} size={16} weight={700} fill={GREEN}>{L.trueChip}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.45] }} transition={{ delay: 1.3, duration: 1.2, times: [0, 0.5, 1] }}>
        <Lbl x={295} y={360} size={16} weight={700} fill={DANGER}>{L.falseChip}</Lbl>
      </motion.g>
      {/* the result stamps into the label cell */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <MCell x={120} y={340} w={150} name="label" />
      </motion.g>
      <MStamp x={195} y={383} delay={2.9}><Lbl x={195} y={383} size={18} weight={800} fill={GREEN}>{PY_CONDITIONS_SCENE_X5.trim()}</Lbl></MStamp>
      <MStamp x={350} y={344} delay={3.15}><Check x={350} y={344} size={16} color={GREEN} /></MStamp>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.ternaryLine}</Lbl>
        <Lbl x={195} y={508} size={16} fill={INK2}>{wrapLines(L.s5Hint)[0] ?? ""}</Lbl>
        <Lbl x={195} y={532} size={16} fill={INK2}>{wrapLines(L.s5Hint)[1] ?? ""}</Lbl>
      </MCard>
    </motion.g>
  );
}
