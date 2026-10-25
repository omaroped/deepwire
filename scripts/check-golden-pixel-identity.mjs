#!/usr/bin/env node
/* One-off triage helper (D-023 follow-up): for every golden file modified
   in the working tree, assert PIXEL-identity against HEAD. Exit 1 on any
   real pixel difference (that would mean a capture tool silently drifted
   a golden — a defect), exit 0 when changes are pure PNG re-encodes. */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url"; /* L17: fileURLToPath, not .pathname — %20-safe */

const require = createRequire(import.meta.url);
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch").default ?? require("pixelmatch");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCRATCH = path.join(ROOT, ".scratch-check");
fs.mkdirSync(SCRATCH, { recursive: true });

const files = execSync("git diff --name-only HEAD -- tests/visual/goldens", { cwd: ROOT })
  .toString()
  .trim()
  .split("\n")
  .filter(Boolean);

let allSame = true;
for (const f of files) {
  const headBuf = execSync(`git show HEAD:${JSON.stringify(f)}`, { cwd: ROOT, maxBuffer: 1e8 });
  const headP = path.join(SCRATCH, "head.png");
  fs.writeFileSync(headP, headBuf);
  const a = PNG.sync.read(fs.readFileSync(headP));
  const b = PNG.sync.read(fs.readFileSync(path.join(ROOT, f)));
  if (a.width !== b.width || a.height !== b.height) {
    console.log("SIZE DIFF", f);
    allSame = false;
    continue;
  }
  const d = pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: 0.1 });
  if (d > 0) {
    console.log("PIXEL DIFF", f, d, "pixels");
    allSame = false;
  } else {
    console.log("pixel-identical (bytes re-encoded):", f);
  }
}
fs.rmSync(SCRATCH, { recursive: true, force: true });
console.log(allSame ? "ALL PIXEL-IDENTICAL TO HEAD" : "DIFFERENCES FOUND");
process.exit(allSame ? 0 : 1);
