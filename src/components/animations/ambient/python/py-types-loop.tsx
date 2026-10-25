"use client";

/* ============================================================
   Py-types ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-k).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: type identification. Beginning: the
   inspection bench sits ready and the name x holds nothing
   (2 s). Middle: two clearly separated beats (9.2 s each, from
   the pure module) — a value glides onto the bench, settles,
   then type() reads it and the type name is announced
   (17 → int, then the quoted greeting → str — two DIFFERENT
   types: the badge belongs to the value, never to the name).
   End: the bench clears and the cycle resets to the ready state.

   L5 truthful motion: the schedule is computed by
   src/lib/python/types-clock.ts over REAL typed literals —
   typeOfLiteral is the reader's own rule (quoted → str,
   True/False → bool, decimal or exponent → float, digits →
   int) and every type on stage is DERIVED by it. The same pure
   module the CI law (tests/ci/py-types-loop.test.mjs) asserts
   against. No ad-hoc times in this file; the windows ARE the
   identification.

   L4 seamless restart by construction: by 20.4 s every window
   has faded closed and the stage is the ready bench again —
   the last frame EQUALS the first frame (no jump, no crossfade).

   L3 captions: each value window holds 8.8 s and each
   announcement window 6.0 s FULL contrast after the 0.2 s edge
   fades (floor 2.5); the flank, tag and bottom captions are
   static (always full contrast).

   L2 fill: the bench spans 400/480 = 83 % of the stage width;
   the tag → bench → console stack fills it vertically.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page. py-types declares no motionIdeas in content, so this
   file holds no motion-map claims and preserves the inherited
   SMIL inventory exactly (3 animate + 1 animateMotion +
   0 animateTransform — the motion-map baseline identity).
   ============================================================ */

import React from "react";
export { PY_TYPES_LOOP_LABELS } from "./py-types-loop-texts";
import { Amb, ALbl, pulseAnim, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_TYPES_LOOP_TEXTS, PY_TYPES_LOOP_LABELS, PY_TYPES_LOOP_TITLES } from "./py-types-loop-texts";
import { PY_LOOP_DUR, FADE_S, frac } from "@/lib/python/iteration";
import { SPECIMENS, beats, announceWindow, lampDip, type PyTypeName } from "@/lib/python/types-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* the bench: values land here and type() reads them */
const BENCH_X = 240; /* the inspection point — under the name tag */
const BENCH_Y = 122; /* the value box center on the bench */
const QUEUE_X = 60; /* where values enter from the left */

/* each type wears its own color — the badge rides the VALUE */
const TYPE_COLORS: Record<PyTypeName, string> = { int: CYAN, float: AMBER, str: GREEN, bool: VIOLET };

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

export function PyTypesLoop({ lang }: AmbientSceneProps) {
  const L = PY_TYPES_LOOP_TEXTS[lang ?? "ar"];
  /* the TWO inspection turns, from the pure module — the same
     numbers the CI law checks */
  const bs = beats();
  return (
    <Amb title={PY_TYPES_LOOP_TITLES[lang ?? "ar"]}>
      {/* the inspection bench — values land here to be read */}
      <rect x={40} y={BENCH_Y + 26} width={400} height={14} rx={7} fill="var(--card)" stroke="var(--ink-3)"
        strokeWidth={1.4} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        /* the sweep crosses the bench ONCE per cycle: lamp i dips
         * inside its own window of the full 24 s (period-truth: dur
         * tiles DUR; seam law: values return to rest, no begin phase) */
        const d = lampDip(i);
        const dip = pulseAnim(d.start, d.rise, d.fall, d.peak, d.rest);
        return (
          <circle key={i} cx={62 + i * 38} cy={BENCH_Y + 33} r={2.6} fill="var(--ink-2)" opacity={0.4}>
            <animate attributeName="opacity" values={dip.values} keyTimes={dip.keyTimes}
              dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
      <ALbl x={90} y={BENCH_Y + 62} size={12} fill="var(--ink-2)">
        {L.values}
      </ALbl>
      <ALbl x={390} y={BENCH_Y + 62} size={12} fill="var(--ink-2)">
        {L.onward}
      </ALbl>

      {/* the name tag — fixed above the bench, badge-less */}
      <rect x={206} y={44} width={68} height={28} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
      <ALbl x={240} y={58} size={13} fill={VIOLET}>
        x
      </ALbl>
      <line x1={240} y1={72} x2={240} y2={80} stroke={VIOLET} strokeWidth={1.2} strokeDasharray="3 4" />
      {/* Q4.8: caption parked right of the name tag — at 12px nominal the
        * EN line spans ~143 units, which reaches the "x" glyph if centered
        * on x=310 (left edge ≈ 239 vs glyph right edge ≈ 243). x=395 keeps
        * ≥50 units clearance at both viewports. */}
      <ALbl x={395} y={58} size={12} fill="var(--ink-2)">
        {L.theNameOwns}
      </ALbl>

      {bs.map((b) => {
        const sp = SPECIMENS[b.index];
        const col = TYPE_COLORS[sp.t];
        const visible = holdAnim(b.at, b.until);
        return (
          <g key={sp.v}>
            {/* the value glides from the queue onto the bench and
                stays there while type() reads it */}
            <g opacity={0}>
              <animate attributeName="opacity" values={visible.values} keyTimes={visible.keyTimes}
                dur={`${DUR}s`} repeatCount="indefinite" />
              <rect x={-34} y={-22} width={68} height={44} rx={9} fill="var(--card)" stroke={col} strokeWidth={1.8} />
              <ALbl x={0} y={2} size={14} fill="var(--stage-ink)">
                {sp.v}
              </ALbl>
              <animateMotion
                dur={`${DUR}s`}
                repeatCount="indefinite"
                path={`M ${QUEUE_X} ${BENCH_Y} L ${BENCH_X} ${BENCH_Y}`}
                calcMode="linear"
                keyPoints={`0;0;1;1`}
                keyTimes={`0;${frac(b.at)};${frac(b.arriveEnd)};1`}
              />
            </g>
            {(() => {
              /* the announcement: the inspection frame snaps around
                 the SETTLED value, the badge welds onto IT, and the
                 console reads the type off it — never off the name */
              const ann = holdAnim(announceWindow(b).at, announceWindow(b).until);
              return (
                <g key={`ann-${sp.v}`} opacity={0}>
                  <animate attributeName="opacity" values={ann.values} keyTimes={ann.keyTimes}
                    dur={`${DUR}s`} repeatCount="indefinite" />
                  <rect x={BENCH_X - 42} y={BENCH_Y - 40} width={84} height={64} rx={10}
                    fill="none" stroke={col} strokeWidth={1.6} />
                  <rect x={BENCH_X - 34} y={BENCH_Y - 36} width={44} height={17} rx={6} fill={col} />
                  <ALbl x={BENCH_X - 12} y={BENCH_Y - 27.5} size={12} fill="var(--card)">
                    {sp.t}
                  </ALbl>
                  <ALbl x={BENCH_X} y={BENCH_Y + 62} size={12} fill={GREEN}>
                    {`type(x) → <class '${sp.t}'>`}
                  </ALbl>
                </g>
              );
            })()}
          </g>
        );
      })}

      <ALbl x={240} y={236} size={12} fill={AMBER}>
        {L.theBadgeRides}
      </ALbl>
    </Amb>
  );
}
