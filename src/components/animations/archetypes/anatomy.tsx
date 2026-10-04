"use client";

/* ============================================================
   Q7.5 — ANATOMY archetype (skeleton beat; flow/timeline are the
   fully-rendered exemplars this session).

   Teaching shape: one key glyph (device, packet, document) with
   labeled parts called out to side cards (dr-anatomy pattern).

   Graph (locale-neutral): part anchor points on the 960×540
   stage (x/y = the dot ON the glyph the leader line touches).
   Labels: per-part name + body, optional takeaway.

   Render plan (full beat): the concept binds its key glyph via
   a children slot (renderProp) OR reuses a Device prim kind;
   numbered leader lines to grow-aware side Cards, part order =
   step order, active part halo (Aura, pulse=false) — causal to
   step only, no free-running motion.
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface AnatomyPartSpec {
  id: string;
  /** anchor point on the stage the leader line touches */
  x: number;
  y: number;
  /** which side the callout card lands on */
  card: "left" | "right";
}
export interface AnatomyGraph {
  parts: AnatomyPartSpec[];
}
export interface AnatomyLabels {
  title: string;
  hint?: string;
  /** part id → name + one-line body */
  parts: Record<string, { name: string; text: string }>;
  takeaway?: string;
}

export function makeAnatomyScene(
  graph: AnatomyGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<AnatomyLabels>> {
  const ids = graph.parts.map((p) => p.id);
  return function AnatomyScene({ labels }: GuidedSceneProps<AnatomyLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-ANATOMY" />;
  };
}
