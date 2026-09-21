#!/usr/bin/env node
/* ============================================================
   S122 — the platform-wide quiz census: prove the validator
   covers the WHOLE corpus (62 concepts, 85 drones questions
   included) with no hidden 45-assumptions.

   The census is MANIFEST-DRIVEN and schema-driven — no concept
   list is hand-kept, no batch is special-cased:

     A. COVERAGE  — every manifest concept has a quiz bank via
        the single production lookup (quizFor, content/quizzes
        index). A bank missing = a learner hits an empty quiz.
     B. NO ORPHANS — every bank maps to a REAL manifest concept
        and every question's conceptId matches its bank.
     C. SHAPE — per the M30.1 discriminated union: 4–5 questions
        (2–3 mcq + exactly 1 ordering + exactly 1 matching);
        bilingual prompts/options/items/pairs; ids `${id}-qN`;
        correctIndex in range; ordering ≥ 3 items; matching ≥ 2
        pairs; explanations ≤ 240 chars per side.
     D. COUNT — the drones slice is asserted at exactly 85
        questions (17 × 5) and the corpus total is printed from
        the data, never from memory.

   Report: tests/quiz-census-report.json (committed evidence).
   Run: bun scripts/quiz-census.mjs   (gates:fast-wired)
   Exit 0 = census green · exit 1 = any hole.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

/* the production lookup — the SAME module the overlay lazily imports */
const { quizFor, ALL_QUIZ_BANKS } = await import(path.join(ROOT, "src/content/quizzes/index.ts"));
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/audit/concept-manifest.json"), "utf8"));
const concepts = manifest.concepts ?? manifest;
const ids = concepts.map((c) => (typeof c === "string" ? c : c.id)).sort();

const failures = [];
const fail = (rule, msg) => failures.push(`[${rule}] ${msg}`);
const isStr = (v) => typeof v === "string" && v.trim().length > 0;

/* ---------- A. coverage ---------- */
let banksFound = 0;
const bankIds = Object.keys(ALL_QUIZ_BANKS).sort();
for (const id of ids) {
  const bank = quizFor(id);
  if (!bank || !bank.length) fail("A", `${id}: no quiz bank — quizFor() returns nothing for a manifest concept`);
  else banksFound++;
}

/* ---------- B. orphans + conceptId identity ---------- */
for (const bid of bankIds) {
  if (!ids.includes(bid)) fail("B", `quiz bank "${bid}" maps to no manifest concept — orphan bank (stale id?)`);
}

/* ---------- C. shape ---------- */
let totalQuestions = 0;
const byModule = {};
for (const bid of bankIds) {
  const bank = ALL_QUIZ_BANKS[bid];
  const meta = concepts.find((c) => (typeof c === "string" ? c : c.id) === bid);
  const mod = meta?.module ?? "?";
  byModule[mod] = (byModule[mod] ?? 0) + bank.length;
  totalQuestions += bank.length;

  if (bank.length < 4 || bank.length > 5) fail("C", `${bid}: ${bank.length} questions (expected 4–5)`);
  const types = bank.map((q) => q.type);
  const mcq = types.filter((t) => t === "mcq").length;
  const ordering = types.filter((t) => t === "ordering").length;
  const matching = types.filter((t) => t === "matching").length;
  if (mcq < 2 || mcq > 3) fail("C", `${bid}: ${mcq} mcq (expected 2–3)`);
  if (ordering !== 1) fail("C", `${bid}: ${ordering} ordering (expected exactly 1)`);
  if (matching !== 1) fail("C", `${bid}: ${matching} matching (expected exactly 1)`);

  bank.forEach((q, i) => {
    const label = `${bid} q${i + 1}`;
    if (q.conceptId !== bid) fail("C", `${label}: conceptId "${q.conceptId}" ≠ bank id "${bid}"`);
    if (!q.id || !q.id.startsWith(`${bid}-q`)) fail("C", `${label}: id "${q.id}" does not follow \`${bid}-qN\``);
    for (const lang of ["ar", "en"]) {
      if (!isStr(q.prompt?.[lang])) fail("C", `${label}: missing ${lang} prompt`);
      if (!isStr(q.explanation?.[lang])) fail("C", `${label}: missing ${lang} explanation`);
      else if (q.explanation[lang].length > 240) fail("C", `${label}: ${lang} explanation ${q.explanation[lang].length} chars (> 240)`);
    }
    if (q.type === "mcq") {
      const opts = q.options;
      for (const lang of ["ar", "en"]) {
        if (!Array.isArray(opts?.[lang]) || opts[lang].length < 2 || !opts[lang].every(isStr))
          fail("C", `${label}: ${lang} options must be ≥2 non-empty strings`);
      }
      if (typeof q.correctIndex !== "number" || q.correctIndex < 0 || q.correctIndex >= (q.options?.en?.length ?? 0))
        fail("C", `${label}: correctIndex ${q.correctIndex} out of range`);
      if (q.options?.ar?.length !== q.options?.en?.length) fail("C", `${label}: AR/EN option count mismatch`);
    }
    if (q.type === "ordering") {
      for (const lang of ["ar", "en"]) {
        if (!Array.isArray(q.items?.[lang]) || q.items[lang].length < 3 || !q.items[lang].every(isStr))
          fail("C", `${label}: ${lang} ordering items must be ≥3 non-empty strings`);
      }
      if (q.items?.ar?.length !== q.items?.en?.length) fail("C", `${label}: AR/EN item count mismatch`);
    }
    if (q.type === "matching") {
      for (const lang of ["ar", "en"]) {
        const pairs = q.pairs?.[lang];
        if (!Array.isArray(pairs) || pairs.length < 2 || !pairs.every((p) => isStr(p?.term) && isStr(p?.def)))
          fail("C", `${label}: ${lang} matching pairs must be ≥2 term/def objects`);
      }
      if (q.pairs?.ar?.length !== q.pairs?.en?.length) fail("C", `${label}: AR/EN pair count mismatch`);
    }
  });
}

/* ---------- D. the drones slice + the corpus total ---------- */
const dronesBanks = bankIds.filter((b) => b.startsWith("dr-"));
const dronesQuestions = dronesBanks.reduce((n, b) => n + ALL_QUIZ_BANKS[b].length, 0);
if (dronesBanks.length !== 17) fail("D", `drones banks: ${dronesBanks.length} (expected 17)`);
if (dronesQuestions !== 85) fail("D", `drones questions: ${dronesQuestions} (expected 85)`);
if (ids.length !== 62) fail("D", `manifest concepts: ${ids.length} (expected 62)`);

/* ---------- report + verdict ---------- */
const report = {
  /* deterministic by law (D-011 precedent): no wall-clock field — same data
     in, same bytes out, so the freshness gate can hold this file to account */
  manifestConcepts: ids.length,
  banksFound,
  orphanBanks: bankIds.filter((b) => !ids.includes(b)).length,
  totalQuestions,
  drones: { banks: dronesBanks.length, questions: dronesQuestions, expected: 85 },
  byModule,
};
fs.writeFileSync(path.join(ROOT, "tests/quiz-census-report.json"), JSON.stringify(report, null, 2) + "\n");

if (failures.length) {
  console.error(`quiz-census: ${failures.length} violation(s)`);
  for (const f of failures.slice(0, 40)) console.error("  ✗ " + f);
  process.exit(1);
}
console.log(`quiz-census: GREEN — ${ids.length}/${ids.length} concepts carry banks · ${totalQuestions} questions total · drones ${dronesQuestions}/85 · no orphans · shape valid`);
console.log(`  by module: ${JSON.stringify(report.byModule)}`);
