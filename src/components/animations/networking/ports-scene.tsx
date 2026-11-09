"use client";

/* ============================================================
   Ports guided scene (960×540)
   Five EXCLUSIVE step blocks:
   1. one device, three programs, three packets
   2. the 16-bit scale — counter climbs with the player clock
   3. the well-known doors 0–1023 (80/443/53/22)
   4. the full socket — client (right) ↔ server (left)
   5. INTERACTIVE dispatch sandbox: switch the incoming port,
      the OS registry highlights and delivery retargets.
   Scene geometry is direction:ltr (law); labels localize.
   ============================================================ */

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, BitCell } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PortsLabels } from "./ports-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  MPortsStage, MStepWhy, MStepScale, MStepWellKnown, MStepSocket, MStepDispatch, PROGRAMS,
} from "./ports-scene-mobile";
/* D18-rtl (w0): the Arabic variant — the literal 960-x mirror of the
   EN phone composition (the learner's device on the RTL start side).
   s2 (binary island) and s5 (direction-neutral dispatch) are shared. */
import {
  MStepWhy as MStepWhyAr,
  MStepWellKnown as MStepWellKnownAr,
  MStepSocket as MStepSocketAr,
} from "./ports-scene-mobile-steps-ar";

const GREEN = "var(--net-green)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";

type ProgKey = (typeof PROGRAMS)[number]["key"];

export function PortsScene({ step, stepT = 0, labels }: GuidedSceneProps<PortsLabels>) {
  const L = labels;
  /* D18-rtl (w0): the labels tree carries the lang key (the guided
     boundary already narrowed PORTS_SCENE_LABELS[lang]) — AR renders the
     mirrored steps (ports-scene-mobile-steps-ar); s2/s5 are shared. */
  const isAr: boolean = L.lang === "ar";
  const [sel, setSel] = useState(0);
  /* ORDERS 12:05 + L13: at phone widths the 960×540 stage shrank to
     ~340 px with 7 px labels — the authored stacked phone composition
     renders instead (its own vertical layout, ≥ 12.7 px text, HTML
     teaching panel; the dispatch sandbox keeps its HTML tap targets). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MPortsStage labels={L}>
        {step === 0 ? (isAr ? <MStepWhyAr labels={L} /> : <MStepWhy labels={L} />) : null}
        {step === 1 ? <MStepScale labels={L} stepT={stepT} /> : null}
        {step === 2 ? (isAr ? <MStepWellKnownAr labels={L} /> : <MStepWellKnown labels={L} />) : null}
        {step === 3 ? (isAr ? <MStepSocketAr labels={L} /> : <MStepSocket labels={L} />) : null}
        {step === 4 ? <MStepDispatch labels={L} sel={sel} onSelect={setSel} /> : null}
      </MPortsStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-03 · PORTS" accentVar="var(--mod-networking)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepWhy labels={L} /> : null}
      {step === 1 ? <StepScale stepT={stepT} labels={L} /> : null}
      {step === 2 ? <StepWellKnown labels={L} /> : null}
      {step === 3 ? <StepSocket labels={L} /> : null}
      {step === 4 ? <StepDispatch labels={L} sel={sel} onSelect={setSel} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: one device, many programs ---------- */

function StepWhy({ labels }: { labels: PortsLabels }) {
  const cards = [
    { cx: 230, label: labels.browser, color: GREEN },
    { cx: 480, label: labels.videoCall, color: CYAN },
    { cx: 730, label: labels.game, color: AMBER },
  ];
  const wires = [
    { y1: 210, y2: 200, color: GREEN, delay: 0.15 },
    { y1: 250, y2: 240, color: CYAN, delay: 0.35 },
    { y1: 290, y2: 280, color: AMBER, delay: 0.55 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the single shared IP */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.35 }}>
        <Lbl x={560} y={92} size={13} fill="var(--ink-2)">
          {labels.oneIp}
        </Lbl>
        <Chip x={560} y={126} label="192.168.1.10" color="var(--mod-networking)" fontSize={15} h={32} />
        <line x1={560} y1={143} x2={560} y2={188} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 5" />
      </motion.g>

      {/* internet cloud → device : three packets on three arcs.
          FL18 net3w class fix (ports s1 @1440, 4 rows): the device label
          moved OFF the delivery-fan — «your device» sat in the three
          arrows' corridor (label bbox 502..578 × 336..355 stage vs the
          curves' sweep 306→386); it now sits in the clear pocket right
          of the pc (700,330 — sampled clear of all three cubics and of
          the glyph), same Lbl style the Device drew (size 14, w 500). */}
      <Device x={150} y={250} kind="cloud" color="var(--ink-2)" scale={1.15} />
      <Device x={560} y={235} kind="pc" color="var(--mod-networking)" scale={1.4} keyGlyph />
      <Lbl x={700} y={330} size={14} weight={500}>
        {labels.device}
      </Lbl>

      {wires.map((w, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: w.delay, duration: 0.4 }}>
          <Wire
            d={`M 195 ${w.y1} C 300 ${w.y1 - 30} 430 ${w.y2 - 25} 512 ${w.y2}`}
            color={w.color}
            width={2}
            flow
            flowSpeed={3.2} glowClass="dw-glow-networking" />
        </motion.g>
      ))}

      {/* delivery arrows: device → each program (color-matched) */}
      {cards.map((c, i) => (
        <motion.g key={c.cx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 + i * 0.2, duration: 0.35 }}>
          <path
            d={`M ${560 - (i - 1) * 36} ${306} C ${560 - (i - 1) * 80} 350 ${c.cx + 26} 348 ${c.cx} 386`}
            fill="none"
            stroke={c.color}
            strokeWidth={1.6}
            strokeDasharray="4 6"
          />
          <path
            d={`M ${c.cx - 7} 378 L ${c.cx} 390 L ${c.cx + 7} 378`}
            fill="none"
            stroke={c.color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </motion.g>
      ))}

      {/* three program cards */}
      {cards.map((c, i) => (
        <motion.g key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.15, ...EASE }}>
          <rect x={c.cx - 105} y={398} width={210} height={64} rx={12} fill="var(--card)" stroke={c.color} strokeWidth={1.6} />
          <circle cx={c.cx - 72} cy={430} r={5} fill={c.color} />
          <Lbl x={c.cx + 12} y={424} size={15} weight={600}>
            {c.label}
          </Lbl>
          <Lbl x={c.cx} y={448} size={12} weight={600} fill={c.color}>
            {labels.dstSockets[i]}
          </Lbl>
        </motion.g>
      ))}

      <Note x={70} y={96} w={300} title={labels.note0Title} lines={labels.note0Lines} color="var(--mod-networking)" />
    </motion.g>
  );
}

/* ---------- Step 2: the 16-bit scale (player-clock counter) ---------- */

function StepScale({ stepT, labels }: { stepT: number; labels: PortsLabels }) {
  const t = Math.max(0, Math.min(1, stepT));
  const value = Math.min(65535, Math.round(65535 * t));
  const bits = useMemo(() => {
    const out: boolean[] = [];
    for (let i = 15; i >= 0; i--) out.push(((value >> i) & 1) === 1);
    return out;
  }, [value]);

  const cellSize = 30;
  const gap = 5;
  const totalW = 16 * cellSize + 15 * gap; // 555
  const startX = (960 - totalW) / 2; // 202.5

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* 16-bit register, MSB first */}
      <Lbl x={480} y={102} size={13} fill="var(--ink-2)">
        {labels.bitsNote}
      </Lbl>
      {bits.map((on, i) => (
        <BitCell
          key={i}
          index={i}
          x={startX + i * (cellSize + gap)}
          y={126}
          size={cellSize}
          on={on}
          color="var(--mod-networking)"
        />
      ))}

      {/* the climbing counter — deterministic in stepT */}
      <Lbl x={480} y={196} size={14} fill="var(--ink-2)">
        {labels.numberHint}
      </Lbl>
      <text
        x={480}
        y={286}
        className="svg-lbl"
        fontSize={52}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="var(--stage-ink)"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </text>

      {/* 2^16 = 65,536 — exponent via tspan, never unicode superscripts */}
      <text x={480} y={340} className="svg-lbl" fontSize={17} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
        2<tspan dy={-7} fontSize={12}>16</tspan>
        <tspan dy={7}> = 65,536</tspan>
      </text>

      {/* the range rail with progress */}
      <line x1={240} y1={416} x2={720} y2={416} stroke="var(--hairline)" strokeWidth={3} strokeLinecap="round" />
      <line
        x1={240}
        y1={416}
        x2={240 + 480 * t}
        y2={416}
        stroke="var(--mod-networking)"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <line x1={240} y1={406} x2={240} y2={426} stroke="var(--ink-3)" strokeWidth={2} />
      <line x1={720} y1={406} x2={720} y2={426} stroke="var(--ink-3)" strokeWidth={2} />
      <Lbl x={240} y={446} size={14} fill="var(--ink-2)" weight={600}>
        0
      </Lbl>
      <Lbl x={720} y={446} size={14} fill="var(--ink-2)" weight={600}>
        65535
      </Lbl>

      <Note x={620} y={316} w={270} title={labels.note1Title} lines={labels.note1Lines} color="var(--mod-networking)" />
    </motion.g>
  );
}

/* ---------- Step 3: the well-known doors ---------- */

function StepWellKnown({ labels }: { labels: PortsLabels }) {
  const famous = [
    { port: "80", svc: "HTTP", color: GREEN },
    { port: "443", svc: "HTTPS", color: VIOLET },
    { port: "53", svc: "DNS", color: CYAN },
    { port: "22", svc: "SSH", color: AMBER },
  ];
  const doorW = 130;
  const centers = [250, 400, 550, 700];
  /* dim doors of the reserved range — a few numbered */
  const dim = [
    { x: 190, n: "21" },
    { x: 245, n: "25" },
    { x: 300, n: "" },
    { x: 355, n: "110" },
    { x: 410, n: "" },
    { x: 465, n: "143" },
    { x: 520, n: "" },
    { x: 575, n: "389" },
    { x: 630, n: "" },
    { x: 685, n: "993" },
    { x: 740, n: "" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Chip x={480} y={96} label={labels.wellKnown} color="var(--mod-networking)" fontSize={14} h={30} />

      {/* the wall */}
      <rect x={150} y={132} width={660} height={298} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {/* famous doors */}
      {famous.map((f, i) => {
        const cx = centers[i];
        return (
          <motion.g key={f.port} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.28, ...EASE }}>
            <path
              d={`M ${cx - doorW / 2} 312 L ${cx - doorW / 2} 190 Q ${cx - doorW / 2} 162 ${cx - doorW / 2 + 28} 162 L ${cx + doorW / 2 - 28} 162 Q ${cx + doorW / 2} 162 ${cx + doorW / 2} 190 L ${cx + doorW / 2} 312 Z`}
              fill={`color-mix(in srgb, ${f.color} 10%, var(--card))`}
              stroke={f.color}
              strokeWidth={2}
            />
            <text x={cx} y={228} className="svg-lbl" fontSize={34} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={f.color}>
              {f.port}
            </text>
            <text x={cx} y={272} className="svg-lbl" fontSize={14} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
              {f.svc}
            </text>
            <circle cx={cx + doorW / 2 - 22} cy={262} r={3.4} fill={f.color} />
          </motion.g>
        );
      })}

      {/* the rest of the reserved range — dim doors */}
      {dim.map((d, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.5 }}>
          <rect x={d.x} y={352} width={40} height={56} rx={4} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.65} />
          {d.n ? (
            <text x={d.x + 20} y={382} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)" opacity={0.8}>
              {d.n}
            </text>
          ) : null}
        </motion.g>
      ))}

      <Lbl x={480} y={466} size={14} fill="var(--ink-2)">
        {labels.memorized}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: the full socket ---------- */

function StepSocket({ labels }: { labels: PortsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={15} fill="var(--ink-2)">
        {labels.socketHint}
      </Lbl>

      {/* SERVER (left) */}
      <Device x={200} y={195} kind="server" label={labels.server} color={GREEN} />
      <SocketGroup x={200} top={252} title={labels.socket} ip="93.184.216.34" port="443" portColor={GREEN} portTag={labels.fixed} tagX={330} />

      {/* CLIENT (right) */}
      <Device x={760} y={195} kind="laptop" label={labels.client} color={CYAN} />
      <SocketGroup x={760} top={252} title={labels.socket} ip="192.168.1.10" port="51234" portColor={AMBER} portTag={labels.ephemeral} tagX={630} />

      {/* the message wire + full tuple */}
      <Wire d="M 300 330 C 400 330 560 330 660 330" color="var(--ink-3)" width={2} flow flowSpeed={4} glowClass="dw-glow-networking" />
      <Chip x={480} y={230} label="93.184.216.34:443 · 192.168.1.10:51234" color="var(--mod-networking)" fontSize={14} h={32} w={430} />

      <Note x={330} y={430} w={300} title={labels.socketFormula} lines={[labels.sourceDest]} color="var(--mod-networking)" />
    </motion.g>
  );
}

function SocketGroup({
  x,
  top,
  title,
  ip,
  port,
  portColor,
  portTag,
  tagX,
}: {
  x: number;
  top: number;
  title: string;
  ip: string;
  port: string;
  portColor: string;
  portTag: string;
  tagX: number;
}) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
      <rect x={x - 95} y={top} width={190} height={150} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
      <Lbl x={x} y={top + 26} size={14} weight={700} fill="var(--ink)">
        {title}
      </Lbl>
      <Chip x={x} y={top + 66} label={ip} color="var(--ink-2)" fontSize={13} h={28} w={150} />
      <Chip x={x} y={top + 112} label={port} color={portColor} fontSize={16} h={30} w={86} />
      <Lbl x={tagX} y={top + 112} size={11.5} fill="var(--ink-2)" anchor={x < 480 ? "start" : "end"}>
        {portTag}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: dispatch sandbox (interactive) ---------- */

function StepDispatch({
  labels,
  sel,
  onSelect,
}: {
  labels: PortsLabels;
  sel: number;
  onSelect: (i: number) => void;
}) {
  const active = PROGRAMS[sel];
  const registryRows = PROGRAMS.map((p, i) => ({ ...p, y: 232 + i * 68, label: labels[p.key as ProgKey] }));
  const cardY = [215, 305, 395];

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.tryPorts}
      </Lbl>

      {/* incoming packet */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, ...EASE }}>
        <rect x={70} y={186} width={200} height={104} rx={14} fill="var(--card)" stroke={active.color} strokeWidth={1.8} />
        <Lbl x={170} y={216} size={13} fill="var(--ink-2)">
          {labels.incoming}
        </Lbl>
        <rect x={120} y={236} width={100} height={34} rx={8} fill="var(--panel)" />
        <text x={170} y={254} className="svg-lbl" fontSize={17} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={active.color}>
          {`:${active.port}`}
        </text>
        <path d="M 276 238 L 322 238" stroke={active.color} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 314 230 L 324 238 L 314 246" fill="none" stroke={active.color} strokeWidth={2.2} strokeLinecap="round" />
      </motion.g>

      {/* port selector — clickable chips */}
      {PROGRAMS.map((p, i) => {
        const on = i === sel;
        return (
          <g
            key={p.port}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect(i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(i);
              }
            }}
            aria-label={`port ${p.port}`}
          >
            <rect
              x={106}
              y={330 + i * 52}
              width={128}
              height={38}
              rx={19}
              fill={on ? p.color : "var(--card)"}
              stroke={p.color}
              strokeWidth={1.6}
            />
            <text
              x={170}
              y={350 + i * 52}
              className="svg-lbl"
              fontSize={15}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={on ? "var(--card)" : p.color}
            >
              {`:${p.port}`}
            </text>
          </g>
        );
      })}

      {/* OS port registry */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
        <rect x={330} y={150} width={290} height={310} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={475} y={186} size={14} weight={700} fill="var(--ink)">
          {labels.osRegistry}
        </Lbl>
        <line x1={352} y1={204} x2={598} y2={204} stroke="var(--hairline)" strokeWidth={1.2} />
        {registryRows.map((r, i) => {
          const on = i === sel;
          return (
            <motion.g key={r.port} animate={{ opacity: on ? 1 : 0.55 }} transition={{ duration: 0.25 }}>
              <rect
                x={348}
                y={r.y - 26}
                width={254}
                height={52}
                rx={10}
                fill={on ? `color-mix(in srgb, ${r.color} 14%, var(--card))` : "var(--panel)"}
                stroke={on ? r.color : "transparent"}
                strokeWidth={1.6}
              />
              {/* Q1.6: the number column is right-aligned at a fixed edge
                  (numbers grow leftward), so a 5-digit port like 51234 can
                  never reach the → separator that starts at x=418 */}
              <text x={408} y={r.y + 1} className="svg-lbl" fontSize={16} fontWeight={700} textAnchor="end" dominantBaseline="middle" fill={r.color}>
                {String(r.port)}
              </text>
              <text x={418} y={r.y + 1} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--ink-2)">
                →
              </text>
              <Lbl x={444} y={r.y + 1} size={13.5} weight={600} anchor="start" fill="var(--ink)">
                {r.label}
              </Lbl>
            </motion.g>
          );
        })}
      </motion.g>

      {/* delivery arrow registry → active program (retargets on selection) */}
      <path
        d={`M 628 ${registryRows[sel].y} C 646 ${registryRows[sel].y} 648 ${cardY[sel]} 664 ${cardY[sel]}`}
        fill="none"
        stroke={active.color}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        d={`M 656 ${cardY[sel] - 8} L 668 ${cardY[sel]} L 656 ${cardY[sel] + 8}`}
        fill="none"
        stroke={active.color}
        strokeWidth={2.2}
        strokeLinecap="round"
      />

      {/* program cards */}
      {PROGRAMS.map((p, i) => {
        const on = i === sel;
        return (
          <motion.g key={p.key} animate={{ opacity: on ? 1 : 0.55 }} transition={{ duration: 0.25 }}>
            <rect
              x={672}
              y={cardY[i] - 35}
              width={240}
              height={70}
              rx={14}
              fill={on ? `color-mix(in srgb, ${p.color} 12%, var(--card))` : "var(--card)"}
              stroke={p.color}
              strokeWidth={on ? 2.2 : 1.4}
            />
            <circle cx={700} cy={cardY[i]} r={5.5} fill={p.color} />
            <Lbl x={722} y={cardY[i] + 1} size={15} weight={600} anchor="start" fill="var(--ink)">
              {labels[p.key as ProgKey]}
            </Lbl>
            {on ? (
              <Lbl x={880} y={cardY[i] - 17} size={11.5} anchor="end" fill={p.color}>
                {labels.handedTo}
              </Lbl>
            ) : null}
          </motion.g>
        );
      })}
    </motion.g>
  );
}
