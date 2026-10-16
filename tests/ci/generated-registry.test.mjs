/*
 * Q7.2 — ADR-0017 D4 done-when: adding a course folder requires
 * ZERO hand edits in src/. The test builds a minimal fixture
 * package in a temp root, runs the generator against it, and
 * asserts the generated manifest carries the new course.
 * Also pins:
 *  - the committed src/generated output is FRESH vs courses/**
 *  - the generated concept ids match the content index (parity
 *    until Q7.4 migrates the records)
 *  - phase coverage: every generated concept appears in its phase
 * Run: bun tests/ci/generated-registry.test.mjs
 */
import { execSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

/* ---------- 1 — committed generated output is fresh ---------- */
const check = spawnSync("bun", ["scripts/generate-registry.mjs", "--check"], {
  cwd: path.resolve(import.meta.dir, "..", ".."),
  encoding: "utf8",
});
expect(`generator freshness (--check): ${check.stdout?.trim().split("\n").pop() ?? check.stderr}`, check.status === 0);

/* ---------- 2 — generated ids match the content index ---------- */
const { GENERATED_CONCEPT_IDS, GENERATED_COURSES, GENERATED_BESPOKE_GUIDED_IDS } = await import(
  "../../src/generated/manifest.ts"
);
const { CONTENT_CONCEPT_IDS } = await import("../../src/content/index.ts");
expect(
  `generated ids (${GENERATED_CONCEPT_IDS.length}) == content index ids (${CONTENT_CONCEPT_IDS.length})`,
  JSON.stringify([...GENERATED_CONCEPT_IDS].sort()) === JSON.stringify([...CONTENT_CONCEPT_IDS].sort())
);

/* ---------- 3 — phase coverage law ---------- */
const phaseListed = GENERATED_COURSES.flatMap((c) => c.phases.flatMap((p) => p.conceptIds));
expect(
  "every generated concept is listed in exactly one phase",
  phaseListed.length === GENERATED_CONCEPT_IDS.length && new Set(phaseListed).size === phaseListed.length
);

/* ---------- 4 — bespoke ids ⊂ concept ids ---------- */
expect(
  "bespoke guided ids are a subset of the catalog",
  GENERATED_BESPOKE_GUIDED_IDS.every((id) => GENERATED_CONCEPT_IDS.includes(id))
);

/* ---------- 5 — ZERO-src-edit proof: add a folder, regenerate ---------- */
const repo = path.resolve(import.meta.dir, "..", "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dw-course-"));
const statusBefore = execSync("git status --porcelain src/", { cwd: repo, encoding: "utf8" });
try {
  /* copy the real courses in first — the fixture ADDS to a full catalog */
  fs.cpSync(path.join(repo, "courses"), tmp, { recursive: true });
  /* minimal fixture package: 1 course, 1 concept (storyboard scene,
     content via the transitional record pointer — a real module) */
  const courseDir = path.join(tmp, "demo-course");
  fs.mkdirSync(path.join(courseDir, "concepts", "demo-concept"), { recursive: true });
  fs.writeFileSync(
    path.join(courseDir, "course.yaml"),
    [
      "id: demo-course",
      "title:",
      "  ar: مقرر تجريبي",
      "  en: Demo Course",
      "tagline:",
      "  ar: وصف تجريبي",
      "  en: A demo line",
      "accent:",
      "  light: \"#3E7CB1\"",
      "  dark: \"#3E7CB1\"",
      "icon: network",
      "order: 9",
      "status: coming-soon",
      "phases:",
      "  - id: basics",
      "    title:",
      "      ar: الأساسيات",
      "      en: The Basics",
      "    order: 1",
      "    conceptIds:",
      "      - demo-concept",
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(courseDir, "concepts", "demo-concept", "meta.yaml"),
    [
      "id: demo-concept",
      "course: demo-course",
      "minutes: 6",
      "difficulty: 1",
      "phase: basics",
      "order: 1",
      "title:",
      "  ar: مفهوم تجريبي",
      "  en: Demo Concept",
      "tagline:",
      "  ar: سطر تجريبي",
      "  en: A demo tagline",
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(courseDir, "concepts", "demo-concept", "scene.yaml"),
    ["concept: demo-concept", "storyboard: networking"].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(courseDir, "concepts", "demo-concept", "content.yaml"),
    ["record: content/python/py-libraries", "export: pyLibraries"].join("\n") + "\n"
  );

  const out = path.join(tmp, "generated");
  const gen = spawnSync("bun", ["scripts/generate-registry.mjs", "--root", tmp, "--out", out], {
    cwd: repo,
    encoding: "utf8",
  });
  expect(`generator accepts the new folder without src edits: ${gen.stdout?.trim()}`, gen.status === 0);

  const manifest = fs.readFileSync(path.join(out, "manifest.ts"), "utf8");
  expect("generated manifest contains the fixture course", manifest.includes('"demo-course"'));
  expect("generated manifest contains the fixture concept", manifest.includes('"demo-concept"'));
  expect(
    "existing courses unaffected",
    manifest.includes('"networking"') && manifest.includes('"python"')
  );
  /* zero src edits: the generator only wrote into the requested out dir */
  const statusAfter = execSync("git status --porcelain src/", { cwd: repo, encoding: "utf8" });
  expect("no src/ files modified by the generator run", statusAfter === statusBefore);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

if (failures > 0) {
  console.error(`\n${failures} generated-registry assertion(s) failed`);
  process.exit(1);
}
console.log("\ngenerated-registry: all assertions passed");
