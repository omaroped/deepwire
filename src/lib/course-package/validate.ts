/* ============================================================
   Q7.1/Q7.2 / ADR-0017 D3 — validation CLI, fail-closed.
   bun run courses:validate [root]
   Walks courses/** course packages (file layout: course.yaml +
   concepts/<cid>/{meta,scene,content}.yaml via the assembler),
   applies the validator of record plus the cross-file laws,
   prints file-named errors, exits 1 on any failure.
   Fixtures: tests/ci/course-package-schema.test.mjs
   ============================================================ */
import path from "node:path";
import { assembleAll } from "./assemble";
import { validatePackage } from "./validators";

const ROOT = path.resolve(process.argv[2] ?? path.join(process.cwd(), "courses"));

let failed = false;

const packages = assembleAll(ROOT);
if (packages.size === 0) {
  console.log(`courses:validate — no course packages under ${ROOT} (Q7.4 migrates the 4 courses)`);
  process.exit(0);
}

for (const [id, pkg] of packages) {
  const errors = validatePackage({ course: pkg.course, concepts: pkg.concepts });
  if (errors.length) {
    failed = true;
    for (const e of errors.slice(0, 10)) console.error(`✗ ${id}: ${e}`);
  } else {
    console.log(`✓ ${id}: schema + cross-file laws OK (${pkg.concepts.length} concepts)`);
  }
}

console.log(failed ? "courses:validate — FAILURES" : "courses:validate — all course packages OK");
process.exit(failed ? 1 : 0);
