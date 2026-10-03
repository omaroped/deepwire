/*
 * Q7.1 — ADR-0017 course-package schema laws (fixtures, no YAML needed):
 *  1. A valid course package passes the zod schema + cross-checks.
 *  2. Schema failures are named (bad id, wrong paragraph count, missing AR key,
 *     bad quiz kind, 4 keyTerms floor, bespoke-with-steps).
 *  3. Cross-file laws fire (unknown phase ref, quiz/scene id mismatch).
 * Run: bun tests/ci/course-package-schema.test.mjs
 */
import { validatePackage } from "../../src/lib/course-package/validators";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

const bilingual = (ar, en) => ({ ar, en });
const term = (t) => ({ term: t, gloss: `معنى ${t}`, definition: `شرح ${t}` });
const step = (i) => ({ id: `s${i}`, seconds: 10, narration: bilingual(`خطوة ${i}`, `step ${i}`) });

function validCourse(overrides = {}) {
  return {
    course: {
      id: "testcourse",
      title: bilingual("مقرر تجريبي", "Test Course"),
      tagline: bilingual("وصف", "desc"),
      accent: { light: "#3E7CB1", dark: "#8C6D46" },
      icon: "Network",
      order: 5,
      status: "live",
      phases: [{ id: "p1", title: bilingual("المرحلة", "Phase"), order: 1, conceptIds: ["test-concept"] }],
      ...overrides.course,
    },
    concepts: [
      {
        meta: {
          id: "test-concept",
          course: "testcourse",
          minutes: 6,
          difficulty: 1,
          phase: "p1",
          order: 1,
          title: bilingual("مفهوم", "Concept"),
          tagline: bilingual("سطر", "line"),
          ...(overrides.meta ?? {}),
        },
        content: {
          ar: {
            title: "مفهوم",
            tagline: "سطر",
            body: {
              paragraphs: ["أولا.", "ثانيا.", "ثالثا."],
              analogy: { title: "تشبيه", text: "نص" },
              keyTerms: [term("a"), term("b"), term("c"), term("d")],
              realWorld: ["واحد.", "اثنان.", "ثلاثة."],
            },
          },
          en: {
            title: "Concept",
            tagline: "line",
            body: {
              paragraphs: ["One.", "Two.", "Three."],
              analogy: { title: "analogy", text: "text" },
              keyTerms: [term("a"), term("b"), term("c"), term("d")],
              realWorld: ["one.", "two.", "three."],
            },
          },
          ...(overrides.content ?? {}),
        },
        scene: { concept: "test-concept", steps: [step(1), step(2), step(3), step(4), step(5)], loop: bilingual("حلقة", "loop") },
        ...(overrides.concept ?? {}),
      },
    ],
  };
}

/* 1 — the happy path */
expect("valid package has zero errors", validatePackage(validCourse()).length === 0);

/* 2 — schema failures are named */
const badId = validCourse();
badId.course.id = "Bad_Id";
expect("bad course id rejected", validatePackage(badId).some((e) => e.includes("course.id")));

const badParas = validCourse();
badParas.concepts[0].content.ar.body.paragraphs = ["أولا.", "ثانيا."];
expect("2-paragraph overview rejected (M12 law)", validatePackage(badParas).some((e) => e.includes("paragraphs")));

const missingAr = validCourse();
delete missingAr.course.title.ar;
expect("missing AR key rejected (AR-first law)", validatePackage(missingAr).some((e) => e.includes("title.ar")));

const badMinutes = validCourse();
badMinutes.concepts[0].meta.minutes = 45;
expect("minutes > 30 rejected", validatePackage(badMinutes).some((e) => e.includes("meta.minutes")));

const badTerms = validCourse();
badTerms.concepts[0].content.en.body.keyTerms = [term("a"), term("b"), term("c")];
expect("3 keyTerms rejected (floor 4)", validatePackage(badTerms).some((e) => e.includes("keyTerms")));

const extraKey = validCourse();
extraKey.course.surprise = 1;
expect("unknown top-level key rejected (strict)", validatePackage(extraKey).some((e) => e.includes("unknown key")));

/* 3 — cross-file laws */
const unknownPhase = validCourse();
unknownPhase.concepts[0].meta.phase = "ghost";
expect("unknown phase ref caught", validatePackage(unknownPhase).some((e) => e.includes("ghost")));

const quizMismatch = validCourse();
quizMismatch.concepts[0].quiz = { concept: "other", questions: [
  { id: "q1", kind: "mcq", prompt: bilingual("س", "q"), options: [bilingual("أ", "a"), bilingual("ب", "b")], correctIndex: 0, explanation: bilingual("ش", "e") },
  { id: "q2", kind: "ordering", prompt: bilingual("س", "q"), items: [bilingual("أ", "a"), bilingual("ب", "b")], explanation: bilingual("ش", "e") },
  { id: "q3", kind: "matching", prompt: bilingual("س", "q"), pairs: [{ left: bilingual("أ", "a"), right: bilingual("ب", "b") }], explanation: bilingual("ش", "e") },
] };
expect("quiz.concept mismatch caught", validatePackage(quizMismatch).some((e) => e.includes("quiz.concept")));

const bespokeWithSteps = validCourse();
bespokeWithSteps.concepts[0].scene = { concept: "test-concept", bespoke: "scene.tsx#TestScene", steps: [step(1)] };
expect("bespoke-with-steps caught", validatePackage(bespokeWithSteps).some((e) => e.includes("bespoke")));

const unlistedConcept = validCourse();
unlistedConcept.course.phases[0].conceptIds = ["other-concept"];
expect("concept missing from its phase caught", validatePackage(unlistedConcept).some((e) => e.includes("not listed")));

console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
