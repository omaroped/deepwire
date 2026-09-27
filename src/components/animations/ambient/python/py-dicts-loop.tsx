"use client";

/* ============================================================
   M68 — py-dicts ambient loop (480×270, pure SMIL, 11s)
   The hash jump: a key token arrives at the hash gate, the
   gate's dial spins briefly, then the token LEAPS over the
   cabinet straight to its matching drawer (no scanning past
   the others) — the drawer flashes as the value is read out.
   Two rounds: "المدينة" → "الرياض", then "العمر" → 27.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import { useMeasuredWidths } from "../../scene-text";
import type { AmbientSceneProps } from "../../registry";

const DUR = 11;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/* the cabinet: three drawers on the right */
const DRAWERS = [
  { y: 90, k: "الاسم", v: '"سارة"' },
  { y: 148, k: "المدينة", v: '"الرياض"' },
  { y: 206, k: "العمر", v: "27" },
];
const DX = 330;
const DW = 130;

/* the hash gate */
const GATE = { x: 150, y: 148 };

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  theCabinet: string;
};

export const PY_DICTS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    theCabinet: "الخزانة",
  },
  en: {
    theCabinet: "the cabinet",
  },
};

export function PyDictsLoop({ lang }: AmbientSceneProps) {
  const L = PY_DICTS_LOOP_TEXTS[lang ?? "ar"];
  /* round 1: key 2 (المدينة) [0.04–0.44]; round 2: key 3 (العمر) [0.54–0.94] */
  const rounds = [
    { t0: 0.04, t1: 0.44, di: 1 },
    { t0: 0.54, t1: 0.94, di: 2 },
  ];
  /* Q3.6 — measured key-pill widths (one hidden layer for all keys) */
  const [keyWidths, keyMeasure] = useMeasuredWidths(
    DRAWERS.map((d) => d.k),
    9,
    500,
    true
  );
  const pillW = keyWidths.map((kw) => Math.max(46, kw + 16));
  return (
    <Amb title="The key leaps through the hash gate straight to its drawer — no scanning">
      {keyMeasure}
      {/* the cabinet — Q3.6: pill widths MEASURED (no char-count guess) */}
      {DRAWERS.map((d, i) => (
        <g key={d.k}>
          <rect x={DX} y={d.y - 20} width={DW} height={40} rx={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
          <rect x={DX + 8} y={d.y - 30} width={pillW[i]} height={20} rx={6} fill={VIOLET} />
          <ALbl x={DX + 8 + pillW[i] / 2} y={d.y - 19.5} size={12} fill="var(--card)">
            {d.k}
          </ALbl>
          <ALbl x={DX + DW / 2} y={d.y + 6} size={12} fill="var(--ink-2)">
            {d.v}
          </ALbl>
        </g>
      ))}
      <ALbl x={DX + DW / 2} y={252} size={12} fill="var(--ink-2)">
        {L.theCabinet}
      </ALbl>

      {/* the hash gate */}
      <g>
        <rect x={GATE.x - 30} y={GATE.y - 30} width={60} height={60} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        {/* the dial */}
        <g transform={`translate(${GATE.x} ${GATE.y})`}>
          <g>
            <line x1={-4} y1={0} x2={13} y2={0} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
            <circle r={5.5} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} />
            {/* 1.1s tiles DUR=11 exactly (S294) — was 1.2s; begin stays (phase, not period) */}
            <animateTransform attributeName="transform" type="rotate" from="0" to="1080" dur="1.1s" begin="0.6s" repeatCount="none" />
          </g>
        </g>
        <ALbl x={GATE.x} y={GATE.y + 44} size={12} fill={AMBER}>
          hash()
        </ALbl>
      </g>

      {rounds.map((r, ri) => {
        const d = DRAWERS[r.di];
        const keyHold = holdAnim(r.t0, r.t0 + 0.18);
        const flight = holdAnim(r.t0 + 0.18, r.t0 + 0.3);
        const drawerFlash = holdAnim(r.t0 + 0.3, r.t1);
        return (
          <g key={ri}>
            {/* the key token at the gate */}
            <g opacity={0}>
              <animate attributeName="opacity" values={keyHold.values} keyTimes={keyHold.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={GATE.x - 44} y={GATE.y - 60} width={88} height={24} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
              <ALbl x={GATE.x} y={GATE.y - 48} size={12} fill={VIOLET}>
                {`"${d.k}"`}
              </ALbl>
            </g>
            {/* the flight arc over the other drawers */}
            <g opacity={0}>
              <animate attributeName="opacity" values={flight.values} keyTimes={flight.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <path d={`M ${GATE.x + 30} ${GATE.y} C ${250} ${GATE.y - 60} ${300} ${d.y} ${DX - 6} ${d.y}`} fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="4 4" />
              <path d={`M ${DX + 4} ${d.y} L ${DX - 8} ${d.y - 5} L ${DX - 8} ${d.y + 5} Z`} fill={GREEN} />
            </g>
            {/* the drawer flash + value readout */}
            <g opacity={0}>
              <animate attributeName="opacity" values={drawerFlash.values} keyTimes={drawerFlash.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={DX} y={d.y - 20} width={DW} height={40} rx={8} fill="none" stroke={GREEN} strokeWidth={2.2} />
              <ALbl x={150} y={250} size={12} fill={GREEN}>
                {`user["${d.k}"] → ${d.v}`}
              </ALbl>
            </g>
          </g>
        );
      })}
    </Amb>
  );
}

export const PY_DICTS_LOOP_LABELS = {
  ar: "المفتاح يعبر بوابة التجزئة فيقفز فوق الخزانة كاملة إلى درجه مباشرة — بلا مسح ولا بحث",
  en: "The key crosses the hash gate and leaps over the whole cabinet straight to its drawer — no scanning, no searching",
};
