/* ============================================================
   M12.1 — The canonical content model (typed, validated)
   overview: exactly 3 paragraphs, 3–5 sentences each.
   realWorld: exactly 3 facts. steps: exactly 5.
   Arabic-first: AR is the source of truth; EN mirrors index-aligned.
   ============================================================ */

import { GENERATED_COURSES } from "../generated/manifest.ts";

/* Q7.3 — the course-id union is DERIVED from the generated manifest
   (courses/**): a new course folder extends the type automatically.
   Relative .ts import so plain-node gates resolve it too. */
export type ModuleId = (typeof GENERATED_COURSES)[number]["id"];
export type Difficulty = 1 | 2 | 3;

export interface KeyTerm {
  /** Latin original — NEVER translated (IP, TCP, Unimate, def) */
  term: string;
  /** Arabic canonical gloss, e.g. «تحديد الموقع» */
  ar: string;
  /** One-sentence Arabic definition */
  definition: string;
}

export interface Analogy {
  title: string;
  text: string;
}

export interface ConceptMeta {
  id: string;
  module: ModuleId;
  phase: number;
  order: number;
  minutes: number;
  difficulty: Difficulty;
}

export interface ConceptContent {
  title: string;
  tagline: string;
  /** exactly 3 paragraphs, 3–5 sentences each */
  overview: [string, string, string];
  analogy: Analogy;
  keyTerms: KeyTerm[];
  /** exactly 3 facts */
  realWorld: [string, string, string];
}

export interface GuidedStep {
  id: string;
  title: string;
  /** Speaks to what the animation shows NOW — never future or past steps */
  narration: string;
  /** seconds, 8–14 per step */
  duration: number;
}

/* ---------- S303 — motion ideas (Law #3 becomes data) ---------- */

export interface MotionIdea {
  /** canonical kebab id, e.g. "packet-travel"; cross-concept ideas reuse
      the same id (the S304 registry builds on this) */
  id: string;
  /** Arabic label — what the motion TEACHES, not what it looks like */
  ar: string;
  en: string;
  /** which guided steps (1–5) this idea teaches; [] = ambient-only rhythm */
  steps: number[];
}

export interface BilingualConcept {
  meta: ConceptMeta;
  ar: ConceptContent;
  en: ConceptContent;
  steps: { ar: GuidedStep[]; en: GuidedStep[] };
  /** names every element of the ambient loop (semantic-motion law) */
  loop: { ar: string; en: string };
  /** S303 — the pedagogical vocabulary scenes claim via
      data-motion-map="{elementId}:{ideaId}"; gate-motion-map fails
      unmapped movers, dead ideas and tombstone claims (Law #3). */
  motionIdeas?: MotionIdea[];
}

/* ---------- validators (M12.1) ---------- */

export function validateContent(c: ConceptContent, where: string): string[] {
  const errs: string[] = [];
  if (!c.title?.trim()) errs.push(`${where}: title missing`);
  if (!c.tagline?.trim()) errs.push(`${where}: tagline missing`);
  if (c.overview?.length !== 3) {
    errs.push(`${where}: overview must be exactly 3 paragraphs (got ${c.overview?.length})`);
  } else {
    c.overview.forEach((p, i) => {
      const sentences = p.split(/[.!?؟]+/).filter((s) => s.trim().length > 3);
      if (sentences.length < 3 || sentences.length > 5) {
        errs.push(`${where}: overview[${i}] has ${sentences.length} sentences (need 3–5)`);
      }
    });
  }
  if (!c.analogy?.title?.trim() || !c.analogy?.text?.trim()) {
    errs.push(`${where}: analogy incomplete`);
  }
  if (!c.keyTerms?.length) errs.push(`${where}: keyTerms empty`);
  if (c.realWorld?.length !== 3) {
    errs.push(`${where}: realWorld must be exactly 3 facts (got ${c.realWorld?.length})`);
  }
  return errs;
}

export function validateSteps(steps: GuidedStep[], where: string): string[] {
  const errs: string[] = [];
  if (steps?.length !== 5) {
    errs.push(`${where}: must have exactly 5 steps (got ${steps?.length})`);
  }
  steps?.forEach((s, i) => {
    if (!s.id?.trim()) errs.push(`${where}: step[${i}] id missing`);
    if (!s.title?.trim()) errs.push(`${where}: step[${i}] title missing`);
    if (!s.narration?.trim()) errs.push(`${where}: step[${i}] narration missing`);
    if (!(s.duration >= 6 && s.duration <= 20)) {
      errs.push(`${where}: step[${i}] duration ${s.duration}s outside 6–20s`);
    }
  });
  return errs;
}

/** S303 — motion-idea vocabulary: unique kebab ids, steps within 1–5. */
export function validateMotionIdeas(ideas: MotionIdea[] | undefined, where: string): string[] {
  if (!ideas?.length) return [];
  const errs: string[] = [];
  const seen = new Set<string>();
  ideas.forEach((idea, i) => {
    const at = `${where}: motionIdeas[${i}]`;
    if (!/^[a-z][a-z0-9-]*$/.test(idea.id ?? "")) {
      errs.push(`${at}: id "${idea.id}" must be kebab-case (^[a-z][a-z0-9-]*$)`);
    }
    if (seen.has(idea.id)) errs.push(`${at}: duplicate id "${idea.id}"`);
    seen.add(idea.id);
    if (!idea.ar?.trim() || !idea.en?.trim()) errs.push(`${at}: bilingual label missing`);
    const bad = (idea.steps ?? []).filter((s) => !Number.isInteger(s) || s < 0 || s > 5);
    if (bad.length) errs.push(`${at}: steps ${bad.join(",")} outside 0–5 (0 = ambient-only)`);
  });
  return errs;
}
