/*
 * D1e no-drones law (Omar's decision, 2026-10-23 — ORDERS 16:36):
 * no drone word appears anywhere in the robotics course, in any language
 * or rendering layer. This is a LANGUAGE law, not a count ratchet.
 *
 *   Run: bun tests/ci/no-drones-robotics.test.mjs   (wired into test:ci)
 *
 * Scanned (source of truth AND every emitted mirror, so a yaml edit can
 * never quietly re-drone the mirrors at the next emit):
 *   - courses/robotics/                       (content.yaml + quiz.yaml)
 *   - src/content/robotics/                   (emitted records)
 *   - src/components/animations/robotics/     (scenes, kits, labels)
 *   - src/generated/content/rb-*.ts           (emitted AR-truth records)
 *   - src/content/quizzes/robotics-new.ts     (legacy robotics quiz bank)
 * Out of scope by the same order: py-oop (class Drone(Robot)) and dhcp.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { ok, failures } from "./assert.mjs";

const PATTERN = /drone|درون|مسيّرة|طائرة بدون طيار/i;

const REPO = process.cwd();
const DIRS = ["courses/robotics", "src/content/robotics", "src/components/animations/robotics"];
const FILES = ["src/content/quizzes/robotics-new.ts"];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

let files = [];
for (const d of DIRS) files.push(...walk(join(REPO, d)));
for (const f of FILES) files.push(join(REPO, f));
/* the emitted robotics records only — py-oop/dhcp stay out of scope */
files.push(
  ...readdirSync(join(REPO, "src/generated/content"))
    .filter((f) => /^rb-.*\.ts$/.test(f))
    .map((f) => join(REPO, "src/generated/content", f))
);

const hits = [];
for (const f of files) {
  const text = readFileSync(f, "utf8");
  if (PATTERN.test(text)) hits.push(relative(REPO, f));
}

ok(
  `no drone word in ${files.length} robotics files (content, scenes, labels, quizzes, emitted records)`,
  hits.length === 0
);
if (hits.length > 0) {
  for (const h of hits) console.error(`  ✗ drone found in: ${h}`);
}

process.exit(failures() === 0 ? 0 : 1);
