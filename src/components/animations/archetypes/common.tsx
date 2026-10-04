"use client";

/* ============================================================
   Q7.5 — archetype common contract.

   An ARCHETYPE is a reusable guided-scene pattern: a concept
   authors a small declarative GRAPH (locale-neutral ids +
   geometry) plus a bilingual LABELS tree, and a factory binds
   them into a ComponentType<GuidedSceneProps<Labels>> that the
   registry can point at like any bespoke scene:

     guided(makeFlowScene(GRAPH, THEME), CONCEPT_LABELS)

   Scene laws honored here and by every archetype:
   - 960×540 stage via the shared Scene prim; geometry NEVER
     mirrors — only label strings localize (per-string direction
     is decided by the text prims).
   - All prose lives in the labels tree (never in .tsx); node/edge
     display strings are looked up by id and fall back to the id
     token itself (deterministic, never undefined in a tspan).
   - Text ≥ 12px effective via prims only (Lbl/Chip/Note/Card/
     SceneParagraph); colors via CSS vars through props.
   - Motion = one-shot staggered entrances on the shared tokens
     (motion.ts). No SMIL, no free-running clocks — static-first,
     scrub-safe.

   The archetype id list below is the fail-closed vocabulary the
   course-package validator (src/lib/course-package/validators.ts
   — keep the two lists in sync) and the registry generator
   (scripts/generate-registry.mjs derives the factory name
   make<Cap>Scene from the id mechanically) both enforce.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/** the archetype vocabulary — mirrored (fail-closed) in validators.ts */
export const ARCHETYPE_IDS = [
  "flow",
  "layers",
  "timeline",
  "compare",
  "anatomy",
  "state-machine",
  "sequence",
  "code-trace",
  "formula",
  "map",
] as const;

export type ArchetypeId = (typeof ARCHETYPE_IDS)[number];

/** optional scene dressing a factory may bind. The generator fills
 *  accentVar from the course's own accent (--mod-<course>) and the DWG
 *  code from course+archetype ids; hand callers may pass anything. */
export interface ArchetypeTheme {
  accentVar?: string;
  dwg?: string;
}

/** the theme-independent default (every archetype renders on the
 *  platform accent unless the caller/generator binds a module one) */
export const ARCHETYPE_ACCENT = "var(--accent)";

/** the shared visible header band: title at y 54, optional hint at 88 */
export function ArchetypeHeader({ labels }: { labels: { title: string; hint?: string } }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {labels.hint ? (
        <Lbl x={480} y={88} size={15} fill="var(--ink-2)">
          {labels.hint}
        </Lbl>
      ) : null}
    </motion.g>
  );
}
