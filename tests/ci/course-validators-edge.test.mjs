/*
 * Q8.5 (W7-P7.1-B) — validators.ts EDGE cases, extending (never overlapping)
 * tests/ci/course-package-schema.test.mjs. The base suite pins the happy
 * path + the named-failure headline classes (bad course id, paragraph
 * count, missing AR, minutes ceiling, keyTerms floor, unknown top key,
 * unknown phase, quiz.concept mismatch, bespoke-with-steps, unlisted
 * concept). THIS file pins the boundary classes the base suite leaves
 * open, all in-memory fixtures, zero fs/network:
 *   1. kebab grammar boundaries (uppercase / spaces / leading dash /
 *      digit-first / per-call-site: phase id, quiz question id) and the
 *      positive control that digits+inner dashes stay legal.
 *   2. bilingual shape violations beyond "missing ar": missing EN,
 *      empty-string values, bilingual-as-string, per-position naming.
 *   3. phase/course cross-refs in the reverse direction + degenerate
 *      inputs (null package, empty concepts, missing content).
 *   4. quiz kind-pointer laws (options/correctIndex/items/pairs, kind
 *      whitelist, question-count floor).
 *   5. scene pointer laws: scene.concept cross-ref, pointer exclusivity,
 *      guidedExport requirement, labels tree laws, loop pointer forms.
 *   6. the Q7.2/Q7.3 fallback forms stay VALID (storyboard scenes,
 *      content {story}/{record,export} transitional shapes, course-level
 *      storyboard pointer, loop desc pointer) — the generator consumes
 *      these, so a false rejection here would brick the registry.
 * Run: bun tests/ci/course-validators-edge.test.mjs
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
const steps = () => [step(1), step(2), step(3), step(4), step(5)];
const mcq = (i) => ({ id: `q${i}`, kind: "mcq", prompt: bilingual("سؤال", "q"), options: [bilingual("أ", "a"), bilingual("ب", "b")], correctIndex: 0, explanation: bilingual("شرح", "e") });
const ordering = (i) => ({ id: `q${i}`, kind: "ordering", prompt: bilingual("سؤال", "q"), items: [bilingual("أ", "a"), bilingual("ب", "b")], explanation: bilingual("شرح", "e") });
const matching = (i) => ({ id: `q${i}`, kind: "matching", prompt: bilingual("سؤال", "q"), pairs: [{ left: bilingual("أ", "a"), right: bilingual("ب", "b") }], explanation: bilingual("شرح", "e") });
const quiz = (...questions) => ({ concept: "test-concept", questions });

function validCourse(overrides = {}, conceptId = "test-concept") {
  return {
    course: {
      id: "testcourse",
      title: bilingual("مقرر تجريبي", "Test Course"),
      tagline: bilingual("وصف", "desc"),
      accent: { light: "#3E7CB1", dark: "#8C6D46" },
      icon: "Network",
      order: 5,
      status: "live",
      phases: [{ id: "p1", title: bilingual("المرحلة", "Phase"), order: 1, conceptIds: [conceptId] }],
      ...overrides.course,
    },
    concepts: [
      {
        meta: {
          id: conceptId,
          course: "testcourse",
          minutes: 6,
          difficulty: 1,
          phase: "p1",
          order: 1,
          title: bilingual("مفهوم", "Concept"),
          tagline: bilingual("سطر", "line"),
          ...(overrides.meta ?? {}),
        },
        content: overrides.content ?? {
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
        },
        scene: overrides.scene ?? {
          concept: conceptId,
          steps: steps(),
          loop: bilingual("حلقة", "loop"),
        },
        quiz: overrides.quiz,
      },
    ],
  };
}
const errsOf = (pkg) => validatePackage(pkg);
const has = (pkg, fragment) => errsOf(pkg).some((e) => e.includes(fragment));

/* ---------- 1. kebab grammar boundaries ---------- */
expect("uppercase concept id rejected", has(validCourse({ meta: { id: "Dns-Concept" } }), "meta.id"));
expect("space inside an id rejected", has(validCourse({ meta: { id: "has space" } }), "meta.id"));
expect(
  "grammar boundary: leading dash AND digit-first ids both rejected",
  has(validCourse({ meta: { id: "-ghost" } }), "meta.id") && has(validCourse({ meta: { id: "9lives" } }), "meta.id"),
);
expect("uppercase phase id rejected at its own call site", has(validCourse({ course: { phases: [{ id: "P1", title: bilingual("المرحلة", "Phase"), order: 1, conceptIds: ["test-concept"] }] } }), "course.phases[0].id"));
expect("underscore in a quiz question id rejected", has(validCourse({ quiz: quiz({ ...mcq(1), id: "q_1" }, ordering(2), matching(3)) }), "quiz.questions[0].id"));
expect(
  "POSITIVE control: digits and inner dashes stay legal end-to-end (id = ipv4-ttl-2)",
  errsOf(validCourse({}, "ipv4-ttl-2")).length === 0,
);

/* ---------- 2. bilingual shape violations (beyond missing AR) ---------- */
expect("missing EN in meta.title rejected (the AR-first law cuts both ways)", (() => {
  const p = validCourse();
  delete p.concepts[0].meta.title.en;
  return has(p, "meta.title.en");
})());
expect("empty-string AR tagline rejected (non-empty law)", (() => {
  const p = validCourse();
  p.course.tagline.ar = "";
  return has(p, "course.tagline.ar");
})());
expect("bilingual passed as a plain string rejected (shape law, narration position)", (() => {
  const p = validCourse();
  p.concepts[0].scene.steps[0].narration = "نص";
  return has(p, "scene.steps[0].narration: expected object");
})());
expect("quiz prompt missing AR rejected at its own path", (() => {
  const p = validCourse({ quiz: quiz({ ...mcq(1), prompt: { en: "q" } }, ordering(2), matching(3)) });
  return has(p, "quiz.questions[0].prompt.ar");
})());

/* ---------- 3. phase/course cross-refs — reverse direction + degenerate inputs ---------- */
expect(
  "phase listing an unknown concept caught (course.yaml direction, not the meta.direction the base suite pins)",
  (() => {
    const p = validCourse();
    p.course.phases[0].conceptIds = ["test-concept", "ghost-concept"];
    return has(p, "references unknown concept ghost-concept");
  })(),
);
expect("meta.course ≠ course id caught with both ids named", has(validCourse({ meta: { course: "othercourse" } }), "meta.course ≠ course id testcourse"));
expect("phase whose conceptIds key vanished caught (no conceptIds law)", (() => {
  const p = validCourse();
  delete p.course.phases[0].conceptIds;
  return has(p, "has no conceptIds");
})());
expect(
  "degenerate inputs fail closed: null package → expected object; empty concepts → array law",
  validatePackage(null).includes("package: expected object") && has({ course: { id: "testcourse" }, concepts: [] }, "concepts: expected array"),
);
expect("concept without content rejected by name (not a silent crash)", (() => {
  const p = validCourse();
  delete p.concepts[0].content;
  return has(p, 'missing key "content"');
})());

/* ---------- 4. numeric bounds — floors, not just ceilings ---------- */
expect("course.order 0 rejected ([1, ∞) floor)", has(validCourse({ course: { order: 0 } }), "course.order"));
expect("difficulty 0 and 4 both rejected (the 1–3 band, base suite pins neither)", has(validCourse({ meta: { difficulty: 0 } }), "meta.difficulty") && has(validCourse({ meta: { difficulty: 4 } }), "meta.difficulty"));
expect("minutes 0 rejected (band floor; the base suite only pins the 45 ceiling)", has(validCourse({ meta: { minutes: 0 } }), "meta.minutes"));
expect("step seconds outside 8–14 rejected below AND above", (() => {
  const lo = validCourse();
  lo.concepts[0].scene.steps[0].seconds = 7;
  const hi = validCourse();
  hi.concepts[0].scene.steps[0].seconds = 15;
  return has(lo, "scene.steps[0].seconds") && has(hi, "scene.steps[0].seconds");
})());
expect("status outside live|coming-soon rejected", has(validCourse({ course: { status: "archived" } }), "course.status: expected live|coming-soon"));
expect("strict key law recurses into nested objects (unknown key in meta)", has(validCourse({ meta: { extras: 1 } }), 'meta: unknown key "extras"'));

/* ---------- 5. quiz kind-pointer laws ---------- */
expect("mcq without options rejected AND negative correctIndex rejected", (() => {
  const noOptions = validCourse({ quiz: quiz((({ options, ...rest }) => rest)(mcq(1)), ordering(2), matching(3)) });
  const negIndex = validCourse({ quiz: quiz({ ...mcq(1), correctIndex: -1 }, ordering(2), matching(3)) });
  return has(noOptions, "quiz.questions[0].options") && has(negIndex, "quiz.questions[0].correctIndex");
})());
expect("kind outside mcq|ordering|matching rejected", has(validCourse({ quiz: quiz({ ...mcq(1), kind: "truefalse" }, ordering(2), matching(3)) }), "expected mcq|ordering|matching"));
expect("ordering without items AND matching without pairs rejected (kind-specific pointer law)", (() => {
  const noItems = validCourse({ quiz: quiz(mcq(1), (({ items, ...rest }) => rest)(ordering(2)), matching(3)) });
  const noPairs = validCourse({ quiz: quiz(mcq(1), ordering(2), (({ pairs, ...rest }) => rest)(matching(3))) });
  return has(noItems, "quiz.questions[1].items") && has(noPairs, "quiz.questions[2].pairs");
})());
expect("2-question quiz rejected (floor 3; max dropped with §8 'at least 5' — D5)", has(validCourse({ quiz: quiz(mcq(1), ordering(2)) }), "quiz.questions: expected array of length [3, ∞]"));
expect("6-step / 6-question package accepted (D5 bounds both ways — ORDERS 01:08)", (() => {
  const p = validCourse({ quiz: quiz(mcq(1), ordering(2), matching(3), mcq(4), mcq(5), mcq(6)) });
  p.concepts[0].scene = { concept: "test-concept", steps: [1, 2, 3, 4, 5, 6].map(step), loop: bilingual("حلقة", "loop") };
  return validatePackage(p).length === 0;
})());

/* ---------- 6. scene pointer violations ---------- */
expect("scene.concept ≠ concept id caught (the scene twin of the quiz.concept law)", (() => {
  const p = validCourse();
  p.concepts[0].scene.concept = "other";
  return has(p, "scene.concept ≠ test-concept");
})());
expect(
  "pointer exclusivity: bespoke+storyboard AND storyboard+inline-steps both rejected",
  (() => {
    const both = validCourse({ scene: { concept: "test-concept", bespoke: "s#X", storyboard: "mod" } });
    const storyInline = validCourse({ scene: { concept: "test-concept", storyboard: "mod", steps: steps() } });
    return has(both, "mutually exclusive") && has(storyInline, "must not inline");
  })(),
);
expect("empty scene (pointer-less) rejected with the named guidance", has(validCourse({ scene: { concept: "test-concept" } }), "needs a bespoke, archetype or storyboard pointer"));
expect("bespoke scene without guidedExport rejected", has(validCourse({ scene: { concept: "test-concept", bespoke: "s#X" } }), "needs guidedExport"));
expect(
  "labels tree laws: labels without a bespoke scene rejected AND labels missing export rejected",
  (() => {
    const orphan = validCourse({ scene: { concept: "test-concept", steps: steps(), labels: { export: "L" } } });
    const noExport = validCourse({ scene: { concept: "test-concept", bespoke: "s#X", guidedExport: "X", labels: {} } });
    /* Q7.5 reconcile — the labels law now accepts archetype scenes too
       ("bespoke or archetype"); the orphan case (neither pointer) still
       must be rejected, which is what this pin asserts. */
    return has(orphan, "labels pointer requires a bespoke or archetype scene") && has(noExport, 'scene.labels: missing key "export"');
  })(),
);
expect("loop object form missing export rejected at its own path", has(validCourse({ scene: { concept: "test-concept", storyboard: "py-core", loop: { module: "loop-mod" } } }), 'scene.loop: missing key "export"'));

/* ---------- 7. fallback forms stay VALID (generator-facing; a false rejection bricks the registry) ---------- */
expect(
  "shared storyboard scene form valid (storyboard pointer + inline bilingual loop, no steps)",
  errsOf(validCourse({ scene: { concept: "test-concept", storyboard: "py-core", loop: bilingual("حلقة", "loop") } })).length === 0,
);
expect(
  "loop pointer form with an object desc pointer valid",
  errsOf(validCourse({ scene: { concept: "test-concept", storyboard: "py-core", loop: { module: "loop-mod", export: "Loop", desc: { module: "loop-mod", export: "Desc" } } } })).length === 0,
);
expect("content { story } transitional form valid", errsOf(validCourse({ content: { story: "test-concept" } })).length === 0);
expect("content { record, export } transitional form valid", errsOf(validCourse({ content: { record: "./records/x", export: "XContent" } })).length === 0);
expect("content { record } without export rejected (pointer must be complete)", has(validCourse({ content: { record: "x" } }), 'concept test-concept.content: missing key "export"'));
expect(
  "course-level storyboard pointer: a string is legal, a non-string is rejected at its own path",
  errsOf(validCourse({ course: { storyboard: "dr-core" } })).length === 0 && has(validCourse({ course: { storyboard: 42 } }), "course.storyboard"),
);
expect(
  "fully pointered guided scene valid (bespoke + guidedExport + labels tree + loop pointer)",
  errsOf(validCourse({ scene: { concept: "test-concept", bespoke: "drones/kit-scene", guidedExport: "KitScene", labels: { module: "labels-mod", export: "KitLabels" }, loop: { module: "loop-mod", export: "KitLoop" } } })).length === 0,
);

console.log(failures === 0 ? "course-validators-edge: PASS" : `course-validators-edge: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
