"use client";

/* ============================================================
   Py-exceptions ambient loop (480×270, pure SMIL) — REBUILT to
   the §6 loop standard (D14-py-f2).

   L6 rhythm: DUR = 24 s (stated here, inside 20–40), ONE clock —
   every SMIL element rides the same 24 s keyTimes.

   L1 one idea per cycle: ONE full try → raise → except pass.
   Beginning: the try block executes from frame 0 — the risky
   statement is lit and the next line waits beneath it. Middle:
   the raise fires AT that statement (7 s, a visible
   interruption — the waiting line dies with the block: it never
   runs), control JUMPS to the except net in one 3.25 s flight
   (the traceback is skipped — the jump IS the lesson), the net
   flexes on the catch (10.25 s) and the handler runs. End: the
   recovered value rolls out and finally stands (14 s), the
   stage resets and the try state returns (21 s) — the next
   cycle begins.

   L5 truthful motion: the schedule is computed by
   src/lib/python/exceptions-clock.ts — the same pure module the
   CI law (tests/ci/py-exceptions-loop.test.mjs) asserts against.
   No ad-hoc times in this file; the windows ARE the control flow.

   L4 seamless restart by construction: at t = 24 every window is
   closed, the try state is live again and the ball rests on its
   raise point — the last frame EQUALS the first frame (no jump,
   no crossfade needed).

   L3 captions: every window holds ≥ 2.6 s FULL contrast after
   its 0.2 s edge fades (floor 2.5); the bottom caption is
   static (always full contrast).

   L2 fill: the try card, the net and the result slot span
   390/480 = 81 % of the stage.

   Font law (Director 08:42): the ambient stage renders 340 px wide
   inside the 390 phone card (measured), scale 0.7083 — so every
   authored size here is 16 u, which renders 11.3 px. Containers were
   re-spaced honestly for the bigger text: the risky-statement box
   grew, the Err name tag rides ABOVE the ball (a 20 u circle cannot
   hold a 16 u line), the net caption sits one row higher to keep an
   8 u clearance over the bottom line even at the catch dip's 6 u
   peak, and the handler caption moved to the x 344 / y 200 slot
   clear of the net's arms. No label was shrunk.

   prefers-reduced-motion is the Amb engine's pauseAnimations()
   hold (shared.tsx) — a static composed frame, never a broken
   page.
   ============================================================ */

import React from "react";
export { PY_EXCEPTIONS_LOOP_LABELS } from "./py-exceptions-loop-texts";
import { Amb, ALbl, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import {
  PY_EXCEPTIONS_LOOP_TEXTS, PY_EXCEPTIONS_LOOP_LABELS, PY_EXCEPTIONS_LOOP_TITLES,
} from "./py-exceptions-loop-texts";
import {
  PY_LOOP_DUR, FADE_S, RAISE_AT, NET_AT, RESULT_AT, OUTRO_AT, RESTORE_AT,
  RETURN_S, ROLL_S, DIP_AT, DIP_PEAK, DIP_UNTIL, frac, tryLiveSegments,
} from "@/lib/python/exceptions-clock";

const DUR = PY_LOOP_DUR; /* L6: 24 s, stated — the ONE clock */
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

/** discrete hold: fully visible exactly inside [at, until] (0..1 fractions) */
function holdAnim(atS: number, untilS: number, fade = FADE_S): { values: string; keyTimes: string } {
  const f = (t: number) => Math.min(1, Math.max(0, t / DUR));
  const a = Math.max(0, atS);
  const u = Math.min(DUR, Math.max(a + 2 * fade + 0.04, untilS));
  const kts = sanitizeKeyTimes([
    0, f(a), f(Math.min(a + fade, u)), f(Math.max(u - fade, a + fade)), f(u), 1,
  ]);
  const vals = kts.map((t) => (t <= f(a) || t >= f(u) ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

/** the try-live curve: live from frame 0, dies at the raise, restored
    before the wrap — the t=0 and t=24 states ride the same curve */
function tryLiveAnim(): { values: string; keyTimes: string } {
  const [live, back] = tryLiveSegments();
  const f = (t: number) => Math.min(1, Math.max(0, t / DUR));
  const pairs: Array<[number, number]> = [
    [0, 1],
    [f(live.until - FADE_S), 1],
    [f(live.until), 0],
    [f(back.at), 0],
    [f(back.at + FADE_S), 1],
    [1, 1],
  ];
  return {
    values: pairs.map((p) => `${p[1]}`).join(";"),
    keyTimes: pairs.map((p) => p[0].toFixed(4)).join(";"),
  };
}

const CARD = { x: 30, y: 22, w: 200, h: 74 };
const STMT = { x: 128, y: 61 }; /* the risky statement — where the raise fires */
const NET = { x: 190, y: 206 };
const SLOT = { x: 396, y: 162 }; /* the recovered value's safe slot */

export function PyExceptionsLoop({ lang }: AmbientSceneProps) {
  const L = PY_EXCEPTIONS_LOOP_TEXTS[lang ?? "ar"];
  /* the ONE control flow, from the pure module — the numbers the CI law checks */
  const tryLive = tryLiveAnim();
  const ball = holdAnim(RAISE_AT, RESULT_AT);
  const handler = holdAnim(NET_AT, RESULT_AT);
  const grace = holdAnim(RESULT_AT, OUTRO_AT);

  /* the raise → net jump: hold on the statement, one flight, hold in
     the net, then the invisible glide home for the seamless restart */
  const ballKT = [
    frac(0), frac(RAISE_AT), frac(NET_AT), frac(RESTORE_AT),
    frac(RESTORE_AT + RETURN_S), frac(DUR),
  ].join(";");
  const ballKP = "0;0;1;1;0;0";

  /* the recovered value: rolls out of the net, holds its slot, glides back */
  const dotKT = [
    frac(0), frac(RESULT_AT), frac(RESULT_AT + ROLL_S),
    frac(OUTRO_AT), frac(OUTRO_AT + RETURN_S), frac(DUR),
  ].join(";");
  const dotKP = "0;0;1;1;0;0";

  /* the net's catch dip — timed around the landing */
  const dipKT = [frac(0), frac(DIP_AT), frac(DIP_PEAK), frac(DIP_UNTIL), frac(DUR)].join(";");

  /* geometry strings — the jump is ONE straight flight: no traceback stops */
  const jumpPath = `M ${STMT.x} ${STMT.y} L ${NET.x} ${NET.y - 12}`;
  const netPath =
    `M ${NET.x - 58} ${NET.y + 8} C ${NET.x - 20} ${NET.y - 4}` +
    ` ${NET.x + 20} ${NET.y - 4} ${NET.x + 58} ${NET.y + 8}`;
  const rollPath = `M ${NET.x + 20} ${NET.y} C 280 202 330 172 ${SLOT.x} ${SLOT.y}`;

  return (
    <Amb title={PY_EXCEPTIONS_LOOP_TITLES[lang ?? "ar"]}>
      {/* the try card — the block's static anchor */}
      <rect
        x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={10}
        fill="none" stroke="var(--hairline)" strokeWidth={1.2} opacity={0.7}
      />
      <ALbl x={52} y={36} size={16} fill={AMBER} anchor="start" code>
        {L.tryKw}
      </ALbl>
      <ALbl x={52} y={61} size={16} fill="var(--ink-2)" anchor="start" code>
        {L.stmtRisky}
      </ALbl>

      {/* the raised exception — pops out of the lit statement, jumps to the net */}
      <g opacity={0}>
        <animate
          attributeName="opacity" values={ball.values} keyTimes={ball.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <circle r={10} fill={DANGER} />
        {/* the Err tag rides ABOVE the ball — a 16 u line cannot live
            inside a r 10 circle (font law, Director 08:42) */}
        <ALbl x={0} y={-24} size={16} fill={DANGER} code>
          {L.ballLbl}
        </ALbl>
        <animateMotion
          dur={`${DUR}s`} repeatCount="indefinite" path={jumpPath}
          calcMode="linear" keyPoints={ballKP} keyTimes={ballKT}
        />
      </g>

      {/* the net — flexes on catch */}
      <g>
        <path d={netPath} fill="none" stroke={GREEN} strokeWidth={2.6} />
        {[-40, -20, 0, 20, 40].map((dx) => (
          <line
            key={dx} x1={NET.x + dx} y1={NET.y + 5} x2={NET.x + dx * 0.75}
            y2={NET.y - 6} stroke={GREEN} strokeWidth={1} opacity={0.6}
          />
        ))}
        <animateTransform
          attributeName="transform" type="translate"
          values="0 0; 0 0; 0 6; 0 0; 0 0" keyTimes={dipKT}
          dur={`${DUR}s`} repeatCount="indefinite" calcMode="spline"
          keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
        />
        <ALbl x={NET.x} y={NET.y + 20} size={16} fill={GREEN} code>
          {L.exceptCaught}
        </ALbl>
      </g>

      {/* the try block, live: the statement executes, the next line waits —
          both die at the raise (that line never runs), return at the reset */}
      <g opacity={0}>
        <animate
          attributeName="opacity" values={tryLive.values}
          keyTimes={tryLive.keyTimes} dur={`${DUR}s`} repeatCount="indefinite"
        />
        <rect
          x={44} y={50} width={104} height={22} rx={5}
          fill="none" stroke={AMBER} strokeWidth={1.4}
        />
        <ALbl x={52} y={83} size={16} fill="var(--ink-3)" anchor="start" code>
          {L.stmtNext}
        </ALbl>
        <ALbl x={352} y={48} size={16} fill={AMBER} code>
          {L.tryExec}
        </ALbl>
      </g>

      {/* the graceful end: the recovered value rolls out of the net to its
          slot, and finally stands — it runs on every path, error or not */}
      <g opacity={0}>
        <animate
          attributeName="opacity" values={grace.values} keyTimes={grace.keyTimes}
          dur={`${DUR}s`} repeatCount="indefinite"
        />
        <g>
          <circle r={7} fill={GREEN} />
          <ALbl x={0} y={-20} size={16} fill={GREEN} code>
            {L.resultValue}
          </ALbl>
          <animateMotion
            dur={`${DUR}s`} repeatCount="indefinite" path={rollPath}
            calcMode="linear" keyPoints={dotKP} keyTimes={dotKT}
          />
        </g>
        <line x1={340} y1={96} x2={400} y2={96} stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
        <ALbl x={370} y={84} size={16} fill={CYAN} code>
          {L.finallyCall}
        </ALbl>
      </g>

      {/* the handler at work: the net holds the exception while except runs */}
      <g opacity={0}>
        <animate
          attributeName="opacity" values={handler.values}
          keyTimes={handler.keyTimes} dur={`${DUR}s`} repeatCount="indefinite"
        />
        <circle cx={NET.x} cy={NET.y - 8} r={16} fill="none" stroke={GREEN} strokeWidth={1.6} />
        <ALbl x={344} y={200} size={16} fill={GREEN} code>
          {L.handlerRuns}
        </ALbl>
      </g>

      <ALbl x={240} y={255} size={16} fill="var(--ink-2)">
        {L.bottomLine}
      </ALbl>
    </Amb>
  );
}
