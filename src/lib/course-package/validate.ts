/* ============================================================
   Q7.1 / ADR-0017 D3 — validation CLI, fail-closed.
   bun run courses:validate [root]
   Walks courses/** course packages (JSON today; YAML parsing
   lands with Q7.2's generator), applies the zod schema of record
   plus the cross-file laws, prints file-named errors, exits 1 on
   any failure. Fixtures: tests/ci/course-package-schema.test.mjs
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { validatePackage } from "./validators";

const ROOT = process.argv[2] ?? path.join(process.cwd(), "courses");

if (!fs.existsSync(ROOT)) {
  console.log(`courses:validate — no courses/ dir at ${ROOT} (nothing to validate yet; Q7.4 migrates the 4 courses)`);
  process.exit(0);
}

let failed = false;

for (const courseId of fs.readdirSync(ROOT)) {
  const dir = path.join(ROOT, courseId);
  if (!fs.statSync(dir).isDirectory()) continue;
  const pkgPath = path.join(dir, "package.json");
  if (!fs.existsSync(pkgPath)) {
    console.error(`✗ ${courseId}: missing package.json (the parsed course package)`);
    failed = true;
    continue;
  }
  const parsed = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const errors = validatePackage(parsed);
  if (errors.length) {
    failed = true;
    for (const e of errors.slice(0, 10)) console.error(`✗ ${courseId}: ${e}`);
  } else {
    console.log(`✓ ${courseId}: schema + cross-file laws OK`);
  }
}

console.log(failed ? "courses:validate — FAILURES" : "courses:validate — all course packages OK");
process.exit(failed ? 1 : 0);
