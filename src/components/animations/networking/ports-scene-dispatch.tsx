/* ============================================================
   Ports scene — Step 5 dispatch sandbox (split from
   ports-scene.tsx, W6-P6.1 file-size ratchet).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import type { PortsLabels } from "./ports-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { PROGRAMS } from "./ports-scene-mobile";

type ProgKey = (typeof PROGRAMS)[number]["key"];

/* ---------- Step 5: dispatch sandbox (interactive) ---------- */

export function StepDispatch({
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
            <motion.g key={r.port} initial={false} animate={{ opacity: on ? 1 : 0.55 }} transition={{ duration: 0.25 }}>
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
          <motion.g key={p.key} initial={false} animate={{ opacity: on ? 1 : 0.55 }} transition={{ duration: 0.25 }}>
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
