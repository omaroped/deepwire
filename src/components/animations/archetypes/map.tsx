"use client";

/* ============================================================
   Q7.5 — MAP archetype (skeleton beat; flow/timeline are the
   fully-rendered exemplars this session).

   Teaching shape: regions/zones on a schematic map with hops
   between them (packet crossing the internet, data residency,
   delivery zones). NOT geographic truth — blueprint schematic.

   Graph (locale-neutral): region boxes (center x/y + optional
   w/h); hops as id pairs. Labels: per-region name/body,
   "from>to" → hop label.

   Render plan (full beat): region Boxes (measured, keyed
   glyphs allowed), hop routes as rounded orthogonal wires with
   a stepT packet on the active hop (same point-on-route law as
   flow), region fill pulses causal to step only.
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface RegionSpec {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
}
export interface HopSpec {
  from: string;
  to: string;
}
export interface MapGraph {
  regions: RegionSpec[];
  hops: HopSpec[];
}
export interface MapLabels {
  title: string;
  hint?: string;
  /** region id → name + one-line body */
  regions: Record<string, { name: string; text?: string }>;
  /** "from>to" → hop label */
  hops?: Record<string, string>;
  takeaway?: string;
}

export function makeMapScene(
  graph: MapGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<MapLabels>> {
  const ids = [...graph.regions.map((r) => r.id), ...graph.hops.map((h) => `${h.from}>${h.to}`)];
  return function MapScene({ labels }: GuidedSceneProps<MapLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-MAP" />;
  };
}
