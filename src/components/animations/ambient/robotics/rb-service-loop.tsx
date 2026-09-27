"use client";

/* ============================================================
   M50 — rb-service ambient loop (480×270, pure SMIL, 14s)
   The service round: a delivery cart rides a rectangular route
   passing four stations (home, hospital, hotel, farm). The cart
   HOLDS at each station (windowed keyPoints on animateMotion —
   holds built from exact perimeter fractions), and each station
   pulses exactly while the cart is parked there (causal).
   ============================================================ */

import React from "react";
export { RB_SERVICE_LOOP_LABELS } from "./rb-service-loop-texts";
import { Amb, ALbl, pulseAnim, cl01 } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SERVICE_LOOP_TEXTS, RB_SERVICE_LOOP_LABELS, STATIONS } from "./rb-service-loop-texts";

const DUR = 14;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const ACC = "var(--mod-robotics)";

/* the route: a rectangular loop (clockwise)
   perimeter = 2*(300 + 60) = 720 units
   stations at exact perimeter fractions:
     home     (165, 150)  → 75/720
     hospital (390, 180)  → 330/720
     hotel    (240, 210)  → 510/720
     farm     (90, 180)   → 660/720  */
const ROUTE = "M 90 150 L 390 150 L 390 210 L 90 210 Z";

const DWELL = 0.03; /* park duration as cycle fraction */

/* piecewise keyPoints/keyTimes: travel → hold at station → travel */
const stops = STATIONS.map((s) => cl01(s.frac));
const KP_LIST = [0];
const KT_LIST = [0];
for (const f of stops) {
  const a = Math.max(0.001, f - DWELL);
  KP_LIST.push(a, f);
  KT_LIST.push(a, f);
}
KP_LIST.push(1);
KT_LIST.push(1);
const CART_KP = KP_LIST.map((v) => v.toFixed(4)).join(";");
const CART_KT = KT_LIST.map((v) => v.toFixed(4)).join(";");

export function RbServiceLoop({ lang }: AmbientSceneProps) {
  const L = RB_SERVICE_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title="A service cart making its rounds: home, hospital, hotel, farm — pausing at each">
      {/* the route */}
      <path d={ROUTE} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 6" opacity={0.6} />

      {STATIONS.map((s) => {
        /* pulse while parked: begins at arrival, ends just after departure */
        const p = pulseAnim(Math.max(0, s.frac - DWELL), 0.008, DWELL + 0.012, 1);
        return (
          <g key={s.en}>
            <circle cx={s.x} cy={s.y} r={11} fill="var(--card)" stroke={ACC} strokeWidth={1.5} />
            <circle cx={s.x} cy={s.y} r={4.5} fill={ACC}>
              <animate
                attributeName="fill"
                values={`${ACC};${GREEN};${GREEN};${ACC}`}
                keyTimes={`0;${Math.max(0, s.frac - DWELL).toFixed(4)};${cl01(s.frac).toFixed(4)};1`}
                dur={`${DUR}s`}
                repeatCount="indefinite"
              />
            </circle>
            {/* arrival halo — causal with the cart hold */}
            <circle cx={s.x} cy={s.y} r={12} fill="none" stroke={GREEN} strokeWidth={1.2} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
            <ALbl x={s.x} y={s.y <= 150 ? s.y - 24 : s.y + 30} size={12} fill="var(--ink-2)">
              {lang === "ar" ? s.ar : s.en}
            </ALbl>
          </g>
        );
      })}

      {/* the cart — windowed holds at each station */}
      <g>
        <rect x={-13} y={-8} width={26} height={16} rx={5} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <rect x={-6} y={-4} width={12} height={8} rx={2} fill={CYAN} opacity={0.25} />
        <circle cx={-6} cy={9} r={3} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        <circle cx={6} cy={9} r={3} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={ROUTE} calcMode="linear" keyPoints={CART_KP} keyTimes={CART_KT} />
      </g>

      <ALbl x={240} y={112} size={12} fill="var(--ink-2)">
        {L.theServiceRound}
      </ALbl>
    </Amb>
  );
}
