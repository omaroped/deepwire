"use client";

/* ============================================================
   Q4.4 — Layers: render order derived from layer, not JSX order.

   SVG paint order is DOM order. Scenes that compose content as
   an ARRAY (steps, maps, generators) hand it to <Layers items…>
   and the buckets paint bg → mid → fg → chrome regardless of
   the array order — so a late-listed backdrop shape can never
   accidentally cover an early-listed key glyph (R6.10).

   Per-instance `layer` props on the primitives (Lbl, Note,
   Card, Device, Chip) carry the same taxonomy onto self-
   rendering components; the Q2.3 occlusion detector reads
   data-dw-layer to tell intentional cover (strictly higher
   layer) from defects. Taxonomy law: ADR-0014; pure math:
   geometry.ts (LAYER_ORDER / layerRank / occlusionIntentional).
   ============================================================ */

import type { ReactNode } from "react";
import { LAYER_ORDER, type LayerName } from "./geometry";

export interface LayerEntry {
  key?: string;
  /** bucket; default "mid" (structure) — same fallback the detector uses */
  layer?: LayerName;
  node: ReactNode;
}

export function Layers({ items }: { items: LayerEntry[] }) {
  const buckets = new Map<LayerName, ReactNode[]>();
  for (const entry of items) {
    const l = entry.layer ?? "mid";
    const bucket = buckets.get(l);
    if (bucket) bucket.push(entry.node);
    else buckets.set(l, [entry.node]);
  }
  return (
    <>
      {LAYER_ORDER.map((l) => (
        <g key={l} data-dw-layer-group={l}>
          {buckets.get(l) ?? null}
        </g>
      ))}
    </>
  );
}
