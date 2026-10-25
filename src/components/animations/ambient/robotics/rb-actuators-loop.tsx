"use client";

/* ============================================================
   Rb-actuators ambient loop (480×270, pure SMIL, 24 s — §6 L6)
   The REAL signal→motion mappings, forever (§5 rb-actuators).
   Every mover reads rb-actuators-loop-samples.ts — GENERATED from
   src/lib/actuators/signals.ts (the SAME pure module the guided
   scene and the CI law run). Nothing here is hand-animated and
   the React kit is NOT used: loops are hand-drawn SMIL only.
   ONE clock: every element carries dur="24s" · begin at document
   time 0 · repeatCount="indefinite" — no secondary clocks.

   ONE cycle = 24 s (L6, stated) — three signal→motion pairs side
   by side on 140 px panels (DC | SERVO | STEPPER):
     DC       the PWM duty ramps 0→1→0 (13 linear samples, every
              2 s); the wheel rides the TRAPEZOID integral of
              dutyToOmega — the geared tyre (23π/72 ≈ 1.0036)
              closes it on EXACTLY 23 turns, so the seam wraps;
              the scope beneath holds the static 2 ms carrier
              sample wave plus the moving duty bar.
     SERVO    the pulse width steps 500→1500→2500→1500→500 µs
              (5 holds of 4.8 s, discrete); the arm turns to
              pulseToAngleDeg(us) with the servo's real 0.2 s
              settle AFTER each command step; the scope's pulse
              bar steps discretely across the 20 ms frame's µs
              ticks (500/1500/2500).
     STEPPER  5 counted pulses (one per 4.8 s window, at the
              window centres); the ×40 dial SNAPS 72° per pulse
              (discrete — vs the servo's settle: the contrast IS
              the lesson), one full turn per loop; the scope's 5
              counted slots light in order and clear at 23.6 s
              (the reset beat, 400 ms before the seam).

   Laws (§6): L1 one idea per cycle — three signals on one clock,
   each showing its cause (duty / width / count) → effect (speed /
   angle / position), from rest to peak and back to rest. L2 the
   panels span 440 px of the 480 stage (91.7 % ≥ 55 %). L3 ONE
   centred caption slot, one caption per 8 s third, each holding
   ≥ 2.5 s at FULL contrast after Timed's 3 % fades (measured at
   generation). L4 the last frame EQUALS the first — the wheel's
   8280° ≡ 0 mod 360, the arm and the pulse bar end at their start
   values, the dial's 360° ≡ 0 (the rotational-periodicity escape)
   and the counted slots end unlit (all asserted at generation).
   L5 the loop runs the real signal mappings via the generator.
   L6 period 24 s stated here; prefers-reduced-motion is the Amb
   wrapper's hold — the SMIL clock pauses, we do not fight it.

   The D4 nested-child fix: every rotate lives on its own <g>
   whose ONLY transform is the animateTransform (the values carry
   the icon centre), so the pivot IS the icon's centre. Claims
   (data-motion-map) sit on the carriers with IMMEDIATE SMIL
   children only — the caption Timeds stay unclaimed (parent
   baselines them).

   D4l: below 520 px viewport the caption/label sizes scale by
   1.42 (fs) so 12 u text RENDERs ≥ 12 px at 390; the centred
   slot still fits.
   ============================================================ */

import React from "react";
export { RB_ACTUATORS_LOOP_LABELS } from "./rb-actuators-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_ACTUATORS_LOOP_TEXTS } from "./rb-actuators-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  DUR, CARD_XS, PANEL_W, CARD_Y, CARD_H, ICON_CY,
  SCOPE_Y, SCOPE_H, BOX_INSET, SCOPE_IN_PAD,
  WHEEL_ROT, DUTY_KT, DUTY_BAR_W, PWM_WAVE_PTS, WAVE_Y_HI, WAVE_Y_LO, DUTY_BAR_Y, DUTY_BAR_H,
  ARM_ROT, ARM_KT, PULSE_W, PULSE_KT, PULSE_W0, FRAME_TICKS, PULSE_TRACK_Y, PULSE_TRACK_H,
  DIAL_ROT, DIAL_KT, SLOTS, SLOT_Y, SLOT_H,
  CAP_DC, CAP_SERVO, CAP_STEPPER,
} from "./rb-actuators-loop-samples";

const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const GREEN = "var(--net-green)";
const ACC = "var(--mod-robotics)";
const INK3 = "var(--ink-3)";

const cxOf = (i: number) => CARD_XS[i] + PANEL_W / 2;
const boxX = (i: number) => CARD_XS[i] + BOX_INSET;
const inX = (i: number) => boxX(i) + SCOPE_IN_PAD; /* the scope's inner trace left */

/** polar helper (screen degrees, y-down: 0 = +x, 90 = down) */
const pol = (cx: number, cy: number, r: number, a: number): [number, number] => [
  Number((cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2)),
  Number((cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)),
];

/* the 116×50 scope inset shared by the three panels */
function ScopeBox({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <g>
      <rect x={boxX(i)} y={SCOPE_Y} width={PANEL_W - 2 * BOX_INSET} height={SCOPE_H} rx={6} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
      {children}
    </g>
  );
}

/* DC — the wheel: tyre + rotating spoke marker on the integrated
   angle; the scope: static 2 ms carrier sample + the moving duty bar */
function DcPanel() {
  const cx = cxOf(0);
  return (
    <g>
      <circle cx={cx} cy={ICON_CY} r={30} fill="none" stroke="var(--ink-2)" strokeWidth={7} opacity={0.92} />
      <circle cx={cx} cy={ICON_CY} r={24} fill="none" stroke="var(--hairline)" strokeWidth={1.2} />
      <g data-motion-map="wheel:signal-drive">
        <animateTransform attributeName="transform" type="rotate" values={WHEEL_ROT} keyTimes={DUTY_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <line x1={cx} y1={ICON_CY} x2={cx} y2={ICON_CY - 22} stroke={CYAN} strokeWidth={3} strokeLinecap="round" />
        <circle cx={cx} cy={ICON_CY - 22} r={2.6} fill={CYAN} />
        <circle cx={cx} cy={ICON_CY + 22} r={2.6} fill={CYAN} />
      </g>
      <circle cx={cx} cy={ICON_CY} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <line x1={cx - 8} y1={ICON_CY + 28} x2={cx - 16} y2={ICON_CY + 44} stroke={INK3} strokeWidth={2} />
      <line x1={cx + 8} y1={ICON_CY + 28} x2={cx + 16} y2={ICON_CY + 44} stroke={INK3} strokeWidth={2} />
      <line x1={cx - 20} y1={ICON_CY + 44} x2={cx + 20} y2={ICON_CY + 44} stroke="var(--ink)" strokeWidth={2} />
      <ScopeBox i={0}>
        <line x1={inX(0)} y1={SCOPE_Y + 24} x2={inX(0) + 100} y2={SCOPE_Y + 24} stroke={INK3} strokeWidth={1} strokeDasharray="3 5" opacity={0.55} />
        <polyline points={PWM_WAVE_PTS} fill="none" stroke={INK3} strokeWidth={1.4} opacity={0.75} />
        <rect data-motion-map="duty:signal-drive" x={inX(0)} y={DUTY_BAR_Y} width={0} height={DUTY_BAR_H} rx={2} fill={CYAN}>
          <animate attributeName="width" values={DUTY_BAR_W} keyTimes={DUTY_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        </rect>
      </ScopeBox>
    </g>
  );
}

/* SERVO — the box + bottom 0..180° dial; the arm sweeps to
   pulseToAngleDeg with the real 0.2 s settle; the scope: the 20 ms
   frame track, µs ticks, and the discrete pulse-width bar */
function ServoPanel() {
  const cx = cxOf(1);
  const [ax, ay] = pol(cx, ICON_CY, 24, 0);
  const [bx, by] = pol(cx, ICON_CY, 24, 180);
  return (
    <g>
      <rect x={cx - 24} y={64} width={48} height={30} rx={5} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <line x1={cx - 14} y1={74} x2={cx + 14} y2={74} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <line x1={cx - 14} y1={80} x2={cx + 14} y2={80} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <line x1={cx} y1={94} x2={cx} y2={ICON_CY} stroke="var(--ink-2)" strokeWidth={4} />
      <path d={`M ${ax} ${ay} A 24 24 0 0 1 ${bx} ${by}`} fill="none" stroke={INK3} strokeWidth={1.4} />
      {[0, 45, 90, 135, 180].map((a) => {
        const [x0, y0] = pol(cx, ICON_CY, 24, a);
        const [x1, y1] = pol(cx, ICON_CY, 30, a);
        return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke={INK3} strokeWidth={a % 90 === 0 ? 1.6 : 1.1} />;
      })}
      <g data-motion-map="arm:signal-drive">
        <animateTransform attributeName="transform" type="rotate" values={ARM_ROT} keyTimes={ARM_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <line x1={cx} y1={ICON_CY} x2={cx + 19} y2={ICON_CY} stroke={VIOLET} strokeWidth={5} strokeLinecap="round" />
        <circle cx={cx + 19} cy={ICON_CY} r={3} fill={VIOLET} />
        <circle cx={cx + 10} cy={ICON_CY} r={2.2} fill="var(--card)" stroke={VIOLET} strokeWidth={1.2} />
      </g>
      <circle cx={cx} cy={ICON_CY} r={5.5} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <ScopeBox i={1}>
        <rect x={inX(1)} y={PULSE_TRACK_Y} width={100} height={PULSE_TRACK_H} rx={2} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1} />
        {FRAME_TICKS.map((t) => (
          <line key={t} x1={inX(1) + t} y1={SCOPE_Y + 8} x2={inX(1) + t} y2={SCOPE_Y + SCOPE_H - 8} stroke={INK3} strokeWidth={1.2} opacity={0.8} />
        ))}
        <rect data-motion-map="pulse:signal-drive" x={inX(1)} y={PULSE_TRACK_Y} width={PULSE_W0} height={PULSE_TRACK_H} fill={VIOLET}>
          <animate attributeName="width" values={PULSE_W} keyTimes={PULSE_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
        </rect>
      </ScopeBox>
    </g>
  );
}

/* STEPPER — the ×40 dial: 5 tick positions, the pointer SNAPPING
   72° per counted pulse inside the loupe ring; the scope: the 5
   counted slots lighting in order and clearing at 23.6 s */
function StepperPanel({ magLabel }: { magLabel: string }) {
  const cx = cxOf(2);
  return (
    <g>
      <ALbl x={cx} y={56} size={12} weight={600} fill={GREEN}>
        {magLabel}
      </ALbl>
      <circle cx={cx} cy={ICON_CY} r={34} fill="none" stroke={ACC} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.8} />
      <circle cx={cx} cy={ICON_CY} r={28} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      {[0, 72, 144, 216, 288].map((a) => {
        const [x0, y0] = pol(cx, ICON_CY, 22, a);
        const [x1, y1] = pol(cx, ICON_CY, 28, a);
        return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke={GREEN} strokeWidth={1.6} opacity={0.85} />;
      })}
      <g data-motion-map="dial:signal-drive">
        <animateTransform attributeName="transform" type="rotate" values={DIAL_ROT} keyTimes={DIAL_KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
        <line x1={cx} y1={ICON_CY} x2={cx + 22} y2={ICON_CY} stroke={GREEN} strokeWidth={3.4} strokeLinecap="round" />
        <circle cx={cx + 22} cy={ICON_CY} r={2.8} fill={GREEN} />
      </g>
      <circle cx={cx} cy={ICON_CY} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <ScopeBox i={2}>
        {SLOTS.map((s) => (
          <g key={s.x}>
            <rect x={inX(2) + s.x} y={SLOT_Y} width={s.w} height={SLOT_H} rx={2} fill="none" stroke="var(--hairline)" strokeWidth={1.2} />
            <rect data-motion-map="count:signal-drive" x={inX(2) + s.x} y={SLOT_Y} width={s.w} height={SLOT_H} rx={2} fill={GREEN} opacity={0}>
              <animate attributeName="opacity" values={s.op} keyTimes={s.kt} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
            </rect>
          </g>
        ))}
      </ScopeBox>
    </g>
  );
}

export function RbActuatorsLoop({ lang }: AmbientSceneProps) {
  const L = RB_ACTUATORS_LOOP_TEXTS[lang ?? "ar"];
  /* D4l: at 390 the 480-wide stage renders ≈ 340 px, so 12 u captions
     land near 8 px — under the law. Below 520 px viewport the caption
     sizes scale by 1.42 so they RENDER ≥ 12 px; the centred slot
     still fits. */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);
  return (
    <Amb title={L.ariaTitle}>
      {/* the three static panels + name lane — identical at t=0 and
          t=24 (L4): only the carriers and scopes move inside */}
      {CARD_XS.map((x, i) => (
        <rect key={`c${i}`} x={x} y={CARD_Y} width={PANEL_W} height={CARD_H} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      ))}
      <ALbl x={cxOf(0)} y={32} size={fs(13)} weight={600} fill={CYAN}>
        {L.nameDc}
      </ALbl>
      <ALbl x={cxOf(1)} y={32} size={fs(13)} weight={600} fill={VIOLET}>
        {L.nameServo}
      </ALbl>
      <ALbl x={cxOf(2)} y={32} size={fs(13)} weight={600} fill={GREEN}>
        {L.nameStepper}
      </ALbl>

      <DcPanel />
      <ServoPanel />
      <StepperPanel magLabel={L.magLabel} />

      {/* one caption per 8 s third, ONE centred slot (L3: each window
          holds ≥ 2.5 s at full contrast after Timed's 3 % fades —
          measured at generation). Safe area: centred at x = 240,
          y = 254 — below the panels (222), above the stage floor,
          clear of the floating corner buttons. */}
      <Timed start={CAP_DC[0]} end={CAP_DC[1]} dur={DUR}>
        <ALbl x={240} y={254} size={fs(12)} fill={CYAN}>
          {L.capDc}
        </ALbl>
      </Timed>
      <Timed start={CAP_SERVO[0]} end={CAP_SERVO[1]} dur={DUR}>
        <ALbl x={240} y={254} size={fs(12)} fill={VIOLET}>
          {L.capServo}
        </ALbl>
      </Timed>
      <Timed start={CAP_STEPPER[0]} end={CAP_STEPPER[1]} dur={DUR}>
        <ALbl x={240} y={254} size={fs(12)} fill={GREEN}>
          {L.capStepper}
        </ALbl>
      </Timed>
    </Amb>
  );
}
