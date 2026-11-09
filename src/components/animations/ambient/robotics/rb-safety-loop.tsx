"use client";

/* ============================================================
   Rb-safety ambient loop (480×270, pure SMIL, 24 s)
   Two facing panels + one verdict, all on the 24 s clock:
   LEFT — the industrial giant: an amber arm swings at full
   speed forever (12 integer swings tile the 24 s period — the
   same 2 s beat, one clock, seamless at the wrap)
   inside a hatched fence zone (pattern id rb-safety-hatch),
   speed streaks constant.
   RIGHT — the fenceless colleague: the worker dot walks in on
   its 24 s window (nearest ≈ 0.50, then away); the cobot's
   rotate values ride the same window — wide fast swings shrink
   to a full stop while the worker is close, then ramp back up.
   LAST QUARTER — the verdict chip fades in under both panels:
   safety is a property of the application.
   ============================================================ */

import React from "react";
export { RB_SAFETY_LOOP_LABELS } from "./rb-safety-loop-texts";
import { Amb, ALbl, AChip, Timed, PhaseDot, Ripple } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_SAFETY_LOOP_TEXTS, RB_SAFETY_LOOP_LABELS } from "./rb-safety-loop-texts";

const DUR = 24;
const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";

/* LEFT panel — fenced industrial arm: 12 integer swings per the ONE 24 s
   period (keyTimes = k/24, same 2 s beat; first key = last key closes
   the wrap, so the constant speed is seamless by construction) */
const IND_T = "0;0.0417;0.0833;0.125;0.1667;0.2083;0.25;0.2917;0.3333;0.375;0.4167;0.4583;0.5;0.5417;0.5833;0.625;0.6667;0.7083;0.75;0.7917;0.8333;0.875;0.9167;0.9583;1";
const IND_SH = "-28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198; 28 135 198; -28 135 198";
const IND_EL = "22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168; -22 135 168; 22 135 168";

/* RIGHT panel — cobot rotate values keyed to the worker's 24 s window:
   fast (±24, 3.84 s period) → shrinking swings → full stop 0.47–0.58 → ramp back */
const COBOT_T = "0;0.08;0.16;0.24;0.32;0.4;0.47;0.58;0.66;0.74;0.8;0.88;0.96;1";
const COBOT_SH =
  "-24 336 198; 24 336 198; -24 336 198; 24 336 198; -18 336 198; 10 336 198; 0 336 198; 0 336 198; 6 336 198; -14 336 198; 20 336 198; -24 336 198; 24 336 198; -24 336 198";
const COBOT_EL =
  "12 336 170; -12 336 170; 12 336 170; -12 336 170; 9 336 170; -5 336 170; 0 336 170; 0 336 170; -3 336 170; 7 336 170; -10 336 170; 12 336 170; -12 336 170; 12 336 170";

/* the worker's walk: toward on the first half of the window, away on the second */
const WORKER = "M 444 200 L 306 200 L 444 200";

export function RbSafetyLoop({ lang }: AmbientSceneProps) {
  const L = RB_SAFETY_LOOP_TEXTS[lang ?? "ar"];
  return (
    <Amb title={L.ariaTitle}>
      <defs>
        {/* the fence hatch — unique id */}
        <pattern id="rb-safety-hatch" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect x={0} y={0} width={8} height={8} fill={AMBER} opacity={0.06} />
          <line x1={0} y1={0} x2={0} y2={8} stroke={AMBER} strokeWidth={1.6} opacity={0.3} />
        </pattern>
      </defs>

      {/* panel divider */}
      <line x1={240} y1={84} x2={240} y2={232} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.5} />

      {/* ---------- LEFT · the caged giant: full speed behind the hatch ---------- */}
      <rect x={60} y={112} width={150} height={90} fill="url(#rb-safety-hatch)" stroke={AMBER} strokeWidth={1.6} strokeDasharray="6 4" />
      <line x1={52} y1={206} x2={228} y2={206} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
      {/* constant speed streaks over the swing zone */}
      <path d="M 88 168 A 56 56 0 0 1 182 168" fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.6} />
      <path d="M 81 164 A 64 64 0 0 1 189 164" fill="none" stroke={AMBER} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.35} />
      <rect x={121} y={200} width={28} height={6} rx={3} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
      <g>
        <animateTransform attributeName="transform" type="rotate" values={IND_SH} keyTimes={IND_T} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={135} y1={198} x2={135} y2={168} stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
        <circle cx={135} cy={198} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values={IND_EL} keyTimes={IND_T} dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={135} y1={168} x2={135} y2={146} stroke={AMBER} strokeWidth={4} strokeLinecap="round" />
          <path d="M 129 144 L 129 136 L 133 133 M 141 144 L 141 136 L 137 133" fill="none" stroke={AMBER} strokeWidth={1.8} strokeLinecap="round" />
          <circle cx={135} cy={168} r={3.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
        </g>
      </g>

      {/* ---------- RIGHT · the fenceless colleague: slows, stops, resumes ---------- */}
      <line x1={252} y1={206} x2={448} y2={206} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
      <line x1={306} y1={200} x2={444} y2={200} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 6" opacity={0.5} />
      {/* speed streaks: strong while fast, gone while stopped, back on resume */}
      <Timed start={0.01} end={0.34} dur={DUR}>
        <g>
          <path d="M 304 160 A 50 50 0 0 1 368 160" fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.7} />
          <path d="M 296 150 A 62 62 0 0 1 376 150" fill="none" stroke={GREEN} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.4} />
        </g>
      </Timed>
      <Timed start={0.62} end={0.99} dur={DUR}>
        <g>
          <path d="M 304 160 A 50 50 0 0 1 368 160" fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.7} />
          <path d="M 296 150 A 62 62 0 0 1 376 150" fill="none" stroke={GREEN} strokeWidth={1.4} strokeDasharray="4 7" opacity={0.4} />
        </g>
      </Timed>
      <rect x={322} y={200} width={28} height={6} rx={3} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
      <g>
        <animateTransform attributeName="transform" type="rotate" values={COBOT_SH} keyTimes={COBOT_T} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={336} y1={198} x2={336} y2={170} stroke={CYAN} strokeWidth={5} strokeLinecap="round" />
        <circle cx={336} cy={198} r={4.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values={COBOT_EL} keyTimes={COBOT_T} dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={336} y1={170} x2={336} y2={148} stroke={CYAN} strokeWidth={4} strokeLinecap="round" />
          <path d="M 330 146 L 330 138 L 334 135 M 342 146 L 342 138 L 338 135" fill="none" stroke={CYAN} strokeWidth={1.8} strokeLinecap="round" />
          <circle cx={336} cy={170} r={3.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
        </g>
      </g>
      {/* the safety stop moment */}
      <Ripple x={336} y={160} start={0.47} dur={DUR} color={GREEN} maxR={26} />
      {/* the worker: walks in on the 24 s window, nearest ≈ 0.50, then away */}
      <PhaseDot path={WORKER} start={0.06} travel={0.88} dur={DUR} color={ACC} r={4.5} trail={false} />

      {/* ---------- panel captions ---------- */}
      <ALbl x={126} y={88} size={12} fill="var(--ink-2)">
        {L.capCaged}
      </ALbl>
      <ALbl x={354} y={88} size={12} fill="var(--ink-2)">
        {L.capCobot}
      </ALbl>

      {/* ---------- LAST QUARTER · the verdict under both panels ---------- */}
      <Timed start={0.76} end={0.99} dur={DUR}>
        <AChip x={240} y={246} label={L.verdict} color={GREEN} />
      </Timed>
    </Amb>
  );
}
