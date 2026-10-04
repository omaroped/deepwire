/* ============================================================
   ADR-0017 D3 — validation CLI, fail-closed.
   bun run courses:validate [root]
   Walks courses/** course packages (file layout: course.yaml + concepts/<cid>/{meta,scene,content}.yaml via the assembler),
   applies the validator of record plus the cross-file laws,
   plus the Q7.6 scene-choice rule (new concepts use scene
   archetypes unless grandfathered or ADR-lite-hatched —
   see ./archetype-rule.ts + docs/adding-a-concept.md),
   prints file-named errors, exits 1 on any failure.
   Fixtures: tests/ci/course-package-schema.test.mjs,
   tests/ci/archetype-rule.test.mjs
   ============================================================ */
import path from "node:path";
import { assembleAll } from "./assemble";
import { validatePackage } from "./validators";
import { GRANDFATHER_REL, collectArchetypeRuleErrors, loadGrandfatherSet } from "./archetype-rule";

const ROOT = path.resolve(process.argv[2] ?? path.join(process.cwd(), "courses"));

let failed = false;

/* Q7.6 — the grandfather set loads first; a missing allowlist file
 * fails the whole run closed (no silently-empty grandfather). */
const grandfather = loadGrandfatherSet();
if (!grandfather.ok) {
  console.error(`✗ archetype rule: ${GRANDFATHER_REL} missing at ${grandfather.missingPath} — restore it (see docs/adding-a-concept.md); failing closed.`);
  process.exit(1);
}

const packages = assembleAll(ROOT);
if (packages.size === 0) {
  console.log(`courses:validate — no course packages under ${ROOT} (Q7.4 migrates the 4 courses)`);
  process.exit(0);
}

for (const [id, pkg] of packages) {
  const errors = validatePackage({ course: pkg.course, concepts: pkg.concepts });
  errors.push(
    ...collectArchetypeRuleErrors({
      courseDir: path.join(ROOT, id),
      courseId: id,
      concepts: pkg.concepts,
      grandfathered: grandfather.set,
    })
  );
  if (errors.length) {
    failed = true;
    for (const e of errors.slice(0, 10)) console.error(`✗ ${id}: ${e}`);
  } else {
    console.log(`✓ ${id}: schema + cross-file laws + archetype rule OK (${pkg.concepts.length} concepts)`);
  }
}

console.log(
  failed
    ? "courses:validate — FAILURES"
    : `courses:validate — all course packages OK (archetype rule: ${grandfather.set.size} grandfathered, shrinking-only)`
);
process.exit(failed ? 1 : 0);
