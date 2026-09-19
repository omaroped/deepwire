"use client";

/* ============================================================
   M39 — Subnetting ambient loop (480×270, pure SMIL, 12s)
   The mask sweep: a 32-bit bar whose divider jumps /24 → /25
   → /26 (animateTransform with discrete plateaus). Below it,
   the address space re-blocks: 1 × 256 → 2 × 128 → 4 × 64,
   each state in its own Timed window; mask chips swap in step.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

/* 32 tiny cells */
const CELL = 10.5;
const GAP = 1.5;
const PITCH = CELL + GAP;
const X0 = 62;
const BAR_Y = 84;

/* divider positions (between cells) */
const DIV_24 = X0 + 24 * PITCH - GAP / 2;
const DIV_25 = X0 + 25 * PITCH - GAP / 2;
const DIV_26 = X0 + 26 * PITCH - GAP / 2;

const BLOCKS = { x: 62, w: 331, y: 150, h: 34 };

export function SubnettingLoop(_: AmbientSceneProps) {
  const tick = pulseAnim(0.32, 0.02, 0.08, 0.9);
  const tick2 = pulseAnim(0.62, 0.02, 0.08, 0.9);
  return (
    <Amb title="قناع الشبكة ينزلق من /24 إلى /26 فتنقسم مساحة العناوين إلى أربعة أحياء">
      <AChip x={90} y={40} label="/24 · 256" color="var(--ink-3)" fontSize={10.5} />
      <AChip x={392} y={40} label="/26" color="var(--net-green)" fontSize={10.5} />

      {/* the 32-bit bar */}
      {Array.from({ length: 32 }).map((_, i) => (
        <rect
          key={i}
          x={X0 + i * PITCH}
          y={BAR_Y}
          width={CELL}
          height={CELL}
          rx={2}
          fill={i < 26 ? "color-mix(in srgb, var(--net-cyan) 25%, var(--card))" : "color-mix(in srgb, var(--net-amber) 18%, var(--card))"}
          stroke={i < 26 ? "var(--net-cyan)" : "var(--net-amber)"}
          strokeWidth={0.9}
        />
      ))}

      {/* the divider jumps 24 → 25 → 26 */}
      <g>
        <line x1={DIV_24} y1={BAR_Y - 12} x2={DIV_24} y2={BAR_Y + CELL + 12} stroke="var(--danger)" strokeWidth={2.2}>
          <animateTransform
            attributeName="transform"
            type="translate"
            values={`0 0; 0 0; ${DIV_25 - DIV_24} 0; ${DIV_25 - DIV_24} 0; ${DIV_26 - DIV_24} 0; ${DIV_26 - DIV_24} 0`}
            keyTimes="0;0.3;0.34;0.6;0.64;1"
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
        </line>
      </g>

      {/* re-blocking the address space */}
      <Timed start={0} end={0.32} dur={DUR}>
        <rect x={BLOCKS.x} y={BLOCKS.y} width={BLOCKS.w} height={BLOCKS.h} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <ALbl x={BLOCKS.x + BLOCKS.w / 2} y={BLOCKS.y + BLOCKS.h / 2} size={12} fill="var(--ink-2)">
          1 × 256
        </ALbl>
      </Timed>
      <Timed start={0.34} end={0.6} dur={DUR}>
        <rect x={BLOCKS.x} y={BLOCKS.y} width={BLOCKS.w / 2 - 2} height={BLOCKS.h} rx={6} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.4} />
        <rect x={BLOCKS.x + BLOCKS.w / 2 + 2} y={BLOCKS.y} width={BLOCKS.w / 2 - 2} height={BLOCKS.h} rx={6} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.4} />
        <ALbl x={BLOCKS.x + BLOCKS.w / 4} y={BLOCKS.y + BLOCKS.h / 2} size={11} fill="var(--net-amber)">
          128
        </ALbl>
        <ALbl x={BLOCKS.x + (3 * BLOCKS.w) / 4} y={BLOCKS.y + BLOCKS.h / 2} size={11} fill="var(--net-amber)">
          128
        </ALbl>
      </Timed>
      <Timed start={0.64} end={1} dur={DUR}>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <rect
              x={BLOCKS.x + (k * BLOCKS.w) / 4 + (k === 0 ? 0 : 2)}
              y={BLOCKS.y}
              width={BLOCKS.w / 4 - 3}
              height={BLOCKS.h}
              rx={5}
              fill="var(--card)"
              stroke="var(--net-green)"
              strokeWidth={1.3}
            />
            <ALbl x={BLOCKS.x + ((k + 0.5) * BLOCKS.w) / 4} y={BLOCKS.y + BLOCKS.h / 2} size={11} fill="var(--net-green)">
              64
            </ALbl>
          </g>
        ))}
      </Timed>

      {/* transition ticks */}
      <rect x={DIV_25 - 30} y={BAR_Y + CELL + 16} width={60} height={0.01} fill="none" />
      <circle cx={DIV_25} cy={BAR_Y + CELL + 22} r={3.4} fill="var(--net-amber)">
        <animate attributeName="opacity" values={tick.values} keyTimes={tick.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>
      <circle cx={DIV_26} cy={BAR_Y + CELL + 22} r={3.4} fill="var(--net-green)">
        <animate attributeName="opacity" values={tick2.values} keyTimes={tick2.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>

      <ALbl x={227} y={226} size={11} fill="var(--ink-2)">
        ×2 ÷2
      </ALbl>
      <ALbl x={340} y={226} size={11} fill="var(--ink-2)">
        ×4 ÷4
      </ALbl>
      <ALbl x={110} y={254} size={10.5} fill="var(--ink-2)">
        62 usable / 64
      </ALbl>
    </Amb>
  );
}

export const SUBNETTING_LOOP_LABELS = {
  ar: "قناع /24 ينزلق إلى /26: تنقسم مساحة العناوين إلى شبكتين ثم أربع، وكل قسم 64 عنوانًا",
  en: "A /24 mask slides to /26: the address space splits into two then four subnets of 64",
};
