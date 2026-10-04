"use client";

/* ============================================================
   Q7.5 — CODE-TRACE archetype (skeleton beat; flow/timeline are
   the fully-rendered exemplars this session).

   Teaching shape: a short code listing (locale-neutral mono
   tokens, always LTR) stepped line-by-line with a callout per
   line and (later) a variable watch panel.

   Graph (locale-neutral): lines in order; each carries its code
   token string (latin/mono — code text is NOT prose and stays
   out of the labels tree, exactly like protocol tokens).
   Labels: title/hint, per-line narration, takeaway.

   Render plan (full beat): Code prim rows on a terminal-style
   panel, current-line band driven by step (stepT slides the
   band — scrub-safe), narration Note reading-edge anchored,
   optional watch chips (var → value) at the right rail.
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface CodeLineSpec {
  id: string;
  /** the code text itself — latin/mono, locale-neutral */
  code: string;
  /** indentation level (0 = top) */
  indent?: number;
}
export interface CodeTraceGraph {
  lines: CodeLineSpec[];
}
export interface CodeTraceLabels {
  title: string;
  hint?: string;
  /** line id → narration shown while the line is active */
  notes: Record<string, string>;
  takeaway?: string;
}

export function makeCodeTraceScene(
  graph: CodeTraceGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<CodeTraceLabels>> {
  const ids = graph.lines.map((l) => l.id);
  return function CodeTraceScene({ labels }: GuidedSceneProps<CodeTraceLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-CODE" />;
  };
}
