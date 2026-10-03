/* ============================================================
   Q7.2 / ADR-0017 D3+D4 — course-package assembler.
   Reads the FILE LAYOUT (courses/<id>/course.yaml +
   concepts/<cid>/{meta,scene,content}.yaml — the author-facing
   package format) and assembles the combined package object the
   validator consumes. The Q7.1 fixture form (one package.json per
   course) stays supported for tests.

   Consumers: courses:validate CLI, the registry generator
   (scripts/generate-registry.mjs), and CI tests.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

export interface AssembledPackage {
  course: Record<string, unknown>;
  concepts: Record<string, unknown>[];
  /** concept ids in phase order (the canonical catalog sequence) */
  conceptIds: string[];
}

/** One course folder → combined package (course + concepts sorted phase-first). */
export function assembleCourse(courseDir: string): AssembledPackage {
  const course = YAML.parse(fs.readFileSync(path.join(courseDir, "course.yaml"), "utf8"));
  const conceptsDir = path.join(courseDir, "concepts");
  const rawIds = fs
    .readdirSync(conceptsDir)
    .filter((d) => fs.statSync(path.join(conceptsDir, d)).isDirectory());

  const concepts = rawIds.map((cid) => {
    const dir = path.join(conceptsDir, cid);
    const read = (f: string) => {
      const p = path.join(dir, f);
      return fs.existsSync(p) ? YAML.parse(fs.readFileSync(p, "utf8")) : undefined;
    };
    const meta = read("meta.yaml");
    const scene = read("scene.yaml");
    const content = read("content.yaml");
    const pkg: Record<string, unknown> = { meta, scene, content };
    const quiz = read("quiz.yaml");
    if (quiz !== undefined) pkg.quiz = quiz;
    return pkg;
  });

  /* canonical order: phases in order, concepts in phase order */
  const conceptIds: string[] = [];
  const phases = Array.isArray((course as { phases?: unknown }).phases)
    ? ((course as { phases: { conceptIds: string[] }[] }).phases)
    : [];
  for (const p of phases) for (const cid of p.conceptIds) conceptIds.push(cid);
  const byId = new Map(concepts.map((c) => [(c.meta as { id: string }).id, c]));
  const ordered = conceptIds.map((id) => byId.get(id)).filter(Boolean) as Record<string, unknown>[];
  /* concepts not listed in any phase still validate (validator checks membership),
     so append stragglers to keep them visible to the validator */
  for (const c of concepts) {
    const id = (c.meta as { id: string }).id;
    if (!conceptIds.includes(id)) {
      ordered.push(c);
      conceptIds.push(id);
    }
  }

  return { course: course as Record<string, unknown>, concepts: ordered, conceptIds };
}

/** courses/ root → every assembled package keyed by course id (directory order). */
export function assembleAll(root: string): Map<string, AssembledPackage> {
  const out = new Map<string, AssembledPackage>();
  if (!fs.existsSync(root)) return out;
  for (const entry of fs.readdirSync(root).sort()) {
    const dir = path.join(root, entry);
    if (!fs.statSync(dir).isDirectory()) continue;
    if (!fs.existsSync(path.join(dir, "course.yaml"))) continue;
    out.set(entry, assembleCourse(dir));
  }
  return out;
}
