"use client";

/* ============================================================
   Q7.5 — FORMULA archetype (skeleton beat; flow/timeline are the
   fully-rendered exemplars this session).

   Teaching shape: one formula dissected — tokens laid out on a
   baseline, each token called out with its meaning, the whole
   reading as one sentence.

   Graph (locale-neutral): tokens in visual order with optional
   stage x (defaults to a centered layout); token text is
   latin/math glyphs (locale-neutral, mono role).
   Labels: per-token name/body, optional takeaway.

   Render plan (full beat): centered formula band (MonoLbl-size
   tokens, operators proper × ÷ − per S349), token callouts as
   grow-aware Cards below/above, active token lifts (step-driven
   fill), takeaway Note after the measured callout band.
   ============================================================ */

import React from "react";
import type { GuidedSceneProps } from "../entry-helpers";
import { ArchetypeSkeleton } from "./skeleton";
import type { ArchetypeTheme } from "./common";

export interface FormulaTokenSpec {
  id: string;
  /** the token glyph(s) — latin/math, locale-neutral */
  token: string;
}
export interface FormulaGraph {
  tokens: FormulaTokenSpec[];
}
export interface FormulaLabels {
  title: string;
  hint?: string;
  /** token id → name + one-line meaning */
  tokens: Record<string, { name: string; text: string }>;
  takeaway?: string;
}

export function makeFormulaScene(
  graph: FormulaGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<FormulaLabels>> {
  const ids = graph.tokens.map((t) => t.id);
  return function FormulaScene({ labels }: GuidedSceneProps<FormulaLabels>) {
    return <ArchetypeSkeleton ids={ids} labels={labels} theme={theme} dwg="DWG ARC-FORMULA" />;
  };
}
