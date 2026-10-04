"use client";

/* ============================================================
   Q7.5 — SEQUENCE archetype (skeleton beat; flow/timeline are
   the fully-rendered exemplars this session).

   Teaching shape: lifelines (participants) + ordered messages —
   the DNS lookup conversation, HTTP request/response.

   Graph (locale-neutral): lanes at stage x positions; messages
   in order (from→to lane ids). Labels: lane names, per-message
   prose aligned by ordinal index.
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface SequenceLaneSpec {
  id: string;
  x: number;
}
export interface SequenceMessageSpec {
  from: string;
  to: string;
}
export interface SequenceGraph {
  lanes: SequenceLaneSpec[];
  messages: SequenceMessageSpec[];
}
export interface SequenceLabels {
  title: string;
  hint?: string;
  /** lane id → participant name */
  lanes: Record<string, string>;
  /** ordinal-aligned message prose (index i ↔ graph.messages[i]) */
  messages: string[];
  takeaway?: string;
}

export function makeSequenceScene(
  graph: SequenceGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<SequenceLabels>> {
  const ids = [...graph.lanes.map((l) => l.id), ...graph.messages.map((m, i) => `${i + 1}:${m.from}>${m.to}`)];
  return function SequenceScene({ labels }: GuidedSceneProps<SequenceLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-SEQUENCE" />;
  };
}
