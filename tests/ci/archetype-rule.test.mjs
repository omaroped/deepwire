/*
 * Q7.6 — the scene-choice rule (new concepts use scene archetypes
 * unless an ADR-lite note says otherwise). Pins ALL four rule arms:
 *   1. NEW (non-grandfathered) id + bespoke scene pointer + no
 *      adr-lite.md        → VALIDATION ERROR (named, actionable)
 *   2. same + adr-lite.md with any content → passes
 *   3. grandfathered id (scripts/archetype-grandfather.json) → passes
 *   4. archetype pointer (scene.archetype) → passes
 * Plus: the loader fail-closes on a missing/unparseable grandfather
 * file, the collector demands non-empty hatch content, the schema
 * layer accepts/exclusivity-checks the archetype pointer form, and
 * the SHIPPED TREE satisfies the rule end-to-end (every bespoke
 * manifest id is grandfathered or hatched — so the committed repo
 * can never red-gate its own rule).
 * Run: bun tests/ci/archetype-rule.test.mjs
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { archetypeRuleError, collectArchetypeRuleErrors, loadGrandfatherSet } from "../../src/lib/course-package/archetype-rule";
import { checkScene } from "../../src/lib/course-package/validators";
import { GENERATED_BESPOKE_GUIDED_IDS, GENERATED_ARCHETYPE_IDS, GENERATED_CONCEPT_IDS, GENERATED_CONCEPTS } from "../../src/generated/manifest.ts";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

const REPO = path.resolve(import.meta.dir, "..", "..");
const bespokeScene = (cid) => ({ concept: cid, bespoke: "networking/x-scene", guidedExport: "XScene" });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "arch-rule-"));

/* ---------- 1 — the pure rule core (no fs) ---------- */
const G = new Set(["grandfathered-one"]);
expect(
  "new bespoke id without adr-lite → error naming the escape hatch",
  typeof archetypeRuleError("brand-new", bespokeScene("brand-new"), { grandfathered: G, hasAdrLite: false }) === "string" &&
    archetypeRuleError("brand-new", bespokeScene("brand-new"), { grandfathered: G, hasAdrLite: false }).includes("adr-lite.md")
);
expect("grandfathered id + bespoke → passes", archetypeRuleError("grandfathered-one", bespokeScene("grandfathered-one"), { grandfathered: G, hasAdrLite: false }) === null);
expect("new id + bespoke + adr-lite → passes", archetypeRuleError("brand-new", bespokeScene("brand-new"), { grandfathered: G, hasAdrLite: true }) === null);
expect("new id + archetype pointer → passes (the preferred form)", archetypeRuleError("brand-new", { concept: "brand-new", archetype: "packet-flow" }, { grandfathered: G, hasAdrLite: false }) === null);
expect("new id + shared storyboard pointer → passes", archetypeRuleError("brand-new", { concept: "brand-new", storyboard: "networking" }, { grandfathered: G, hasAdrLite: false }) === null);
expect("new id + inline steps (Q7.1 fixture form) → passes", archetypeRuleError("brand-new", { concept: "brand-new", steps: [] }, { grandfathered: G, hasAdrLite: false }) === null);
expect("malformed scene (string) → rule silent (schema reports it)", archetypeRuleError("brand-new", "not-a-scene", { grandfathered: G, hasAdrLite: false }) === null);

/* ---------- 2 — grandfather loader: fail-closed mechanics ---------- */
const real = loadGrandfatherSet();
expect("real grandfather file loads", real.ok && real.set.size > 0);
expect("grandfather ids are unique", real.ok && real.set.size === [...real.set].length);
expect("grandfather ids are kebab", real.ok && [...real.set].every((id) => /^[a-z][a-z0-9-]*$/.test(id)));

const missingBase = path.join(tmp, "empty-base");
fs.mkdirSync(missingBase, { recursive: true });
const missing = loadGrandfatherSet(missingBase);
expect("missing grandfather file → fail-closed (ok:false + path)", !missing.ok && missing.missingPath.endsWith("archetype-grandfather.json"));

const craftedBase = path.join(tmp, "crafted-base");
fs.mkdirSync(path.join(craftedBase, "scripts"), { recursive: true });
fs.writeFileSync(path.join(craftedBase, "scripts", "archetype-grandfather.json"), JSON.stringify({ grandfathered: ["kept-one", 42] }));
const crafted = loadGrandfatherSet(craftedBase);
expect("crafted grandfather file loads, non-strings filtered", crafted.ok && crafted.set.size === 1 && crafted.set.has("kept-one"));

fs.writeFileSync(path.join(craftedBase, "scripts", "archetype-grandfather.json"), "{not json");
expect("unparseable grandfather file → fail-closed", loadGrandfatherSet(craftedBase).ok === false);

/* ---------- 3 — the fs-aware collector (tmp course dir) ---------- */
const courseDir = path.join(tmp, "courses", "tmp-course");
fs.mkdirSync(path.join(courseDir, "concepts", "new-id"), { recursive: true });
fs.mkdirSync(path.join(courseDir, "concepts", "hatched-id"), { recursive: true });
fs.mkdirSync(path.join(courseDir, "concepts", "vacuous-id"), { recursive: true });
fs.mkdirSync(path.join(courseDir, "concepts", "grandfathered-one"), { recursive: true });
fs.writeFileSync(path.join(courseDir, "concepts", "hatched-id", "adr-lite.md"), "No archetype fits: the concept animates a bespoke lab device.\n");
fs.writeFileSync(path.join(courseDir, "concepts", "vacuous-id", "adr-lite.md"), "   \n");
const collect = (ids) =>
  collectArchetypeRuleErrors({
    courseDir,
    courseId: "tmp-course",
    concepts: ids.map((id) => ({ meta: { id }, scene: bespokeScene(id) })),
    grandfathered: G,
  });

const bare = collect(["new-id"]);
expect("collector: new bespoke without hatch → 1 error with the exact path", bare.length === 1 && bare[0].includes("courses/tmp-course/concepts/new-id/adr-lite.md"));
expect("collector: adr-lite.md with any content → passes", collect(["hatched-id"]).length === 0);
const vacuous = collect(["vacuous-id"]);
expect("collector: EMPTY adr-lite.md → still fails, says why", vacuous.length === 1 && vacuous[0].includes("EMPTY"));
expect("collector: grandfathered id needs no hatch → passes", collect(["grandfathered-one"]).length === 0);
expect("collector: malformed meta skipped (schema's job)", collectArchetypeRuleErrors({ courseDir, courseId: "c", concepts: [{ meta: null, scene: null }], grandfathered: G }).length === 0);

/* ---------- 4 — schema layer: the archetype pointer form ---------- */
const errsOf = (scene) => {
  const errs = [];
  checkScene(scene, "c-one", errs);
  return errs;
};
const step = (i) => ({ id: `s${i}`, seconds: 10, narration: { ar: `خطوة ${i}`, en: `step ${i}` } });
/* the Q7.5 finalized contract: archetype id ∈ ARCHETYPE_IDS, data +
 * labels pointers required (no bespoke module to default to),
 * guidedExport forbidden (factory name derives from the archetype). */
const archetypeScene = (over = {}) => ({
  concept: "c-one",
  archetype: "flow",
  data: { module: "networking/c-one-graph", export: "C_ONE_GRAPH" },
  labels: { module: "networking/c-one-labels", export: "C_ONE_LABELS" },
  ...over,
});
expect("checkScene: minimal archetype scene (data + labels) is valid", errsOf(archetypeScene()).length === 0);
expect(
  "checkScene: archetype + narration steps + loop ride along",
  errsOf({ ...archetypeScene(), steps: [step(1), step(2), step(3), step(4), step(5)], loop: { ar: "حلقة", en: "loop" } }).length === 0
);
expect("checkScene: unknown archetype id → rejected against ARCHETYPE_IDS", errsOf(archetypeScene({ archetype: "packet-flow" })).some((e) => e.includes("unknown archetype")));
expect("checkScene: archetype scene without the data pointer → rejected", errsOf({ ...archetypeScene(), data: undefined }).some((e) => e.includes("data pointer")));
expect("checkScene: archetype scene without labels → rejected", errsOf({ ...archetypeScene(), labels: undefined }).some((e) => e.includes("labels pointer")));
expect("checkScene: bespoke + archetype → rejected", errsOf(archetypeScene({ bespoke: "x/y-scene" })).some((e) => e.includes("archetype and bespoke")));
expect("checkScene: storyboard + archetype → rejected", errsOf(archetypeScene({ storyboard: "networking" })).some((e) => e.includes("archetype and storyboard")));
expect("checkScene: non-kebab archetype id → rejected", errsOf(archetypeScene({ archetype: "Packet Flow" })).some((e) => e.includes("scene.archetype")));
expect("checkScene: pointerless scene still rejected (message mentions archetype)", errsOf({ concept: "c-one" }).some((e) => e.includes("archetype")));

/* ---------- 5 — the shipped tree satisfies its own rule ---------- */
expect(
  `every bespoke manifest id is grandfathered or ADR-lite-hatched (${GENERATED_BESPOKE_GUIDED_IDS.length} bespoke, ${GENERATED_ARCHETYPE_IDS.length} archetype)`,
  GENERATED_BESPOKE_GUIDED_IDS.filter((id) => !GENERATED_ARCHETYPE_IDS.includes(id)).every((id) => {
    if (real.ok && real.set.has(id)) return true;
    const course = GENERATED_CONCEPTS.find((c) => c.id === id)?.course;
    const p = course ? path.join(REPO, "courses", course, "concepts", id, "adr-lite.md") : "";
    return p !== "" && fs.existsSync(p) && fs.readFileSync(p, "utf8").trim().length > 0;
  })
);
expect(
  "grandfather file holds no stale ids (every entry exists in the manifest)",
  real.ok && [...real.set].every((id) => GENERATED_CONCEPT_IDS.includes(id))
);

fs.rmSync(tmp, { recursive: true, force: true });
console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
