/* Emit src/content/robotics/<cid>.ts records from courses/** packages.
 * The parity law (Q7.4 D5) compares package ⇄ record ⇄ generated — this
 * emitter derives the record side mechanically from the package truth. */
import fs from "node:fs";
import path from "node:path";
import { assembleCourse } from "../src/lib/course-package/assemble";
import { recordFromPackage } from "../src/lib/course-package/content-record";

const courseDir = path.resolve("courses/robotics");
const outDir = path.resolve("src/content/robotics");
fs.mkdirSync(outDir, { recursive: true });

const pkg = assembleCourse(courseDir);
const camel = (id: string) => id.split("-").map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1))).join("");

for (const c of pkg.concepts) {
  const meta = c.meta as Record<string, unknown>;
  const cid = meta.id as string;
  const varName = camel(cid);
  const rec = recordFromPackage(pkg.course, c);
  const json = JSON.stringify(rec, null, 2).replace(/\n/g, "\n  ");
  const ts = `/* ============================================================
   ${cid} — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const ${varName}: BilingualConcept = ${json};
`;
  fs.writeFileSync(path.join(outDir, `${cid}.ts`), ts);
}
console.log(`emitted ${pkg.concepts.length} records`);
