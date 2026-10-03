"use client";

/* ============================================================
   M85 — Lazy content architecture (Q7.2 revision)
   The concept→loader DATA is GENERATED from courses/**
   (src/generated/lazy-registry.ts, ADR-0017 D4) — every loader
   uses a static import() path so Turbopack splits one chunk per
   concept. This module keeps the RUNTIME half:
     · BESPOKE_GUIDED_IDS   → journey-card badges (isBespoke)
     · useAmbientLoop()     → journey card previews (on inView)
     · useConceptAssets()   → the concept overlay bundle
       (content model + guided scene + labels + ambient + quiz)
     · prefetchConceptAssets() → warm-up fired on hover/focus
     · module storyboard/ambient fallbacks (engine-level)
   The eager registry stays the deterministic audit probe; the
   lazy/eager sync test (tests/lazy-registry.test.mjs) pins them
   to the same generated data.
   ============================================================ */

import React, { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { BilingualConcept } from "@/content/types";
import type { QuizQuestion } from "@/lib/quiz/types";
import type {
  GuidedSceneProps,
  AmbientSceneProps,
  GuidedSceneEntry,
  AmbientSceneEntry,
} from "./entry-helpers";
import {
  GENERATED_GUIDED_LOADERS,
  GENERATED_AMBIENT_LOADERS,
  GENERATED_CONTENT_LOADERS,
  GENERATED_STORYBOARD_LOADERS,
  GENERATED_AMBIENT_FALLBACK,
} from "@/generated/lazy-registry";
import { GENERATED_BESPOKE_GUIDED_IDS } from "@/generated/manifest";
import { moduleOfConcept } from "@/content/modules";
import { CONCEPT_SEEDS } from "@/content/seeds";

export type {
  GuidedSceneProps,
  AmbientSceneProps,
  GuidedSceneEntry,
  AmbientSceneEntry,
} from "./entry-helpers";

/* ---------- eager meta (bytes, not kilobytes) ---------- */

export const BESPOKE_GUIDED_IDS: ReadonlySet<string> = new Set(GENERATED_BESPOKE_GUIDED_IDS);

export function isBespoke(conceptId: string): boolean {
  return BESPOKE_GUIDED_IDS.has(conceptId);
}

/* ---------- generated loader maps (typed GL/AL narrowing happens
   at the generated call sites — see entry-helpers.ts) ---------- */

const GUIDED_LOADERS = GENERATED_GUIDED_LOADERS;
const AMBIENT_LOADERS = GENERATED_AMBIENT_LOADERS;
const CONTENT_LOADERS = GENERATED_CONTENT_LOADERS;

/* storyboard fallback (engine-level, per course — generated from
   course.yaml storyboard pointers; Q7.3). Only py-libraries in the
   current catalog renders one. */

const STORYBOARD_LOADERS = GENERATED_STORYBOARD_LOADERS;

export function loadGuidedScene(conceptId: string): Promise<GuidedSceneEntry | undefined> {
  const bespoke = GUIDED_LOADERS[conceptId];
  if (bespoke) return bespoke();
  const mod = moduleOfConcept(conceptId);
  const story = mod ? STORYBOARD_LOADERS[mod.id] : undefined;
  return story
    ? story().then((e) => ({ ...e, bespoke: false }))
    : Promise.resolve(undefined);
}

/* module-ambient fallback for concepts without a bespoke loop (generated) */
const AMBIENT_FALLBACK = GENERATED_AMBIENT_FALLBACK;

export function loadAmbientScene(conceptId: string): Promise<AmbientSceneEntry | undefined> {
  const bespoke = AMBIENT_LOADERS[conceptId];
  if (bespoke) return bespoke();
  const mod = moduleOfConcept(conceptId);
  const fallback = mod ? AMBIENT_FALLBACK[mod.id] : undefined;
  return fallback ? fallback() : Promise.resolve(undefined);
}

function loadContent(conceptId: string): Promise<BilingualConcept | undefined> {
  const loader = CONTENT_LOADERS[conceptId];
  return loader ? loader() : Promise.resolve(undefined);
}

/* ---------- quiz loader (one chunk, below-fold in the overlay) ---------- */

function loadQuiz(conceptId: string): Promise<QuizQuestion[] | undefined> {
  return import("@/content/quizzes").then((m) => m.quizFor(conceptId));
}

/* ---------- the concept asset bundle + caching ---------- */

export interface ConceptAssets {
  conceptId: string;
  content: BilingualConcept;
  guided?: GuidedSceneEntry;
  ambient?: AmbientSceneEntry;
  quiz?: QuizQuestion[];
}

const assetCache = new Map<string, Promise<ConceptAssets>>();
const resolvedAssets = new Map<string, ConceptAssets>();
const resolvedLoops = new Map<string, React.ComponentType<AmbientSceneProps>>();

export function loadConceptAssets(conceptId: string): Promise<ConceptAssets> {
  const cached = assetCache.get(conceptId);
  if (cached) return cached;
  const p = Promise.all([
    loadContent(conceptId),
    loadGuidedScene(conceptId),
    loadAmbientScene(conceptId),
    loadQuiz(conceptId),
  ]).then(([content, guided, ambient, quiz]) => {
    if (!content) throw new Error(`no content model for ${conceptId}`);
    const assets: ConceptAssets = { conceptId, content, guided, ambient, quiz };
    resolvedAssets.set(conceptId, assets);
    if (ambient) resolvedLoops.set(conceptId, ambient.Loop);
    return assets;
  });
  assetCache.set(conceptId, p);
  /* allow retry after a transient chunk failure */
  p.catch(() => assetCache.delete(conceptId));
  return p;
}

export function prefetchConceptAssets(conceptId: string): void {
  if (!CONCEPT_SEEDS[conceptId] || assetCache.has(conceptId)) return;
  void loadConceptAssets(conceptId).catch(() => {});
}

/* ---------- React hooks ---------- */

export function useConceptAssets(conceptId: string): ConceptAssets | undefined {
  const [state, setState] = useState<{ id: string; assets?: ConceptAssets }>(() => ({
    id: conceptId,
    assets: resolvedAssets.get(conceptId),
  }));
  /* render-time adjustment on concept switch (platform law: never
     setState-in-effect for props-derived state) */
  if (state.id !== conceptId) {
    setState({ id: conceptId, assets: resolvedAssets.get(conceptId) });
  }
  useEffect(() => {
    let alive = true;
    loadConceptAssets(conceptId)
      .then((a) => {
        if (alive) setState({ id: conceptId, assets: a });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [conceptId]);
  return state.assets;
}

/* ---------- ambient loops as stable lazy components ---------- */

function EmptyLoop(): null {
  return null;
}

const LAZY_LOOPS: Record<string, React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>>> = {};
for (const id of Object.keys(AMBIENT_LOADERS)) {
  LAZY_LOOPS[id] = React.lazy(() =>
    loadAmbientScene(id).then((entry) => ({
      default: (entry?.Loop ?? EmptyLoop) as React.ComponentType<AmbientSceneProps>,
    }))
  );
}
/* fallback module ambients for concepts without a bespoke loop */
for (const moduleId of Object.keys(AMBIENT_FALLBACK)) {
  const lazy = React.lazy(() =>
    AMBIENT_FALLBACK[moduleId]().then((entry) => ({
      default: (entry.Loop ?? EmptyLoop) as React.ComponentType<AmbientSceneProps>,
    }))
  );
  for (const id of Object.keys(CONCEPT_SEEDS)) {
    if (!LAZY_LOOPS[id] && moduleOfConcept(id)?.id === moduleId) LAZY_LOOPS[id] = lazy;
  }
}

/** Module-level stable lookup — every lazy wrapper is created exactly once
 *  at import time, so loop identity (and SMIL clock) survives re-renders. */
export function getLazyAmbientLoop(conceptId: string): React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>> {
  return LAZY_LOOPS[conceptId] ?? React.lazy(() => Promise.resolve({ default: EmptyLoop }));
}

/* ---------- per-course ambient fallbacks as stable lazy components ----------
   W1-P1.1 — the landing hero used to pick its per-course ambient loop from
   the EAGER registry (`COURSE_FALLBACKS[moduleId] ?? DEFAULT_COURSE_FALLBACK`
   in hero.tsx). Hero is statically imported on the home route, so that one
   line dragged the whole eager scene graph (62 guided scenes + content
   records) into the initial JS. The generated LAZY side resolves the EXACT
   same module-ambient components from the same generated course.yaml
   pointers, keyed by the same course ids (GENERATED_AMBIENT_FALLBACK ≈
   COURSE_FALLBACKS), via static import() chunks — identical pick, deferred. */

const COURSE_LAZY_AMBIENT: Record<string, React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>>> = {};
for (const courseId of Object.keys(AMBIENT_FALLBACK)) {
  const load = AMBIENT_FALLBACK[courseId];
  if (!load) continue;
  COURSE_LAZY_AMBIENT[courseId] = React.lazy(() =>
    load().then((entry) => ({
      default: (entry.Loop ?? EmptyLoop) as React.ComponentType<AmbientSceneProps>,
    }))
  );
}
/* eager mirror: DEFAULT_COURSE_FALLBACK = COURSE_FALLBACKS["networking"] —
   the generator always emits it; the ?? EmptyLoop lazy keeps it fail-soft */
const DEFAULT_COURSE_LAZY_AMBIENT =
  COURSE_LAZY_AMBIENT["networking"] ?? React.lazy(() => Promise.resolve({ default: EmptyLoop }));

/** Stable per-course lookup for the landing hero — the lazy twin of the
 *  eager pick `(COURSE_FALLBACKS[moduleId] ?? DEFAULT_COURSE_FALLBACK)
 *  .ambient.Loop`. moduleId === course id (MODULE_IDS derives from
 *  GENERATED_COURSES). Every wrapper is created exactly once at module
 *  scope, so loop identity (and SMIL clock) survives Hero re-renders;
 *  the hero's key={`amb-${moduleId}`} still remounts on course switch. */
export function getCourseAmbientLoop(courseId: string): React.LazyExoticComponent<React.ComponentType<AmbientSceneProps>> {
  return COURSE_LAZY_AMBIENT[courseId] ?? DEFAULT_COURSE_LAZY_AMBIENT;
}
