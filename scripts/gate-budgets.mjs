#!/usr/bin/env node
/**
 * S301 — budgets, measured then legislated: DOM ≤400/guided, ≤150/ambient;
 * <animate>+<set>+<animateTransform> ≤16/ambient element budget per loop.
 * Static count over the animation sources; ratchet (S300).
 */
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const BASELINE = path.join(ROOT, "tests", "motion", "budgets-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const problems = [];
let groups = 0;
for (const c of manifest.concepts) {
  for (const kind of ["guided", "ambient"]) {
    const dir = path.join(ROOT, "src", "components", "animations", kind === "guided" ? c.module : path.join("ambient", c.module));
    const suffix = kind === "guided" ? `${c.id}-scene.tsx` : `${c.id}-loop.tsx`;
    const p = path.join(dir, suffix);
    if (!fs.existsSync(p)) continue;
    const src = fs.readFileSync(p, "utf8");
    groups++;
    const anims = (src.match(/<animate[\s>]|<animateTransform[\s>]|<set[\s>]/g) || []).length;
    // DOM budget: count JSX elements roughly (opening tags) as a static proxy
    const dom = (src.match(/<[A-Za-z][\w.]*[\s/>]/g) || []).length;
    const domCap = kind === "guided" ? 400 : 150;
    const animCap = 16;
    if (dom > domCap) problems.push(`${kind}/${c.id}: ~${dom} JSX elements > ${domCap} (DOM budget)`);
    if (kind === "ambient" && anims > animCap) problems.push(`ambient/${c.id}: ${anims} SMIL elements > ${animCap} (animation budget)`);
  }
}
let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch {}
const known = new Set(baseline.entries ?? []);
const fresh = problems.filter((p) => !known.has(p));
if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`gate-budgets: baseline updated — ${problems.length} over-budget group(s) of ${groups}`);
  process.exit(0);
}
const fresh2 = problems.filter((p) => !known.has(p));
if (fresh2.length) { console.error(`✗ gate-budgets: ${fresh2.length} NEW over-budget (baseline ${known.size})`); for (const p of fresh2.slice(0,8)) console.error("  ✗ "+p); process.exit(1); }
console.log(`✓ gate-budgets: ${groups} sources — ${problems.length} known, 0 new`);
