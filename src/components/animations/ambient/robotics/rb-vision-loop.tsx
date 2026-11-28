"use client";

/* ============================================================
   Rb-vision ambient loop (480×270, pure SMIL, 24 s)
   One frame's journey in five Timed windows on the 24 s clock:
   the photo slides in (W1 0.02–0.16), the pixel grid fills in
   two waves (W2 0.18–0.34), the mug's edges glow (W3 0.36–0.52),
   feature crosses match against the reference chip (W4 0.54–0.70),
   the detection box snaps on while the decision arrow fires
   (W5 0.72–0.94). The whole board fades 0.94–0.97 (engine rule 3)
   and the next frame slides in — a seamless reset every 24 s.
   ============================================================ */

import React from "react";
export { RB_VISION_LOOP_LABELS } from "./rb-vision-loop-texts";
import { Amb, ALbl, Timed, AChip, PhaseDot, Ripple, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_VISION_LOOP_TEXTS, RB_VISION_LOOP_LABELS } from "./rb-vision-loop-texts";

const DUR = 24; /* L6 period: 24 s (was 12 s; every beat is a fraction of DUR) */

/* four pulses per period (one per 3 s) — the decision node's exact old
   rhythm (a GlowNode dur={3} would be a second clock), restated as
   keyTimes fractions of DUR; pulse seams are value-continuous. */
const PULSE_KT = "0;.125;.25;.375;.5;.625;.75;.875;1";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

/* the photo: frame, mug, table */
const FX = 96;
const FY = 56;
const FW = 120;
const FH = 120;
const MUG = { x: 132, y: 98, w: 44, h: 50 };
const HANDLE = "M 176 108 C 192 106 192 138 176 136";

/* detection + decision */
const BOX = { x: 118, y: 78, w: 84, h: 84 };
const ARROW = "M 206 132 C 290 132 330 150 392 150";
const NODE: [number, number] = [406, 150];

/* feature keypoints: photo crosses ↔ reference chip crosses */
const KEYS: Array<[number, number]> = [[154, 97], [183, 121], [140, 147]];
const MINI: Array<[number, number]> = [[324, 66], [344, 76], [318, 88]];
const MATCHES = KEYS.map((p, i) => `M ${p[0]} ${p[1]} L ${MINI[i][0]} ${MINI[i][1]}`);

/* 6×6 pixel grid over the photo; cells over the mug/handle run hot */
const CELLS: Array<{ x: number; y: number; hot: boolean }> = [];
for (let r = 0; r < 6; r++) {
  for (let c = 0; c < 6; c++) {
    CELLS.push({
      x: 97 + c * 20,
      y: 57 + r * 20,
      hot: (c >= 2 && c <= 3 && r >= 2 && r <= 4) || (c === 4 && (r === 2 || r === 3)),
    });
  }
}

/* a small feature cross */
function FCross({ x, y, s, color, w }: { x: number; y: number; s: number; color: string; w: number }) {
  return (
    <g stroke={color} strokeWidth={w} strokeLinecap="round">
      <line x1={x - s} y1={y} x2={x + s} y2={y} />
      <line x1={x} y1={y - s} x2={x} y2={y + s} />
    </g>
  );
}

export function RbVisionLoop({ lang }: AmbientSceneProps) {
  const L = RB_VISION_LOOP_TEXTS[lang ?? "ar"];
  /* the box lock-on flash */
  const snapFlash = pulseAnim(0.73, 0.02, 0.06, 0.25);
  return (
    <Amb title={L.ariaTitle}>
      <Timed start={0} end={0.97} dur={DUR}>
        <g>
          {/* W1 — the photo slides in and stays for the whole cycle */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="40 0;40 0;0 0;0 0;40 0"
              keyTimes="0;0.02;0.1;0.96;1"
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
            <rect x={FX} y={FY} width={FW} height={FH} rx={6} fill="var(--card)" stroke={ACC} strokeWidth={1.5} />
            <line x1={112} y1={152} x2={200} y2={152} stroke={INK3} strokeWidth={1.4} />
            <rect x={MUG.x} y={MUG.y} width={MUG.w} height={MUG.h} rx={5} fill="var(--panel)" stroke="var(--ink-2)" strokeWidth={2} />
            <path d={HANDLE} fill="none" stroke="var(--ink-2)" strokeWidth={2} strokeLinecap="round" />
            {/* W2 — the pixel grid fills: background wave, then the object */}
            <Timed start={0.19} end={0.92} dur={DUR}>
              <g>
                {CELLS.filter((p) => !p.hot).map((p, i) => (
                  <rect key={`c${i}`} x={p.x} y={p.y} width={18} height={18} fill={INK3} opacity={0.13} />
                ))}
              </g>
            </Timed>
            <Timed start={0.25} end={0.92} dur={DUR}>
              <g>
                {CELLS.filter((p) => p.hot).map((p, i) => (
                  <rect key={`h${i}`} x={p.x} y={p.y} width={18} height={18} fill={VIOLET} opacity={0.32} />
                ))}
              </g>
            </Timed>
            {/* W3 — the mug's edges glow where brightness jumps */}
            <Timed start={0.37} end={0.92} dur={DUR}>
              <g fill="none" stroke={VIOLET} strokeWidth={2.4} opacity={0.9} strokeLinecap="round">
                <rect x={MUG.x} y={MUG.y} width={MUG.w} height={MUG.h} rx={5} />
                <path d={HANDLE} />
              </g>
            </Timed>
          </g>

          {/* W4 — feature crosses match against the reference chip */}
          <Timed start={0.55} end={0.92} dur={DUR}>
            <g>
              <rect x={300} y={48} width={72} height={54} rx={4} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
              {MINI.map((p, i) => (
                <FCross key={`m${i}`} x={p[0]} y={p[1]} s={3.5} color={VIOLET} w={1.2} />
              ))}
            </g>
          </Timed>
          {KEYS.map((p, i) => (
            <Timed key={`k${i}`} start={0.56 + i * 0.02} end={0.92} dur={DUR}>
              <FCross x={p[0]} y={p[1]} s={5} color={VIOLET} w={1.6} />
            </Timed>
          ))}
          <Timed start={0.62} end={0.92} dur={DUR}>
            <g fill="none" stroke={CYAN} strokeWidth={1.3} strokeDasharray="3 4" opacity={0.75}>
              {MATCHES.map((d, i) => (
                <path key={`l${i}`} d={d} />
              ))}
            </g>
          </Timed>

          {/* W5 — the detection box snaps, then the decision arrow fires */}
          <Timed start={0.73} end={0.94} dur={DUR}>
            <g>
              <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={4} fill="none" stroke={GREEN} strokeWidth={2} />
              {[[115.5, 75.5], [199.5, 75.5], [115.5, 159.5], [199.5, 159.5]].map(([hx, hy], i) => (
                <rect key={`b${i}`} x={hx} y={hy} width={5} height={5} fill={GREEN} />
              ))}
            </g>
          </Timed>
          <g opacity={0}>
            <animate attributeName="opacity" values={snapFlash.values} keyTimes={snapFlash.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={4} fill={GREEN} />
          </g>
          <Timed start={0.75} end={0.94} dur={DUR}>
            <AChip x={240} y={196} label={L.boxLabel} color={GREEN} />
          </Timed>
          <Timed start={0.84} end={0.94} dur={DUR}>
            <g>
              <path d={ARROW} fill="none" stroke={GREEN} strokeWidth={1.8} strokeLinecap="round" />
              <path d="M 392 145 L 400 150 L 392 155 Z" fill={GREEN} />
            </g>
          </Timed>
          <Timed start={0.86} end={0.94} dur={DUR}>
            <g>
              <circle data-motion-map="node-core:decision-beat" cx={NODE[0]} cy={NODE[1]} r={5} fill={GREEN}>
                <animate attributeName="r" values="5;7.25;5;7.25;5;7.25;5;7.25;5" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;.45;1;.45;1;.45;1;.45;1" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              </circle>
              <circle data-motion-map="node-halo:decision-beat" cx={NODE[0]} cy={NODE[1]} r={12} fill="none" stroke={GREEN} strokeWidth={1} opacity={0.25}>
                <animate attributeName="r" values="10;16;10;16;10;16;10;16;10" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values=".35;0;.35;0;.35;0;.35;0;.35" keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" />
              </circle>
            </g>
          </Timed>
        </g>
      </Timed>

      {/* the decision dot rides the arrow (self-windowed) + landing ring */}
      <PhaseDot path={ARROW} start={0.85} travel={0.07} dur={DUR} color={GREEN} r={3.4} trail={true} />
      <Ripple x={NODE[0]} y={NODE[1]} start={0.87} dur={DUR} color={GREEN} maxR={30} />

      {/* one caption slot, five windows */}
      <Timed start={0.04} end={0.16} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill="var(--ink-2)">
          {L.capEnter}
        </ALbl>
      </Timed>
      <Timed start={0.2} end={0.34} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={VIOLET}>
          {L.capPixels}
        </ALbl>
      </Timed>
      <Timed start={0.38} end={0.52} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={VIOLET}>
          {L.capEdges}
        </ALbl>
      </Timed>
      <Timed start={0.56} end={0.7} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={CYAN}>
          {L.capFeatures}
        </ALbl>
      </Timed>
      <Timed start={0.75} end={0.93} dur={DUR}>
        <ALbl x={240} y={248} size={12} fill={GREEN}>
          {L.capVerdict}
        </ALbl>
      </Timed>
    </Amb>
  );
}
