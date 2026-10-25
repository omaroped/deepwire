/* ============================================================
   ADR-0017 D2 — the course-package validator of record.
   Hand-rolled, dependency-free (the dependency diet removed zod; a build-only schema does not justify resurrecting it — same validation style as src/content/types.ts). Encodes
   the content LAWS: bilingual AR-first keys, kebab ids, phase/
   quiz/scene cross-references, difficulty 1–3, minutes 1–30,
   exactly 3 overview paragraphs, strict unknown-key rejection.
   The generator consumes THIS file — the law and its
   enforcement cannot drift apart.
   NOTE: YAML parsing lands with; validators take PARSED
   objects, so fixtures in tests are plain JSON.
   Every check returns a named error string (empty = valid).
   ============================================================ */

/* ---------- shared primitives + Q7.4 runtime-half laws ----------
 * Split out by the file-size ratchet (Q8.2) WITHOUT duplicating a law:
 * the shape/grammar helpers live in validators-primitives.ts (leaf),
 * the inline-content runtime-half laws (steps/loop/motionIdeas) in
 * validators-runtime.ts — this file remains the ONLY public validator
 * surface (the generator + tests import from here). */
import {
  KEBAB,
  array_,
  bilingual,
  int,
  isObj,
  kebab,
  shape,
  str,
  type Obj,
} from "./validators-primitives";
import { checkMotionIdeas, checkRecordSteps } from "./validators-runtime";

export { KEBAB };

/** Q7.5 — the known scene-archetype vocabulary. Mirrors
 * ARCHETYPE_IDS in src/components/animations/archetypes/common.tsx
 * (kept as a literal here because the validator is dependency-free
 * plain-node and must not import a client module). The registry
 * generator derives the factory from the id and fails closed on
 * anything not in its own copy — three short lists, one contract. */
const ARCHETYPE_IDS = [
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
];

/* ---------- course.yaml ---------- */

export function checkCourse(c: unknown, errs: string[]): void {
  shape("course", c, ["id", "title", "tagline", "accent", "icon", "order", "status", "phases"], errs, ["storyboard"]);
  if (!isObj(c)) return;
  kebab("course.id", c.id, errs);
  bilingual("course.title", c.title, errs);
  bilingual("course.tagline", c.tagline, errs);
  shape("course.accent", c.accent, ["light", "dark"], errs);
  if (isObj(c.accent)) {
    str("course.accent.light", c.accent.light, errs);
    str("course.accent.dark", c.accent.dark, errs);
  }
  str("course.icon", c.icon, errs);
  int("course.order", c.order, 1, null, errs);
  if (c.status !== "live" && c.status !== "coming-soon") errs.push("course.status: expected live|coming-soon");
  if (c.storyboard !== undefined) str("course.storyboard", c.storyboard, errs); /* Q7.3: shared storyboard/ambient fallback pointer */
  array_("course.phases", c.phases, 1, null, errs);
  if (Array.isArray(c.phases))
    (c.phases as unknown[]).forEach((p, i) => {
      const w = `course.phases[${i}]`;
      shape(w, p, ["id", "title", "order", "conceptIds"], errs);
      if (isObj(p)) {
        kebab(`${w}.id`, p.id, errs);
        bilingual(`${w}.title`, p.title, errs);
        int(`${w}.order`, p.order, 1, null, errs);
        array_(`${w}.conceptIds`, p.conceptIds, 1, null, errs);
        if (Array.isArray(p.conceptIds))
          (p.conceptIds as unknown[]).forEach((id, j) => kebab(`${w}.conceptIds[${j}]`, id, errs));
      }
    });
}

/* ---------- concepts/<id>/ ---------- */

export function checkConceptMeta(m: unknown, errs: string[]): void {
  shape("meta", m, ["id", "course", "minutes", "difficulty", "phase", "order", "title", "tagline"], errs, ["phoneHidden"]);
  if (!isObj(m)) return;
  /* P1, Omar 17:13 — the hide flag is PHONE-ONLY (< 768 px); the old
     `hidden` key is retired so a half-migrated meta fails loudly here. */
  if (m.hidden !== undefined) errs.push("meta.hidden: retired — rename to phoneHidden (phone-only hide flag)");
  if (m.phoneHidden !== undefined && typeof m.phoneHidden !== "boolean")
    errs.push("meta.phoneHidden: expected boolean (phone-only hide flag)");
  kebab("meta.id", m.id, errs);
  kebab("meta.course", m.course, errs);
  int("meta.minutes", m.minutes, 1, 30, errs);
  int("meta.difficulty", m.difficulty, 1, 3, errs);
  kebab("meta.phase", m.phase, errs);
  int("meta.order", m.order, 1, null, errs);
  bilingual("meta.title", m.title, errs);
  bilingual("meta.tagline", m.tagline, errs);
}

export function checkBody(lang: "ar" | "en", body: unknown, errs: string[]): void {
  const w = `content.${lang}.body`;
  shape(w, body, ["paragraphs", "analogy", "keyTerms", "realWorld"], errs);
  if (!isObj(body)) return;
  array_(`${w}.paragraphs`, body.paragraphs, 3, 3, errs); /* law: exactly 3 */
  shape(`${w}.analogy`, body.analogy, ["title", "text"], errs);
  array_(`${w}.keyTerms`, body.keyTerms, 4, 6, errs);
  if (Array.isArray(body.keyTerms))
    (body.keyTerms as unknown[]).forEach((t, i) => shape(`${w}.keyTerms[${i}]`, t, ["term", "gloss", "definition"], errs));
  array_(`${w}.realWorld`, body.realWorld, 3, 3, errs);
}

export function checkContent(lang: "ar" | "en", c: unknown, errs: string[]): void {
  const w = `content.${lang}`;
  shape(w, c, ["title", "tagline", "body"], errs);
  if (isObj(c)) {
    str(`${w}.title`, c.title, errs);
    str(`${w}.tagline`, c.tagline, errs);
    checkBody(lang, c.body, errs);
  }
}

/* ---------- Q7.4 — inline-content runtime halves ----------
 * The laws live in validators-runtime.ts (imported above); the
 * migrated content.yaml carries steps/loop/motionIdeas beside the
 * { ar, en } body halves — optional at the schema level (future
 * packages may still derive them), required by the registry
 * generator when it assembles a runtime record. */

export function checkQuiz(q: unknown, conceptId: string, errs: string[]): void {
  shape("quiz", q, ["concept", "questions"], errs);
  if (!isObj(q)) return;
  if (q.concept !== conceptId) errs.push(`quiz.concept ≠ ${conceptId}`);
  array_("quiz.questions", q.questions, 3, null, errs); /* no max — §8: "at least 5" (D5) */
  if (Array.isArray(q.questions))
    (q.questions as unknown[]).forEach((qq, i) => {
      const w = `quiz.questions[${i}]`;
      shape(w, qq, ["id", "kind", "prompt", "explanation"], errs, ["options", "correctIndex", "items", "pairs"]);
      if (!isObj(qq)) return;
      kebab(`${w}.id`, qq.id, errs);
      if (qq.kind !== "mcq" && qq.kind !== "ordering" && qq.kind !== "matching")
        errs.push(`${w}.kind: expected mcq|ordering|matching`);
      bilingual(`${w}.prompt`, qq.prompt, errs);
      bilingual(`${w}.explanation`, qq.explanation, errs);
      if (qq.kind === "mcq") {
        array_(`${w}.options`, qq.options, 2, null, errs);
        int(`${w}.correctIndex`, qq.correctIndex, 0, null, errs);
      }
      if (qq.kind === "ordering") array_(`${w}.items`, qq.items, 2, null, errs);
      if (qq.kind === "matching") array_(`${w}.pairs`, qq.pairs, 1, null, errs);
    });
}

export function checkScene(s: unknown, conceptId: string, errs: string[]): void {
  /* Q7.2 — the scene entry grew generator-facing pointer forms (all
   * additive; the Q7.1 inline-storyboard fixture shape stays valid):
   *   bespoke: "<module-path>"           → bespoke scene module pointer
   *   guidedExport: <ExportName>         → required with bespoke
   *   labels: { module?, export }        → labels tree module (omitted
   *                                        module = same module as bespoke)
   *   storyboard: <moduleId>             → shared storyboard component
   *                                        pointer (exclusive with bespoke
   *                                        and with inline steps)
   *   loop: bilingual | { module, export, desc? }  → object form carries
   *                                        the loop module pointer; desc
   *                                        is bilingual or { module, export }
   *   archetype: <kebab-id>              → Q7.5 scene-archetype pointer
   *                                        (the preferred form per the Q7.6
   *                                        scene-choice rule; exclusive with
   *                                        bespoke and storyboard; narration
   *                                        steps/loop may ride along — Q7.5
   *                                        finalizes the archetype contract)
   */
  shape(
    "scene",
    s,
    ["concept"],
    errs,
    ["bespoke", "steps", "loop", "guidedExport", "labels", "storyboard", "archetype", "data"]
  );
  if (!isObj(s)) return;
  if (s.concept !== conceptId) errs.push(`scene.concept ≠ ${conceptId}`);
  const hasBespoke = s.bespoke !== undefined;
  const hasStory = s.storyboard !== undefined;
  const hasSteps = s.steps !== undefined;
  const hasArchetype = s.archetype !== undefined;
  if (hasBespoke && hasStory) errs.push("scene: bespoke and storyboard pointers are mutually exclusive");
  if (hasArchetype && hasBespoke) errs.push("scene: archetype and bespoke pointers are mutually exclusive");
  if (hasArchetype && hasStory) errs.push("scene: archetype and storyboard pointers are mutually exclusive");
  if (hasStory && hasSteps) errs.push("scene: storyboard pointer must not inline storyboard steps");
  if (hasBespoke && hasSteps) errs.push("scene: bespoke scene must not inline storyboard steps");
  if (!hasBespoke && !hasStory && !hasSteps && !hasArchetype)
    errs.push("scene: scene needs a bespoke, archetype or storyboard pointer, or inline steps");
  if (hasArchetype) {
    kebab("scene.archetype", s.archetype, errs);
    /* Q7.5 finalizes the archetype contract: the id must be a known
     * archetype, the graph data pointer is required, labels (module +
     * export) are required — there is no bespoke module to default
     * to — and guidedExport must stay absent (the factory name is
     * derived mechanically from the archetype id). Inline narration
     * steps and the ambient loop MAY ride along (unchanged). */
    if (typeof s.archetype === "string" && !ARCHETYPE_IDS.includes(s.archetype))
      errs.push(`scene.archetype: unknown archetype "${s.archetype}" (known: ${ARCHETYPE_IDS.join(", ")})`);
    if (s.data === undefined) errs.push("scene: archetype scene needs a data pointer (module + export)");
    if (s.guidedExport !== undefined)
      errs.push("scene: archetype scenes must not set guidedExport (the factory name derives from the archetype id)");
  }
  if (s.data !== undefined) {
    if (!hasArchetype) errs.push("scene: data pointer requires an archetype scene");
    shape("scene.data", s.data, ["module", "export"], errs);
    if (isObj(s.data)) {
      str("scene.data.module", s.data.module, errs);
      str("scene.data.export", s.data.export, errs);
    }
  }
  if (hasBespoke) {
    str("scene.bespoke", s.bespoke, errs);
    if (s.guidedExport === undefined) errs.push("scene: bespoke scene needs guidedExport");
  }
  if (s.guidedExport !== undefined) str("scene.guidedExport", s.guidedExport, errs);
  if (s.labels !== undefined) {
    if (!hasBespoke && !hasArchetype) errs.push("scene: labels pointer requires a bespoke or archetype scene");
    shape("scene.labels", s.labels, ["export"], errs, ["module"]);
    if (isObj(s.labels)) {
      str("scene.labels.export", s.labels.export, errs);
      if (s.labels.module !== undefined) str("scene.labels.module", s.labels.module, errs);
      if (hasArchetype && s.labels.module === undefined)
        errs.push("scene: archetype labels need module (no bespoke module to default to)");
    }
  } else if (hasArchetype) {
    errs.push("scene: archetype scene needs a labels pointer (module + export)");
  }
  if (hasStory) str("scene.storyboard", s.storyboard, errs);
  if (hasSteps) {
    array_("scene.steps", s.steps, 5, null, errs); /* ≥ 5 guided steps (D5: §5 may add steps) */
    if (Array.isArray(s.steps))
      (s.steps as unknown[]).forEach((st, i) => {
        const w = `scene.steps[${i}]`;
        shape(w, st, ["id", "seconds", "narration"], errs);
        if (isObj(st)) {
          kebab(`${w}.id`, st.id, errs);
          int(`${w}.seconds`, st.seconds, 8, 14, errs);
          bilingual(`${w}.narration`, st.narration, errs);
        }
      });
  }
  if (s.loop !== undefined) {
    if (isObj(s.loop) && (s.loop.module !== undefined || s.loop.export !== undefined)) {
      shape("scene.loop", s.loop, ["module", "export"], errs, ["desc"]);
      str("scene.loop.module", s.loop.module, errs);
      str("scene.loop.export", s.loop.export, errs);
      if (s.loop.desc !== undefined) checkLoopDesc("scene.loop.desc", s.loop.desc, errs);
    } else {
      bilingual("scene.loop", s.loop, errs); /* legacy inline desc */
    }
  }
}

function checkLoopDesc(where: string, d: unknown, errs: string[]): void {
  if (isObj(d) && (d.module !== undefined || d.export !== undefined)) {
    shape(where, d, ["module", "export"], errs);
    str(`${where}.module`, d.module, errs);
    str(`${where}.export`, d.export, errs);
  } else {
    bilingual(where, d, errs);
  }
}

/* ---------- whole package + cross-file laws (D3) ---------- */

export function validatePackage(pkg: unknown): string[] {
  const errs: string[] = [];
  shape("package", pkg, ["course", "concepts"], errs);
  if (!isObj(pkg)) return errs;
  checkCourse(pkg.course, errs);
  array_("concepts", pkg.concepts, 1, null, errs);
  if (!Array.isArray(pkg.concepts)) return errs;

  const course = isObj(pkg.course) ? pkg.course : {};
  const courseId = typeof course.id === "string" ? course.id : "";
  const phases = Array.isArray(course.phases) ? (course.phases as Obj[]) : [];
  const ids: string[] = [];

  for (const raw of pkg.concepts as unknown[]) {
    if (!isObj(raw)) {
      errs.push("concept: expected object");
      continue;
    }
    const meta = isObj(raw.meta) ? raw.meta : {};
    const cid = typeof meta.id === "string" ? meta.id : "?";
    ids.push(cid);
    shape(`concept ${cid}`, raw, ["meta", "scene"], errs, ["quiz", "content"]);
    checkConceptMeta(meta, errs);
    if (raw.content !== undefined) {
      /* Q7.2 — transitional pointer forms until Q7.4 migrates the TS
       * records: { record, export } (existing content module) or
       * { story: conceptId } (derived storyboard record). Inline
       * { ar, en } stays the migrated target shape. */
      const content = raw.content;
      if (isObj(content) && content.record !== undefined) {
        shape(`concept ${cid}.content`, content, ["record", "export"], errs);
        str(`concept ${cid}.content.record`, content.record, errs);
        str(`concept ${cid}.content.export`, content.export, errs);
      } else if (isObj(content) && content.story !== undefined) {
        shape(`concept ${cid}.content`, content, ["story"], errs);
        str(`concept ${cid}.content.story`, content.story, errs);
      } else {
        /* Q7.4 — inline target shape: { ar, en } body halves + the
         * optional runtime halves (steps/loop/motionIdeas) added
         * additively for the record migration. */
        shape(`concept ${cid}.content`, content, ["ar", "en"], errs, ["steps", "loop", "motionIdeas"]);
        if (isObj(content)) {
          checkContent("ar", content.ar, errs);
          checkContent("en", content.en, errs);
          if (content.steps !== undefined) checkRecordSteps(`concept ${cid}.content.steps`, content.steps, errs);
          if (content.loop !== undefined) bilingual(`concept ${cid}.content.loop`, content.loop, errs);
          if (content.motionIdeas !== undefined)
            checkMotionIdeas(`concept ${cid}.content.motionIdeas`, content.motionIdeas, errs);
        }
      }
    } else {
      errs.push(`concept ${cid}: missing key "content"`);
    }
    if (raw.quiz !== undefined) checkQuiz(raw.quiz, cid, errs);
    checkScene(raw.scene, cid, errs);

    if (meta.course !== courseId) errs.push(`${cid}: meta.course ≠ course id ${courseId}`);
    const phaseId = meta.phase;
    if (typeof phaseId === "string" && !phases.some((p) => p.id === phaseId))
      errs.push(`${cid}: unknown phase ${phaseId}`);
    const owner = phases.find((p) => p.id === phaseId);
    if (owner && !Array.isArray(owner.conceptIds)) errs.push(`${cid}: phase ${phaseId} has no conceptIds`);
    if (owner && Array.isArray(owner.conceptIds) && !owner.conceptIds.includes(cid))
      errs.push(`${cid}: not listed in its phase ${String(phaseId)}.conceptIds`);
  }

  for (const p of phases)
    if (Array.isArray(p.conceptIds))
      for (const cid of p.conceptIds as string[])
        if (!ids.includes(cid)) errs.push(`course.yaml: phase ${String(p.id)} references unknown concept ${cid}`);

  return errs;
}
