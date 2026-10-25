"use client";

/* ============================================================
   Py-sets ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-j).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s windows from the pure
   module src/lib/python/sets-clock.ts.

   L1 one idea per cycle: ONE real dedup pass. Beginning: the
   source list's first values arrive and seat inside the pool —
   the readout grows to my_set = {3, 7} (2.5 s). Middle: the
   second copy of 3 reaches the gate and calls s.add(3) (7 s);
   the gate REFUSES it (10 s) — flash, cross, verdict — and the
   readout above never moves. The rejection IS the lesson. The
   last unique value lands once the refused copy clears (14 s).
   End: the membership check confirms what is in —
   3 in my_set → True (16.5 s); the set rests deduplicated,
   then everything fades so the empty pool holds to the wrap.

   L5 truthful motion: the schedule is computed by
   src/lib/python/sets-clock.ts over the real source
   [3, 7, 3, 9] — the seats, the grown readout and the final
   {3, 7, 9} are new Set over the source's prefixes (setAfter),
   the refused copy is the module's real second index, and the
   check is the module's real `in` probe. The CI law
   (tests/ci/py-sets-loop.test.mjs) asserts the same numbers.
   No ad-hoc times in this file; the windows ARE the algorithm.

   L4 seamless restart by construction: every window opens and
   closes at opacity 0 and the last one closes at 21 s — the
   empty pool at t = 24 EQUALS the pool at t = 0 (no jump, no
   crossfade needed).

   L3 captions: every window holds ≥ 2.5 s FULL contrast after
   its 0.2 s edge fades (windowPlateau / PLATEAU_FLOOR_S); the
   bottom lesson line is static (always full contrast).

   L2 fill: the source queue + the gate vignette + the pool span
   409/480 ≈ 85 % of the stage.

   Font law (Director 08:42): the ambient stage renders 340 px wide
   inside the 390 phone card (measured), scale 0.7083 — so every
   authored label here is ≥ 16 u, which renders ≥ 11.3 px. The gate
   vignette was re-anchored for the bigger type (gate 190, the
   attempt caption at 140/106, the s.add call at 184/166, the
   verdict at 160/190, the readouts at 220) and the left corridor
   rows were re-spaced; no label sits below the floor. Pinned by
   the law test (min-u = ceil(11 × 480 / 340) = 16).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. py-sets declares no motionIdeas in content.yaml, so no
   data-motion-map attributes are emitted.
   ============================================================ */

import React from "react";
export { PY_SETS_LOOP_LABELS } from "./py-sets-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_SETS_LOOP_TEXTS, PY_SETS_LOOP_LABELS, PY_SETS_LOOP_TITLES } from "./py-sets-loop-texts";
import { PY_LOOP_DUR, FADE_S } from "@/lib/python/iteration";
import {
  SOURCE, DUP, setAfter, membershipProbe,
  arriveWindow, grownWindow, attemptWindow, rejectWindow, completeWindow, checkWindow,
} from "@/lib/python/sets-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const POOL = { cx: 330, cy: 134, rx: 112, ry: 72 };
const GATE = { x: 190, y: 134 }; /* the refused copy stops just outside the left rim */
const QY = 76; /* the source queue's row */
const QX0 = 48;
const QSTEP = 44;
const QR = 15;
const SEAT = [[292, 112], [368, 112], [330, 162]]; /* seats for UNIQUE[0..2] */

/** discrete hold: fully visible exactly inside [atS, untilS] (0..1 fractions) */
function holdAnim(atS: number, untilS: number, fade = FADE_S): { values: string; keyTimes: string } {
  const f = (t: number) => Math.min(1, Math.max(0, t / DUR));
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([
    0,
    f(a),
    f(Math.min(a + fade, u)),
    f(Math.max(u - fade, a + fade)),
    f(u),
    1,
  ]);
  const vals = kts.map((t) => (t <= f(a) || t >= f(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

export function PySetsLoop({ lang }: AmbientSceneProps) {
  const L = PY_SETS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE dedup pass, from the pure module — the same numbers the CI law checks */
  const grownSet = setAfter(SOURCE, DUP.secondIndex); /* {3, 7} — before AND after the refused add */
  const completeSet = setAfter(SOURCE, SOURCE.length); /* {3, 7, 9} */
  const lastSeat = SEAT[completeSet.length - 1];
  const probe = membershipProbe(SOURCE); /* 3 in my_set → True */

  /* windowed holds (discrete, never overlapping full contrast) */
  const arrive = holdAnim(arriveWindow.at, arriveWindow.until);
  const grown = holdAnim(grownWindow.at, grownWindow.until);
  const attempt = holdAnim(attemptWindow.at, attemptWindow.until);
  const reject = holdAnim(rejectWindow.at, rejectWindow.until);
  const complete = holdAnim(completeWindow.at, completeWindow.until);
  const check = holdAnim(checkWindow.at, checkWindow.until);

  return (
    <Amb title={PY_SETS_LOOP_TITLES[lang ?? "ar"]}>
      {/* the real algorithm line — the for..of that feeds s.add() */}
      <ALbl x={114} y={18} size={16} fill="var(--ink-2)" code>
        {`for v in [${SOURCE.join(", ")}]:`}
      </ALbl>

      {/* the source queue — four values, one of them a duplicate */}
      {SOURCE.map((v, i) => {
        const qx = QX0 + i * QSTEP;
        const isDup = i === DUP.secondIndex;
        return (
          <g key={`${v}-${i}`}>
            <circle
              cx={qx}
              cy={QY}
              r={QR}
              fill="var(--card)"
              stroke={isDup ? DANGER : "var(--ink-3)"}
              strokeWidth={1.5}
            />
            {isDup ? (
              <circle
                cx={qx}
                cy={QY}
                r={QR + 4}
                fill="none"
                stroke={DANGER}
                strokeWidth={1.2}
                strokeDasharray="4 4"
                opacity={0.8}
              />
            ) : null}
            <ALbl x={qx} y={QY + 1} size={16} fill={isDup ? DANGER : "var(--ink-2)"} code>
              {`${v}`}
            </ALbl>
          </g>
        );
      })}
      <ALbl x={114} y={38} size={16} fill="var(--ink-2)">
        {L.queue}
      </ALbl>
      {/* the lane from the queue to the gate */}
      <line
        x1={197}
        y1={82}
        x2={218}
        y2={112}
        stroke="var(--ink-3)"
        strokeWidth={1.2}
        strokeDasharray="3 5"
        opacity={0.6}
      />

      {/* the pool — the set body, my_set */}
      <ellipse cx={POOL.cx} cy={POOL.cy} rx={POOL.rx} ry={POOL.ry} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      <ALbl x={POOL.cx} y={50} size={16} fill={ACC} code>
        {"my_set"}
      </ALbl>

      {/* the first arrivals seat inside the pool (the grown state) */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={arrive.values}
          keyTimes={arrive.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        {grownSet.map((v, i) => (
          <g key={v}>
            <circle
              cx={SEAT[i][0]}
              cy={SEAT[i][1]}
              r={21}
              fill="none"
              stroke={GREEN}
              strokeWidth={1.6}
              opacity={0.55}
            />
            <circle
              cx={SEAT[i][0]}
              cy={SEAT[i][1]}
              r={16}
              fill="var(--panel)"
              stroke={CYAN}
              strokeWidth={1.8}
            />
            <ALbl x={SEAT[i][0]} y={SEAT[i][1] + 1} size={16} fill={CYAN} code>
              {`${v}`}
            </ALbl>
          </g>
        ))}
      </g>

      {/* the last unique value lands after the refused copy clears */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={complete.values}
          keyTimes={complete.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <circle cx={lastSeat[0]} cy={lastSeat[1]} r={21} fill="none" stroke={GREEN} strokeWidth={1.6} opacity={0.55} />
        <circle cx={lastSeat[0]} cy={lastSeat[1]} r={16} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <ALbl x={lastSeat[0]} y={lastSeat[1] + 1} size={16} fill={CYAN} code>
          {`${completeSet[completeSet.length - 1]}`}
        </ALbl>
      </g>

      {/* the attempt — the second copy reaches the gate and calls s.add() */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={attempt.values}
          keyTimes={attempt.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <circle
          cx={GATE.x}
          cy={GATE.y}
          r={16}
          fill="var(--panel)"
          stroke={VIOLET}
          strokeWidth={1.8}
          strokeDasharray="5 4"
        />
        <ALbl x={GATE.x} y={GATE.y + 1} size={16} fill={VIOLET} code>
          {`${DUP.value}`}
        </ALbl>
        <ALbl x={GATE.x - 6} y={GATE.y + 32} size={16} fill={VIOLET} code>
          {`s.add(${DUP.value})`}
        </ALbl>
        <ALbl x={GATE.x - 50} y={GATE.y - 28} size={16} fill="var(--ink-2)">
          {L.attempt}
        </ALbl>
      </g>

      {/* the refusal — the gate keeps one copy: flash, cross, verdict */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={reject.values}
          keyTimes={reject.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <circle cx={GATE.x} cy={GATE.y} r={22} fill="none" stroke={DANGER} strokeWidth={2} />
        <circle cx={GATE.x} cy={GATE.y} r={16} fill="none" stroke={DANGER} strokeWidth={1.4} strokeDasharray="5 4" />
        <line x1={GATE.x - 8} y1={GATE.y - 8} x2={GATE.x + 8} y2={GATE.y + 8} stroke={DANGER} strokeWidth={2.4} />
        <line x1={GATE.x - 8} y1={GATE.y + 8} x2={GATE.x + 8} y2={GATE.y - 8} stroke={DANGER} strokeWidth={2.4} />
        <ALbl x={GATE.x - 30} y={GATE.y + 56} size={16} fill={DANGER}>
          {L.rejected}
        </ALbl>
      </g>

      {/* the honest readouts — grown (unchanged through the rejection), then complete */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={grown.values}
          keyTimes={grown.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <ALbl x={220} y={228} size={16} fill={CYAN} code>
          {`my_set = {${grownSet.join(", ")}}`}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={complete.values}
          keyTimes={complete.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <ALbl x={220} y={228} size={16} fill={CYAN} code>
          {`my_set = {${completeSet.join(", ")}}`}
        </ALbl>
      </g>

      {/* the membership check confirms what is in */}
      <g opacity={0}>
        <animate
          attributeName="opacity"
          values={check.values}
          keyTimes={check.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <ALbl x={472} y={228} size={16} fill={GREEN} anchor="end" code>
          {`${probe.value} in my_set → ${probe.found ? "True" : "False"}`}
        </ALbl>
      </g>

      {/* the lesson — static, always full contrast */}
      <ALbl x={240} y={258} size={16} fill={AMBER}>
        {L.lesson}
      </ALbl>
    </Amb>
  );
}
