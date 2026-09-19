"use client";

/* ============================================================
   M48 — rb-industrial ambient loop (480×270, pure SMIL, 11s)
   The canonical FK chain pattern (Appendix C.4): nested
   animateTransform rotates share one dur and begin at document
   time 0, composing as a true forward-kinematics chain.
   The shoulder bearing sits still above the links; the payload
   rides the chain with an opacity window synced to the swing.
   ============================================================ */

import React from "react";
import { Amb, ALbl } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 11;

export function RbIndustrialLoop(_: AmbientSceneProps) {
  return (
    <Amb title="ذراع Unimate تنفذ دورة التقاط ووضع كاملة">
      {/* base + column */}
      <rect x={204} y={196} width={72} height={11} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
      <rect x={230} y={120} width={20} height={78} rx={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />

      {/* pickup machine (left) */}
      <rect x={52} y={150} width={56} height={46} rx={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <rect x={64} y={162} width={32} height={22} rx={4} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} />
      {/* output belt (right) */}
      <rect x={380} y={188} width={80} height={9} rx={4.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={398 + i * 22} cy={201} r={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.3} />
      ))}

      {/* ---- FK chain: shoulder → elbow → wrist ---- */}
      <g transform="translate(240 120)">
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            additive="sum"
            values="180;180;150;60;10;10;-40;-80;180"
            keyTimes="0;0.12;0.28;0.44;0.58;0.66;0.82;0.92;1"
            calcMode="spline"
            keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
            dur={`${DUR}s`}
            repeatCount="indefinite"
          />
          <rect x={-5} y={-5} width={79} height={10} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
          <g transform="translate(74 0)">
            <animateTransform
              attributeName="transform"
              type="rotate"
              additive="sum"
              values="-70;-70;-40;50;62;62;70;100;-70"
              keyTimes="0;0.12;0.28;0.44;0.58;0.66;0.82;0.92;1"
              calcMode="spline"
              keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
              dur={`${DUR}s`}
              repeatCount="indefinite"
            />
            <rect x={-4} y={-4} width={62} height={8} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
            <g transform="translate(58 0)">
              <animateTransform
                attributeName="transform"
                type="rotate"
                additive="sum"
                values="160;160;120;60;-150;-150;-30;-40;160"
                keyTimes="0;0.12;0.28;0.44;0.58;0.66;0.82;0.92;1"
                calcMode="spline"
                keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
                dur={`${DUR}s`}
                repeatCount="indefinite"
              />
              <rect x={-3.5} y={-3.5} width={17} height={7} rx={3} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.5} />
              {/* gripper fingers open/close at pick and place */}
              <g>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="14 -7;14 -7;14 -3;14 -3;14 -3;14 -7;14 -7"
                  keyTimes="0;0.1;0.16;0.6;0.66;0.72;1"
                  dur={`${DUR}s`}
                  repeatCount="indefinite"
                />
                <rect x={0} y={-2.5} width={11} height={4} rx={2} fill="var(--mod-robotics)" />
                <rect x={0} y={5} width={11} height={4} rx={2} fill="var(--mod-robotics)" />
              </g>
              {/* payload rides the chain — visible only while gripped */}
              <rect x={13} y={-5} width={15} height={10} rx={2} fill="var(--net-amber)">
                <animate
                  attributeName="opacity"
                  values="0;0;1;1;1;0;0"
                  keyTimes="0;0.18;0.24;0.56;0.63;0.68;1"
                  dur={`${DUR}s`}
                  repeatCount="indefinite"
                />
              </rect>
            </g>
          </g>
        </g>
        {/* static shoulder bearing — drawn ABOVE the links; pivot never moves */}
        <circle r={8} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
        <line x1={-5} y1={0} x2={5} y2={0} stroke="var(--ink-3)" strokeWidth={1} />
        <line x1={0} y1={-5} x2={0} y2={5} stroke="var(--ink-3)" strokeWidth={1} />
      </g>

      {/* landed part on the belt — appears when the gripper opens */}
      <rect x={404} y={180} width={15} height={9} rx={2} fill="var(--net-amber)">
        <animate
          attributeName="opacity"
          values="0;0;1;1;0;0"
          keyTimes="0;0.63;0.68;0.9;0.96;1"
          dur={`${DUR}s`}
          repeatCount="indefinite"
        />
      </rect>

      <ALbl x={80} y={219} size={13} fill="var(--ink-2)">
        1961
      </ALbl>
      <ALbl x={420} y={219} size={13} fill="var(--ink-2)">
        OUT
      </ALbl>
    </Amb>
  );
}

export const RB_INDUSTRIAL_LOOP_LABELS = {
  ar: "ذراع Unimate ثلاثية المفاصل تنفذ دورة التقاط والنقل والإفلات بسلام",
  en: "The three-joint Unimate arm cycling pick, swing and release seamlessly",
};
