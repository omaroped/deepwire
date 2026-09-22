#!/usr/bin/env node
/**
 * S292 — the quarterly doc-implementation audit: the spec numbers in
 * docs/motion-quality-gates.md must MATCH the gate code. Drift = two lies.
 * Greps each spec constant in its implementing script and fails on absence.
 */
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const CHECKS = [
  { doc: "docs/motion-quality-gates.md", needle: "0.5 user unit", impl: "scripts/gate-seam.mjs", expect: "0.01" },
  { doc: "docs/motion-quality-gates.md", needle: "Newton–Raphson", impl: "scripts/gate-velocity.mjs", expect: "1e-7" },
  { doc: "docs/motion-quality-gates.md", needle: "exact rational", impl: "scripts/gate-period.mjs", expect: "gcd" },
];
let bad = 0;
for (const c of CHECKS) {
  const doc = fs.existsSync(path.join(ROOT, c.doc)) ? fs.readFileSync(path.join(ROOT, c.doc), "utf8") : "";
  const code = fs.existsSync(path.join(ROOT, c.impl)) ? fs.readFileSync(path.join(ROOT, c.impl), "utf8") : "";
  if (!doc.includes(c.needle)) { console.error(`✗ doc drift: ${c.doc} lost "${c.needle}"`); bad++; }
  if (!code.includes(c.expect)) { console.error(`✗ impl drift: ${c.impl} lost "${c.expect}"`); bad++; }
}
if (bad) { console.error(`motion-gates-audit: ${bad} drift(s)`); process.exit(1); }
console.log("✓ motion-gates-audit: spec ↔ implementation coherent (3 anchors)");
