"use client";

/* ============================================================
   M34 — mac-address ambient loop (480×270, pure SMIL, 12s)
   The factory stamp: the six hex pairs of 3C:5A:B4:9F:1E:02
   stamp in one by one (staggered Timed windows), then the
   OUI / serial split reveals: divider + maker half / card half
   brackets glow for the last third of the cycle.
   SMIL laws: Timed windows span keyTimes [0,1] with 3% fades;
   every transition carries its own repeat; opacity only.
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const PAIRS = ["3C", "5A", "B4", "9F", "1E", "02"];

/* pair k stamps in at 0.04 + k * 0.075 of the cycle */
const stampStart = (k: number) => 0.04 + k * 0.075;

const BOX_W = 58;
const BOX_H = 44;
const GAP = 10;
const TOTAL_W = 6 * BOX_W + 5 * GAP; // 398
const START_X = (480 - TOTAL_W) / 2; // 41
const DIV_X = START_X + 3 * BOX_W + 2 * GAP + GAP / 2; // 240

export function MacAddressLoop(_: AmbientSceneProps) {
  return (
    <Amb title="عنوان MAC يُختَم زوجًا زوجًا ثم ينقسم إلى نصف المصنِّع ونصف البطاقة">
      <AChip x={120} y={44} label="48 bits" color="var(--net-amber)" fontSize={11.5} />
      <AChip x={356} y={44} label="IEEE OUI" color="var(--net-green)" fontSize={11.5} />

      {/* the six pairs stamping in sequence — colons stamp with
          their pair, so the address reads like it is being typed */}
      {PAIRS.map((p, k) => {
        const x = START_X + k * (BOX_W + GAP);
        const isOui = k < 3;
        const color = isOui ? "var(--net-green)" : "var(--net-violet)";
        return (
          <g key={p}>
            <Timed start={stampStart(k)} end={1} dur={DUR}>
              <rect x={x} y={100} width={BOX_W} height={BOX_H} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.6} />
              <ALbl x={x + BOX_W / 2} y={122} size={16} weight={700} fill={color}>
                {p}
              </ALbl>
              {k < 5 ? <ALbl x={x + BOX_W + GAP / 2} y={122} size={13} fill="var(--ink-2)">:</ALbl> : null}
            </Timed>
          </g>
        );
      })}

      {/* the split — reveals in the final third */}
      <Timed start={0.62} end={1} dur={DUR}>
        {/* divider */}
        <line x1={DIV_X} y1={88} x2={DIV_X} y2={156} stroke="var(--danger)" strokeWidth={2} strokeDasharray="5 5" />
        {/* maker bracket */}
        <path d={`M ${START_X} 166 L ${START_X} 158 L ${DIV_X - 14} 158 L ${DIV_X - 14} 166`} fill="none" stroke="var(--net-green)" strokeWidth={1.8} />
        <ALbl x={(START_X + DIV_X - 14) / 2} y={184} size={11.5} fill="var(--net-green)">
          OUI · المصنِّع
        </ALbl>
        {/* card bracket */}
        <path d={`M ${DIV_X + 14} 166 L ${DIV_X + 14} 158 L ${START_X + TOTAL_W} 158 L ${START_X + TOTAL_W} 166`} fill="none" stroke="var(--net-violet)" strokeWidth={1.8} />
        <ALbl x={(DIV_X + 14 + START_X + TOTAL_W) / 2} y={184} size={11.5} fill="var(--net-violet)">
          رقم البطاقة
        </ALbl>
      </Timed>

      {/* subtle full-address pulse right after the last stamp */}
      {(() => {
        const last = stampStart(5) + 0.075;
        const pulse = pulseAnim(Math.min(0.58, last), 0.03, 0.1, 0.35);
        return (
          <rect
            x={START_X - 8}
            y={92}
            width={TOTAL_W + 16}
            height={BOX_H + 16}
            rx={12}
            fill="none"
            stroke="var(--net-amber)"
            strokeWidth={1.6}
          >
            <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        );
      })()}

      <ALbl x={240} y={236} size={11} fill="var(--ink-2)">
        3C:5A:B4:9F:1E:02
      </ALbl>
    </Amb>
  );
}

export const MAC_ADDRESS_LOOP_LABELS = {
  ar: "أزواج العنوان الستة تُختَم واحدًا بعد الآخر ثم ينقسم إلى نصف المصنِّع ونصف البطاقة",
  en: "The six pairs stamp in one after another, then the address splits into maker half and card half",
};
