"use client";

/* ============================================================
   Py-oop ambient loop (480×270, pure SMIL) — REBUILT to the
   §6 loop standard (D14-py-d, Task ID D14-py-d).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE method call on ONE object.
   Beginning: the object is born on the belt carrying its
   attributes (name = "r1", battery = 100) and parks under the
   class frame. Middle: the call r1.speak() is placed, the press
   descends and LANDS (the spark fires at the exact contact
   moment), the body runs on the object's own data and the
   object speaks. End: the method's effect stamps into the
   object — battery = 100 struck out, battery = 90 stamped in —
   the changed object rests, then departs while the empty belt
   glides home. Cause → effect is exact: the ram bottoms at the
   instant the execute beat opens, and the attribute change
   lands strictly after the body window closes.

   L5 truthful motion: every time on this stage comes from
   src/lib/python/oop-clock.ts — the pure method-call clock the
   CI law (tests/ci/py-oop-loop.test.mjs) asserts against. No
   ad-hoc times in this file; the windows ARE the method call.

   L4 seamless restart by construction: every values/keyPoints
   sequence starts and ends at its resting value; the card fades
   out by 23.25 s and the motion glides home invisibly by
   23.75 s, so t = 24 renders exactly like t = 0 (no jump, no
   crossfade needed).

   L3 captions: the call line, the speech bubble and the stamped
   battery each hold ≥ 4.1 s FULL contrast after their 0.2 s
   edge fades (floor 2.5); the bottom caption is static.

   L2 fill: the object's full journey spans 70→415 = 71.9 % of
   the stage width; at rest the class frame + parked card +
   speech bubble span 44→357 = 65 % (≥ 55 %).

   Font law (Director 08:42): the stage renders 340 px inside the
   390 phone card (scale 0.7083) → an authored u renders 0.7083·u
   px, so every label is 16 u (≥ 11 px rendered). Containers grew
   honestly to hold 16 u text: the class frame 180→232 (the
   24-char attrs line needs 211 u at the pessimistic 0.55/char),
   the card 100×80→120×86 with 18 u row pitch, and the call line
   moved to card-local (180, −64) — at 16 u its 88 u width no
   longer clears the dipped frame from the left. The battery rows
   render the no-space card variants (attrBatteryCard/NewCard):
   the card must stay ≤ 120 wide so the roll-out (belt end 415 +
   60) never leaves the 480 viewBox.

   SMIL inventory preserved from the stamping-press build
   (source level): 5 animate + 1 animateMotion + 2
   animateTransform elements, same relative order; the belt-roller
   animate still lives inside one .map() (counts once).
   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold — a static composed frame, never a broken page. Motion
   ideas declared in content.yaml: class-stamp, card-birth,
   attribute-stamp, impact-flash, belt-flow.
   ============================================================ */

import React from "react";
export { PY_OOP_LOOP_LABELS } from "./py-oop-loop-texts";
import { Amb, ALbl, pulseAnim as loopPulse, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { PY_OOP_LOOP_TEXTS, PY_OOP_LOOP_LABELS, PY_OOP_LOOP_TITLES } from "./py-oop-loop-texts";
import { OOP_DUR, oopReadWindows, pressTimeline, cardPath } from "@/lib/python/oop-clock";
import { FADE_S } from "@/lib/python/iteration";

const DUR = OOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-python)";

const FRAME = { x: 160, y: 74 };
const BELT_Y = 200;
const PATH_X0 = 70;
const PATH_X1 = 415;

/** path fraction at which the card center sits under the press */
const REACH = (FRAME.x - PATH_X0) / (PATH_X1 - PATH_X0);

/** discrete hold: fully visible exactly inside [at, until] (seconds) */
function holdWindow(atS: number, untilS: number, fade: number = FADE_S): { values: string; keyTimes: string } {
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

/* the ONE method call, from the pure module — the numbers the CI law checks */
const READ = oopReadWindows(); /* the four readable windows (L3) */
const PRESS = pressTimeline(); /* the call lands, holds, releases */
const RIDE = cardPath(REACH); /* born at the belt start, glides home empty */

export function PyOopLoop({ lang }: AmbientSceneProps) {
  const L = PY_OOP_LOOP_TEXTS[lang ?? "ar"];
  const cardWin = holdWindow(READ.card.at, READ.card.until);
  const callWin = holdWindow(READ.callText.at, READ.callText.until);
  const fireWin = holdWindow(READ.fire.at, READ.fire.until);
  const applyWin = holdWindow(READ.apply.at, READ.apply.until);

  return (
    <Amb title={PY_OOP_LOOP_TITLES[lang ?? "ar"]}>
      {/* the press axis — a faint guide rail anchoring frame to belt.
          Ends at y=144: fully covered by the dipped frame (bottom 148)
          at contact, so it never merges with the spark glyph. */}
      <line x1={FRAME.x} y1={116} x2={FRAME.x} y2={144} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 3" opacity={0.3} />

      {/* the class frame (the press) — dips while the call is landed */}
      <g data-motion-map="press-frame:class-stamp">
        <animateTransform
          attributeName="transform"
          type="translate"
          values={PRESS.frameValues}
          keyTimes={PRESS.keyTimes}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        <rect x={FRAME.x - 116} y={FRAME.y - 40} width={232} height={80} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} strokeDasharray="8 4" />
        <ALbl x={FRAME.x} y={FRAME.y - 14} size={16} fill={ACC} code>
          {L.klass}
        </ALbl>
        <ALbl x={FRAME.x} y={FRAME.y + 10} size={16} fill="var(--ink-2)" code>
          {L.attrsLine}
        </ALbl>
        {/* the press ram — rides the frame dip + 10px of its own stroke */}
        <g data-motion-map="press-ram:class-stamp">
          <animateTransform
            attributeName="transform"
            type="translate"
            values={PRESS.ramValues}
            keyTimes={PRESS.keyTimes}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <rect x={FRAME.x - 22} y={FRAME.y - 66} width={44} height={26} rx={6} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
          <rect x={FRAME.x - 14} y={FRAME.y - 44} width={28} height={8} rx={3} fill={ACC} />
        </g>
      </g>

      {/* the conveyor belt — rollers breathe on the ONE 24 s clock */}
      <rect x={40} y={BELT_Y + 26} width={400} height={12} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const dip = loopPulse(0.04 + i * 0.1, 0.05, 0.07, 0.12, 0.35);
        return (
          <circle key={i} data-motion-map="belt-roller:belt-flow" cx={62 + i * 44} cy={BELT_Y + 32} r={2.4} fill="var(--ink-2)" opacity={0.35}>
            <animate attributeName="opacity" values={dip.values} keyTimes={dip.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        );
      })}

      {/* THE object — born on the belt, parks under the class for its call */}
      <g data-motion-map="card-appear:card-birth" opacity={0}>
        <animate attributeName="opacity" values={cardWin.values} keyTimes={cardWin.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <g data-motion-map="card-body:card-birth">
          <rect x={-60} y={-42} width={120} height={86} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <ALbl x={0} y={-26} size={16} fill={GREEN} code>
            {L.objName}
          </ALbl>
          {/* the object's own data — readable from birth, before any call */}
          <ALbl x={0} y={-8} size={16} fill={VIOLET} code>
            {L.attrName}
          </ALbl>
          <ALbl x={0} y={10} size={16} fill={VIOLET} code>
            {L.attrBatteryCard}
          </ALbl>
          {/* the method's effect stamps in strictly AFTER the body ran (L5):
              battery = 100 struck out, battery = 90 stamped beneath it */}
          <g data-motion-map="card-attributes:attribute-stamp" opacity={0}>
            <animate attributeName="opacity" values={applyWin.values} keyTimes={applyWin.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <line x1={-52} y1={10} x2={52} y2={10} stroke={AMBER} strokeWidth={2} strokeLinecap="round" />
            <ALbl x={0} y={28} size={16} fill={VIOLET} code>
              {L.attrBatteryNewCard}
            </ALbl>
          </g>
          {/* the call fires: border flash + spark at the exact contact
              moment, and the object speaks — the body using self.
              The claim rides the WINDOW group (the element that owns
              the SMIL child — a claim on the static border rect is a
              tombstone: the rect itself never moves) */}
          <g data-motion-map="card-flash:impact-flash" opacity={0}>
            <animate attributeName="opacity" values={fireWin.values} keyTimes={fireWin.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <rect x={-60} y={-42} width={120} height={86} rx={12} fill="none" stroke={AMBER} strokeWidth={2.6} />
            {/* the spark is furniture INSIDE the claimed fire window —
                a claim here would be a tombstone (this g never moves
                on its own; the window group owns the SMIL child) */}
            <g>
              <line x1={-5} y1={-46} x2={5} y2={-46} stroke={AMBER} strokeWidth={1.6} strokeLinecap="round" />
              <line x1={0} y1={-51} x2={0} y2={-41} stroke={AMBER} strokeWidth={1.6} strokeLinecap="round" />
              <line x1={-4} y1={-50} x2={-7} y2={-53} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
              <line x1={4} y1={-50} x2={7} y2={-53} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
              <line x1={-4} y1={-42} x2={-7} y2={-39} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
              <line x1={4} y1={-42} x2={7} y2={-39} stroke={AMBER} strokeWidth={1.4} strokeLinecap="round" />
            </g>
            <polygon points="65,-22 60,-18 65,-14" fill="var(--panel)" stroke={GREEN} strokeWidth={1.2} />
            <rect x={65} y={-36} width={132} height={28} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.4} />
            <ALbl x={131} y={-22} size={16} fill={GREEN}>
              {L.speech}
            </ALbl>
          </g>
          {/* born at the belt start, parks under the class, departs changed;
              the empty belt then glides home so the path closes on itself */}
          <animateMotion
            dur={`${DUR}s`}
            repeatCount="indefinite"
            path={`M ${PATH_X0} ${BELT_Y} L ${FRAME.x} ${BELT_Y} L ${PATH_X1} ${BELT_Y}`}
            calcMode="linear"
            keyPoints={RIDE.keyPoints}
            keyTimes={RIDE.keyTimes}
          />
          {/* the call line — placed above-right of the object (clear of
              the dipped 232-wide frame at 16 u); the window group owns
              the claim (it owns the SMIL) */}
          <g data-motion-map="call-line:impact-flash" opacity={0}>
            <animate attributeName="opacity" values={callWin.values} keyTimes={callWin.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={180} y={-64} size={16} fill={CYAN} code>
              {L.callLine}
            </ALbl>
          </g>
        </g>
      </g>

      <ALbl x={240} y={258} size={16} fill="var(--ink-2)">
        {L.oneBlueprintMany}
      </ALbl>
    </Amb>
  );
}
