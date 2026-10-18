"use client";

/* ============================================================
   Py-libraries ambient loop (480×270, pure SMIL, 12s)
   pip's quarter-clock: the PyPI cloud sits top-left, the
   project shelf bottom-right. Once per quarter a named library
   chip (requests · numpy · pandas · scikit-learn) flies the
   cloud → pip → slot route, lands with a GlowNode + Ripple and
   its slot fills for the rest of the cycle. Beneath the shelf
   a thin progress rail fills 0→1 across the whole cycle — the
   reset hides inside the end-of-cycle fade. One caption slot
   narrates each quarter's library. Sub-periods tile 12s; every
   begin offset sits on the 0.12s grid; the cycle closes clean.
   ============================================================ */

import React from "react";
export { PY_LIBRARIES_LOOP_LABELS } from "./py-libraries-loop-texts";
import { Amb, ALbl, AChip, Timed, PhaseDot, GlowNode, Ripple, windowKeyTimes, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_LIBRARIES_LOOP_TEXTS } from "./py-libraries-loop-texts";

const DUR = 12;
const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

/* the four pip-installed giants — one chip per quarter of the clock */
const LIBS = [
  { name: "requests", color: CYAN, slot: 0 },
  { name: "numpy", color: GREEN, slot: 1 },
  { name: "pandas", color: VIOLET, slot: 2 },
  { name: "scikit-learn", color: AMBER, slot: 3 },
];

/* geometry: cloud top-left · pip node mid-route · shelf bottom-right */
const CLOUD = { x: 100, y: 78 };
const PIP = { x: 200, y: 110 };
const SHELF = { x: 300, y: 150, w: 160, h: 64 };
const SLOT_Y = 170;
const RAIL = { x: 300, y: 224, w: 160, h: 5 };
const slotX = (i: number) => 308 + i * 37;

/* rail fill: grows 0→full across the cycle, returns to 0 inside the
   end-of-cycle fade — keyTimes built by the sanitizer (seam-clean) */
const RAIL_KT = sanitizeKeyTimes([0, 0.97, 1]).join(";");

export function PyLibrariesLoop({ lang }: AmbientSceneProps) {
  const L = PY_LIBRARIES_LOOP_TEXTS[lang ?? "ar"];
  const captions = [L.capRequests, L.capNumpy, L.capPandas, L.capSklearn];
  return (
    <Amb title={L.ariaTitle}>
      {/* the PyPI cloud (static furniture) */}
      <g>
        <ellipse cx={92} cy={54} rx={62} ry={30} fill="var(--card)" stroke={CYAN} strokeWidth={1.4} strokeDasharray="5 4" />
        <ALbl x={92} y={48} size={13} weight={700} fill={CYAN}>PyPI</ALbl>
        {[[66, 66], [94, 70], [120, 64]].map(([dx, dy]) => (
          <circle key={dx} cx={dx} cy={dy} r={2.4} fill={CYAN} opacity={0.5} />
        ))}
      </g>

      {/* the pip node the route threads through (label BELOW the corridor) */}
      <g>
        <circle cx={PIP.x} cy={PIP.y} r={13} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <ALbl x={PIP.x} y={PIP.y + 26} size={12} weight={700} fill={ACC}>pip</ALbl>
      </g>

      {/* the project shelf + four dashed slots */}
      <g>
        <rect x={SHELF.x} y={SHELF.y} width={SHELF.w} height={SHELF.h} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
        <ALbl x={380} y={136} size={12} fill={GREEN}>{L.env}</ALbl>
        {LIBS.map((lib) => (
          <rect key={lib.name} x={slotX(lib.slot)} y={SLOT_Y} width={30} height={22} rx={5} fill="none" stroke={INK3} strokeWidth={1.2} strokeDasharray="3 3" />
        ))}
      </g>

      {/* per quarter: the chip flies cloud → pip → slot, the slot fills,
          a GlowNode breathes on the landing and a Ripple broadcasts it */}
      {LIBS.map((lib, k) => {
        const depart = 0.02 + k * 0.25;
        const land = depart + 0.06;
        const ride = windowKeyTimes(depart, 0.06);
        const sx = slotX(lib.slot) + 15;
        const path = `M ${CLOUD.x} ${CLOUD.y} L 188 96 L ${sx} 181`;
        return (
          <g key={lib.name}>
            <Timed start={depart - 0.01} end={land + 0.05} dur={DUR}>
              <g>
                <animateMotion
                  dur={`${DUR}s`}
                  repeatCount="indefinite"
                  path={path}
                  calcMode="linear"
                  keyPoints={ride.keyPoints}
                  keyTimes={ride.keyTimes}
                />
                <AChip x={0} y={0} label={lib.name} color={lib.color} fontSize={12} />
              </g>
            </Timed>
            <Timed start={land} end={0.98} dur={DUR}>
              <rect x={slotX(lib.slot)} y={SLOT_Y} width={30} height={22} rx={5} fill={lib.color} opacity={0.3} />
            </Timed>
            <Timed start={land} end={0.98} dur={DUR}>
              <GlowNode x={sx} y={181} r={4} color={lib.color} dur={3} />
            </Timed>
            <Ripple x={sx} y={181} start={land} dur={DUR} color={lib.color} maxR={24} />
          </g>
        );
      })}

      {/* the progress rail: fills 0→1 across the cycle, resets in the fade */}
      <g>
        <rect x={RAIL.x} y={RAIL.y} width={RAIL.w} height={RAIL.h} rx={2.5} fill={INK3} opacity={0.3} />
        <Timed start={0} end={0.98} dur={DUR}>
          <rect x={RAIL.x} y={RAIL.y} width={RAIL.w} height={RAIL.h} rx={2.5} fill={ACC} opacity={0.85}>
            <animate attributeName="width" values={`0;${RAIL.w};0`} keyTimes={RAIL_KT} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        </Timed>
        <Timed start={0} end={0.98} dur={DUR}>
          <PhaseDot
            path={`M ${RAIL.x} ${RAIL.y + 2.5} L ${RAIL.x + RAIL.w} ${RAIL.y + 2.5}`}
            start={0.01}
            travel={0.96}
            dur={DUR}
            color={ACC}
            r={3.2}
            trail={false}
          />
        </Timed>
      </g>

      {/* one caption slot — each quarter narrates its library */}
      {captions.map((cap, k) => (
        <Timed key={k} start={k * 0.25} end={(k + 1) * 0.25} dur={DUR}>
          <ALbl x={150} y={248} size={12} fill="var(--ink-2)">{cap}</ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
