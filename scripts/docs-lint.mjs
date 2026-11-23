#!/usr/bin/env node
/**
 * docs-lint.mjs — fails on stale hand-typed counts (master plan S027, ADR-0002).
 *
 * A linter whose escape hatches are invisible becomes a linter everyone
 * route-arounds. So: the pattern registry and the allowlist are explicit,
 * and every error teaches the fix.
 *
 * Wire-in: `gates:fast` (S057). Exit 0 = clean, 1 = stale count found.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url"; /* L17: fileURLToPath, not .pathname — %20-safe */

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

/* ---------- the producer ---------- */
let counts = {};
const countsPath = path.join(ROOT, "docs", "counts.json");
if (fs.existsSync(countsPath)) counts = JSON.parse(fs.readFileSync(countsPath, "utf8"));
else {
  console.error("docs-lint: docs/counts.json missing — run `bun scripts/collect-counts.ts` first.");
  process.exit(1);
}

/* ---------- COUNT_PATTERNS registry ----------
 * Each pattern names the figure it must match. A match is stale unless the
 * number it prints equals the producer's value for that figure.
 */
const COUNT_PATTERNS = [
  { re: /\b(\d+)\s+animated\s+concepts\b/, figure: "concepts", label: "animated concepts" },
  { re: /\b(\d+)\s+concepts\b/, figure: "concepts", label: "concepts" },
  { re: /\b(\d+)\s+quiz\s+questions?\b/i, figure: "quizQuestions", label: "quiz questions" },
  { re: /\b(\d+)-state\s+(visual\s+)?audit\b/, figure: "auditStates", label: "-state audit" },
  { re: /\b(\d+)\/45\b/, figure: null, label: "/45 coverage", staleOnly: 45 },
];

/* ---------- allowlist (logged, justified) ----------
 * Rows: { pattern: substring, reason } — checked against `file:line` content.
 */
const ALLOWLIST = [
  { file: /^AGENTS\.md$/, reason: "thin index — NUMBER POLICY note covers all rows" },
  { file: /^LEDGER\.md$/, reason: "historical milestone ledger — NUMBER POLICY note at top covers all rows" },
  { file: /^docs\/drones-concepts\.md$/, reason: "17 = the drones-module count (manifest slice), generated+asserted by scripts/gen-drones-doc.ts which throws unless exactly 17; not the catalog total" },
  { file: /^docs\/postmortems\//, reason: "historical narrative — dates and past states are the point" },
  { file: /^src\/content\/ledger-snapshot\.ts$/, reason: "generated file (law: never hand-edit)" },
  { file: /^docs\/baseline\//, reason: "evidence snapshots — must record the past, stale on purpose" },
  { file: /^docs\/(COVERAGE\.md|STATUS\.generated\.md|counts\.json|drills\.md)$/, reason: "generated or drill log" },
  { file: /^docs\/archive\//, reason: "archived drills/postmortems — same class as docs/baseline: the past is the point (drill numbers quote the catalog of their date)" },
  { file: /^docs\/quality\/INSPECTIONS\.md$/, reason: "append-only inspection verdict log — verdicts quote the catalog of their date" },
  { file: /^docs\/quality\/AUDIT\.md$/, reason: "dated audit-run record — figures quote the 62-concept catalog of their run date (2026-09); live figures live in docs/counts.json" },
  { file: /^docs\/ci\/nightly\//, reason: "dated nightly-run records — same class as docs/qa: each run quotes the catalog of its date" },
  { file: /^docs\/quality\/EXECUTION-PLAN\.md$/, reason: "done-when columns are historical milestone evidence; live figures live in Q-PROGRESS/STATUS.generated.md" },
  { file: /^docs\/qa\//, reason: "QA run records — slice sizes quote what THAT pass captured, not the catalog total" },
  { file: /^docs\/AGENT-RULES\.md$/, reason: "the matched line is a curriculum-design guideline range ('5-20 concepts per phase'), not a catalog count" },
  { file: /^docs\/plan\//, reason: "plan/progress/discovered ledgers quote historical states" },
  { file: /^docs\/adr\//, reason: "ADRs are immutable records of context at decision time" },
  { file: /^docs\/animation-playbook\.md$/, reason: "S287 working copy of the plan's Appendix A — statuses and historical counts are the point; the plan file remains the source" },
  { file: /^docs\/archive\//, reason: "retired archives (drills, postmortems) — past states recorded with their own-era denominators are the point" },
  { file: /^docs\/quality\/AUDIT\.md$/, reason: "dated independent audit of commit 118cd13 — 'N concepts' in findings counts AFFECTED concepts, not the catalog total" },
  { file: /^docs\/quality\/EXECUTION-PLAN\.md$/, reason: "plan-time acceptance criteria written at audit date (catalog then 3 concepts) — superseded by Q-PROGRESS, numbers are historical targets" },
  { file: /^docs\/quality\/INSPECTIONS\.md$/, reason: "inspection log — each row records a verdict against the commit of that day" },
  { file: /^docs\/AGENT-RULES\.md$/, reason: "'5–20 concepts per phase' is the prescriptive outline range for future courses, not a catalog-total claim" },
  { file: /^(worklog\.md|download\/|upload\/|tests\/|contracts\/)/, reason: "ledger/data/transfer artifacts" },
  { file: /^docs\/evidence\/worklog-archive-/, reason: "rotated worklog archive — byte-preserved per Q9.5; historical counts are the point (live numbers live in the fresh worklog + STATUS.generated.md)" },
  { file: /^docs\/director\/(REPORTS|ORDERS)\.md$/, reason: "append-only Director order/report logs — each entry's 'N concepts' is the scope of that dated census/claim (affected or measured slice, e.g. '30 concepts (robotics + python)'), not the catalog total; entries are history and are not rewritten" },
  { file: /^docs\/team\/claims\/[^/]+\.md$/, reason: "per-claim worker records — 'N concepts' is the slice that claim covered (rows/concepts it touched), written at claim time; claims are history" },
  { file: /^docs\/evidence\/D\/(LABELX|FL65)\//, reason: "dated evidence READMEs/RED-ROWS for one measurement run — 'N concepts' is that run's scope (e.g. 30 = robotics+python, 14 = RED-class subset), byte-preserved evidence" },
  { file: /^\.github\/workflows\/ci\.yml$/, line: null, reason: "(unused — ci.yml fixed in S025)" },
];

/* code fences: numbers inside ``` blocks are examples, not claims */
function stripCodeFences(text) {
  return text.replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, " "));
}

function allowed(rel, lineNo) {
  for (const a of ALLOWLIST) {
    if (a.file.test(rel)) return a;
  }
  return null;
}

/* ---------- scan ---------- */

/* fixture-testable: an argv root narrows the scan (tests/docs-lint-fixture.test.mjs) */
const FIXTURE_ROOT = process.argv[2];
const SCAN_DIRS = FIXTURE_ROOT ? [FIXTURE_ROOT] : ["docs", "src", ".github"];
const SCAN_FILES = FIXTURE_ROOT ? [] : ["README.md", "AGENTS.md"];
const SKIP_DIR = /node_modules|\.next|goldens|reports|tool-results|upload|download|public\/ledger/;

const offenders = [];
const scanned = new Set();

function scanFile(abs, rel) {
  if (scanned.has(abs)) return;
  scanned.add(abs);
  const text = fs.readFileSync(abs, "utf8");
  const clean = stripCodeFences(text);
  const lines = clean.split("\n");
  lines.forEach((line, i) => {
    /* module-scoped qualifiers: the line counts a subset, not the catalog */
    const SCOPED = /\b(in this module|per module|module grid|this module has)\b/i;
    if (SCOPED.test(line)) return;
    for (const p of COUNT_PATTERNS) {
      const m = line.match(p.re);
      if (!m) continue;
      const value = p.staleOnly ?? (p.figure ? counts[p.figure] : undefined);
      if (p.staleOnly !== undefined) {
        // "/45 coverage" style: stale whenever denominator is the retired 45
        offenders.push({ rel, line: i + 1, text: line.trim().slice(0, 100), label: p.label, msg: `retired denominator 45 — use docs/STATUS.generated.md` });
      } else if (value === undefined || value === null) {
        continue; // producer has no evidence for the figure yet: not falsifiable, skip
      } else if (Number(m[1]) !== Number(value)) {
        offenders.push({ rel, line: i + 1, text: line.trim().slice(0, 100), label: p.label, msg: `says ${m[1]}, producer says ${value}` });
      }
    }
  });
}

function walk(dir, relBase = "") {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name);
    const rel = path.join(relBase, e.name);
    if (e.isDirectory()) {
      if (!FIXTURE_ROOT && SKIP_DIR.test(abs)) continue; // fixture mode scans only its root
      walk(abs, rel);
    } else if (/\.(md|mdx|ts|tsx|mjs|yml|yaml)$/.test(e.name)) {
      scanFile(abs, rel);
    }
  }
}

for (const d of SCAN_DIRS) walk(path.resolve(ROOT, d), d === FIXTURE_ROOT ? "" : d);
for (const f of SCAN_FILES) {
  const abs = path.join(ROOT, f);
  if (fs.existsSync(abs)) scanFile(abs, f);
}

/* ---------- S172: guide–tool convergence ----------
 * Every --flag documented in docs/adding-a-module.md §1 (the scaffolder
 * section) must exist in the tool's --help block (HELP-BEGIN…HELP-END in
 * scripts/new-concept.ts). Guides and tools that drift are two lies
 * instead of one truth — this makes the drift a gate failure. Runs in
 * full-scan mode only (the fixture test narrows the root). */
if (!FIXTURE_ROOT) {
  const GUIDE = path.join(ROOT, "docs", "adding-a-module.md");
  const TOOL = path.join(ROOT, "scripts", "new-concept.ts");
  if (fs.existsSync(GUIDE) && fs.existsSync(TOOL)) {
    const guide = stripCodeFences(fs.readFileSync(GUIDE, "utf8"));
    const tool = fs.readFileSync(TOOL, "utf8");
    const hm = tool.match(/\/\* HELP-BEGIN \*\/([\s\S]*?)\/\* HELP-END \*\//);
    if (!hm) {
      offenders.push({ rel: "scripts/new-concept.ts", line: 0, text: "HELP block missing", label: "guide–tool convergence", msg: "HELP-BEGIN/HELP-END markers gone — docs-lint cannot verify the guide against the tool" });
    } else {
      const help = hm[1];
      const sec = guide.match(/## 1\. Add a concept[\s\S]*?(?=## 2\.)/);
      const scope = sec ? sec[0] : guide;
      const docFlags = new Set([...scope.matchAll(/--([a-z][\w-]*)/g)].map((m) => m[1]).filter((f) => f !== "help" && f !== "h"));
      for (const f of docFlags) {
        if (!help.includes(`--${f}`)) {
          offenders.push({ rel: "docs/adding-a-module.md", line: 0, text: `--${f}`, label: "guide–tool convergence", msg: `flag documented in adding-a-module.md but absent from new-concept.ts --help — update the guide or the tool, never one` });
        }
      }
    }
  }
}

/* allowlist filter */
const final = offenders.filter((o) => !allowed(o.rel, o.line));

/* ---------- report ---------- */

if (final.length === 0) {
  console.log(`docs-lint: clean (${scanned.size} files scanned, ${Object.keys(counts).length} figures from producer)`);
  process.exit(0);
}

console.error(`docs-lint: ${final.length} stale count(s) found — hand-typed numbers are forbidden (F38, ADR-0002):`);
for (const o of final) {
  console.error(`\n  ✗ Found stale ${o.label} at ${o.rel}:${o.line} (${o.msg})`);
  console.error(`    "${o.text}"`);
  console.error(`    → fix: run \`bun scripts/collect-counts.ts && bun scripts/gen-status.ts\`,`);
  console.error(`      reference docs/STATUS.generated.md instead of typing the number,`);
  console.error(`      or add a justified row to ALLOWLIST in scripts/docs-lint.mjs (visible escape hatch).`);
}
process.exit(1);
