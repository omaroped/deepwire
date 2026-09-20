/**
 * collect-counts.ts — THE producer of every headline number (S022).
 *
 * Every figure is computed from its source of truth; derived numbers are
 * computed, never restated. Output: docs/counts.json (machine-readable),
 * consumed by gen-status.ts and docs-lint.mjs.
 *
 * Run: bun scripts/collect-counts.ts
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.join(import.meta.dir, "..");
const readJson = (p: string) => JSON.parse(fs.readFileSync(p, "utf8"));

/* ---------- sources of truth ---------- */

const manifest = readJson(path.join(ROOT, "tests", "audit", "concept-manifest.json"));
const concepts = manifest.concepts as Array<{ id: string; module: string }>;

const { ALL_QUIZ_BANKS } = await import(path.join(ROOT, "src/content/quizzes/index.ts"));

const contentDir = path.join(ROOT, "src", "content");
const ambientDir = path.join(ROOT, "src", "components", "animations", "ambient");
const sceneDir = path.join(ROOT, "src", "components", "animations");
const contractsDir = path.join(ROOT, "contracts");
const goldensDir = path.join(ROOT, "tests", "visual", "goldens");
const STORYBOARD_FALLBACK = new Set(["py-libraries"]);

/* ---------- compute ---------- */

const contentCount = concepts.filter((c) => fs.existsSync(path.join(contentDir, c.module, `${c.id}.ts`))).length;

const quizCount = Object.values(ALL_QUIZ_BANKS as Record<string, Array<unknown>>)
  .reduce((sum, bank) => sum + bank.length, 0);
const quizConceptCount = Object.keys(ALL_QUIZ_BANKS as Record<string, unknown[]>).length;

const guidedBespoke = concepts.filter((c) => fs.existsSync(path.join(sceneDir, c.module, `${c.id}-scene.tsx`))).length;
const guidedFallback = concepts.filter((c) => STORYBOARD_FALLBACK.has(c.id) && !fs.existsSync(path.join(sceneDir, c.module, `${c.id}-scene.tsx`))).length;

const ambientBespoke = concepts.filter((c) => fs.existsSync(path.join(ambientDir, c.module, `${c.id}-loop.tsx`))).length;
const ambientFallback = concepts.filter((c) => STORYBOARD_FALLBACK.has(c.id) && !fs.existsSync(path.join(ambientDir, c.module, `${c.id}-loop.tsx`))).length;

/* count by SCHEMA (files carrying a `concept` field), exactly like the
   verifier's auto-discovery — data files beside them are not contracts */
const contractJsons: Array<{ concept?: string; clauses?: unknown[] }> = fs.existsSync(contractsDir)
  ? fs
      .readdirSync(contractsDir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => {
        try {
          return JSON.parse(fs.readFileSync(path.join(contractsDir, f), "utf8"));
        } catch {
          return {};
        }
      })
  : [];
const contractCount = contractJsons.filter((j) => j && typeof j === "object" && j.concept).length;

/* S099: one producer for the machine-verified claim — sum the clauses across
   concept contracts (files with a `concept` field only, per the verifier's
   own auto-discovery rule; data files beside them carry no clause count). */
const contractClauses = contractJsons
  .filter((j) => j && typeof j === "object" && j.concept && Array.isArray(j.clauses))
  .reduce((a, j) => a + (j.clauses as unknown[]).length, 0);

let goldenCount = 0;
if (fs.existsSync(goldensDir)) {
  goldenCount = fs.readdirSync(goldensDir, { recursive: true, withFileTypes: true })
    .filter((e: import("node:fs").Dirent) => e.isFile() && e.name.endsWith(".png")).length;
}

/* audit via LATEST pointer (ADR-0001) */
let audit: { states?: number; violations?: number; commit?: string; dir?: string; durationSec?: number } = {};
const latestPath = path.join(ROOT, "tests", "audit", "reports", "LATEST.json");
if (fs.existsSync(latestPath)) {
  const latest = readJson(latestPath);
  try {
    const report = readJson(path.join(ROOT, "tests", "audit", "reports", latest.dir, "report.json"));
    audit = { states: report.totalStates, violations: report.violationCount, commit: report.commit, dir: latest.dir, durationSec: report.durationSec };
  } catch { audit = { dir: latest.dir }; }
}

/* optional gate evidence (S015 writes docs/baseline/gates-<sha>.json; JS budget lands there) */
let jsBudgetKb: number | null = null;
const baselineDir = path.join(ROOT, "docs", "baseline");
if (fs.existsSync(baselineDir)) {
  for (const f of fs.readdirSync(baselineDir).sort().reverse()) {
    if (!/^gates-.+\.json$/.test(f)) continue;
    const gates = readJson(path.join(baselineDir, f));
    if (gates?.["measure-initial-js"]?.valueKb) { jsBudgetKb = gates["measure-initial-js"].valueKb; break; }
  }
}

const byModule: Record<string, number> = {};
for (const c of concepts) byModule[c.module] = (byModule[c.module] ?? 0) + 1;

/* ---------- emit ---------- */

const counts = {
  generatedAt: new Date().toISOString(),
  head: fs.existsSync(path.join(ROOT, ".git"))
    ? execSync("git rev-parse HEAD", { cwd: ROOT }).toString().trim().slice(0, 7)
    : "nogit",
  concepts: concepts.length,
  conceptsByModule: byModule,
  contentRecords: contentCount,
  quizQuestions: quizCount,
  quizBanks: quizConceptCount,
  guidedScenesBespoke: guidedBespoke,
  guidedScenesFallback: guidedFallback,
  ambientLoopsBespoke: ambientBespoke,
  ambientLoopsFallback: ambientFallback,
  contracts: contractCount,
  contractClauses,
  goldens: goldenCount,
  auditStates: audit.states ?? null,
  auditViolations: audit.violations ?? null,
  auditDir: audit.dir ?? null,
  auditCommit: audit.commit ?? null,
  initialJsKb: jsBudgetKb,
};

fs.writeFileSync(path.join(ROOT, "docs", "counts.json"), JSON.stringify(counts, null, 2) + "\n");
console.log(`counts.json → concepts=${counts.concepts} quiz=${counts.quizQuestions} contracts=${counts.contracts} clauses=${counts.contractClauses} guided=${guidedBespoke}+${guidedFallback}fb ambient=${ambientBespoke}+${ambientFallback}fb goldens=${counts.goldens} audit=${counts.auditStates ?? "n/a"}/${counts.auditViolations ?? "n/a"}`);
