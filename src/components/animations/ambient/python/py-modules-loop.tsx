"use client";

/* ============================================================
   M72 — py-modules ambient loop (480×270, pure SMIL, 10s)
   The symbol flow: the module crate sits left; three symbol
   chips fly out through the import gate and land in the
   program's namespace shelf on the right — math.pi, math.sqrt,
   math.floor — each chip labeled with its full namespaced
   path. The gate's stamp pulses on each crossing.
   ============================================================ */

import React from "react";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 10;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-python)";

function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = Math.max(0, at);
  const u = Math.max(a + 0.04, until);
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((t) => (t <= a || t >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/* the module crate (left) */
const CRATE = { x: 110, y: 128 };
/* the import gate */
const GATE = { x: 250, y: 128 };
/* the shelf (right) */
const SHELF = { x: 380, y: 70 };

const SYMBOLS = ["pi", "sqrt()", "floor()"];

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  program: string;
  importMathSymbols: string;
};

export const PY_MODULES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    program: "البرنامج",
    importMathSymbols: "import math — الأسماء تعبر تحت سقف الوحدة",
  },
  en: {
    program: "program",
    importMathSymbols: "import math — symbols cross namespaced",
  },
};

export function PyModulesLoop({ lang }: AmbientSceneProps) {
  const L = PY_MODULES_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="Symbols flowing from the module crate through the import gate into the program's shelf">
      {/* the crate */}
      <g>
        <rect x={CRATE.x - 62} y={CRATE.y - 44} width={124} height={88} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <rect x={CRATE.x - 44} y={CRATE.y - 58} width={88} height={24} rx={8} fill={ACC} />
        <ALbl x={CRATE.x} y={CRATE.y - 45.5} size={11} fill="var(--card)">
          math
        </ALbl>
        {SYMBOLS.map((s, i) => (
          <rect key={s} x={CRATE.x - 48} y={CRATE.y - 12 + i * 22} width={96} height={17} rx={5} fill="var(--panel)" stroke={GREEN} strokeWidth={1.1} />
        ))}
        {SYMBOLS.map((s, i) => (
          <ALbl key={`t${s}`} x={CRATE.x} y={CRATE.y - 3.5 + i * 22} size={12} fill={GREEN}>
            {s}
          </ALbl>
        ))}
      </g>

      {/* the import gate */}
      <g>
        <rect x={GATE.x - 18} y={GATE.y - 34} width={36} height={68} rx={9} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <ALbl x={GATE.x} y={GATE.y - 48} size={12} fill={AMBER}>
          import
        </ALbl>
      </g>

      {/* the program shelf */}
      <g>
        <rect x={SHELF.x - 44} y={SHELF.y - 8} width={112} height={180} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <ALbl x={SHELF.x + 12} y={SHELF.y + 8} size={12} fill={CYAN}>
          {L.program}
        </ALbl>
        {SYMBOLS.map((s, i) => (
          <rect key={`sh${s}`} x={SHELF.x - 30} y={SHELF.y + 30 + i * 46} width={84} height={34} rx={7} fill="var(--panel)" stroke={GREEN} strokeWidth={1.4} />
        ))}
        {/* the names on the shelf — appear as chips land */}
        {SYMBOLS.map((s, i) => {
          const land = 0.16 + i * 0.28;
          const h = holdAnim(land, 1);
          return (
            <g key={`shl${s}`} opacity={0}>
              <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
              <ALbl x={SHELF.x + 12} y={SHELF.y + 47 + i * 46} size={12} fill={GREEN}>
                math.{s.replace("()", "")}
              </ALbl>
            </g>
          );
        })}
      </g>

      {/* the flying symbol chips */}
      {SYMBOLS.map((s, i) => {
        const t0 = 0.06 + i * 0.28;
        const t1 = t0 + 0.1;
        return (
          <g key={`fly${s}`}>
            <rect x={-26} y={-10} width={52} height={20} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
            <ALbl x={0} y={0.5} size={12} fill={GREEN}>
              {s}
            </ALbl>
            <animate attributeName="opacity" values={`0;0;1;1;0;0`} keyTimes={`0;${t0.toFixed(4)};${(t0 + 0.01).toFixed(4)};${(t1 - 0.01).toFixed(4)};${t1.toFixed(4)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
            <animateMotion
              dur={`${DUR}s`}
              repeatCount="indefinite"
              path={`M ${CRATE.x + 66} ${CRATE.y} L ${GATE.x - 20} ${GATE.y} L ${GATE.x + 20} ${GATE.y} L ${SHELF.x - 32} ${SHELF.y + 47 + i * 46}`}
              calcMode="linear"
              keyPoints={`0;0;0.42;1;1`}
              keyTimes={`0;${t0.toFixed(4)};${(t0 + 0.05).toFixed(4)};${t1.toFixed(4)};1`}
            />
          </g>
        );
      })}

      {/* the gate stamp pulses per crossing */}
      {SYMBOLS.map((_, i) => {
        const at = 0.06 + i * 0.28 + 0.05;
        const p = holdAnim(at, at + 0.05);
        return (
          <circle key={`g${i}`} cx={GATE.x} cy={GATE.y} r={26} fill="none" stroke={AMBER} strokeWidth={1.6} opacity={0}>
            <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      <ALbl x={240} y={252} size={12} fill="var(--ink-2)">
        {L.importMathSymbols}
      </ALbl>
    </Amb>
  );
}

export const PY_MODULES_LOOP_LABELS = {
  ar: "رموز تُسحب من صندوق الوحدة عبر بوابة import فتستقر في رف البرنامج بأسمائها المميزة الكاملة",
  en: "Symbols pulled from the module crate cross the import gate and settle on the program's shelf under their full namespaced names",
};
