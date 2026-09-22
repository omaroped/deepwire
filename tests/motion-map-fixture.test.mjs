/* ============================================================
   motion-map fixture test (S303, the S290 meta-gate contract) —
   a gate that can't fail is decor. The broken fixture plants the
   four defect classes the law names; the gate MUST fail it. The
   clean twin must pass. Run: node tests/motion-map-fixture.test.mjs
   ============================================================ */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const GATE = path.join(ROOT, "scripts", "gate-motion-map.mjs");
const BROKEN = path.join(ROOT, "tests", "motion", "fixtures", "motion-map-broken");
const CLEAN = path.join(ROOT, "tests", "motion", "fixtures", "motion-map-clean");

function run(fixture) {
  return spawnSync("node", [GATE, fixture], { encoding: "utf8", cwd: ROOT });
}

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error("✗ " + msg);
};

/* the broken fixture fails, naming every defect class */
const broken = run(BROKEN);
if (broken.status === 0) fail("broken fixture passed the gate — the law is blind");
for (const cls of ["unmapped", "tombstone", "unknown-idea", "dead-idea"]) {
  if (!`${broken.stdout}${broken.stderr}`.includes(cls)) {
    fail(`broken fixture output never names the "${cls}" defect class`);
  }
}

/* the clean twin passes — the positive control */
const clean = run(CLEAN);
if (clean.status !== 0) fail(`clean fixture failed the gate: ${clean.stderr || clean.stdout}`);

/* the planted defects are exactly the acceptance list of S303:
   a decorative mover (unmapped), a dead idea, an unknown idea and
   a tombstone claim — four findings, nothing else */
const findingLines = `${broken.stdout}${broken.stderr}`.split("\n").filter((l) => l.includes("✗") && !l.includes("gate-motion-map:"));
if (findingLines.length !== 4) {
  fail(`expected exactly 4 findings in the broken fixture, got ${findingLines.length}`);
}

if (failures) {
  console.error(`✗ motion-map-fixture: ${failures} failure(s)`);
  process.exit(1);
}
console.log("✓ motion-map-fixture: broken fails with all 4 classes, clean passes");
