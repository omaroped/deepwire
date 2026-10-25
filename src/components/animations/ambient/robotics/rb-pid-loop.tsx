/* ============================================================
   Rb-pid ambient loop (480×270, pure SMIL, 24 s — §6 rhythm)
   ONE clock, ONE full settle of the plant's real second-order
   cart (rb-pid-plant.ts — the SAME math the guided scene runs):

     0.000–0.060   settled hold: the cart parked on the flag
     0.060–0.0608  THE STEP: the experiment resets — the cart is
                   placed at y = 0 and the error is born full-size
     0.0608–0.8941 the plant's own 20 s settle at 1:1 pace: the
                   cart drives y(t), the error trace draws under
                   the rail time-exactly (ONE clip reveal on the
                   master clock), the P/I/D band curves draw with
                   it and each band LIGHTS inside its dominance
                   window — P answers the step, D brakes the
                   surge, I winds up and kills the last error
     0.8941–1.000  calm: settled hold, the record un-draws and
                   the cycle breathes

   SEAM (L4): the drawn window is CIRCULAR over the settled
   series — both cycle ends are the SAME settled state (cart at
   the flag, e = 0), so first frame == last frame and the wrap is
   invisible by construction. Every values string rests equal on
   both ends (POS, the clip width, every Timed fade); the wheel
   roll closes on exactly 9 whole revolutions (scan-smil escape
   A, the rb-frames +full-turn law). Every animateTransform lives
   on a bare child <g> (the D4 law): the cart's translate owns
   its g, each wheel's rotate nests one g deeper (translate g →
   rotate g → spokes) — the nested FK chain that survives the
   transform-replace trap.
   ============================================================ */

import React, { useId } from "react";
export { RB_PID_LOOP_LABELS } from "./rb-pid-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import { Aura } from "../../shared";
import type { AmbientSceneProps } from "../../registry";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { RB_PID_LOOP_TEXTS } from "./rb-pid-loop-texts";
import {
  BX,
  BY,
  KT,
  POS,
  WHEEL_SPIN,
  WHEEL_R,
  SNAP_AT,
  RUN_END_AT,
  TRACK_X0,
  TRACK_X1,
  TRACE_MID,
  SETPOINT_PX,
  E_PATH,
  BAND_PATHS,
  BAND_ROWS,
  CAPS,
  LIT,
  REVEAL_VALUES,
  REVEAL_KEYTIMES,
} from "./rb-pid-loop-samples";

/* The manifest generator (scripts/gen-concept-manifest.ts) greps THIS
   file for `const DUR = N` — keep the declaration here, in lockstep
   with the samples module (whose DUR the CI test and strip script
   read). 24 s: the settled hold, the step, the plant's 20 s settle
   at 1:1 pace and the calm — inside the §6 20–40 s rhythm. */
export const DUR = 24;

/* the ONE colour code: P answers (cyan), I finishes (green),
   D anticipates (amber) — the error trace is the danger red the
   error bracket used before it */
const C_P = "var(--net-cyan)";
const C_I = "var(--net-green)";
const C_D = "var(--net-amber)";
const C_E = "var(--danger)";

/* the band rows' colours, keyed like the samples' BAND_ROWS ids */
const BAND_COLOR: Record<"p" | "i" | "d", string> = { p: C_P, i: C_I, d: C_D };

export function RbPidLoop({ lang }: AmbientSceneProps) {
  const L = RB_PID_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: below 520 px the 480-wide stage renders ≈ 340 px, so 12 u
     text lands near 8 px — scale ×1.42 so it RENDERs ≥ 12 px (the
     accepted rb-ik/rb-kinematics law). */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);
  /* the record's clip id must be unique per mounted loop — 15
     ambient loops share the page, and a shared animated clipPath
     would couple their SMIL clocks through the first match */
  const clipId = `dw-pid-record-${useId().replace(/:/g, "")}`;
  const caps = [L.capBeat1, L.capBeat2, L.capBeat3];

  return (
    <Amb title={L.ariaTitle}>
      {/* the rail (the plant's y axis, drawn to scale) */}
      <line x1={TRACK_X0} y1={BY} x2={TRACK_X1} y2={BY} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />

      {/* the setpoint column: the flag pole + a dotted guide down
          through every chart lane, so the target reads across all
          three stories (pole behind the cart by paint order) */}
      <line x1={SETPOINT_PX} y1={70} x2={SETPOINT_PX} y2={BY} stroke="var(--net-green)" strokeWidth={2.2} strokeLinecap="round" />
      <path d={`M ${SETPOINT_PX} 70 L ${SETPOINT_PX + 30} 80 L ${SETPOINT_PX} 90 Z`} fill="var(--net-green)" />
      <ALbl x={SETPOINT_PX} y={58} size={fs(12)} fill="var(--net-green)">
        {L.flagName}
      </ALbl>
      <line x1={SETPOINT_PX} y1={BY + 4} x2={SETPOINT_PX} y2={238} stroke="var(--net-green)" strokeWidth={1} strokeDasharray="2 4" opacity={0.3} />

      {/* chart lanes: the error trace's zero line + the bands' zero
          lines (static axes — the recorder's marks, always there) */}
      <line x1={TRACK_X0} y1={TRACE_MID} x2={TRACK_X1} y2={TRACE_MID} stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
      {BAND_ROWS.map((r) => (
        <line key={r.id} x1={TRACK_X0} y1={r.mid} x2={TRACK_X1} y2={r.mid} stroke="var(--ink-3)" strokeWidth={1} opacity={0.3} />
      ))}

      {/* the step flash: the ring where the experiment resets */}
      <Timed start={SNAP_AT} end={0.16} dur={DUR}>
        <circle cx={BX} cy={BY} r={20} fill="none" stroke={C_E} strokeWidth={1.6} opacity={0.9} />
      </Timed>

      {/* the record — error trace + P/I/D band curves, revealed by
          ONE clip rect whose edge IS the time cursor (20 px per sim
          second, the same axis every curve is sampled on); it
          un-draws before the wrap and rests at 0 on both ends */}
      <g data-motion-map="record-reveal:pid-settle" clipPath={`url(#${clipId})`}>
        {/* the error trace: signed e(t), down = short of the flag */}
        <path d={E_PATH} fill="none" stroke={C_E} strokeWidth={1.6} strokeLinejoin="round" />
        {/* the three band curves, faint until their term acts */}
        {BAND_ROWS.map((r) => (
          <path key={r.id} d={BAND_PATHS[r.id]} fill="none" stroke={BAND_COLOR[r.id]} strokeWidth={1.2} opacity={0.3} strokeLinejoin="round" />
        ))}
        {/* lit overlays — each term highlights inside its measured
            dominance window (the relay: P+D early, I finishes) */}
        {BAND_ROWS.map((r) => (
          <Timed key={r.id} start={LIT[r.id][0]} end={LIT[r.id][1]} dur={DUR}>
            <path d={BAND_PATHS[r.id]} fill="none" stroke={BAND_COLOR[r.id]} strokeWidth={1.7} strokeLinejoin="round" />
          </Timed>
        ))}
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect x={TRACK_X0} y={BY + 2} width={0} height={90}>
            <animate attributeName="width" values={REVEAL_VALUES} keyTimes={REVEAL_KEYTIMES} dur={`${DUR}s`} repeatCount="indefinite" />
          </rect>
        </clipPath>
      </defs>

      {/* the lane labels (latin term letters are code tokens) */}
      <ALbl x={445} y={160} size={fs(10)} fill={C_E} anchor="start">
        {L.errLane}
      </ALbl>
      <ALbl x={445} y={BAND_ROWS[0].mid} size={fs(10)} weight={700} fill={C_P} anchor="start">
        P
      </ALbl>
      <ALbl x={445} y={BAND_ROWS[1].mid} size={fs(10)} weight={700} fill={C_I} anchor="start">
        I
      </ALbl>
      <ALbl x={445} y={BAND_ROWS[2].mid} size={fs(10)} weight={700} fill={C_D} anchor="start">
        D
      </ALbl>

      {/* the cart — the ONE clock: translate on a bare child g (the
          D4 law); each wheel nests one g deeper so its roll can
          rotate without clobbering the placement */}
      <g data-motion-map="cart-drive:pid-settle">
        <animateTransform
          attributeName="transform"
          type="translate"
          calcMode="linear"
          values={POS}
          keyTimes={KT}
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
        {/* the aura — bright while the loop corrects, dim at rest */}
        <g>
          <animate
            attributeName="opacity"
            values="0.35;0.35;1;1;0.35;0.35"
            keyTimes={`0;0.061;0.09;0.85;${RUN_END_AT.toFixed(4)};1`}
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <Aura x={0} y={-16} r={30} color="var(--mod-robotics)" pulse={false} />
        </g>
        <rect x={-22} y={-32} width={44} height={26} rx={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
        <circle cx={13} cy={-23} r={2.2} fill="var(--net-cyan)" />
        {[-11, 11].map((wx) => (
          <g key={wx} transform={`translate(${wx} 0)`}>
            <g data-motion-map="wheel-roll:pid-settle">
              <animateTransform
                attributeName="transform"
                type="rotate"
                calcMode="linear"
                values={WHEEL_SPIN}
                keyTimes={KT}
                dur={`${DUR}s`}
                repeatCount="indefinite"
              />
              <circle r={WHEEL_R} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
              {/* spokes: the roll is visible, not inferred */}
              <line x1={-WHEEL_R * 0.65} y1={0} x2={WHEEL_R * 0.65} y2={0} stroke="var(--ink-3)" strokeWidth={1} />
              <line x1={0} y1={-WHEEL_R * 0.65} x2={0} y2={WHEEL_R * 0.65} stroke="var(--ink-3)" strokeWidth={1} />
            </g>
          </g>
        ))}
      </g>

      {/* one caption per beat, ONE centred lane (L3: ≥ 2.5 s at full
          contrast after Timed's 3 % fades; middle 250 stays inside
          the y = 258 safe area, clear of the D band at 238) */}
      {CAPS.map(([s, e], i) => (
        <Timed key={i} start={s} end={e} dur={DUR}>
          <ALbl x={240} y={250} size={fs(12)} fill="var(--ink-2)">
            {caps[i]}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
