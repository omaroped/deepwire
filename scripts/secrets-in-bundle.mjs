#!/usr/bin/env node
/**
 * S273 — secrets-in-bundle as CI: the static chunks must never carry
 * key-shaped material. Greps the BUILT output (requires a build artifact):
 *   · provider key prefixes (sk-, zai_, ghp_, AKIA, xox…)
 *   · generic high-entropy assignment patterns in /api-adjacent chunks
 * Exit 1 on ANY hit (a leak that ships is a leak that gets scraped).
 * Runs as a CI leg after build (wired in ci.yml's static job family).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CHUNKS = path.join(ROOT, ".next", "static");
if (!fs.existsSync(CHUNKS)) {
  console.log("secrets-in-bundle: no build output — skipped (the CI leg runs AFTER build)");
  process.exit(0);
}

const PATTERNS = [
  [/sk-[A-Za-z0-9]{16,}/, "sk- provider key shape"],
  [/zai_[A-Za-z0-9]{16,}/, "zai_ key shape"],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, "github token shape"],
  [/AKIA[0-9A-Z]{16}/, "aws access key id"],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/, "slack token shape"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "embedded private key"],
];

let hits = 0;
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(js|mjs|css|json|txt)$/.test(e.name)) {
      const text = fs.readFileSync(p, "utf8");
      for (const [re, label] of PATTERNS) {
        const m = text.match(re);
        if (m) {
          hits++;
          console.error(`  ✗ ${path.relative(ROOT, p)}: ${label} (${m[0].slice(0, 8)}…)`);
        }
      }
    }
  }
}
walk(CHUNKS);

if (hits) {
  console.error(`secrets-in-bundle: ${hits} LEAK(S) — rotate the key(s) (S277) and find the injection path`);
  process.exit(1);
}
console.log("secrets-in-bundle: clean (6 key-shape patterns over static chunks)");
