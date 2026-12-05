/*
 * Q2.2–Q2.6 must-fail regression test: the visual-truth detectors MUST
 * find violations on the seeded bad fixture (R5.4 — a detector that can't
 * fail is not a detector). Exits 0 when violations are found.
 * Run: node tests/ci/visual-truth-fixture.test.mjs
 */
import { spawnSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const proc = spawnSync(
  "bun",
  ["scripts/visual-truth.mjs", "--fixture", resolve(here, "../fixtures/visual-truth-bad.html"), "--checks", "clip,overlap,occlusion,chrome,textsize,bidi"],
  { cwd: resolve(here, "../.."), encoding: "utf8", timeout: 90_000 }
);

const out = proc.stdout ?? "";
let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};
expect("detector run completed", proc.status === 0 || proc.status === 2);
expect("fixture clip detected", /"clip":1/.test(out));
expect("fixture overlap detected", /"overlap":1/.test(out));
expect("fixture occlusion detected", /"occlusion":1/.test(out));
expect("fixture chrome detected", /"chrome":1/.test(out));
expect("fixture textsize detected", /"textsize":1/.test(out));
expect("fixture bidi detected (letters in ltr count, numeral-only ltr does not)", /"bidi":3/.test(out));
expect("violations found (exit 0)", proc.status === 0);

console.log(failures === 0 ? "visual-truth must-fail: PASS" : `visual-truth must-fail: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
