"use client";

/* ============================================================
   Subnetting ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE idea (§6 L1): the mask walk — a /24 block of 256
   addresses whose prefix steps /24 → /25 → /26; at each step the
   divider moves, the address space re-blocks (1 × 256 → 2 × 128 →
   4 × 64) and the bar's network/host colouring follows the ACTIVE
   prefix. Real IPv4 math throughout: sizes 2^(32−p), counts 2^(p−24),
   62 usable at /26. Every SMIL string and every geometric constant
   is computed in subnetting-loop-samples.ts (the accepted D12/D16-nat
   pattern) — this file renders by reference.

   SEAM (L4): every Timed window rests at opacity 0 on BOTH cycle
   ends (the /26 register empties across the wrap); the transition
   ticks are 0.10-span pulses strictly inside (0,1) — the old
   1.0-unit falls crossed the wrap and jumped at the seam. The
   divider MOVES by three static lines swapping per-window opacity —
   the original animateTransform is retired (composition-safe: no
   transform animation anywhere).

   FILL (L2): the bar spans 385.7 px = 80.4 % of the stage.

   LABELS (Law 2): below 520 px the 480-wide stage renders ≈ 340 px,
   so text lands near 0.71 × its units — every label goes through
   fs() = ×1.42 in the small mode, so the smallest 12 u label
   RENDERs ≈ 12 px at 390 — ≥ 11 px (the nat/D4l law).

   LANG (Law 1): the title routes through SUBNETTING_LOOP_TEXTS[lang].
   The numeric tokens (1 × 256, 128, 64, ×2 ÷2, 62 usable / 64) are
   language-neutral math tokens (R6).
   ============================================================ */

import React from "react";
export { SUBNETTING_LOOP_LABELS } from "./subnetting-loop-texts";
import { Amb, ALbl, AChip, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { SUBNETTING_LOOP_LABELS, SUBNETTING_LOOP_TEXTS } from "./subnetting-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  CELLS, CELL, PITCH, X0, BAR_Y,
  PREFIX_WINDOWS, bitIsNetwork, DIVS,
  BLOCKS, blockRects, blockLabelX,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, TICKS,
  RATIO_LABELS, USABLE_LABEL,
} from "./subnetting-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: one full /24 → /26 walk with two jumps — inside the
   §6 20–40 s rhythm. */
export const DUR = 24;

export function SubnettingLoop({ lang }: AmbientSceneProps) {
  const L = SUBNETTING_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8.5 px — scale ×1.42 so it RENDERs ≥ 12 px at
     390 (the accepted rb-ik/nat law). */
  const small = useNarrowViewport(520);
  const fs = (u: number): number => (small ? u * 1.42 : u);

  return (
    <Amb title={L.t1}>
      <AChip x={90} y={40} label="/24 · 256" color="var(--ink-3)" fontSize={fs(12)} />
      <AChip x={392} y={40} label="/26" color="var(--net-green)" fontSize={fs(12)} />

      {/* the 32-bit bar — one colour-correct group per prefix window:
          the network/host split follows the ACTIVE prefix (Law 1) */}
      {PREFIX_WINDOWS.map(({ p, start, end }) => (
        <Timed key={p} start={start} end={end} dur={DUR}>
          {Array.from({ length: CELLS }).map((_, i) => (
            <rect
              key={i}
              x={X0 + i * PITCH}
              y={BAR_Y}
              width={CELL}
              height={CELL}
              rx={2}
              fill={
                bitIsNetwork(i, p)
                  ? "color-mix(in srgb, var(--net-cyan) 25%, var(--card))"
                  : "color-mix(in srgb, var(--net-amber) 18%, var(--card))"
              }
              stroke={bitIsNetwork(i, p) ? "var(--net-cyan)" : "var(--net-amber)"}
              strokeWidth={0.9}
            />
          ))}
        </Timed>
      ))}

      {/* the divider — three STATIC lines, one per prefix, swapping
          per-window opacity (the animateTransform is retired) */}
      {DIVS.map(({ p, x }) => {
        const w = PREFIX_WINDOWS.find((w) => w.p === p)!;
        return (
          <Timed key={p} start={w.start} end={w.end} dur={DUR}>
            <line x1={x} y1={BAR_Y - 12} x2={x} y2={BAR_Y + CELL + 12} stroke="var(--danger)" strokeWidth={2.2} />
          </Timed>
        );
      })}

      {/* re-blocking the address space — per-prefix windows */}
      {PREFIX_WINDOWS.map(({ p, start, end }) => (
        <Timed key={`b${p}`} start={start} end={end} dur={DUR}>
          {blockRects(p).map((r, k) => (
            <g key={k}>
              <rect
                x={r.x}
                y={BLOCKS.y}
                width={r.w}
                height={BLOCKS.h}
                rx={p === 24 ? 6 : p === 25 ? 6 : 5}
                fill="var(--card)"
                stroke={p === 24 ? "var(--ink-3)" : p === 25 ? "var(--net-amber)" : "var(--net-green)"}
                strokeWidth={p === 24 ? 1.4 : 1.3}
              />
              <ALbl x={blockLabelX(p, k)} y={BLOCKS.y + BLOCKS.h / 2} size={fs(p === 24 ? 13 : 12)} fill={p === 24 ? "var(--ink-2)" : p === 25 ? "var(--net-amber)" : "var(--net-green)"}>
                {p === 24 ? "1 × 256" : `${r.size}`}
              </ALbl>
            </g>
          ))}
        </Timed>
      ))}

      {/* transition ticks — 0.10-span pulses strictly inside (0,1) */}
      {TICKS.map((t, i) => {
        const tick = pulseAnim(t.at, PULSE_RISE, PULSE_HOLD, PULSE_FALL);
        return (
          <circle key={i} cx={t.x} cy={BAR_Y + CELL + 22} r={3.4} fill={t.color === "amber" ? "var(--net-amber)" : "var(--net-green)"}>
            <animate attributeName="opacity" values={tick.values} keyTimes={tick.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      {/* the ×2 / ×4 readout + the usable-hosts truth */}
      {RATIO_LABELS.map((r, i) => (
        <ALbl key={i} x={r.x} y={r.y} size={fs(12)} fill="var(--ink-2)">
          {r.text}
        </ALbl>
      ))}
      <ALbl x={USABLE_LABEL.x} y={USABLE_LABEL.y} size={fs(12)} fill="var(--ink-2)">
        {USABLE_LABEL.text}
      </ALbl>
    </Amb>
  );
}
