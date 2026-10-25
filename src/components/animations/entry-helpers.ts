"use client";

/* ============================================================
   Entry helpers leaf module (split out of registry.tsx / lazy-registry.tsx so the GENERATED registries can import them without a cycle: generated files live in src/generated/ and must never be imported by the hand modules they feed).

   Contents: the scene contracts (types), the typed guided()
   constructor (— L is checked against the scene's own props, a missing labels key is a compile error), the lazy entry
   helpers (guidedEntry/ambientEntry + GL/AL loader wrappers),
   and the loader types. ZERO data lives here — data is generated.
   ============================================================ */

import React from "react";
import type { Lang } from "@/lib/i18n/dictionaries";

/* ---------- guided scene contract ---------- */

export interface GuidedSceneProps<L = Record<string, string>> {
  step: number;
  /** 0–1 progress within the current step (continuous motion) */
  stepT?: number;
  labels: L;
  /** current step title + narration (storyboard scenes render them) */
  stepTitle?: string;
  narration?: string;
}

export interface AmbientSceneProps {
  labels?: Record<string, string>;
  /** platform language — loops localize their teaching prose with it.
   *  L6 (Director 14:05): REQUIRED, no default — every mount threads the
   *  page locale (journey cards, hero, concept overlay); tsc catches any
   *  caller that forgets, so no loop can silently render the wrong tree. */
  lang: "ar" | "en";
}

export interface GuidedSceneEntry {
  /** scene erased to the any-props runtime contract (single `as` at the
      guided() boundary — the typed constructor is what proves the match) */
  Scene: React.ComponentType<GuidedSceneProps<any>>;
  /** bilingual labels tree, stored honest: the narrowing happens ONLY
      inside guided(), where L is checked against the scene's own props */
  labels: Record<Lang, unknown>;
  /** bespoke animated scene (vs storyboard fallback) */
  bespoke: boolean;
}

export interface AmbientSceneEntry {
  Loop: React.ComponentType<AmbientSceneProps>;
  /** bilingual one-line description naming the loop's elements */
  desc: Record<Lang, string>;
  bespoke: boolean;
}

/* ---------- typed constructors ---------- */

export function guided<L>(
  Scene: React.ComponentType<GuidedSceneProps<L>>,
  labels: Record<Lang, L>,
  bespoke = true,
): GuidedSceneEntry {
  return { Scene: Scene as React.ComponentType<GuidedSceneProps<any>>, labels, bespoke };
}

type AnyAmbientLoop = React.ComponentType<AmbientSceneProps>;

export function guidedEntry<L>(
  Scene: React.ComponentType<GuidedSceneProps<NoInfer<L>>>,
  labels: Record<Lang, L>,
  bespoke = true,
): GuidedSceneEntry {
  return { Scene: Scene as React.ComponentType<GuidedSceneProps<any>>, labels, bespoke };
}

export function ambientEntry(Loop: unknown, desc: unknown, bespoke = true): AmbientSceneEntry {
  return { Loop: Loop as AnyAmbientLoop, desc: desc as Record<Lang, string>, bespoke };
}

/* ---------- lazy loader types + wrappers ---------- */

export type GuidedLoader = () => Promise<GuidedSceneEntry>;
export type AmbientLoader = () => Promise<AmbientSceneEntry>;

/** The lazy side hands the REAL scene + labels types to guidedEntry,
 *  so L is inferred against both sides exactly like the eager guided()
 *  constructor — a labels key missing on either side is a compile error,
 *  not a runtime `undefined` in a tspan. Scene erases contravariantly
 *  (single `as`); labels upcast to unknown with no assertion. */
export const GL = <S extends React.ComponentType<GuidedSceneProps<any>>, L>(
  load: () => Promise<{ Scene: S; labels: Record<Lang, L> }>,
  bespoke = true,
): GuidedLoader => () => load().then((m) => guidedEntry(m.Scene, m.labels, bespoke));

export const AL = (load: () => Promise<{ Loop: unknown; desc: unknown }>, bespoke = true): AmbientLoader =>
  () => load().then((m) => ambientEntry(m.Loop, m.desc, bespoke));
