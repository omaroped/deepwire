/*
 * Q7.9 — the DRY-RUN PROOF for docs/adding-a-course.md.
 *
 * The doc's §7 promise: a new author scaffolds a minimal but REAL
 * course and passes the package machinery in under half an hour of
 * human time. This test performs that checklist programmatically:
 *
 *   A. scaffold Appendix A into a TEMP course root (never courses/**)
 *   B. run the REAL assembler (assembleAll) over the file layout
 *   C. run the REAL validator of record (validatePackage) → 0 errors
 *   D. run the REAL archetype rule collector → archetype pointer on a
 *      brand-new (non-grandfathered) id passes — the preferred door
 *   E. negative control: a quiz.concept cross-ref violation is caught
 *      by name (the gate bites, not just blesses)
 *   F. run the REAL registry generator CLI (--root/--out into the tmp)
 *      → emitted manifest carries the course + concept, the archetype
 *      factory path is emitted, the per-concept content module lands,
 *      and a --check rerun is byte-stable ("fresh")
 *   G. teardown removes the temp dir; the whole core is timed and must
 *      stay under 30 s — three orders of magnitude inside the doc's
 *      half-hour human claim
 *
 * The scaffolded files are Appendix A of docs/adding-a-course.md —
 * keep the two in sync (this test is the proof they stay true).
 * Run: bun tests/ci/adding-course-dryrun.test.mjs   (wired: test:ci)
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { assembleAll } from "../../src/lib/course-package/assemble";
import { validatePackage } from "../../src/lib/course-package/validators";
import { collectArchetypeRuleErrors, loadGrandfatherSet } from "../../src/lib/course-package/archetype-rule";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

const REPO = path.resolve(import.meta.dir, "..", "..");
const t0 = Date.now();

/* the temp root lives at module scope so the teardown is a real
 * try/finally — a crash mid-run must not leak the temp course */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "adding-course-dryrun-"));

/* ---------- A. scaffold — Appendix A of docs/adding-a-course.md ---------- */
function scaffold() {
  const root = path.join(tmp, "courses");
  const courseDir = path.join(root, "demo-course");
  const conceptDir = path.join(courseDir, "concepts", "demo-concept");
  fs.mkdirSync(conceptDir, { recursive: true });

  fs.writeFileSync(
    path.join(courseDir, "course.yaml"),
    [
      "id: demo-course",
      "title:",
      "  ar: مقرر تجريبي",
      "  en: Demo Course",
      "tagline:",
      "  ar: وصف تجريبي",
      "  en: A demo tagline",
      "accent:",
      '  light: "#3e7cb1"',
      '  dark: "#3e7cb1"',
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
      "storyboard: networking",
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(conceptDir, "meta.yaml"),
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
    path.join(conceptDir, "scene.yaml"),
    [
      "concept: demo-concept",
      "archetype: flow",
      "data:",
      "  module: demo/demo-concept-graph",
      "  export: DEMO_CONCEPT_GRAPH",
      "labels:",
      "  module: demo/demo-concept-labels",
      "  export: DEMO_CONCEPT_LABELS",
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(conceptDir, "content.yaml"),
    [
      "ar:",
      "  title: مفهوم تجريبي",
      "  tagline: سطر تجريبي",
      "  body:",
      "    paragraphs:",
      '      - "فقرة تجريبية أولى قصيرة."',
      '      - "فقرة تجريبية ثانية قصيرة."',
      '      - "فقرة تجريبية ثالثة قصيرة."',
      "    analogy:",
      "      title: تشبيه تجريبي",
      "      text: نص التشبيه التجريبي.",
      "    keyTerms:",
      "      - { term: Term A, gloss: المصطلح أ, definition: شرح المصطلح أ. }",
      "      - { term: Term B, gloss: المصطلح ب, definition: شرح المصطلح ب. }",
      "      - { term: Term C, gloss: المصطلح ج, definition: شرح المصطلح ج. }",
      "      - { term: Term D, gloss: المصطلح د, definition: شرح المصطلح د. }",
      "    realWorld:",
      "      - حقيقة تجريبية أولى.",
      "      - حقيقة تجريبية ثانية.",
      "      - حقيقة تجريبية ثالثة.",
      "en:",
      "  title: Demo Concept",
      "  tagline: A demo tagline",
      "  body:",
      "    paragraphs:",
      '      - "First short demo paragraph."',
      '      - "Second short demo paragraph."',
      '      - "Third short demo paragraph."',
      "    analogy:",
      "      title: The demo analogy",
      "      text: The demo analogy text.",
      "    keyTerms:",
      "      - { term: Term A, gloss: المصطلح أ, definition: What Term A means. }",
      "      - { term: Term B, gloss: المصطلح ب, definition: What Term B means. }",
      "      - { term: Term C, gloss: المصطلح ج, definition: What Term C means. }",
      "      - { term: Term D, gloss: المصطلح د, definition: What Term D means. }",
      "    realWorld:",
      "      - First demo real-world fact.",
      "      - Second demo real-world fact.",
      "      - Third demo real-world fact.",
      "steps:",
      "  ar:",
      "    - { id: intro, title: البداية, narration: خطوة تجريبية قصيرة., duration: 8 }",
      "    - { id: build, title: البناء, narration: خطوة تجريبية قصيرة., duration: 8 }",
      "    - { id: middle, title: المنتصف, narration: خطوة تجريبية قصيرة., duration: 8 }",
      "    - { id: turn, title: الانعطاف, narration: خطوة تجريبية قصيرة., duration: 8 }",
      "    - { id: outro, title: الخاتمة, narration: خطوة تجريبية قصيرة., duration: 8 }",
      "  en:",
      "    - { id: intro, title: The start, narration: A short demo step., duration: 8 }",
      "    - { id: build, title: The build-up, narration: A short demo step., duration: 8 }",
      "    - { id: middle, title: The middle, narration: A short demo step., duration: 8 }",
      "    - { id: turn, title: The turn, narration: A short demo step., duration: 8 }",
      "    - { id: outro, title: The outro, narration: A short demo step., duration: 8 }",
      "loop:",
      "  ar: وصف الحلقة المحيطة التجريبية.",
      "  en: The demo ambient loop description.",
    ].join("\n") + "\n"
  );
  fs.writeFileSync(
    path.join(conceptDir, "quiz.yaml"),
    [
      "concept: demo-concept",
      "questions:",
      "  - id: demo-q1",
      "    kind: mcq",
      "    prompt: { ar: سؤال تجريبي أول, en: First demo question }",
      "    options:",
      "      - { ar: الإجابة الصحيحة, en: The correct answer }",
      "      - { ar: إجابة خاطئة, en: A wrong answer }",
      "    correctIndex: 0",
      "    explanation: { ar: شرح قصير, en: A short explanation }",
      "  - id: demo-q2",
      "    kind: mcq",
      "    prompt: { ar: سؤال تجريبي ثان, en: Second demo question }",
      "    options:",
      "      - { ar: إجابة خاطئة, en: A wrong answer }",
      "      - { ar: الإجابة الصحيحة, en: The correct answer }",
      "    correctIndex: 1",
      "    explanation: { ar: شرح قصير, en: A short explanation }",
      "  - id: demo-q3",
      "    kind: mcq",
      "    prompt: { ar: سؤال تجريبي ثالث, en: Third demo question }",
      "    options:",
      "      - { ar: الإجابة الصحيحة, en: The correct answer }",
      "      - { ar: إجابة خاطئة, en: A wrong answer }",
      "    correctIndex: 0",
      "    explanation: { ar: شرح قصير, en: A short explanation }",
    ].join("\n") + "\n"
  );
  return { root, courseDir };
}

/* ---------- B–F. the real machinery, end to end ---------- */
function dryRun({ root, courseDir }) {
  /* B — the real assembler over the file layout */
  const packages = assembleAll(root);
  expect("B. assembler finds the demo course", packages.size === 1 && packages.has("demo-course"));
  const pkg = packages.get("demo-course");
  expect(
    "B. canonical concept order carries the concept",
    pkg?.conceptIds.length === 1 && pkg?.conceptIds[0] === "demo-concept"
  );

  /* C — the real validator of record */
  const errs = pkg ? validatePackage({ course: pkg.course, concepts: pkg.concepts }) : ["no package"];
  expect(`C. validatePackage → 0 errors${errs.length ? ` — got: ${errs[0]}` : ""}`, errs.length === 0);

  /* D — the archetype rule on a brand-new id */
  const grandfather = loadGrandfatherSet();
  expect("D. real grandfather file loads (fail-closed machinery intact)", grandfather.ok);
  const ruleErrs =
    pkg && grandfather.ok
      ? collectArchetypeRuleErrors({
          courseDir,
          courseId: "demo-course",
          concepts: pkg.concepts,
          grandfathered: grandfather.set,
        })
      : ["no package or grandfather"];
  expect("D. archetype pointer on a NEW id → the rule stays silent (the preferred door)", ruleErrs.length === 0);

  /* E — negative control: the cross-ref law bites */
  const quiz = pkg && Array.isArray(pkg.concepts) ? pkg.concepts[0]?.quiz : undefined;
  if (pkg && quiz) {
    const broken = structuredClone(pkg);
    broken.concepts[0].quiz.concept = "some-other-concept";
    const xerrs = validatePackage({ course: broken.course, concepts: broken.concepts });
    expect(
      "E. quiz.concept ≠ meta id → named cross-ref error",
      xerrs.some((e) => e.includes("quiz.concept"))
    );
  } else {
    expect("E. quiz present on the assembled concept (fixture sanity)", false);
  }

  /* F — the real generator CLI, into the temp out dir */
  const out = path.join(tmp, "generated");
  const gen = spawnSync("bun", ["scripts/generate-registry.mjs", "--root", root, "--out", out], {
    cwd: REPO,
    encoding: "utf8",
  });
  expect(
    `F. generator accepts the course: ${gen.status === 0 ? (gen.stdout ?? "").trim().split("\n").pop() : (gen.stderr ?? "").trim()}`,
    gen.status === 0
  );
  if (gen.status !== 0) return;

  const manifest = fs.readFileSync(path.join(out, "manifest.ts"), "utf8");
  const lazy = fs.readFileSync(path.join(out, "lazy-registry.ts"), "utf8");
  const accents = fs.readFileSync(path.join(out, "course-accents.css"), "utf8");
  const contentModule = path.join(out, "content", "demo-concept.ts");
  expect("F. manifest carries the course", manifest.includes('"demo-course"'));
  expect("F. manifest carries the concept", manifest.includes('"demo-concept"'));
  expect(
    "F. archetype factory + graph pointer emitted into the lazy registry",
    lazy.includes("makeFlowScene") && lazy.includes("DEMO_CONCEPT_GRAPH")
  );
  expect("F. accent token generated from course.yaml", accents.includes("--mod-demo-course: #3e7cb1"));
  expect(
    "F. per-concept content module assembled from inline content.yaml",
    fs.existsSync(contentModule) && fs.readFileSync(contentModule, "utf8").includes('"demo-concept"')
  );

  const check = spawnSync("bun", ["scripts/generate-registry.mjs", "--root", root, "--out", out, "--check"], {
    cwd: REPO,
    encoding: "utf8",
  });
  expect(
    `F. --check rerun is fresh: ${check.status === 0 ? (check.stdout ?? "").trim().split("\n").pop() : (check.stderr ?? "").trim()}`,
    check.status === 0
  );
}

/* ---------- G. run + teardown + the < 30 s proof ---------- */
try {
  const paths = scaffold();
  expect("A. scaffold written (Appendix A of docs/adding-a-course.md)", fs.existsSync(path.join(paths.root, "demo-course", "concepts", "demo-concept", "quiz.yaml")));
  dryRun(paths);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
expect("G. teardown clean — temp dir removed", !fs.existsSync(tmp));

const elapsed = Date.now() - t0;
expect(
  `G. dry-run core finishes in < 30 s (took ${elapsed} ms — three orders of magnitude of slack under the doc's half-hour claim)`,
  elapsed < 30_000
);

if (failures > 0) {
  console.error(`\n${failures} adding-course-dryrun assertion(s) failed`);
  process.exit(1);
}
console.log("\nadding-course-dryrun: all assertions passed — the §7 checklist holds");
