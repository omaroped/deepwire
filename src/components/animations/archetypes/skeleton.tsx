"use client";

/* ============================================================
   Q7.5 — the shared SKELETON frame for the eight archetypes
   whose full choreography lands in later Q7.5 beats (flow and
   timeline are the two fully-rendered exemplars this session).

   What a skeleton render IS (honest, not a stub silent-render):
   a lawful 960×540 Scene with the archetype header (labels tree)
   and a centered band of the graph's ITEM IDS as chips — a
   data-shape preview that proves the graph + labels contract
   compiles and renders, locale-neutral by design (ids are latin
   tokens; prose arrives with the full render, from the labels
   tree only). The render plan per archetype lives in its file.

   What it is NOT: student-facing content. Nothing points at a
   skeleton archetype until its full render lands (validators
   already accept the pointer form, so wiring later is data-only).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Chip } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { ARCHETYPE_ACCENT, ArchetypeHeader, type ArchetypeTheme } from "./common";

const BEAT = 0.12;
/** chip band geometry: ≤4 ids per row, centered, 64px row pitch */
const PER_ROW = 4;
const PITCH_X = 210;
const ROW_Y0 = 268;
const PITCH_Y = 64;

export function ArchetypeSkeleton({
  ids,
  labels,
  theme,
  dwg,
}: {
  ids: string[];
  labels: { title: string; hint?: string };
  theme?: ArchetypeTheme;
  /** per-archetype drawing code, e.g. "DWG ARC-LAYERS" */
  dwg: string;
}) {
  const accent = theme?.accentVar ?? ARCHETYPE_ACCENT;
  const rows: string[][] = [];
  for (let i = 0; i < ids.length; i += PER_ROW) rows.push(ids.slice(i, i + PER_ROW));
  return (
    <Scene title={labels.title} dwg={theme?.dwg ?? dwg} accentVar={accent}>
      <ArchetypeHeader labels={labels} />
      {rows.map((row, r) => {
        const y = ROW_Y0 + r * PITCH_Y;
        const x0 = 480 - ((row.length - 1) * PITCH_X) / 2;
        return (
          <g key={r}>
            {row.map((id, i) => (
              <motion.g
                key={id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: BEAT * (r * PER_ROW + i), ...EASE }}
                style={{ transformOrigin: `${x0 + i * PITCH_X}px ${y}px` }}
              >
                <Chip x={x0 + i * PITCH_X} y={y} label={id} color={accent} fontSize={13} h={32} />
              </motion.g>
            ))}
          </g>
        );
      })}
    </Scene>
  );
}
