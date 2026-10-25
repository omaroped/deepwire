"use client";

/* ============================================================
   Py-dicts ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-c).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE key lookup. Beginning: the dict
   sits complete — every pair (key → value) on its drawer (2 s).
   Middle: the asked key stands at the lookup gate (3.8 s), then
   the lookup visits the pairs IN ORDER — pair 0 compares and
   misses (4 s), pair 1 compares and HITS (4 s) — and the scan
   stops there (a dict never looks past its match). End: the
   matched pair answers and its value comes back to the gate
   (6.6 s), then the lookup clears and the dict sits complete
   again — the cycle closes where it began.

   L5 truthful motion: the schedule is computed by
   src/lib/python/dicts-clock.ts over the REAL dict (miss, hit,
   early exit) — the same pure module the CI law
   (tests/ci/py-dicts-loop.test.mjs) asserts against. No ad-hoc
   times in this file; the windows ARE the lookup.

   L4 seamless restart by construction: by 20.4 s every window
   has faded closed and the stage is the complete dict again —
   the last frame EQUALS the first frame (no jump, no crossfade).

   L3 captions: the ask window holds 11.4 s, each compare window
   3.6 s and the answer window 6.2 s FULL contrast after the
   0.2 s edge fades (floor 2.5); the bottom caption is static
   (always full contrast).

   L2 fill: gate + trace + cabinet form one connected ensemble
   spanning ~80 % of the stage width (74→460 of 480).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. py-dicts declares no motionIdeas in content, so this
   file holds no motion-map claims and preserves the
   inherited SMIL inventory exactly (1 animateTransform, 3
   animate, 0 animateMotion — the motion-map baseline identity).
   ============================================================ */

import React from "react";
export { PY_DICTS_LOOP_LABELS } from "./py-dicts-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import { useMeasuredWidths } from "../../scene-text";
import type { AmbientSceneProps } from "../../registry";
import { DRAWERS, PY_DICTS_LOOP_TEXTS, PY_DICTS_LOOP_LABELS, PY_DICTS_LOOP_TITLES } from "./py-dicts-loop-texts";
import { PY_LOOP_DUR, FADE_S, frac } from "@/lib/python/iteration";
import { compareSteps, askWindow, answerWindow, FOUND } from "@/lib/python/dicts-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DX = 330;
const DW = 130;
const MID_X = 270; /* the lookup trace's elbow between gate and cabinet */

/* the lookup gate */
const GATE = { x: 104, y: 148 };

/** discrete hold: fully visible exactly inside [at, until]
 *  (module windows → SMIL), symmetric FADE_S edge fades */
function holdAnim(atS: number, untilS: number, fade = FADE_S): { values: string; keyTimes: string } {
  const f = (t: number) => Math.min(1, Math.max(0, t / DUR));
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([0, f(a), f(Math.min(a + fade, u)), f(Math.max(u - fade, a + fade)), f(u), 1]);
  const vals = kts.map((t) => (t <= f(a) || t >= f(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

export function PyDictsLoop({ lang }: AmbientSceneProps) {
  const L = PY_DICTS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE lookup, from the pure module — the same numbers the CI law checks */
  const steps = compareSteps();
  const ask = askWindow();
  const ans = answerWindow();
  const found = FOUND; /* the pair that answers — its value comes back */
  const chipH = holdAnim(ask.at, ask.until);
  const ansH = holdAnim(ans.at, ans.until);
  /* the gate dial runs the lookup engine from the ask to the hit —
     three full turns, ending where it began (1080 ≡ 0 mod 360) */
  const dial = { values: "0;0;1080;1080", keyTimes: [0, frac(ask.at), frac(ask.until), 1].join(";") };
  /* Measured key-pill widths (one hidden layer for all keys) */
  const [keyWidths, keyMeasure] = useMeasuredWidths(
    DRAWERS.map((d) => d.k),
    9,
    500,
    true
  );
  const pillW = keyWidths.map((kw) => Math.max(46, kw + 16));
  return (
    <Amb title={PY_DICTS_LOOP_TITLES[lang ?? "ar"]}>
      {keyMeasure}
      {/* the cabinet — pill widths MEASURED (no char-count guess) */}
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

      {/* the lookup gate — the dial runs while the lookup computes */}
      <g>
        <rect x={GATE.x - 30} y={GATE.y - 30} width={60} height={60} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <g transform={`translate(${GATE.x} ${GATE.y})`}>
          <g>
            <line x1={-4} y1={0} x2={13} y2={0} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
            <circle r={5.5} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} />
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={dial.values}
              keyTimes={dial.keyTimes}
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
          </g>
        </g>
        <ALbl x={GATE.x} y={GATE.y + 44} size={12} fill={AMBER}>
          {L.gate}
        </ALbl>
      </g>

      {/* the asked key stands at the gate until the hit answers it */}
      <g opacity={0}>
        <animate attributeName="opacity" values={chipH.values} keyTimes={chipH.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <rect x={GATE.x - 44} y={GATE.y - 60} width={88} height={24} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <ALbl x={GATE.x} y={GATE.y - 48} size={12} fill={VIOLET}>
          {`"${found.k}"`}
        </ALbl>
      </g>

      {/* the lookup visits the pairs in order — real comparisons, early exit */}
      {steps.map((s) => {
        const d = DRAWERS[s.index];
        const hit = s.verdict === "hit";
        const c = hit ? GREEN : AMBER;
        const trace =
          s.index === 0
            ? `M ${GATE.x + 32} ${GATE.y} L ${MID_X} ${GATE.y} L ${MID_X} ${d.y} L ${DX - 8} ${d.y}`
            : `M ${GATE.x + 32} ${GATE.y} L ${DX - 8} ${d.y}`;
        const h = holdAnim(s.at, s.until);
        return (
          <g key={s.index} opacity={0}>
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <path d={trace} fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="5 4" />
            <rect x={DX} y={d.y - 20} width={DW} height={40} rx={8} fill="none" stroke={c} strokeWidth={2.2} />
            <ALbl x={MID_X - 67} y={GATE.y - 14} size={12} fill={c}>
              {`"${found.k}" ${hit ? "=" : "≠"} "${d.k}"`}
            </ALbl>
          </g>
        );
      })}

      {/* the value comes back — the answer readout at the gate */}
      <g opacity={0}>
        <animate attributeName="opacity" values={ansH.values} keyTimes={ansH.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={GATE.x} y={224} size={12} fill={GREEN}>
          {`user["${found.k}"] → ${found.v}`}
        </ALbl>
      </g>

      {/* the one-line idea — static, always full contrast (L3) */}
      <ALbl x={225} y={258} size={12} fill={AMBER}>
        {L.idea}
      </ALbl>
    </Amb>
  );
}
