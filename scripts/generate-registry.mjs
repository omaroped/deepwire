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
   (module paths relative to src/components/animations/). Content
   records ride the transitional content.yaml record pointer until
   Q7.4 migrates the bilingual records into the packages.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { assembleAll } from "../src/lib/course-package/assemble";
import { validatePackage } from "../src/lib/course-package/validators";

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

/* ---------- flatten concepts in canonical phase order ---------- */
const courses = [...packages.entries()].map(([dirId, pkg]) => ({ dirId, ...pkg }));
courses.sort((a, b) => a.course.order - b.course.order);
const concepts = courses.flatMap((c) =>
  c.concepts.map((raw) => ({
    course: c.course.id,
    meta: raw.meta,
    scene: raw.scene,
    content: raw.content,
  }))
);

/* ---------- pointer resolution helpers ---------- */
function animPath(rel) {
  return `${ANIM}/${rel}`;
}
function sceneImports(cid, scene) {
  /* returns { eagerImports[], eagerBody[], lazyImports[], lazyBody[] } */
  const out = { eagerImports: [], eagerBody: [], lazyImports: [], lazyBody: [] };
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
  const { eagerImports: ei, eagerBody: eb, lazyImports: li, lazyBody: lb } = sceneImports(cid, c.scene);
  for (const l of ei) eagerImports.add(l);
  for (const l of li) lazyImports.add(l);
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

  /* content record (transitional pointer until Q7.4) */
  const recIdent = c.content.export;
  eagerImports.add(`import { ${recIdent} } from "@/content/${c.content.record.replace(/^content\//, "")}";`);
  eagerContentEntries.push(`  ${JSON.stringify(cid)}: ${recIdent},`);
  lazyImports.add(`import { ${recIdent} } from "@/content/${c.content.record.replace(/^content\//, "")}";`);
  lazyContentEntries.push(
    `  ${JSON.stringify(cid)}: () => import("@/content/${c.content.record.replace(/^content\//, "")}").then((m) => m.${recIdent}),`
  );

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
  });
}

/* ---------- manifest.ts ---------- */
const manifestTs = `${BANNER}/* Course list + concept manifest, generated from courses/** (phase order). */

export interface GeneratedPhase {
  id: string;
  title: string;
  titleEn: string;
  order: number;
  conceptIds: string[];
}

export interface GeneratedCourse {
  id: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  accentLight: string;
  accentDark: string;
  icon: string;
  order: number;
  status: "live" | "coming-soon";
  phases: GeneratedPhase[];
}

export interface GeneratedConcept {
  id: string;
  course: string;
  phase: string;
  order: number;
  minutes: number;
  difficulty: number;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
}

export const GENERATED_COURSES: readonly GeneratedCourse[] = ${JSON.stringify(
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
)};

export const GENERATED_CONCEPTS: readonly GeneratedConcept[] = ${JSON.stringify(manifestConcepts, null, 2)};

export const GENERATED_CONCEPT_IDS: readonly string[] = GENERATED_CONCEPTS.map((c) => c.id);

export const GENERATED_BESPOKE_GUIDED_IDS: readonly string[] = ${JSON.stringify(bespokeIds)};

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
`;

/* ---------- lazy-registry.ts ---------- */
const lazyTs = `${BANNER}/* Lazy loaders — one static import() path per concept so Turbopack
 * splits one chunk per concept (M85 diet). Desc data rides statically
 * (bilingual one-liners, a few KB). Consumed by animations/lazy-registry.tsx. */
import { GL, AL } from "@/components/animations/entry-helpers";
import type { GuidedLoader, AmbientLoader } from "@/components/animations/entry-helpers";

${[...lazyImports].sort().join("\n")}

export const GENERATED_GUIDED_LOADERS: Record<string, GuidedLoader> = {
${lazyGuidedEntries.join("\n")}
};

export const GENERATED_AMBIENT_LOADERS: Record<string, AmbientLoader> = {
${lazyAmbientEntries.join("\n")}
};

export type ContentLoader = () => Promise<BilingualConceptPlaceholder>;

export const GENERATED_CONTENT_LOADERS: Record<string, () => Promise<unknown>> = {
${lazyContentEntries.join("\n")}
};
`;

/* the lazy content type: import BilingualConcept properly */
const lazyTsFixed = lazyTs.replace(
  "import type { GuidedLoader, AmbientLoader } from \"@/components/animations/entry-helpers\";",
  "import type { GuidedLoader, AmbientLoader } from \"@/components/animations/entry-helpers\";\nimport type { BilingualConcept } from \"@/content/types\";"
).replace(
  "export type ContentLoader = () => Promise<BilingualConceptPlaceholder>;",
  "export type ContentLoader = () => Promise<BilingualConcept>;"
).replace(
  "Record<string, () => Promise<unknown>>",
  "Record<string, ContentLoader>"
);

/* ---------- emit or check ---------- */
const files = [
  ["manifest.ts", manifestTs],
  ["eager-registry.ts", eagerTs],
  ["lazy-registry.ts", lazyTsFixed],
];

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
  if (stale) process.exit(1);
  console.log(`gen:registry --check — fresh (${packages.size} courses, ${concepts.length} concepts, ${bespokeIds.length} bespoke)`);
  process.exit(0);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [name, content] of files) fs.writeFileSync(path.join(OUT, name), content);
console.log(`gen:registry — emitted ${files.length} files (${packages.size} courses, ${concepts.length} concepts, ${bespokeIds.length} bespoke scenes)`);
