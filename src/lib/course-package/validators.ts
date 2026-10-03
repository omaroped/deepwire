/* ============================================================
   Q7.1 / ADR-0017 D2 — the course-package validator of record.
   Hand-rolled, dependency-free (the S051–S056 dependency diet
   removed zod; a build-only schema does not justify resurrecting
   it — same validation style as src/content/types.ts). Encodes
   the content LAWS: bilingual AR-first keys, kebab ids, phase/
   quiz/scene cross-references, difficulty 1–3, minutes 1–30,
   exactly 3 overview paragraphs, strict unknown-key rejection.
   The Q7.2 generator consumes THIS file — the law and its
   enforcement cannot drift apart.
   NOTE: YAML parsing lands with Q7.2; validators take PARSED
   objects, so fixtures in tests are plain JSON.
   Every check returns a named error string (empty = valid).
   ============================================================ */

export const KEBAB = /^[a-z][a-z0-9-]*$/;

type Obj = Record<string, unknown>;

function isObj(x: unknown): x is Obj {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** keys exactly = expected (strict objects, the unknown-key law).
 *  required keys must be present; optional keys must not be foreign. */
function shape(where: string, o: unknown, keys: string[], errs: string[], optionalKeys: string[] = []): void {
  if (!isObj(o)) {
    errs.push(`${where}: expected object`);
    return;
  }
  const known = [...keys, ...optionalKeys];
  for (const k of Object.keys(o))
    if (!known.includes(k)) errs.push(`${where}: unknown key "${k}"`);
  for (const k of keys)
    if (!(k in o)) errs.push(`${where}: missing key "${k}"`);
}

function str(where: string, v: unknown, errs: string[]): void {
  if (typeof v !== "string" || v.length === 0) errs.push(`${where}: expected non-empty string`);
}

/** the AR-first bilingual law: both languages, always */
function bilingual(where: string, v: unknown, errs: string[]): void {
  shape(where, v, ["ar", "en"], errs);
  if (isObj(v)) {
    str(`${where}.ar`, v.ar, errs);
    str(`${where}.en`, v.en, errs);
  }
}

function kebab(where: string, v: unknown, errs: string[]): void {
  if (typeof v !== "string" || !KEBAB.test(v)) errs.push(`${where}: expected kebab id (${KEBAB.source})`);
}

function int(where: string, v: unknown, min: number, max: number | null, errs: string[]): void {
  if (typeof v !== "number" || !Number.isInteger(v) || v < min || (max !== null && v > max))
    errs.push(`${where}: expected integer in [${min}, ${max ?? "∞"}]`);
}

function array_(where: string, v: unknown, min: number, max: number | null, errs: string[]): void {
  if (!Array.isArray(v) || v.length < min || (max !== null && v.length > max))
    errs.push(`${where}: expected array of length [${min}, ${max ?? "∞"}]`);
}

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
  shape("meta", m, ["id", "course", "minutes", "difficulty", "phase", "order", "title", "tagline"], errs);
  if (!isObj(m)) return;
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
  array_(`${w}.paragraphs`, body.paragraphs, 3, 3, errs); /* the M12 law: exactly 3 */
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

export function checkQuiz(q: unknown, conceptId: string, errs: string[]): void {
  shape("quiz", q, ["concept", "questions"], errs);
  if (!isObj(q)) return;
  if (q.concept !== conceptId) errs.push(`quiz.concept ≠ ${conceptId}`);
  array_("quiz.questions", q.questions, 3, 5, errs);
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
   */
  shape(
    "scene",
    s,
    ["concept"],
    errs,
    ["bespoke", "steps", "loop", "guidedExport", "labels", "storyboard"]
  );
  if (!isObj(s)) return;
  if (s.concept !== conceptId) errs.push(`scene.concept ≠ ${conceptId}`);
  const hasBespoke = s.bespoke !== undefined;
  const hasStory = s.storyboard !== undefined;
  const hasSteps = s.steps !== undefined;
  if (hasBespoke && hasStory) errs.push("scene: bespoke and storyboard pointers are mutually exclusive");
  if (hasStory && hasSteps) errs.push("scene: storyboard pointer must not inline storyboard steps");
  if (hasBespoke && hasSteps) errs.push("scene: bespoke scene must not inline storyboard steps");
  if (!hasBespoke && !hasStory && !hasSteps) errs.push("scene: scene needs a bespoke or storyboard pointer, or inline steps");
  if (hasBespoke) {
    str("scene.bespoke", s.bespoke, errs);
    if (s.guidedExport === undefined) errs.push("scene: bespoke scene needs guidedExport");
  }
  if (s.guidedExport !== undefined) str("scene.guidedExport", s.guidedExport, errs);
  if (s.labels !== undefined) {
    if (!hasBespoke) errs.push("scene: labels pointer requires a bespoke scene");
    shape("scene.labels", s.labels, ["export"], errs, ["module"]);
    if (isObj(s.labels)) {
      str("scene.labels.export", s.labels.export, errs);
      if (s.labels.module !== undefined) str("scene.labels.module", s.labels.module, errs);
    }
  }
  if (hasStory) str("scene.storyboard", s.storyboard, errs);
  if (hasSteps) {
    array_("scene.steps", s.steps, 5, 5, errs);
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
        shape(`concept ${cid}.content`, content, ["ar", "en"], errs);
        if (isObj(content)) {
          checkContent("ar", content.ar, errs);
          checkContent("en", content.en, errs);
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
