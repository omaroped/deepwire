"use client";

/* ============================================================
   Q7.5 — COMPARE archetype (skeleton beat; flow/timeline are the
   fully-rendered exemplars this session).

   Teaching shape: two facing panels (TCP vs UDP, robot vs
   machine) with paired item rows and one verdict band.

   Graph (locale-neutral): items tagged side a|b, in row order.
   Labels: side headings + per-item name/body + optional verdict.

   Render plan (full beat): two Card panels (grow-aware, uniform
   height law), column headers as underlined rules (rb-origins
   counts-pattern), items entering row-staggered, verdict Note
   after the measured panels; step walks the rows.
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface CompareItemSpec {
  id: string;
  side: "a" | "b";
}
export interface CompareGraph {
  items: CompareItemSpec[];
}
export interface CompareLabels {
  title: string;
  hint?: string;
  sideA: string;
  sideB: string;
  /** item id → name + one-line body */
  items: Record<string, { name: string; text: string }>;
  verdict?: string;
}

export function makeCompareScene(
  graph: CompareGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<CompareLabels>> {
  const ids = graph.items.map((it) => it.id);
  return function CompareScene({ labels }: GuidedSceneProps<CompareLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-COMPARE" />;
  };
}
