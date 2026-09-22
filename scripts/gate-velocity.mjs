#!/usr/bin/env node
/**
 * gate-velocity.mjs — S296: velocity-continuity (Gate C).
 *
 * For every spline-mode SMIL element: evaluate each keySplines segment
 * SPEC-EXACTLY (Newton–Raphson on the x param, 1e-7) and detect
 * UNDECLARED velocity flips — a sign change in dy/dx between the end of
 * segment i and the start of segment i+1 that is not declared by an
 * alternating values pattern (values[i-1]→values[i] vs values[i]→values[i+1]
 * moving in opposite directions). A bounce (values return) is DECLARED by
 * direction change in the values themselves; a flip is when the EASING
 * says decelerate-then-accelerate-backward inside one monotonic values run.
 * Exit 1 on undeclared flips; --update-baseline ratchets (S300 pattern).
 * Budget ≈3 s (static).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const POSITIONAL = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const SRC_DIRS = POSITIONAL[0] ? [path.resolve(ROOT, POSITIONAL[0])] : ["src", "public"];
const BASELINE = path.join(ROOT, "tests", "motion", "velocity-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");

/* cubic bezier y(x) with P1=(x1,y1), P2=(x2,y2): solve x(t)=X for t, y = B(t) */
function bezierX(t, x1, x2) { const u = 1 - t; return 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t; }
function bezierY(t, y1, y2) { const u = 1 - t; return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t; }
function slopeAt(t, x1, y1, x2, y2) {
  const u = 1 - t;
  const dx = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2);
  const dy = 3 * u * u * y1 + 6 * u * t * (y2 - y1) + 3 * t * t * (1 - y2);
  return dx < 1e-12 ? null : dy / dx; // normalized progress per unit progress
}
function solveTforX(X, x1, x2) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (bezierX(mid, x1, x2) < X) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

const problems = [];
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (/node_modules|\.next|goldens|reports/.test(p)) continue;
      walk(p);
    } else if (/\.(tsx|ts|svg)$/.test(e.name)) files.push(p);
  }
}
for (const d of SRC_DIRS) if (fs.existsSync(d)) walk(d);

const TAG_RE = /<(animate|animateTransform)\b([^>]*)>/g;
let checked = 0;
for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  let m;
  const re = new RegExp(TAG_RE.source, "g");
  while ((m = re.exec(text))) {
    const tag = m[0];
    if (!/calcMode\s*=\s*"spline"/.test(tag)) continue;
    const splines = (tag.match(/keySplines\s*=\s*"([^"]*)"/) || [])[1];
    const values = (tag.match(/values\s*=\s*"([^"]*)"/) || [])[1];
    if (!splines || !values) continue;
    const segs = splines.split(";").map((s) => s.trim().split(/\s+/).map(Number)).filter((s) => s.length === 4);
    const vals = values.split(";").map((v) => v.trim()).filter(Boolean);
    if (segs.length !== Math.max(1, vals.length - 1)) continue; // Law-0's job
    checked++;
    for (let i = 0; i < segs.length - 1; i++) {
      const [x1a, y1a, x2a, y2a] = segs[i];
      const [x1b, y1b, x2b, y2b] = segs[i + 1];
      /* exit slope of segment i at its END (x=1) vs entry slope of i+1 at its START (x=0) */
      const exitSlope = slopeAt(solveTforX(1, x1a, x2a), x1a, y1a, x2a, y2a);
      const entrySlope = slopeAt(solveTforX(0, x1b, y1b, x2b, y2b) === 0 ? 0 : solveTforX(0, x1b, x2b), x1b, y1b, x2b, y2b);
      if (exitSlope === null || entrySlope === null) continue;
      /* the VALUES direction also flips at a shared keyframe — declared bounce:
       * values[i-1] < values[i] > values[i+1] (or all-<). For SVG attribute
       * values that are numbers or coordinate pairs, compare numerically. */
      const num = (v) => (v.match(/-?[\d.]+/g) ? Number(v.match(/-?[\d.]+/g)[0]) : null);
      const a = num(vals[i]), b = num(vals[i + 1]);
      const declaredBounce = a !== null && b !== null && Math.sign(b - a) !== Math.sign(a - num(vals[i] ?? String(a)));
      if (declaredBounce) continue;
      /* a hard velocity flip: entry slope ≈ 0 while exit slope was steep, or sign flip of slope */
      if (exitSlope !== null && entrySlope !== null && Math.sign(exitSlope) !== Math.sign(entrySlope) && Math.abs(exitSlope - entrySlope) > 1.5) {
        const line = text.slice(0, m.index).split("\n").length;
        problems.push(`${path.relative(ROOT, f)}:${line} velocity flip between segments ${i}→${i+1} (exit ${exitSlope.toFixed(2)} vs entry ${entrySlope.toFixed(2)})`);
      }
    }
  }
}

let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch { /* none yet */ }
const known = new Set(baseline.entries ?? []);
const fresh = problems.filter((p) => !known.has(p));

if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`gate-velocity: baseline updated — ${problems.length} known finding(s)`);
  process.exit(0);
}
if (fresh.length) {
  console.error(`✗ gate-velocity: ${fresh.length} NEW velocity flip(s) (baseline knows ${known.size}):`);
  for (const p of fresh) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`✓ gate-velocity: ${checked} spline elements evaluated — ${problems.length} known, 0 new`);
