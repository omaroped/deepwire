"use client";

/* ============================================================
   Q7.5 — LAYERS archetype (skeleton beat; flow/timeline are the
   fully-rendered exemplars this session).

   Teaching shape: a vertical stack of bands (protocol stacks,
   abstraction layers, atmosphere strata) where each band hides /
   depends on the one below.

   Graph (locale-neutral): bands top→bottom; depth lifts a band
   visually (nesting, e.g. tunnels through a layer).
   Labels: per-band name + body, optional takeaway note.

   Render plan (full beat): stacked rounded bands drawn with Card
   (equalized heights, grow-aware), depth as a lateral offset +
   connector notch, per-step reveal top→bottom, band hover of the
   active band driven by step, takeaway Note after the measured
   stack (afterHeight law).
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface LayersBandSpec {
  id: string;
  /** nesting depth (0 = top level) */
  depth?: number;
}
export interface LayersGraph {
  bands: LayersBandSpec[];
}
export interface LayersLabels {
  title: string;
  hint?: string;
  /** band id → name + one-line body */
  bands: Record<string, { name: string; text: string }>;
  takeaway?: string;
}

export function makeLayersScene(
  graph: LayersGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<LayersLabels>> {
  const ids = graph.bands.map((b) => b.id);
  return function LayersScene({ labels }: GuidedSceneProps<LayersLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-LAYERS" />;
  };
}
