"use client";

/* ============================================================
   Module ambient loops — generic module-themed loops rendered
   on concept cards and Loop mode for concepts whose bespoke
   loop ships later. Pure SMIL, zero JS per frame.
   Named elements only (semantic-motion law):
   - networking: two hosts, a router node, packets on the wire
   - robotics:  an FK joint chain (nested rotate, shared dur)
   - python:    code lines with a moving evaluation highlight
   ============================================================ */

import React from "react";
import { Amb, ALbl, Wire2, FlowDot, GlowNode, Timed } from "./shared";
import type { AmbientSceneProps } from "../registry";

/* ---------- networking ---------- */

function NetworkingAmbientBase({ title, host1, host2 }: { title: string; host1: string; host2: string }) {
  const path = "M 70 170 C 150 150 190 150 240 170 S 330 195 400 170";
  const path2 = "M 240 100 C 300 120 340 120 400 100";
  return (
    <Amb title={title}>
      <Wire2 d={path} color="var(--mod-networking)" dur={9} />
      <Wire2 d={path2} color="var(--net-cyan)" dur={11} />
      <GlowNode x={70} y={170} r={7} color="var(--mod-networking)" dur={9} />
      <GlowNode x={400} y={170} r={9} color="var(--mod-networking)" dur={9} />
      <GlowNode x={240} y={100} r={8} color="var(--net-cyan)" dur={11} />
      <FlowDot path={path} dur={9} index={0} count={4} color="var(--mod-networking)" r={3.4} />
      <FlowDot path={path} dur={9} index={1} count={4} color="var(--mod-networking)" r={3.4} />
      <FlowDot path={path} dur={9} index={2} count={4} color="var(--mod-networking)" r={3.4} />
      <FlowDot path={path} dur={9} index={3} count={4} color="var(--mod-networking)" r={3.4} />
      <FlowDot path={path2} dur={11} index={0} count={3} color="var(--net-cyan)" r={3} />
      <FlowDot path={path2} dur={11} index={1} count={3} color="var(--net-cyan)" r={3} />
      <FlowDot path={path2} dur={11} index={2} count={3} color="var(--net-cyan)" r={3} />
      <ALbl x={70} y={204} size={13} fill="var(--ink-3)">
        {host1}
      </ALbl>
      <ALbl x={400} y={204} size={13} fill="var(--ink-3)">
        {host2}
      </ALbl>
    </Amb>
  );
}

export function NetworkingAmbient(_: AmbientSceneProps) {
  return <NetworkingAmbientBase title="حزم تعبر الشبكة بين جهازين عبر موجِّه" host1="جهاز" host2="خادم" />;
}

export const NETWORKING_AMBIENT_LABELS = {
  ar: "حزم البيانات تعبر الشبكة من الجهاز إلى الخادم عبر الموجِّه",
  en: "Data packets crossing the network from device to server via the router",
};

/* ---------- robotics: FK chain ---------- */

function RoboticsAmbientBase({ title }: { title: string }) {
  return (
    <Amb title={title}>
      <g transform="translate(240 210)">
        {/* base plate */}
        <rect x={-34} y={52} width={68} height={10} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
        <DimMarks />
        {/* column */}
        <rect x={-8} y={-6} width={16} height={58} rx={6} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
        {/* shoulder joint group — Step 8: spline easing (buttery
            departures/arrivals at UNCHANGED boundary times, so the
            payload grip window stays synced: keyTimes are the same
            even spacing the 6 values implied before) */}
        <g transform="translate(0 -6)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            additive="sum"
            values="0;-26;-26;8;8;0"
            keyTimes="0;0.2;0.4;0.6;0.8;1"
            calcMode="spline"
            keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
            dur="11s"
            repeatCount="indefinite"
          />
          <rect x={-6} y={-78} width={12} height={78} rx={6} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
          {/* elbow at tip — nested rotate = FK */}
          <g transform="translate(0 -78)">
            <animateTransform
              attributeName="transform"
              type="rotate"
              additive="sum"
              values="0;62;62;30;30;0"
              keyTimes="0;0.2;0.4;0.6;0.8;1"
              calcMode="spline"
              keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
              dur="11s"
              repeatCount="indefinite"
            />
            <rect x={-5} y={-60} width={10} height={60} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
            {/* wrist + payload (payload rides the chain) */}
            <g transform="translate(0 -60)">
              <animateTransform
                attributeName="transform"
                type="rotate"
                additive="sum"
                values="0;-18;-18;26;26;0"
                keyTimes="0;0.2;0.4;0.6;0.8;1"
                calcMode="spline"
                keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
                dur="11s"
                repeatCount="indefinite"
              />
              <rect x={-4} y={-34} width={8} height={34} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.8} />
              {/* gripped part — opacity window synced to swing phase */}
              <rect x={-8} y={-44} width={16} height={12} rx={2} fill="var(--mod-robotics)" opacity={0.8}>
                <animate
                  attributeName="opacity"
                  values="0;0;0.85;0.85;0;0"
                  keyTimes="0;0.2;0.28;0.62;0.7;1"
                  dur="11s"
                  repeatCount="indefinite"
                />
              </rect>
            </g>
          </g>
        </g>
        {/* static bearings above links — pivots visibly fixed */}
        <circle cx={0} cy={-6} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
        <circle cx={0} cy={-84} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.4} />
      </g>
      <ALbl x={240} y={256} size={13} fill="var(--ink-3)">
        θ1 · θ2 · θ3
      </ALbl>
    </Amb>
  );
}

function DimMarks() {
  return (
    <g stroke="var(--ink-3)" strokeWidth={1} opacity={0.6}>
      <line x1={-34} y1={66} x2={34} y2={66} />
      <line x1={-34} y1={62} x2={-34} y2={70} />
      <line x1={34} y1={62} x2={34} y2={70} />
    </g>
  );
}

export function RoboticsAmbient(_: AmbientSceneProps) {
  return <RoboticsAmbientBase title="ذراع مفصلية تنفذ دورة التقاط ووضع" />;
}

export const ROBOTICS_AMBIENT_LABELS = {
  ar: "ذراع مفصلية ثلاثية المفاصل تنفذ دورة التقاط والوضع بسلام",
  en: "A three-joint arm running a smooth pick-and-place cycle",
};

/* ---------- python: evaluating lines ---------- */

function PythonAmbientBase({ title }: { title: string }) {
  const lines = [
    { y: 88, w: 190, tone: "var(--mod-python)" },
    { y: 118, w: 140, tone: "var(--net-violet)" },
    { y: 148, w: 220, tone: "var(--mod-python)" },
    { y: 178, w: 120, tone: "var(--net-amber)" },
    { y: 208, w: 170, tone: "var(--net-violet)" },
  ];
  return (
    <Amb title={title}>
      {lines.map((l, i) => {
        /* Step 8 — clamp the window start away from 0: i=0 produced
           keyTimes "0;0;0.05;0.1;1" (duplicate 0 breaks strict
           monotonicity → the whole list is ignored). */
        const s = Math.max(0.012, i * 0.17);
        return (
          <g key={i}>
            <rect x={150} y={l.y - 9} width={l.w} height={11} rx={5.5} fill={l.tone} opacity={0.2}>
              <animate
                attributeName="opacity"
                values={`0.1;0.1;0.35;0.1;0.1`}
                keyTimes={`0;${s.toFixed(3)};${(s + 0.05).toFixed(3)};${(s + 0.1).toFixed(3)};1`}
                dur="10s"
                repeatCount="indefinite"
              />
            </rect>
            <circle cx={140} cy={l.y - 3.5} r={3} fill={l.tone} />
          </g>
        );
      })}
      {/* evaluation highlight moving line by line — Step 8:
         spline-eased reversal at the top and bottom lines */}
      <rect x={144} y={79} width={236} height={16} rx={8} fill="none" stroke="var(--net-amber)" strokeWidth={1.6}>
        <animate
          attributeName="y"
          values="79;199;79"
          keyTimes="0;0.5;1"
          calcMode="spline"
          keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
          dur="10s"
          repeatCount="indefinite"
        />
      </rect>
      {/* output dot pulses when evaluation completes a pass */}
      <Timed start={0.5} end={0.58} dur={10}>
        <circle cx={420} cy={226} r={4.5} fill="var(--net-green)" />
      </Timed>
    </Amb>
  );
}

export function PythonAmbient(_: AmbientSceneProps) {
  return <PythonAmbientBase title="أسطر برمجية تُنفَّذ سطرًا سطرًا" />;
}

export const PYTHON_AMBIENT_LABELS = {
  ar: "أسطر بايثون تُنفَّذ سطرًا سطرًا مع مؤشر تقييم متحرك",
  en: "Python lines executing one by one under a moving evaluation caret",
};

/* ---------- drones: quad drifting with counter-rotating rotors ---------- */

function DronesAmbientBase({ title }: { title: string }) {
  /* top-down quad at a gentle drift; four rotors spin — adjacent
     opposite, diagonal same (the course's first law) */
  const arm = 52;
  const rotors: Array<[number, number, number]> = [
    [-arm, -arm, 1],
    [arm, -arm, -1],
    [arm, arm, 1],
    [-arm, arm, -1],
  ];
  return (
    <Amb title={title}>
      {/* horizon band — the sheet lives in the air */}
      <line x1={40} y1={222} x2={440} y2={222} stroke="var(--ink-3)" strokeWidth={1} opacity={0.5} />
      <ALbl x={46} y={234} size={13.5} fill="var(--ink-3)">
        ALT 120 m
      </ALbl>
      {/* drifting airframe */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; 18 -10; 0 0; -14 -6; 0 0"
          keyTimes="0;0.28;0.52;0.78;1"
          calcMode="spline"
          keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
          dur="13s"
          repeatCount="indefinite"
        />
        <g transform="translate(240 118)">
          {rotors.map(([x, y], i) => (
            <line key={`arm-${i}`} x1={0} y1={0} x2={x} y2={y} stroke="var(--mod-drones)" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
          ))}
          <rect x={-11} y={-11} width={22} height={22} rx={6} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
          {rotors.map(([x, y, dir], i) => (
            <g key={`r-${i}`} transform={`translate(${x} ${y})`}>
              <circle r={19} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1} opacity={0.85} />
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values={`${dir * 360};${dir * 720}`}
                  keyTimes="0;1"
                  dur={`${3.8 + i * 0.5}s`}
                  repeatCount="indefinite"
                />
                <line x1={-15} y1={0} x2={15} y2={0} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.85} />
                <line x1={0} y1={-15} x2={0} y2={15} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.55} />
              </g>
            </g>
          ))}
          {/* nose marker */}
          <path d="M 0 -24 l 5 7 h -10 Z" fill="var(--mod-drones)" opacity={0.8} />
        </g>
      </g>
    </Amb>
  );
}

export function DronesAmbient(_: AmbientSceneProps) {
  return <DronesAmbientBase title="كوادكوبتر يتحرك والمراوح تدور بمحاور متعاكسة" />;
}

export const DRONES_AMBIENT_LABELS = {
  ar: "كوادكوبتر يحوم والمراوح الأربع تدور — المتجاورتان متعاكستان قطريًّا",
  en: "A hovering quadcopter — four rotors spinning, adjacent ones counter, diagonals matched",
};
