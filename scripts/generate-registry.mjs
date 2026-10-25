/* ============================================================
   Q7.2 / ADR-0017 D4 — the registry generator.

   bun scripts/generate-registry.mjs [--check] [--root courses] [--out src/generated]

   ONE build step reads courses/** (the author-facing packages),
   fail-closed validates every package, and emits:

     src/generated/manifest.ts        course list + concept manifest
     src/generated/eager-registry.ts  static scene/loop/content maps (audit probe)
     src/generated/lazy-registry.ts   dynamic loaders (bundle diet, Turbopack splits)

   The done-when: adding a course folder + re-running this script
   requires ZERO hand edits in src/ (generated files are committed
   with a DO-NOT-EDIT banner; --check fails CI when they drift).

   Scene/loop/desc pointers come from courses/<id>/concepts/<cid>/scene.yaml
   (module paths relative to src/components/animations/). Content comes
   from content.yaml: since Q7.4 the inline bilingual form is the real
   data source — the generator assembles the runtime record via
   content-record.ts and emits ONE generated module per concept under
   src/generated/content/<cid>.ts (same per-concept chunk shape the
   transitional @/content imports had). The { record, export } pointer
   stays supported for packages that have not migrated yet.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { assembleAll } from "../src/lib/course-package/assemble";
import { validatePackage } from "../src/lib/course-package/validators";
import { recordFromPackage } from "../src/lib/course-package/content-record";
import { GRANDFATHER_REL, collectArchetypeRuleErrors, loadGrandfatherSet } from "../src/lib/course-package/archetype-rule";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : true) : undefined;
};
const CHECK = args.includes("--check");
const ROOT = path.resolve(flag("--root") ?? "courses");
const OUT = path.resolve(flag("--out") ?? "src/generated");
const ANIM = "@/components/animations";

const BANNER = `/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
`;

/* ---------- read + validate (fail-closed) ---------- */
const packages = assembleAll(ROOT);
if (packages.size === 0) {
  console.error(`gen:registry — no course packages under ${ROOT}`);
  process.exit(1);
}
for (const [id, pkg] of packages) {
  const errs = validatePackage({ course: pkg.course, concepts: pkg.concepts });
  if (errs.length) {
    console.error(`gen:registry — package ${id} INVALID:`);
    for (const e of errs.slice(0, 10)) console.error(`  ✗ ${e}`);
    process.exit(1);
  }
}

/* ---------- Q7.6 scene-choice rule (archetypes first) ----------
   Same ingestion, fail-closed: a NEW concept (id not in the
   shrinking grandfather list) may only carry a bespoke scene
   pointer with an ADR-lite escape hatch. Missing allowlist file
   = stop. See src/lib/course-package/archetype-rule.ts and
   docs/adding-a-concept.md. */
const grandfather = loadGrandfatherSet();
if (!grandfather.ok) {
  console.error(`gen:registry — archetype rule: ${GRANDFATHER_REL} missing at ${grandfather.missingPath} — restore it (see docs/adding-a-concept.md); failing closed.`);
  process.exit(1);
}
for (const [id, pkg] of packages) {
  const ruleErrs = collectArchetypeRuleErrors({
    courseDir: path.join(ROOT, id),
    courseId: id,
    concepts: pkg.concepts,
    grandfathered: grandfather.set,
  });
  if (ruleErrs.length) {
    console.error(`gen:registry — package ${id} fails the Q7.6 scene-choice rule:`);
    for (const e of ruleErrs.slice(0, 10)) console.error(`  ✗ ${e}`);
    process.exit(1);
  }
}

/* ---------- course fallbacks (shared storyboard + module ambient) ----------
   A course declares `storyboard: <courseId>` in course.yaml to opt into the
   engine-level fallback scene/ambient pair; export names derive mechanically
   (networking -> NetworkingStory / NETWORKING_STORY_LABELS / ...). Courses
   without one inherit the DEFAULT (first storyboard course) until Q7.5. */
const cap = (id) => id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");

/* ---------- Q7.5 — scene archetypes ----------
   A scene.yaml may point at a reusable archetype instead of a bespoke
   module:
     archetype: flow          (one of these ids — fail-closed here AND in
                               src/lib/course-package/validators.ts, which
                               mirrors this list; keep the two in sync)
     data:    { module, export }   graph module (locale-neutral geometry)
     labels:  { module, export }   bilingual labels tree
   The factory name derives MECHANICALLY from the id:
     flow -> makeFlowScene, state-machine -> makeStateMachineScene
   (module archetypes/<id>, export make<Cap>Scene), and the course accent
   + DWG code ride an ArchetypeTheme literal. */
const ARCHETYPE_IDS = new Set([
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
]);

/* ---------- flatten concepts in canonical phase order ---------- */
const courses = [...packages.entries()].map(([dirId, pkg]) => ({ dirId, ...pkg, courseMeta: pkg.course }));
courses.sort((a, b) => a.course.order - b.course.order);
const storyboardCourses = courses.filter((c) => c.course.storyboard);
const concepts = courses.flatMap((c) =>
  c.concepts.map((raw) => ({
    course: c.course.id,
    courseMeta: c.courseMeta,
    meta: raw.meta,
    scene: raw.scene,
    content: raw.content,
  }))
);

/* ---------- pointer resolution helpers ---------- */
function animPath(rel) {
  return `${ANIM}/${rel}`;
}
const camelIdent = (id) => id.split("-").map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1))).join("");
function sceneImports(cid, scene, course) {
  /* returns { eagerImports[], eagerBody[], lazyImports[], lazyBody[] } */
  const out = { eagerImports: [], eagerBody: [], lazyImports: [], lazyBody: [] };
  if (scene.archetype) {
    if (!ARCHETYPE_IDS.has(scene.archetype)) {
      console.error(`gen:registry — concept ${cid}: unknown archetype "${scene.archetype}"`);
      process.exit(1);
    }
    const factory = `make${cap(scene.archetype)}Scene`;
    const archMod = animPath(`archetypes/${scene.archetype}`);
    const dataMod = animPath(scene.data.module);
    const labelsMod = animPath(scene.labels.module);
    const theme = `{ accentVar: "var(--mod-${course})", dwg: "DWG ${course.toUpperCase()} · ${scene.archetype.toUpperCase()}" }`;
    out.eagerImports.push(`import { ${factory} } from "${archMod}";`);
    out.eagerImports.push(`import { ${scene.data.export} } from "${dataMod}";`);
    out.eagerImports.push(`import { ${scene.labels.export} } from "${labelsMod}";`);
    out.lazyBody.push(
      `${JSON.stringify(cid)}: GL(() => Promise.all([import("${archMod}"), import("${dataMod}"), import("${labelsMod}")]).then(([a, d, l]) => ({ Scene: a.${factory}(d.${scene.data.export}, ${theme}), labels: l.${scene.labels.export} }))),`
    );
  }
  if (scene.bespoke) {
    const sceneMod = animPath(scene.bespoke);
    const labels = scene.labels ?? {};
    const labelsMod = labels.module ? animPath(labels.module) : null;
    if (labelsMod && labelsMod !== sceneMod) {
      out.eagerImports.push(`import { ${scene.guidedExport} } from "${sceneMod}";`);
      out.eagerImports.push(`import { ${labels.export} } from "${labelsMod}";`);
      out.lazyBody.push(
        `${JSON.stringify(cid)}: GL(() => Promise.all([import("${sceneMod}"), import("${labelsMod}")]).then(([s, l]) => ({ Scene: s.${scene.guidedExport}, labels: l.${labels.export} }))),`
      );
    } else {
      out.eagerImports.push(`import { ${scene.guidedExport}, ${labels.export} } from "${sceneMod}";`);
      out.lazyBody.push(
        `${JSON.stringify(cid)}: GL(() => import("${sceneMod}").then((m) => ({ Scene: m.${scene.guidedExport}, labels: m.${labels.export} }))),`
      );
    }
  }
  if (scene.loop) {
    const loopMod = animPath(scene.loop.module);
    const desc = scene.loop.desc ?? {};
    out.eagerImports.push(`import { ${scene.loop.export} } from "${loopMod}";`);
    out.eagerImports.push(`import { ${desc.export} } from "${animPath(desc.module)}";`);
    out.lazyImports.push(`import { ${desc.export} } from "${animPath(desc.module)}";`);
    out.lazyBody.push(
      `${JSON.stringify(cid)}: AL(() => import("${loopMod}").then((m) => ({ Loop: m.${scene.loop.export}, desc: ${desc.export} }))),`
    );
  }
  return out;
}

/* ---------- build the three files ---------- */
const bespokeIds = [];
const archetypeIds = [];
const contentModules = [];
const manifestConcepts = [];
const eagerSceneEntries = [];
const eagerAmbientEntries = [];
const eagerContentEntries = [];
const lazyGuidedEntries = [];
const lazyAmbientEntries = [];
const lazyContentEntries = [];
const eagerImports = new Set();
const lazyImports = new Set();

for (const c of concepts) {
  const cid = c.meta.id;
  /* Q7.9 dry-run discovery: the flattened `course` field IS the course id
   * string (line above: `course: c.course.id`) — passing `.id` of it handed
   * sceneImports undefined and crashed the archetype theme (first exercised
   * by tests/ci/adding-course-dryrun.test.mjs; the shipped tree had zero
   * archetype concepts, so --check never hit this branch). */
  const { eagerImports: ei, eagerBody: eb, lazyImports: li, lazyBody: lb } = sceneImports(cid, c.scene, c.course);
  for (const l of ei) eagerImports.add(l);
  for (const l of li) lazyImports.add(l);
  if (c.scene.archetype) {
    /* Q7.5 — archetype scenes are guided scenes (bespoke = true): the
       factory binds the graph + course theme, guided() checks the labels. */
    bespokeIds.push(cid);
    archetypeIds.push(cid);
    const factory = `make${cap(c.scene.archetype)}Scene`;
    const theme = `{ accentVar: "var(--mod-${c.course})", dwg: "DWG ${c.course.toUpperCase()} · ${c.scene.archetype.toUpperCase()}" }`; /* c.course = the id string (Q7.9 fix, see above) */
    eagerSceneEntries.push(
      `  ${JSON.stringify(cid)}: guided(${factory}(${c.scene.data.export}, ${theme}), ${(c.scene.labels ?? {}).export ?? ""}),`
    );
  }
  if (c.scene.bespoke) {
    bespokeIds.push(cid);
    eagerSceneEntries.push(
      `  ${JSON.stringify(cid)}: guided(${c.scene.guidedExport}, ${(c.scene.labels ?? {}).export ?? ""}),`
    );
  }
  if (c.scene.loop) {
    const descIdent = c.scene.loop.desc.export;
    const loopVar = c.scene.loop.export;
    eagerAmbientEntries.push(
      `  ${JSON.stringify(cid)}: {\n    Loop: ${loopVar},\n    desc: ${descIdent},\n    bespoke: true,\n  },`
    );
  }
  lazyGuidedEntries.push(...lb.filter((l) => l.includes(": GL(")));
  lazyAmbientEntries.push(...lb.filter((l) => l.includes(": AL(")));

  /* content: Q7.4 inline form → assemble + emit a per-concept generated
     module; the transitional { record, export } pointer stays supported. */
  if (c.content.ar !== undefined || c.content.en !== undefined) {
    let record;
    try {
      record = recordFromPackage(c.courseMeta, { meta: c.meta, content: c.content });
    } catch (e) {
      console.error(`gen:registry — concept ${cid}: inline content cannot assemble a runtime record:\n  ✗ ${e.message}`);
      process.exit(1);
    }
    const ident = camelIdent(cid);
    contentModules.push({ cid, ident, record });
    eagerImports.add(`import { ${ident} } from "./content/${cid}";`);
    eagerContentEntries.push(`  ${JSON.stringify(cid)}: ${ident},`);
    lazyContentEntries.push(
      `  ${JSON.stringify(cid)}: () => import("./content/${cid}").then((m) => m.${ident}),`
    );
  } else {
    const recIdent = c.content.export;
    eagerImports.add(`import { ${recIdent} } from "@/content/${c.content.record.replace(/^content\//, "")}";`);
    eagerContentEntries.push(`  ${JSON.stringify(cid)}: ${recIdent},`);
    lazyImports.add(`import { ${recIdent} } from "@/content/${c.content.record.replace(/^content\//, "")}";`);
    lazyContentEntries.push(
      `  ${JSON.stringify(cid)}: () => import("@/content/${c.content.record.replace(/^content\//, "")}").then((m) => m.${recIdent}),`
    );
  }

  manifestConcepts.push({
    id: cid,
    course: c.meta.course,
    phase: c.meta.phase,
    order: c.meta.order,
    minutes: c.meta.minutes,
    difficulty: c.meta.difficulty,
    title: c.meta.title.ar,
    titleEn: c.meta.title.en,
    tagline: c.meta.tagline.ar,
    taglineEn: c.meta.tagline.en,
    /* P1 (PRODUCT.md §2), Omar 17:13 — a concept that fails the learner
     * path is hidden ONLY on phones (< 768 px); desktop keeps all 45.
     * Authored as `phoneHidden: true` in
     * courses/<course>/concepts/<id>/meta.yaml; absent/false → listed everywhere. */
    phoneHidden: c.meta.phoneHidden === true,
  });
}

const storyboardEagerImports = [];
const storyboardEagerEntries = [];
const storyboardLabelEntries = [];
for (const c of storyboardCourses) {
  const sb = c.course.storyboard;
  const C = cap(sb);
  const U = sb.toUpperCase().replace(/-/g, "_");
  storyboardEagerImports.push(`import { ${C}Story, ${U}_STORY_LABELS } from "${ANIM}/storyboards";`);
  storyboardEagerImports.push(`import { ${C}Ambient, ${U}_AMBIENT_LABELS } from "${ANIM}/ambient/module-ambient";`);
  storyboardEagerEntries.push(
    `  ${JSON.stringify(c.course.id)}: {\n    story: guided(${C}Story, ${U}_STORY_LABELS, false),\n    ambient: { Loop: ${C}Ambient, desc: ${U}_AMBIENT_LABELS, bespoke: false },\n  },`
  );
  storyboardLabelEntries.push(`  ${JSON.stringify(c.course.id)}: ${U}_STORY_LABELS,`);
}
const defaultStoryboardId = storyboardCourses[0]?.course.id ?? "networking";

/* ---------- manifest.ts ---------- */
const manifestTs = `${BANNER}/* Course list + concept manifest, generated from courses/** (phase order).
 * Types are DERIVED from the literal data (as const) so a new course
 * folder extends the ModuleId union automatically (Q7.3). */

export const GENERATED_COURSES = ${JSON.stringify(
  courses.map((c) => ({
    id: c.course.id,
    title: c.course.title.ar,
    titleEn: c.course.title.en,
    tagline: c.course.tagline.ar,
    taglineEn: c.course.tagline.en,
    accentLight: c.course.accent.light,
    accentDark: c.course.accent.dark,
    icon: c.course.icon,
    order: c.course.order,
    status: c.course.status,
    storyboard: c.course.storyboard ?? null,
    phases: c.course.phases.map((p) => ({
      id: p.id,
      title: p.title.ar,
      titleEn: p.title.en,
      order: p.order,
      conceptIds: p.conceptIds,
    })),
  })),
  null,
  2
)} as const;

export type GeneratedCourse = (typeof GENERATED_COURSES)[number];

export const GENERATED_CONCEPTS = ${JSON.stringify(manifestConcepts, null, 2)} as const;

export type GeneratedConcept = (typeof GENERATED_CONCEPTS)[number];

export const GENERATED_CONCEPT_IDS: readonly string[] = GENERATED_CONCEPTS.map((c) => c.id);

export const GENERATED_BESPOKE_GUIDED_IDS: readonly string[] = ${JSON.stringify(bespokeIds)};
export const GENERATED_ARCHETYPE_IDS: readonly string[] = ${JSON.stringify(archetypeIds)};

/** concept id → owning course id (pure data lookup). */
export function generatedCourseOfConcept(id: string): string | undefined {
  return GENERATED_CONCEPTS.find((c) => c.id === id)?.course;
}
`;

/* ---------- eager-registry.ts ---------- */
const eagerTs = `${BANNER}/* Eager scene/loop/content maps — consumed by animations/registry.tsx
 * (audit probe bundles everything; the app routes use the lazy side). */
import { guided } from "@/components/animations/entry-helpers";
import type { GuidedSceneEntry, AmbientSceneEntry } from "@/components/animations/entry-helpers";
import type { BilingualConcept } from "@/content/types";
import type { Lang } from "@/lib/i18n/dictionaries";

interface CourseFallback {
  story: GuidedSceneEntry;
  ambient: AmbientSceneEntry;
}

${[...eagerImports].sort().join("\n")}

export const SCENE_REGISTRY: Record<string, GuidedSceneEntry> = {
${eagerSceneEntries.join("\n")}
};

export const AMBIENT_REGISTRY: Record<string, AmbientSceneEntry> = {
${eagerAmbientEntries.join("\n")}
};

export const EAGER_CONTENT: Record<string, BilingualConcept> = {
${eagerContentEntries.join("\n")}
};

/* ---------- per-course engine fallbacks (Q7.3; from course.yaml storyboard pointers) ---------- */
${storyboardEagerImports.join("\n")}

export const COURSE_FALLBACKS: Record<string, CourseFallback> = {
${storyboardEagerEntries.join("\n")}
};

export const DEFAULT_COURSE_FALLBACK: CourseFallback = COURSE_FALLBACKS[${JSON.stringify(defaultStoryboardId)}];

export const GENERATED_STORYBOARD_LABELS: Record<string, Record<Lang, unknown>> = {
${storyboardLabelEntries.join("\n")}
};
`;

/* ---------- lazy-registry.ts ---------- */
const lazyTs = `${BANNER}/* Lazy loaders — one static import() path per concept so Turbopack
 * splits one chunk per concept (M85 diet). Desc data rides statically
 * (bilingual one-liners, a few KB). Consumed by animations/lazy-registry.tsx. */
import type React from "react";
import { GL, AL } from "@/components/animations/entry-helpers";
import type { GuidedLoader, AmbientLoader, GuidedSceneProps, AmbientSceneEntry } from "@/components/animations/entry-helpers";
import type { BilingualConcept } from "@/content/types";
import type { Lang } from "@/lib/i18n/dictionaries";

${[...lazyImports].sort().join("\n")}

export const GENERATED_GUIDED_LOADERS: Record<string, GuidedLoader> = {
${lazyGuidedEntries.join("\n")}
};

export const GENERATED_AMBIENT_LOADERS: Record<string, AmbientLoader> = {
${lazyAmbientEntries.join("\n")}
};

export type ContentLoader = () => Promise<BilingualConcept>;

export const GENERATED_CONTENT_LOADERS: Record<string, ContentLoader> = {
${lazyContentEntries.join("\n")}
};

/* ---------- per-course fallback loaders (Q7.3; from course.yaml storyboard pointers) ---------- */
export const GENERATED_STORYBOARD_LOADERS: Record<string, () => Promise<{ Scene: React.ComponentType<GuidedSceneProps<any>>; labels: Record<Lang, unknown> }>> = {
${storyboardCourses.map((c) => {
  const C = cap(c.course.storyboard);
  const U = c.course.storyboard.toUpperCase().replace(/-/g, "_");
  return `  ${JSON.stringify(c.course.id)}: () => import("${ANIM}/storyboards").then((m) => ({ Scene: m.${C}Story, labels: m.${U}_STORY_LABELS })),`;
}).join("\n")}
};

export const GENERATED_AMBIENT_FALLBACK: Record<string, () => Promise<AmbientSceneEntry>> = {
${storyboardCourses.map((c) => {
  const C = cap(c.course.storyboard);
  const U = c.course.storyboard.toUpperCase().replace(/-/g, "_");
  return `  ${JSON.stringify(c.course.id)}: () => import("${ANIM}/ambient/module-ambient").then((m) => ({ Loop: m.${C}Ambient, desc: m.${U}_AMBIENT_LABELS, bespoke: false })),`;
}).join("\n")}
};
`;

/* ---------- emit or check ---------- */
const accentsCss = `/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Accent CSS variables emitted from courses/<id>/course.yaml
 * (accent.light = the theme-independent base token; the
 * contrast-tuned -text variants stay owned by globals.css).
 * Regenerate: bun run gen:registry
 * ============================================================ */

:root {
${courses.map((c) => `  --mod-${c.course.id}: ${c.course.accent.light};`).join("\n")}
}
`;

const files = [
  ["manifest.ts", manifestTs],
  ["eager-registry.ts", eagerTs],
  ["lazy-registry.ts", lazyTs],
  ["course-accents.css", accentsCss],
];

/* ---------- Q7.4 per-concept content modules (src/generated/content/) ----------
   One generated file per concept carrying inline content: the assembled
   runtime record as JSON (valid TS), typed against BilingualConcept. The
   eager registry imports them statically (audit probe), the lazy registry
   through import() — preserving the one-chunk-per-concept shape the
   transitional @/content record imports had. */
const contentModuleTs = (m) =>
  `${BANNER}/* Assembled runtime record for concept ${m.cid} — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const ${m.ident}: BilingualConcept = ${JSON.stringify(m.record, null, 2)};
`;
const CONTENT_DIR = path.join(OUT, "content");
const contentFiles = contentModules.map((m) => [`${m.cid}.ts`, contentModuleTs(m)]);

if (CHECK) {
  let stale = false;
  for (const [name, content] of files) {
    const p = path.join(OUT, name);
    const current = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
    if (current !== content) {
      stale = true;
      console.error(`gen:registry --check — STALE: src/generated/${name} (regenerate with: bun run gen:registry)`);
    }
  }
  for (const [name, content] of contentFiles) {
    const p = path.join(CONTENT_DIR, name);
    const current = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
    if (current !== content) {
      stale = true;
      console.error(`gen:registry --check — STALE: src/generated/content/${name} (regenerate with: bun run gen:registry)`);
    }
  }
  /* orphan detection: everything in src/generated/content must be an
     expected emission — a concept removed from the packages must not
     leave its content module behind */
  if (fs.existsSync(CONTENT_DIR)) {
    const expected = new Set(contentFiles.map(([n]) => n));
    for (const f of fs.readdirSync(CONTENT_DIR)) {
      if (!expected.has(f)) {
        stale = true;
        console.error(`gen:registry --check — ORPHAN: src/generated/content/${f} (not an expected emission — regenerate)`);
      }
    }
  }
  if (stale) process.exit(1);
  console.log(`gen:registry --check — fresh (${packages.size} courses, ${concepts.length} concepts, ${bespokeIds.length} bespoke, ${contentModules.length} generated content modules, archetype rule OK: ${grandfather.set.size} grandfathered)`);
  process.exit(0);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [name, content] of files) fs.writeFileSync(path.join(OUT, name), content);
fs.rmSync(CONTENT_DIR, { recursive: true, force: true });
fs.mkdirSync(CONTENT_DIR, { recursive: true });
for (const [name, content] of contentFiles) fs.writeFileSync(path.join(CONTENT_DIR, name), content);
console.log(`gen:registry — emitted ${files.length + contentFiles.length} files (${packages.size} courses, ${concepts.length} concepts, ${bespokeIds.length} bespoke scenes, ${contentModules.length} content modules, archetype rule OK: ${grandfather.set.size} grandfathered)`);
