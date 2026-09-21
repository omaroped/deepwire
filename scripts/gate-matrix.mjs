#!/usr/bin/env node
/**
 * gate-matrix.mjs — coverage matrix over the full catalog (master plan S020).
 *
 * rows    = every concept in tests/audit/concept-manifest.json (62)
 * columns = content · quiz · guided · ambient · audit · contract · golden · lazy
 *
 * - writes docs/COVERAGE.md (generated file — never hand-edited)
 * - --strict exits 1 on ANY gap (the W1 contract is that strict goes green 62/62)
 *
 * Column sources of truth:
 *   content  src/content/{module}/{id}.ts exists
 *   quiz     a quiz bank key or per-question conceptId references the id
 *   guided   bespoke scene file OR the documented storyboard fallback (py-libraries)
 *   ambient  ambient loop file exists
 *   audit    id appears in the LATEST audit run's report.json (pointer: LATEST.json)
 *   contract contracts/{id}.json exists
 *   golden   goldens present for the id (D-004: goldens lost in transfer → red for all
 *            until W1 regenerates; the script reports the gap, it does not lie)
 *   lazy     id is in BESPOKE_GUIDED_IDS (journey badges + chunk law)
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const STRICT = process.argv.includes("--strict");
/* documented fallbacks by design (lazy-registry.tsx): py-libraries uses the
 * storyboard guided scene and the module-level ambient fallback — not gaps */
const STORYBOARD_FALLBACK = new Set(["py-libraries"]);

function readJson(p) { return JSON.parse(fs.readFileSync(p, "utf8")); }

/* ---------- sources ---------- */

const manifest = readJson(path.join(ROOT, "tests", "audit", "concept-manifest.json"));
const concepts = manifest.concepts;

const contentDir = path.join(ROOT, "src", "content");
const ambientRoot = path.join(ROOT, "src", "components", "animations", "ambient");
const sceneRoot = path.join(ROOT, "src", "components", "animations");
const contractsDir = path.join(ROOT, "contracts");
const goldensDir = path.join(ROOT, "tests", "visual", "goldens");

let quizBlob = "";
for (const f of fs.readdirSync(path.join(contentDir, "quizzes"))) {
  if (f.endsWith(".ts")) quizBlob += fs.readFileSync(path.join(contentDir, "quizzes", f), "utf8");
}
let lazyBlob = fs.readFileSync(path.join(ROOT, "src", "components", "animations", "lazy-registry.tsx"), "utf8");

/* audit coverage: read via the LATEST pointer — never glob (ADR-0001 §5) */
let auditedIds = new Set();
let auditNote = "no audit run found";
const latestPath = path.join(ROOT, "tests", "audit", "reports", "LATEST.json");
if (fs.existsSync(latestPath)) {
  try {
    const latest = readJson(latestPath);
    const report = readJson(path.join(ROOT, "tests", "audit", "reports", latest.dir, "report.json"));
    auditedIds = new Set(report.concepts);
    auditNote = `audit ${latest.dir} (${report.totalStates} states, ${report.violations.length} violations, commit ${(report.commit || "n/a").slice(0, 7)})`;
  } catch (e) {
    auditNote = `LATEST pointer stale (${e.message})`;
  }
}

/* goldens: S104 schema is FLAT — goldens/<concept-id>/<lang>/<theme>/<kind>-<n>.png
 * (the old <module>/<id> nesting never existed on disk; first strict run caught it).
 * Discovery accepts flat concept dirs and, defensively, one nested level. */
let goldenIds = new Set();
let goldenNote = "goldens dir missing";
if (fs.existsSync(goldensDir)) {
  goldenNote = "";
  const conceptIds = new Set(manifest.concepts.map((c) => c.id));
  for (const e of fs.readdirSync(goldensDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    if (conceptIds.has(e.name)) { goldenIds.add(e.name); continue; }
    for (const cid of fs.readdirSync(path.join(goldensDir, e.name), { withFileTypes: true })) {
      if (cid.isDirectory()) goldenIds.add(cid.name);
    }
  }
  if (!goldenNote) goldenNote = `${goldenIds.size} concepts with goldens`;
}

/* ---------- evaluate ---------- */

function sceneExists(id, module) {
  const bespoke = path.join(sceneRoot, module, `${id}-scene.tsx`);
  if (fs.existsSync(bespoke)) return "bespoke";
  if (STORYBOARD_FALLBACK.has(id)) return "storyboard";
  return false;
}

const rows = concepts.map((c) => {
  const id = c.id;
  const content = fs.existsSync(path.join(contentDir, c.module, `${id}.ts`));
  const quiz = new RegExp(`["']${id}["']\\s*:|conceptId:\\s*["']${id}["']`).test(quizBlob);
  const guided = sceneExists(id, c.module);
  const ambient = fs.existsSync(path.join(ambientRoot, c.module, `${id}-loop.tsx`))
    ? true
    : STORYBOARD_FALLBACK.has(id) ? "storyboard" : false;
  const audit = auditedIds.has(id);
  const contract = fs.existsSync(path.join(contractsDir, `${id}.json`));
  const golden = goldenIds.has(id);
  const lazy = new RegExp(`"${id}"`).test(lazyBlob);
  return { id, module: c.module, content, quiz, guided, ambient, audit, contract, golden, lazy };
});

const cols = ["content", "quiz", "guided", "ambient", "audit", "contract", "golden", "lazy"];
const mark = (v) => (v === true ? "✅" : v === "bespoke" ? "✅" : v === "storyboard" ? "🌐" : "❌");
const cellVal = (v) => (v === "storyboard" ? "fallback" : v ? "yes" : "NO");

/* ---------- render ---------- */

const byModule = {};
for (const r of rows) (byModule[r.module] ??= []).push(r);

const lines = [];
lines.push("# COVERAGE — generated by scripts/gate-matrix.mjs (S020)");
lines.push("");
lines.push(`- generated: ${new Date().toISOString()}`);
lines.push(`- head: ${(execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT }).toString().trim()).slice(0, 7)} (generated file — do not hand-edit)`);
lines.push(`- concepts: ${rows.length} · modules: ${Object.keys(byModule).join(", ")}`);
lines.push(`- audit source: ${auditNote}`);
lines.push(`- goldens source: ${goldenNote}`);
lines.push("");
lines.push(`Legend: ✅ yes · 🌐 documented storyboard fallback (py-libraries) · ❌ gap`);
lines.push("");
lines.push(`| concept | module | ${cols.join(" | ")} |`);
lines.push(`|---|---|${cols.map(() => ":---:").join("|")}|`);
for (const r of rows) {
  lines.push(`| ${r.id} | ${r.module} | ${cols.map((c) => mark(r[c])).join(" | ")} |`);
}
lines.push("");
lines.push("## Column totals");
lines.push("");
lines.push("| column | covered | total |");
lines.push("|---|---:|---:|");
for (const c of cols) {
  const covered = rows.filter((r) => r[c] === true || r[c] === "bespoke").length;
  const total = c === "guided" ? rows.filter((r) => r[c] !== false).length : rows.length;
  lines.push(`| ${c} | ${covered} | ${total} |`);
}
lines.push("");
const gaps = rows.map((r) => ({ id: r.id, missing: cols.filter((c) => r[c] === false) }))
  .filter((r) => r.missing.length > 0);
if (gaps.length) {
  lines.push("## Gaps (what blocks `--strict`)");
  lines.push("");
  for (const g of gaps) lines.push(`- **${g.id}** missing: ${g.missing.join(", ")}`);
  lines.push("");
}
fs.writeFileSync(path.join(ROOT, "docs", "COVERAGE.md"), lines.join("\n") + "\n");

/* ---------- verdict ---------- */

const gapCount = gaps.length;
console.log(`COVERAGE MATRIX — ${rows.length} concepts, ${gapCount} with gaps`);
for (const c of cols) {
  const covered = rows.filter((r) => r[c] === true || r[c] === "bespoke").length;
  console.log(`  ${c.padEnd(9)} ${covered}/${rows.length}`);
}
if (gapCount) console.log(`  gaps: ${gaps.map((g) => `${g.id}[${g.missing.join("+")}]`).join(" ")}`);

if (STRICT && gapCount > 0) {
  console.log(`\n--strict: FAIL (${gapCount} concepts with gaps) — this red is the W1 contract.`);
  process.exit(1);
}
console.log(STRICT ? "\n--strict: PASS — full coverage." : "\n(informational run — pass --strict to enforce)");
