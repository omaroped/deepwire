/* ============================================================
   ADR-0017 D5 / Q7.4 — package inline content → the runtime
   BilingualConcept record.

   The author-facing package form (courses/<id>/concepts/<cid>/
   content.yaml, inline { ar, en, steps, loop, motionIdeas? })
   uses authoring vocabulary: body.paragraphs / keyTerms[].gloss /
   kebab phase ids. The runtime record (src/content/types.ts
   BilingualConcept) keeps its published shape: overview /
   keyTerms[].ar / numeric phase / meta.module. This module is the
   ONE mechanical conversion between the two — consumed by the
   registry generator and by the Q7.4 parity test, so the law and
   its enforcement cannot drift apart. Fail-closed: throws with a
   `file:key — …` message on any shape it cannot convert exactly.
   ============================================================ */

import type { BilingualConcept, ConceptContent, KeyTerm } from "@/content/types";

type Obj = Record<string, unknown>;

function isObj(x: unknown): x is Obj {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

function need(where: string, v: unknown, what: string): asserts v {
  if (v === undefined || v === null) throw new Error(`${where} — missing (${what})`);
}

/* one language half of the package body → ConceptContent */
function contentOf(lang: "ar" | "en", where: string, half: unknown): ConceptContent {
  need(`${where}.${lang}`, half, "bilingual half");
  if (!isObj(half)) throw new Error(`${where}.${lang} — expected object`);
  const body = half.body;
  need(`${where}.${lang}.body`, body, "body { paragraphs, analogy, keyTerms, realWorld }");
  if (!isObj(body)) throw new Error(`${where}.${lang}.body — expected object`);
  const { title, tagline } = half as { title: string; tagline: string };
  const paragraphs = body.paragraphs;
  if (!Array.isArray(paragraphs) || paragraphs.length !== 3)
    throw new Error(`${where}.${lang}.body.paragraphs — expected exactly 3 paragraphs`);
  const keyTerms = body.keyTerms;
  if (!Array.isArray(keyTerms) || keyTerms.length === 0)
    throw new Error(`${where}.${lang}.body.keyTerms — expected a non-empty array`);
  const terms: KeyTerm[] = keyTerms.map((t: unknown, i: number) => {
    if (!isObj(t)) throw new Error(`${where}.${lang}.body.keyTerms[${i}] — expected object`);
    const { term, gloss, definition } = t as { term: string; gloss: string; definition: string };
    /* the package `gloss` IS the runtime `ar` field (the AR canonical
       gloss; the EN mirror reuses the key for its Latin rendering) */
    return { term, ar: gloss, definition };
  });
  return {
    title,
    tagline,
    overview: paragraphs as [string, string, string],
    analogy: body.analogy as ConceptContent["analogy"],
    keyTerms: terms,
    realWorld: body.realWorld as [string, string, string],
  };
}

/** kebab phase id → 1-based numeric phase (course.phases order). */
export function numericPhase(courseId: string, phases: unknown, phaseKebab: unknown): number {
  if (!Array.isArray(phases)) throw new Error(`course ${courseId} — phases missing`);
  const i = phases.findIndex((p) => isObj(p) && p.id === phaseKebab);
  if (i < 0)
    throw new Error(`course ${courseId} — concept phase "${String(phaseKebab)}" not found in course.yaml phases`);
  return i + 1;
}

/**
 * Assemble the runtime BilingualConcept from one concept's package form.
 * `course` is the parsed course.yaml (needs id + phases); `concept` is the
 * parsed { meta, content } pair. Only INLINE content converts — pointer
 * forms ({record,export}/{story}) throw: the caller resolves those first.
 */
export function recordFromPackage(course: unknown, concept: unknown): BilingualConcept {
  if (!isObj(course)) throw new Error("course — expected object");
  if (!isObj(concept)) throw new Error("concept — expected object");
  const meta = concept.meta;
  need("concept.meta", meta, "meta.yaml object");
  if (!isObj(meta)) throw new Error("concept.meta — expected object");
  const content = concept.content;
  need("concept.content", content, "inline { ar, en, steps, loop }");
  if (!isObj(content)) throw new Error("concept.content — expected object");
  if (content.record !== undefined || content.story !== undefined)
    throw new Error(
      `concept.content — pointer form (${content.record ? "record" : "story"}) cannot assemble a runtime record`
    );
  if (content.ar === undefined || content.en === undefined)
    throw new Error("concept.content — inline form needs both ar and en halves");

  const cid = typeof meta.id === "string" ? meta.id : "?";
  const courseId = typeof course.id === "string" ? course.id : "?";
  const phase = numericPhase(courseId, course.phases, meta.phase);

  const steps = content.steps;
  need(`concept ${cid}.content.steps`, steps, "guided narration { ar, en } — the registry cannot assemble a concept without it");
  const loop = content.loop;
  need(`concept ${cid}.content.loop`, loop, "ambient description { ar, en } — the registry cannot assemble a concept without it");

  const record: BilingualConcept = {
    meta: {
      id: cid,
      module: courseId as BilingualConcept["meta"]["module"],
      phase,
      order: meta.order as number,
      minutes: meta.minutes as number,
      difficulty: meta.difficulty as BilingualConcept["meta"]["difficulty"],
    },
    ar: contentOf("ar", `concept ${cid}.content`, content.ar),
    en: contentOf("en", `concept ${cid}.content`, content.en),
    steps: steps as BilingualConcept["steps"],
    loop: loop as BilingualConcept["loop"],
  };
  if (content.motionIdeas !== undefined) record.motionIdeas = content.motionIdeas as BilingualConcept["motionIdeas"];
  return record;
}
