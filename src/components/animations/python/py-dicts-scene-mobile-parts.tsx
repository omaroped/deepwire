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
  PY_DICTS_SCENE_T8, PY_DICTS_SCENE_T9, PY_DICTS_SCENE_T10, PY_DICTS_SCENE_T11,
  PY_DICTS_SCENE_X4, PY_DICTS_SCENE_X6,
} from "./py-dicts-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PyDictsLabels } from "./py-dicts-labels";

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
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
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

export function MCode({ h = 48, children }: { h?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={h} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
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

const ORDER_Y = [204, 244, 284];
const ORDER_ORIGIN: Array<[number, number]> = [[135, 146], [78, 176], [186, 176]];

export function StepOrder({ labels: L, stepT }: { labels: PyDictsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const pairs = PY_DICTS_SCENE_T8;
  const keys = [PY_DICTS_SCENE_T9, PY_DICTS_SCENE_T10, PY_DICTS_SCENE_T11];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      <MCode h={72}>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan>
          <CodeTspan text={PY_DICTS_SCENE_T9} fill={GREEN} /><tspan fill={INK2}>{": …,"}</tspan>
        </Lbl>
        <Lbl x={40} y={176} size={16} anchor="start" fill="var(--stage-ink)">
          <CodeTspan text={PY_DICTS_SCENE_T10} fill={GREEN} /><tspan fill={INK2}>{": …, "}</tspan>
          <CodeTspan text={PY_DICTS_SCENE_T11} fill={GREEN} /><tspan fill={INK2}>{": … }"}</tspan>
        </Lbl>
      </MCode>
      <Fade delay={0.4}>
        {ORDER_Y.map((y) => (<SlotDashed key={y} x={75} y={y} w={240} h={34} />))}
      </Fade>
      {pairs.map((p, i) => {
        const y = ORDER_Y[i];
        const op = win(u, i * 0.25 + 0.1, 0.08);
        const st = win(u, i * 0.25 + 0.16, 0.08);
        const fl = flyerAt(u, i);
        const fx = lerp(ORDER_ORIGIN[i][0], 195, fl.f);
        const fy = lerp(ORDER_ORIGIN[i][1], y + 17, fl.f);
        return (
          <g key={p.k}>
            <g opacity={op} transform={`translate(${-18 * (1 - op)} 0)`}>
              <MDrawer x={75} y={y} k={p.k} v={p.v} />
            </g>
            <g opacity={st} transform={`translate(330 ${y + 17}) scale(${0.5 + 0.5 * st})`}>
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
      <Fade delay={0.55}>
        <rect x={75} y={324} width={240} height={106} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <g data-dw-code="true">
          <Lbl x={88} y={342} size={16} weight={700} anchor="start" fill={AMBER}>print(user)</Lbl>
        </g>
        {pairs.map((p, i) => {
          const vis = win(u, 0.78 + i * 0.07, 0.05);
          return (
            <g key={`row-${i}`}>
              <rect x={84} y={358 + i * 24} width={222} height={20} rx={6} fill={GREEN} opacity={0.14 * vis} />
              <g data-dw-code="true" opacity={0.35 + 0.65 * vis}>
                <Lbl x={92} y={368 + i * 24} size={16} anchor="start" fill="var(--stage-ink)">
                  <CodeTspan text={keys[i]} fill={GREEN} /><tspan fill={INK2}>{": "}</tspan><CodeTspan text={p.v} fill={CYAN} />
                </Lbl>
              </g>
            </g>
          );
        })}
        <g opacity={win(u, 0.86, 0.06)}><Check x={338} y={342} size={17} color={GREEN} /></g>
      </Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={AMBER}>{L.insertionOrder}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} weight={700} fill={AMBER}>print(user)</Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)">
            <CodeTspan text={PY_DICTS_SCENE_T9} fill={GREEN} /><tspan fill={INK2}>{" → "}</tspan><CodeTspan text={PY_DICTS_SCENE_T10} fill={GREEN} />
            <tspan fill={INK2}>{" → "}</tspan><CodeTspan text={PY_DICTS_SCENE_T11} fill={GREEN} />
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

const COMP_Y = [196, 250, 304];

export function StepComprehension({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <MCode>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>squares</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={INK2}>{": "}</tspan>
          <tspan fill={CYAN}>n**2</tspan><tspan fill={AMBER}>{" for "}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={AMBER}>{" in "}</tspan>
          <tspan fill={CYAN}>{"(1, 2, 3)"}</tspan><tspan fill={INK2}>{"}"}</tspan>
        </Lbl>
      </MCode>
      <motion.rect x={24} y={122} width={90} height={40} rx={8} fill={ACC}
        initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.16, 0.1], x: [0, 130, 260] }}
        transition={{ delay: 0.5, duration: 2.0, times: [0, 0.5, 1], ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.6 }}>
        <Aura x={195} y={267} r={88} color={ACC} />
      </motion.g>
      {["1", "2", "3"].map((k, i) => (
        <motion.g key={k} initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.95 + i * 0.25, ...EASE }} style={{ transformOrigin: `195px ${COMP_Y[i] + 17}px` }}>
          <MDrawer x={75} y={COMP_Y[i]} k={k} v={["1", "4", "9"][i]} platePop={1.2 + i * 0.25} />
        </motion.g>
      ))}
      <Fade delay={2.55}><Chip x={195} y={386} label={L.comprehension} color={ACC} fontSize={16} h={28} /></Fade>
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
