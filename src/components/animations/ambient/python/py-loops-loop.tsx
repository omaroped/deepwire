"use client";

/* ============================================================
   Py-loops ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py, Director assignment cb78676).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE full for..of pass. Beginning: the
   pointer sits on element 0 through the intro (1.2 s). Middle:
   five contiguous stations (3.72 s each, from the pure module) —
   arrive → the item readout shows the value → the print line
   lands. End: the pass is done, the pointer GLIDES HOME
   (element 4 → element 0) — the for-loop starts over.

   L5 truthful motion: the schedule is computed by
   src/lib/python/iteration.ts — the same pure module the CI law
   (tests/ci/py-loops-loop.test.mjs) asserts against. No ad-hoc
   times in this file; the windows ARE the iteration.

   L4 seamless restart by construction: at t = 24 the pointer is
   back on element 0 and the console has faded empty — the last
   frame EQUALS the first frame (no jump, no crossfade needed).

   L3 captions: each readout window holds 2.72 s FULL contrast
   after its 0.2 s edge fades (floor 2.5); the bottom caption is
   static (always full contrast).

   L2 fill: the 5-bead chain spans 384/480 = 80 % of the stage.

   Font law (Director 08:42): the ambient stage renders 340 px wide
   inside the 390 phone card (measured), scale 0.7083 — so every
   authored size here is ≥ 16 u, which renders ≥ 11.3 px. Pinned by
   the law test (min-u = ceil(11 × 480 / 340) = 16).

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. Motion ideas declared in content.yaml: bead-window,
   pointer-holds, readout-sync, output-accumulate.
   ============================================================ */

import React from "react";
export { PY_LOOPS_LOOP_LABELS } from "./py-loops-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { BEADS, PY_LOOPS_LOOP_TEXTS, PY_LOOPS_LOOP_LABELS, PY_LOOPS_LOOP_TITLES } from "./py-loops-loop-texts";
import {
  PY_LOOP_DUR, GLIDE_S, OUTRO_GLIDE_S, iterationStations, outroStart,
} from "@/lib/python/iteration";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const CHAIN_Y = 110;
const X0 = 70;
const STEP = 84;

/** discrete hold: fully visible exactly inside [at, until] (0..1 fractions) */
function holdAnim(atS: number, untilS: number, fade = 0.2): { values: string; keyTimes: string } {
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

export function PyLoopsLoop({ lang }: AmbientSceneProps) {
  const L = PY_LOOPS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE pass, from the pure module — the same numbers the CI law checks */
  const stations = iterationStations(BEADS.length);
  const home = outroStart(BEADS.length); /* 19.8 s — the pass ends, glide home */

  /* the pointer: station holds joined by GLIDE_S travels, then the
     restart glide home. Element i sits at path fraction i/(n-1). */
  const maxIdx = BEADS.length - 1;
  const kt: number[] = [0];
  const kp: number[] = [0];
  kt.push(stations[1].at, stations[1].at + GLIDE_S); /* hold 0, glide to 1 */
  kp.push(0, 1 / maxIdx);
  for (let i = 2; i <= maxIdx; i++) {
    kt.push(stations[i].at, stations[i].at + GLIDE_S);
    kp.push((i - 1) / maxIdx, i / maxIdx);
  }
  kt.push(home, home + OUTRO_GLIDE_S, DUR); /* hold the last, glide home, hold */
  kp.push(1, 0, 0);
  /* keyPoints are path fractions (0..1); keyTimes are clock fractions
     (seconds / DUR). Same count, linear calcMode. */
  const KP = kp.map((v) => v.toFixed(4)).join(";");
  const KTF = kt.map((t) => (t / DUR).toFixed(4)).join(";");

  return (
    <Amb title={PY_LOOPS_LOOP_TITLES[lang ?? "ar"]}>
      {/* the chain */}
      <line x1={X0 - 30} y1={CHAIN_Y} x2={X0 + (BEADS.length - 1) * STEP + 30} y2={CHAIN_Y} stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.5} />
      {BEADS.map((b, i) => {
        const cx = X0 + i * STEP;
        const s = stations[i];
        const active = holdAnim(s.at + 0.1, s.until - 0.1);
        return (
          <g key={b}>
            <circle cx={cx} cy={CHAIN_Y} r={28} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
            <ALbl x={cx} y={CHAIN_Y + 1} size={16} fill="var(--ink-2)">
              {b}
            </ALbl>
            {/* the active glow — the loop's window on the CURRENT element */}
            <circle cx={cx} cy={CHAIN_Y} r={33} fill="none" stroke={VIOLET} strokeWidth={2} opacity={0} data-motion-map="bead-glow:bead-window+pointer-holds">
              <animate attributeName="opacity" values={active.values} keyTimes={active.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {/* the item pointer riding the chain — station holds + the restart glide */}
      <g data-motion-map="item-pointer:pointer-holds+bead-window">
        <path d="M -14 -34 C -9 -22 9 -22 14 -34" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round" />
        <line x1={0} y1={-22} x2={0} y2={-12} stroke={VIOLET} strokeWidth={1.8} />
        <rect x={-32} y={-54} width={64} height={22} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.2} />
        <ALbl x={0} y={-40} size={16} fill={VIOLET}>
          {L.item}
        </ALbl>
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={`M ${X0} ${CHAIN_Y} L ${X0 + (BEADS.length - 1) * STEP} ${CHAIN_Y}`} calcMode="linear" keyPoints={KP} keyTimes={KTF} />
      </g>

      {/* the item readout — value swaps in sync with the pointer hold */}
      {BEADS.map((b, i) => {
        const s = stations[i];
        const h = holdAnim(s.readAt, s.until);
        return (
          <g key={`r${b}`} opacity={0} data-motion-map="item-readout:readout-sync+bead-window">
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={210} y={188} size={16} fill={CYAN} code>
              {`item = "${b}"`}
            </ALbl>
          </g>
        );
      })}

      {/* the output console — the printed VALUES accumulate in ONE row
          inside the box (y 222, the box spans 172..238), then fade for
          the restart. The CODE line lives in the readout row, shown
          once — the outputs are the values, never the call text. */}
      {BEADS.map((b, i) => {
        const s = stations[i];
        const fadeAt = home + 0.5 + i * 0.15; /* the restart beat clears the console */
        const h = holdAnim(s.printAt, fadeAt + 0.4, 0.25);
        return (
          <g key={`o${b}`} opacity={0} data-motion-map="console-line:output-accumulate">
            <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={124 + i * 56} y={222} size={16} fill={GREEN}>
              {b}
            </ALbl>
          </g>
        );
      })}

      {/* the CODE chip, shown once in the readout row (the outputs are
          the values themselves — the call text is not the output) */}
      <ALbl x={430} y={188} size={16} fill="var(--ink-3)" anchor="end" code>
        {L.printCode}
      </ALbl>

      {/* console frame label */}
      <ALbl x={70} y={188} size={16} fill="var(--ink-2)">
        {L.item2}
      </ALbl>
      <ALbl x={70} y={224} size={16} fill="var(--ink-2)">
        {L.output}
      </ALbl>
      <rect x={58} y={172} width={384} height={66} rx={10} fill="none" stroke="var(--hairline)" strokeWidth={1.2} opacity={0.7} />
      <ALbl x={240} y={258} size={16} fill={AMBER}>
        {L.oneBeadAt}
      </ALbl>
    </Amb>
  );
}
