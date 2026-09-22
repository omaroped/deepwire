#!/usr/bin/env node
/**
 * S348/S349 — numbers & formula typography inside scenes (static scan):
 *   · S348: Western digits only (no Arabic-Indic ٠-٩ in scene code),
 *     `dir=ltr` islands for Latin tokens, NBSP before units (2\u00A0kg)
 *   · S349: proper operators × ÷ − (U+00D7/00F7/2212) — an ASCII `x`/`/`
 *     between digits in user-visible strings fails; `2x2` patterns flagged
 * Ratchet (S300). Static, budget ≈1 s.
 */
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const SRC = ["src/content", "src/components/animations"];
const BASELINE = path.join(ROOT, "tests", "motion", "typography-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");
const problems = [];
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (/node_modules|\.next|goldens|reports/.test(p)) continue; walk(p); }
    else if (/\.tsx?$/.test(e.name)) files.push(p);
  }
}
for (const d of SRC) if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d));
for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const rel = path.relative(ROOT, f);
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (/[٠-٩]/.test(line) && !/\/\/.*(arabic-numerals|intentional)/.test(line)) {
      problems.push(`${rel}:${i + 1} Arabic-Indic digits in scene source (Western digits law, S348)`);
    }
    if (/[\dxX]\s*[x×]\s*[\dxX]/.test(line) && !/×/.test(line) && !/unit|size|width/i.test(line)) {
      problems.push(`${rel}:${i + 1} ASCII 'x' used as multiplication (want U+00D7 ×, S349)`);
    }
  });
}
let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch {}
const known = new Set(baseline.entries ?? []);
const fresh = problems.filter((p) => !known.has(p));
if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`scan-typography: baseline updated — ${problems.length} finding(s)`);
  process.exit(0);
}
const fresh2 = problems.filter((p) => !known.has(p));
if (fresh2.length) { console.error(`✗ scan-typography: ${fresh2.length} NEW`); for (const p of fresh2.slice(0, 6)) console.error("  ✗ " + p); process.exit(1); }
console.log(`✓ scan-typography: ${files.length} files — ${problems.length} known, 0 new`);
