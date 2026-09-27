"use client";

/* ============================================================
   M65 — py-loops ambient loop (480×270, pure SMIL, 12s)
   The bead chain: a highlight window travels along a chain of
   five beads, one bead at a time (windowed animateMotion with
   discrete station holds). The item readout panel below shows
   the CURRENT bead's value — discrete holds swapping in sync
   (state-sync rulebook), and the output console gains one line
   per completed bead.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

const BEADS = ["تمر", "قهوة", "هيل", "سكر", "زنجبيل"];
const CHAIN_Y = 110;
const X0 = 70;
const STEP = 84;

/** discrete hold: fully visible exactly inside [at, until] */
function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  item: string;
  item2: string;
  output: string;
  oneBeadAt: string;
};

export const PY_LOOPS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    item: "العنصر",
    item2: "العنصر:",
    output: "الخرج:",
    oneBeadAt: "حبة واحدة في كل مرة",
  },
  en: {
    item: "item",
    item2: "item:",
    output: "output:",
    oneBeadAt: "one bead at a time",
  },
};

export function PyLoopsLoop({ lang }: AmbientSceneProps) {
  const L = PY_LOOPS_LOOP_TEXTS[lang ?? "ar"];
  /* each bead i is active during its fifth of the cycle */
  const seg = (i: number) => ({ start: 0.04 + i * 0.185, end: 0.04 + (i + 1) * 0.185 });
  /* the pointer rides the chain with station holds */
  const KP = [0];
  const KT = [0];
  for (let i = 0; i < BEADS.length; i++) {
    const s = seg(i).start + 0.02;
    KP.push(i / (BEADS.length - 1), i / (BEADS.length - 1));
    KT.push(s, seg(i).end - 0.02);
  }
  KP.push(1);
  KT.push(1);
  return (
    <Amb title="The loop window walking bead by bead; the item panel and output console follow it exactly">
      {/* the chain */}
      <line x1={X0 - 30} y1={CHAIN_Y} x2={X0 + (BEADS.length - 1) * STEP + 30} y2={CHAIN_Y} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.5} />
      {BEADS.map((b, i) => {
        const cx = X0 + i * STEP;
        const active = holdAnim(seg(i).start, seg(i).end);
        return (
          <g key={b}>
            <circle cx={cx} cy={CHAIN_Y} r={22} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
            <ALbl x={cx} y={CHAIN_Y + 1} size={12} fill="var(--ink-2)">
              {b}
            </ALbl>
            {/* the active glow */}
            <circle cx={cx} cy={CHAIN_Y} r={27} fill="none" stroke={VIOLET} strokeWidth={2} opacity={0}>
              <animate attributeName="opacity" values={active.values} keyTimes={active.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {/* the item pointer riding the chain */}
      <g>
        <path d="M -14 -34 C -9 -22 9 -22 14 -34" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round" />
        <line x1={0} y1={-22} x2={0} y2={-12} stroke={VIOLET} strokeWidth={1.8} />
        <rect x={-24} y={-52} width={48} height={20} rx={6} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.2} />
        <ALbl x={0} y={-41} size={12} fill={VIOLET}>
          {L.item}
        </ALbl>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${X0} ${CHAIN_Y} L ${X0 + (BEADS.length - 1) * STEP} ${CHAIN_Y}`} calcMode="linear" keyPoints={KP.map((v) => v.toFixed(4)).join(";")} keyTimes={KT.map((v) => v.toFixed(4)).join(";")} />
      </g>

      {/* the item readout — value swaps in sync with the pointer */}
      {BEADS.map((b, i) => {
        const h = holdAnim(seg(i).start + 0.01, seg(i).end);
        return (
          <g key={`r${b}`} opacity={0}>
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={240} y={186} size={12} fill={CYAN}>
              {`item = "${b}"`}
            </ALbl>
          </g>
        );
      })}

      {/* the output console — lines accumulate */}
      {BEADS.map((b, i) => {
        const h = holdAnim(seg(i).end, 1);
        return (
          <g key={`o${b}`} opacity={0}>
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={240 + (i % 3) * 90} y={226 + Math.floor(i / 3) * 20} size={12} fill={GREEN}>
              {`print(${i + 1})`}
            </ALbl>
          </g>
        );
      })}

      {/* console frame label */}
      <ALbl x={70} y={186} size={12} fill="var(--ink-2)">
        {L.item2}
      </ALbl>
      <ALbl x={70} y={226} size={12} fill="var(--ink-2)">
        {L.output}
      </ALbl>
      <rect x={58} y={172} width={384} height={66} rx={10} fill="none" stroke="var(--hairline)" strokeWidth={1.2} opacity={0.7} />
      <ALbl x={240} y={258} size={12} fill={AMBER}>
        {L.oneBeadAt}
      </ALbl>
    </Amb>
  );
}

export const PY_LOOPS_LOOP_LABELS = {
  ar: "نافذة الحلقة تمشي على عقد المسبحة حبةً حبة — ولوحة العنصر والمخرجات تتبعانها خطوة بخطوة",
  en: "The loop window walks the bead chain one bead at a time — the item panel and the output console follow it step for step",
};
