// ============================================================
//   S175 — README headline via tokens.
//
//   The front page can never again claim a stale number: every
//   figure in README.md lives inside a COUNT span and THIS script
//   (deterministic, no clock) rewrites the span interiors from
//   docs/counts.json — the one producer. Wired into gates:fast
//   before `git diff --exit-code`: a hand-edited number or a
//   drifted headline fails the gate exactly like a stale manifest.
//
//   A removed span is a crime attempt: the script FAILS if a
//   known span is missing (hand-typed numbers sneak back through
//   deleted tokens) — new figures must be added as spans, not text.
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const README = path.join(ROOT, "README.md");
const COUNTS = path.join(ROOT, "docs", "counts.json");

const counts = JSON.parse(fs.readFileSync(COUNTS, "utf8")) as Record<string, unknown> & {
  conceptsByModule: Record<string, number>;
};

/* the figures the front page claims — every one from the producer.
 * goldensFmt is the thousands-separated rendering of goldens (the AR page shows 2,232). */
const modules = Object.keys(counts.conceptsByModule ?? {}).length;
const FIGURES: Record<string, number> = {
  concepts: Number(counts.concepts),
  modules,
  quizQuestions: Number(counts.quizQuestions),
  contracts: Number(counts.contracts),
  contractClauses: Number(counts.contractClauses),
  goldensFmt: Number(counts.goldens),
};

let text = fs.readFileSync(README, "utf8");

for (const [key, value] of Object.entries(FIGURES)) {
  if (!Number.isFinite(value) || value <= 0) {
    console.error(`✗ readme-tokens: producer has no usable value for "${key}" — run status:gen first`);
    process.exit(2);
  }
  const shown = key === "goldensFmt" ? value.toLocaleString("en-US") : String(value);
  /* P3 (ORDERS 14:30): GLOBAL replace — the table duplicates the headline
     spans (same figure twice on the page); the previous first-occurrence
     rewrite left the second copies hand-frozen at the retired 62-concept
     era (62/301 drifted while the producer said 45/218). Every span
     interior is producer-driven now. */
  const re = new RegExp(`(<!--COUNT:${key}-->)([\\s\\S]*?)(<!--/COUNT-->)`, "g");
  if (!re.test(text)) {
    console.error(`✗ readme-tokens: span <!--COUNT:${key}-->…<!--/COUNT--> missing from README.md — restore the token (hand-typed numbers are forbidden, F38/ADR-0002)`);
    process.exit(1);
  }
  text = text.replace(re, `$1${shown}$3`);
}

fs.writeFileSync(README, text);
console.log(`readme-tokens: ${Object.entries(FIGURES).map(([k, v]) => `${k}=${v}`).join(" ")} rendered from docs/counts.json`);
