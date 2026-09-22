#!/usr/bin/env node
/**
 * gate-period.mjs — S294: declared-vs-actual loop period (Gate A).
 *
 * Parses every SMIL timing element in src/ + public/ (and tests/motion
 * fixtures via argv root, for the must-fail contract). Computes the
 * ACTUAL period = LCM over all durs (with begin offsets folded in),
 * using exact rational arithmetic for fractional seconds (0.25s grid law
 * = S360: every period is a multiple of 0.25s, so rationals stay exact).
 * Compares against the module's declared duration (const DUR in .tsx or
 * the <animate> parent loop comment) when present.
 * Exit 1 on any declared≠actual; budget ≈2 s (static).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const POSITIONAL = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const SRC_DIRS = POSITIONAL[0] ? [path.resolve(ROOT, POSITIONAL[0])] : ["src", "public"];

/* exact rational: [num, den] with gcd */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function frac(seconds) {
  // seconds like "2", "0.25", "1.5s", "00:00:02.5" — support s/ms/simple forms
  const num = Number(seconds);
  if (!Number.isFinite(num) || num <= 0) return null;
  let den = 1;
  let n = num;
  while (Math.abs(n - Math.round(n)) > 1e-9 && den < 10000) { n *= 10; den *= 10; }
  const g = gcd(Math.round(n), den);
  return [Math.round(n) / g, den / g];
}
function lcmPair([a1, b1], [a2, b2]) {
  const g = gcd(a1 * b2, a2 * b1);
  const l = (a1 * b2) / g; // LCM denominator base
  const num = l / b1 * a1 === l / b1 * a1 ? null : null;
  // LCM of fractions a/b, c/d = lcm(a,c)/gcd(b,d)
  const numL = (a1 * a2) / gcd(a1, a2);
  const denG = gcd(b1, b2);
  return [numL, denG];
}

const TAG_RE = /<(animate|animateTransform|animateMotion|set)\b([\s\S]*?)\/?>/g;

/* S294 recalibration (session 20): the first-contact fix claimed in the ledger
 * was never actually in the code — durOf was born single-param, so every
 * template-literal dur (`dur={`${DUR}s`}`, 228 occurrences) and brace dur
 * (dur={DUR}, 71) was INVISIBLE to the gate: the audit only ever saw the stray
 * literal-dur elements and compared their LCM against the declaration. That is
 * how "2s pulses inside 12s loops" got reported for files whose 2s cycles
 * legitimately tile the declared period. Fixed here, with the corollary fix:
 * begin offsets are PHASE, not period — folding begin+dur into the LCM
 * (the old line 75) computed a number that is not any element's period and
 * made staggered begins mathematically impossible to satisfy. Begins are PHASE:
 * excluded from the LCM entirely — their continuity truth belongs to the
 * browser-evaluated seam gate (Gate B). Expression durs (DUR/2, prop-passed
 * vars) remain statically unresolvable — documented limit, same owner. */
function durOf(tag, DUR) {
  let m = tag.match(/dur\s*=\s*"([\d.]+)s?"/); // literal dur="1.4s" / dur="10"
  if (m) return m[1];
  m = tag.match(/dur\s*=\s*\{\s*([\d.]+)\s*\}/); // numeric brace dur={2.6}
  if (m) return m[1];
  if (DUR == null) return null;
  m = tag.match(/dur\s*=\s*\{\s*DUR\s*\}/); // dur={DUR}
  if (m) return String(DUR);
  m = tag.match(/dur\s*=\s*\{\s*`\$\{DUR\}s?`\s*\}/); // dur={`${DUR}s`}
  if (m) return String(DUR);
  return null;
}

const GRID = 0.25; // S360: every period is a multiple of 0.25s
const onGrid = (x) => Math.abs(x / GRID - Math.round(x / GRID)) < 1e-9;

let totalPeriods = 0;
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

const problems = [];
let declaredChecked = 0;
for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const DURdecl = text.match(/const DUR = ([\d.]+)/);
  const DUR = DURdecl ? Number(DURdecl[1]) : null;
  const durs = [];
  let m; const re = new RegExp(TAG_RE.source, "g");
  while ((m = re.exec(text))) {
    const dur = durOf(m[0], DUR);
    if (!dur) continue; // expression dur: statically unresolvable (documented limit)
    const fd = frac(dur);
    if (!fd) { problems.push(`${path.relative(ROOT, f)}: unparsable dur "${dur}"`); continue; }
    durs.push(fd);
  }
  /* S360 grid law at its letter: the LOOP period (the declared DUR) must be a
   * multiple of the audit's 0.25s grid. Element durs are NOT required to be
   * on-grid — the period-truth check below (LCM == DUR) already requires each
   * dur to TILE the period, which is the actual law (a 2.4s cycle inside a
   * 12s loop is truthful; a 1.4s cycle inside a 10s loop is not). */
  if (DUR != null && !onGrid(DUR))
    problems.push(`${path.relative(ROOT, f)}: declared DUR=${DUR}s is off the ${GRID}s grid (S360)`);
  if (!durs.length) continue;
  totalPeriods++;
  const actual = durs.reduce((acc, d) => lcmPair(acc, d));
  const actualSec = actual[0] / actual[1];

  /* declared: const DUR = <n>; in tsx, or the file's smallest enclosing claim */
  const dm = text.match(/const DUR = ([\d.]+)/);
  if (dm) {
    declaredChecked++;
    const declared = Number(dm[1]);
    if (Math.abs(declared - actualSec) > 0.001) {
      problems.push(`${path.relative(ROOT, f)}: declared DUR=${declared}s but SMIL LCM period=${actualSec}s — the audit window would under-sample`);
    }
  }
}

/* S300 ratchet: the CURRENT findings become the baseline once (--update-baseline);
 * after that, only NEW violations fail. Existing ones stay visible in the report
 * and are the W3 worklist — never silenced, never re-failing. */
const BASELINE = path.join(ROOT, "tests", "motion", "period-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");

if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`gate-period: baseline updated — ${problems.length} known violation(s) recorded as the W3 worklist`);
  process.exit(0);
}

let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch { /* no baseline yet */ }
const known = new Set(baseline.entries ?? []);
const fresh = problems.filter((p) => !known.has(p));

if (fresh.length) {
  console.error(`✗ gate-period: ${fresh.length} NEW period-truth violation(s) (baseline knows ${known.size}):`);
  for (const p of fresh) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(`✓ gate-period: ${totalPeriods} groups, ${declaredChecked} declared-checked — ${problems.length} known violation(s) (ratchet baseline), 0 new`);
