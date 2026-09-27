"use client";

/* ============================================================
   M67 — py-lists ambient loop (480×270, pure SMIL, 10s)
   The living shelf: a new cell grows at the end (append), the
   shelf breathes wider, then the last cell lifts off (pop) and
   the shelf shrinks back — in-place mutation, endlessly. The
   len readout follows exactly (3 → 4 → 3), discrete holds.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-python)";

const BASE = ["تمر", "قهوة", "هيل"];
const NEW = "سكر";
const CELL = 88;
const Y = 150;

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
  state: string;
  growsAndShrinks: string;
};

export const PY_LISTS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    state: "الحالة:",
    growsAndShrinks: "تنمو وتنكمش في مكانها",
  },
  en: {
    state: "state:",
    growsAndShrinks: "grows and shrinks in place",
  },
};

export function PyListsLoop({ lang }: AmbientSceneProps) {
  const L = PY_LISTS_LOOP_TEXTS[lang ?? "ar"];
  /* phases: rest(3) [0–0.22] · append [0.26–0.5] · rest(4) [0.5–0.68] · pop [0.72–0.94] */
  const len3a = holdAnim(0.0, 0.24);
  const len4 = holdAnim(0.5, 0.7);
  const len3b = holdAnim(0.94, 1.0);
  const newX = 70 + 3 * CELL;
  return (
    <Amb title="The shelf breathing: a cell appends on, then pops off — the length follows exactly">
      {/* the three permanent cells */}
      {BASE.map((b, i) => (
        <g key={b}>
          <rect x={70 + i * CELL} y={Y - 30} width={CELL - 10} height={60} rx={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
          <ALbl x={70 + i * CELL + (CELL - 10) / 2} y={Y + 1} size={11} fill="var(--ink-2)">
            {b}
          </ALbl>
          <ALbl x={70 + i * CELL + (CELL - 10) / 2} y={Y + 44} size={12} fill="var(--ink-2)">
            {`${i}`}
          </ALbl>
        </g>
      ))}

      {/* the appended cell — grows in at index 3 during the append phase */}
      <g opacity={0}>
        <animate attributeName="opacity" values={len4.values} keyTimes={len4.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={newX} y={Y - 30} width={CELL - 10} height={60} rx={10} fill={ACC} opacity={0.12} />
        <rect x={newX} y={Y - 30} width={CELL - 10} height={60} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} />
        <ALbl x={newX + (CELL - 10) / 2} y={Y + 1} size={11} fill={GREEN}>
          {NEW}
        </ALbl>
        <ALbl x={newX + (CELL - 10) / 2} y={Y + 44} size={12} fill={GREEN}>
          3
        </ALbl>
      </g>

      {/* the shelf rail stretches when the new cell lands */}
      <line x1={62} y1={Y + 26} x2={70 + 3 * CELL - 2} y2={Y + 26} stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" />
      <line x1={newX - 6} y1={Y + 26} x2={newX + CELL - 12} y2={Y + 26} stroke={GREEN} strokeWidth={3} strokeLinecap="round" opacity={0}>
        <animate attributeName="opacity" values={len4.values} keyTimes={len4.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </line>

      {/* the append arrow + chip */}
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.26, 0.5).values} keyTimes={holdAnim(0.26, 0.5).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={`M ${newX + 34} ${Y - 52} L ${newX + 34} ${Y - 36}`} stroke={GREEN} strokeWidth={2} />
        <path d={`M ${newX + 34} ${Y - 30} L ${newX + 28} ${Y - 40} L ${newX + 40} ${Y - 40} Z`} fill={GREEN} />
        <ALbl x={newX + 34} y={Y - 62} size={12} fill={GREEN}>
          append
        </ALbl>
      </g>

      {/* the pop arrow + chip (the last cell lifts off) */}
      <g opacity={0}>
        <animate attributeName="opacity" values={holdAnim(0.72, 0.94).values} keyTimes={holdAnim(0.72, 0.94).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <path d={`M ${newX + 34} ${Y - 36} L ${newX + 34} ${Y - 52}`} stroke={AMBER} strokeWidth={2} />
        <path d={`M ${newX + 34} ${Y - 58} L ${newX + 28} ${Y - 48} L ${newX + 40} ${Y - 48} Z`} fill={AMBER} />
        <ALbl x={newX + 34} y={Y - 70} size={12} fill={AMBER}>
          pop
        </ALbl>
      </g>

      {/* len readout — discrete holds, never overlapping */}
      {[
        { hold: len3a, len: 3 },
        { hold: len4, len: 4 },
        { hold: len3b, len: 3 },
      ].map((s, i) => (
        <g key={i} opacity={0}>
          <animate attributeName="opacity" values={s.hold.values} keyTimes={s.hold.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          <ALbl x={330} y={230} size={11} fill={CYAN}>{`len(fruits) = ${s.len}`}</ALbl>
        </g>
      ))}

      <ALbl x={90} y={230} size={12} fill="var(--ink-2)">
        {L.state}
      </ALbl>
      <ALbl x={240} y={258} size={12} fill={ACC}>
        {L.growsAndShrinks}
      </ALbl>
    </Amb>
  );
}

export const PY_LISTS_LOOP_LABELS = {
  ar: "الرف يتنفس: append تزرع خلية جديدة في النهاية و pop ترفعها — والطول يتبع بدقة",
  en: "The shelf breathes: append plants a new cell at the end, pop lifts it off — the length follows exactly",
};
