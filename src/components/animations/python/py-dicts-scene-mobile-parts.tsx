"use client";
/* py-dicts MOBILE scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   The shared mobile primitives plus the later steps live here; the mobile
   scene file imports them back. Same 390×680 truth, same clocks, zero
   copied data. One importer: py-dicts-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Aura } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, clamp01, win, lerp, flyerAt, SlotDashed, Fade, Pop } from "./py-dicts-kit";
import { CodeTspan } from "../scene-text";
import {
  pyDictsTexts,
} from "./py-dicts-scene-texts"; /* ORDERS 18:00 — per-locale keys: AR truth + EN mirror */
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PyDictsLabels } from "./py-dicts-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const DANGER = "var(--danger)";

/* greedy wrap at 40 chars — lines stay inside the 358 px stage */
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

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [64, 86] : [62];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

export const tok = (s: string, pad = 26) => Math.round(0.52 * 16 * s.length) + pad;

/* a labeled drawer: violet key plate straddles the top edge */
export function MDrawer({ x, y, w = 240, h = 34, k, v, hot = false, platePop }: {
  x: number; y: number; w?: number; h?: number; k: string; v: string; hot?: boolean; platePop?: number;
}) {
  const pw = Math.max(52, tok(k, 20));
  const plate = (<g>
    <rect x={x + 10} width={pw} height={26} rx={8} fill={VIOLET} y={y - 13} />
    <Lbl x={x + 10 + pw / 2} y={y + 0.5} size={16} weight={700} fill="var(--card)">{k}</Lbl>
  </g>);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
      <rect x={x} y={y} width={w} height={h} rx={9} fill="none" stroke={hot ? ACC : "var(--hairline)"} strokeWidth={hot ? 2.4 : 1.6} />
      {platePop === undefined ? plate : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: platePop, ...EASE }}
          style={{ transformOrigin: `${x + 10 + pw / 2}px ${y}px` }}>{plate}</motion.g>
      )}
      <Lbl x={x + w / 2 + 24} y={y + h / 2 + 5} size={16} weight={600} fill={hot ? ACC : INK2}>{v}</Lbl>
      <line x1={x + w - 26} y1={y + h / 2} x2={x + w - 10} y2={y + h / 2} stroke={INK3} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/* the MISSING drawer: danger-dashed outline + danger key plate */
export function MMissing({ x, y, w = 240, h = 32, k }: { x: number; y: number; w?: number; h?: number; k: string }) {
  const pw = Math.max(52, tok(k, 20));
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={9} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
    <rect x={x + 10} width={pw} height={26} rx={8} fill={DANGER} opacity={0.92} y={y - 13} />
    <Lbl x={x + 10 + pw / 2} y={y + 0.5} size={16} weight={700} fill="var(--card)">{k}</Lbl>
  </g>);
}

/* amber queue stamp (insertion order 1,2,3) */
export function MStamp({ x, y, n }: { x: number; y: number; n: number }) {
  return (<g>
    <circle cx={x} cy={y} r={15} fill={AMBER} opacity={0.9} />
    <Lbl x={x} y={y + 1} size={16} weight={800} fill="var(--card)">{n}</Lbl>
  </g>);
}

/* flying key chip — origin-centered; the literal is a code island (Q3.5) */
export function MKeyChip({ w, label, color }: { w: number; label: string; color: string }) {
  return (
    <g data-dw-code="true">
      <rect x={-w / 2} width={w} height={32} rx={16} y={-32 / 2} fill="var(--card)" stroke={color} strokeWidth={1.6} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={16} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

const ORDER_Y = [286, 322, 358];
/* the pair chips EMERGE from the vars row they just landed in
   (the table IS the dict — rows grow pair by pair) and fly to
   their drawers below */
const ORDER_ORIGIN: Array<[number, number]> = [[210, 225], [210, 247], [210, 269]];

export function StepOrder({ labels: L, stepT }: { labels: PyDictsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const T = pyDictsTexts(L.lang);
  const pairs = T.T8;
  const keys = [T.T9, T.T10, T.T11];
  const landed = pairs.filter((_, i) => u >= i * 0.25 + 0.16);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the rebuilt-cabinet lines RUN (bar on line 1) + the
          user table that GROWS pair by pair — the fake MCode band
          retires (py-tuples idiom) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} contFrom={0}
        lines={[<text key="rebuild-1" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan>
          <CodeTspan text={T.T9} fill={GREEN} /><tspan fill={INK2}>{": …,"}</tspan>
        </text>,
        <text key="rebuild-2" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
          <CodeTspan text={T.T10} fill={GREEN} /><tspan fill={INK2}>{": …, "}</tspan>
          <CodeTspan text={T.T11} fill={GREEN} /><tspan fill={INK2}>{": … }"}</tspan>
        </text>]} />
      {/* D15 §8: user grows pair by pair in insertion order (python3 AR:
          {"الاسم": "سارة", "المدينة": "الرياض", "العمر": 27};
          EN: {"name": "سارة", "city": "الرياض", "age": 27}) —
          ONE variable, the grown dict across continuation rows (the
          full 3-pair value cannot fit one 358 u row at size 16) */}
      <PyVarsTable x={16} y={174} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={landed.map((p, i) => ({
          name: i === 0 ? "user" : "",
          value: i === 0 ? `{${landed.map((q, k) => `${keys[k]}: ${q.v}`).join(", ")}}` : `${keys[i]}: ${p.v}`,
          valueNode: <>{i === 0 ? "{" : null}<CodeTspan text={keys[i]} />{": "}<CodeTspan text={p.v} />{i === landed.length - 1 ? "}" : ","}</>,
          fresh: i === landed.length - 1 && u < 0.78,
        }))} />
      <Fade delay={0.4}>
        {/* ORDERS 23:24 item 4: the lane narrows 240 -> 200 and the
            stamps move 330 -> 300 — the player's right nav chevron
            (player chrome, left edge at viewBox x 325.9 @360 / 331
            @390, vertically centred) painted over stamp 3 (r 15 at
            cx 330 = right edge 345). At cx 300 the stamp clears the
            chevron by 10.9 u (9.5 px @360) and the drawer edge by
            10 u (8.7 px @360), both widths, both locales. */}
        {ORDER_Y.map((y) => (<SlotDashed key={y} x={75} y={y} w={200} h={30} />))}
      </Fade>
      {/* every frame a pure function of stepT: pair k lands in the table,
          its chip flies to drawer k, stamp k lands */}
      {pairs.map((p, i) => {
        const y = ORDER_Y[i];
        const op = win(u, i * 0.25 + 0.1, 0.08);
        const st = win(u, i * 0.25 + 0.16, 0.08);
        const fl = flyerAt(u, i);
        const fx = lerp(ORDER_ORIGIN[i][0], 195, fl.f);
        const fy = lerp(ORDER_ORIGIN[i][1], y + 15, fl.f);
        return (
          <g key={p.k}>
            <g opacity={op} transform={`translate(${-18 * (1 - op)} 0)`}>
              <MDrawer x={75} y={y} w={200} h={30} k={p.k} v={p.v} />
            </g>
            <g opacity={st} transform={`translate(300 ${y + 15}) scale(${0.5 + 0.5 * st})`}>
              <MStamp x={0} y={0} n={p.n} />
            </g>
            {fl.op > 0 ? (
              <g opacity={fl.op} transform={`translate(${fx} ${fy})`}>
                <MKeyChip w={tok(keys[i])} label={keys[i]} color={GREEN} />
              </g>
            ) : null}
          </g>
        );
      })}
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={AMBER}>{L.insertionOrder}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={506} size={16} weight={700} fill={AMBER}>print(user)</Lbl>
        </g>
        {/* print(user) — the rows highlight in the SAME insertion order
            (the desktop print-card truth, riding the note card) */}
        {pairs.map((p, i) => {
          const vis = win(u, 0.78 + i * 0.07, 0.05);
          return (
            <g key={`row-${i}`}>
              <rect x={36} y={525 + i * 26} width={318} height={22} rx={6} fill={GREEN} opacity={0.14 * vis} />
              <g data-dw-code="true" opacity={0.35 + 0.65 * vis}>
                <Lbl x={195} y={536 + i * 26} size={16} fill="var(--stage-ink)">
                  <CodeTspan text={keys[i]} fill={GREEN} /><tspan fill={INK2}>{": "}</tspan><CodeTspan text={p.v} fill={CYAN} />
                </Lbl>
              </g>
            </g>
          );
        })}
        <g opacity={win(u, 0.86, 0.06)}><Check x={338} y={506} size={17} color={GREEN} /></g>
      </MCard>
    </motion.g>
  );
}

const COMP_Y = [236, 290, 344];

export function StepComprehension({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the comprehension line RUNS (bar on it) + the squares
          table — the fake MCode band retires (py-tuples idiom) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[[["squares", VIOLET], [" = {", INK2], ["n", VIOLET], [": ", INK2],
          ["n**2", CYAN], [" for ", AMBER], ["n", VIOLET], [" in ", AMBER],
          ["(1, 2, 3)", CYAN], ["}", INK2]]]} />
      {/* the code line sweeps its glow as it executes — re-aligned
          to the shared panel's row band (y 112–140) */}
      <motion.rect x={24} y={112} width={90} height={28} rx={8} fill={ACC}
        initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.16, 0.1], x: [0, 130, 260] }}
        transition={{ delay: 0.5, duration: 2.0, times: [0, 0.5, 1], ease: "linear" }} />
      {/* D15 §8: squares binds once the expression finishes
          (python3: {n: n**2 for n in (1, 2, 3)} → {1: 1, 2: 4, 3: 9}) */}
      <Fade delay={2.3} y={8}>
        <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "squares", value: "\u2066{1: 1, 2: 4, 3: 9}\u2069", fresh: true }]} />
      </Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.6 }}>
        <Aura x={195} y={307} r={88} color={ACC} />
      </motion.g>
      {["1", "2", "3"].map((k, i) => (
        <motion.g key={k} initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.95 + i * 0.25, ...EASE }} style={{ transformOrigin: `195px ${COMP_Y[i] + 17}px` }}>
          <MDrawer x={75} y={COMP_Y[i]} k={k} v={["1", "4", "9"][i]} platePop={1.2 + i * 0.25} />
        </motion.g>
      ))}
      <Fade delay={2.55}><Chip x={195} y={412} label={L.comprehension} color={ACC} fontSize={16} h={28} /></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.comprehension}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={INK2}>{": "}</tspan>
            <tspan fill={CYAN}>n**2</tspan><tspan fill={AMBER}>{" for "}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={AMBER}>{" in "}</tspan>
            <tspan fill={CYAN}>{"(1, 2, 3)"}</tspan><tspan fill={INK2}>{"}"}</tspan>
          </Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>{"{ "}</tspan><tspan fill={CYAN}>{"1: 1,  2: 4,  3: 9"}</tspan><tspan fill={INK2}>{" }"}</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}
