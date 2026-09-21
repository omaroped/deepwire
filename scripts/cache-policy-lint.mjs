#!/usr/bin/env node
// S143 — the cache-policy lint: caches are documented, keyed, and REPORTED.
//
// A cache that nobody measures silently degrades ("mysterious" vs "visible"
// — the exact distinction S143 draws). This lint enforces the policy
// mechanically over .github/workflows/ci.yml:
//
//   P1 key-prefix      every actions/cache key starts with a governed
//                      prefix: bun- | pw- | nextbuild-
//   P2 cached-id       every cache step has an id (hit-rate needs it)
//   P3 pw-before-pw    a job that installs Playwright browsers restores
//                      the pw- cache (or documents why in the step name)
//   P4 hitrate-step    every job with ≥1 cache step logs its hit-rate to
//                      $GITHUB_STEP_SUMMARY (the "visible, not mysterious"
//                      law) — and only references step ids that exist
//                      EARLIER in the same job (no forward references)
//   P5 nextbuild-in-1  exactly ONE job restores the nextbuild- cache
//                      (the one that builds — caching a build you don't
//                      perform is dead weight)
//
// Exit: 0 clean · 1 violations · 2 broken input.

import { readFileSync } from "node:fs";

const FILE = ".github/workflows/ci.yml";
const PREFIXES = ["bun-", "pw-", "nextbuild-"];

function fail(msg) { console.error(msg); process.exit(2); }

const text = readFileSync(FILE, "utf8");
if (!text.includes("jobs:")) fail(`cache-policy-lint: ${FILE} does not look like a workflow`);

// --- split into job sections (root keys at 2-space indent) ---
const jobRe = /^  ([a-z-]+):\n/gm;
const jobs = [];
const matches = [...text.matchAll(jobRe)];
matches.forEach((m, i) => {
  const start = m.index;
  const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
  jobs.push({ name: m[1], body: text.slice(start, end) });
});

const violations = [];
for (const job of jobs) {
  const cacheSteps = [...job.body.matchAll(/- name: ([^\n]+)\n(?:\s+#.*\n)*\s+id: ([^\n]+)\n\s+uses: actions\/cache@\S+/g)];
  // slice the job into step spans: a step starts at "- name:" with
  // exactly 6 spaces of indentation (job-step level) and runs to the
  // next such line
  const blocks = [];
  const starts = [...job.body.matchAll(/^ {6}- name: .+$/gm)].map((m) => m.index);
  for (let i = 0; i < starts.length; i++) {
    const s = starts[i];
    const e = i + 1 < starts.length ? starts[i + 1] : job.body.length;
    const block = job.body.slice(s, e);
    if (!/uses: actions\/cache@/.test(block)) continue;
    const nameMatch = block.match(/- name: ([^\n]+)/);
    blocks.push({ name: nameMatch ? nameMatch[1].trim() : "?", block });
  }
  if (!blocks.length) continue;

  const stepIds = [...job.body.matchAll(/- name:[^\n]*\n\s+id: ([^\n(]+?)(?:\s*\([^)]*\))?\n/gm)].map((x) => x[1].trim());
  const hasHitrate = job.body.includes("Cache hit-rate (S143)");
  const hitrateEnvIds = hasHitrate
    ? [...job.body.matchAll(/steps\.([a-zA-Z0-9_-]+)\.outputs\.cache-hit/g)].map((x) => x[1])
    : [];
  const installsPw = /playwright install/.test(job.body);

  for (const b of blocks) {
    // P1
    const keyMatch = b.block.match(/key:\s*(\S+)/);
    const key = keyMatch ? keyMatch[1] : "";
    if (!PREFIXES.some((p) => key.startsWith(p)))
      violations.push([job.name, `P1 key-prefix`, `step "${b.name}" key "${key}" not governed (${PREFIXES.join(" | ")})`]);
    // P2
    const idMatch = b.block.match(/id:\s*(\S+)/);
    if (!idMatch) violations.push([job.name, `P2 cached-id`, `step "${b.name}" has no id — hit-rate cannot reference it`]);
  }
  // P3
  if (installsPw && !blocks.some((b) => b.block.match(/key:\s*pw-/)))
    violations.push([job.name, `P3 pw-before-pw`, `job installs Playwright browsers but restores no pw- cache`]);
  // P4
  if (!hasHitrate)
    violations.push([job.name, `P4 hitrate-step`, `job has ${blocks.length} cache step(s) but no "Cache hit-rate (S143)" step`]);
  else {
    // forward references are a GH-Actions runtime no-op — the value would
    // always be empty, i.e. a lie in the summary
    const hitIdx = job.body.indexOf("Cache hit-rate (S143)");
    for (const id of hitrateEnvIds) {
      const idIdx = job.body.search(new RegExp(`id: ${id}\\b`));
      if (idIdx === -1)
        violations.push([job.name, `P4 hitrate-step`, `hit-rate references steps.${id} which does not exist in this job`]);
      else if (idIdx > hitIdx)
        violations.push([job.name, `P4 hitrate-step`, `hit-rate forward-references steps.${id} (defined after the hit-rate step) — always empty at runtime`]);
    }
  }
}

// P5
const nbJobs = jobs.filter((j) => j.body.match(/key:\s*nextbuild-/));
if (nbJobs.length !== 1)
  violations.push(["(workflow)", `P5 nextbuild-in-1`, `${nbJobs.length} jobs restore the nextbuild- cache (${nbJobs.map((j) => j.name).join(", ") || "none"}) — exactly 1 (the build job) allowed`]);

for (const [job, rule, msg] of violations) console.error(`✗ ${job}  ${rule}  ${msg}`);
console.log(violations.length ? `cache-policy-lint: ${violations.length} violation(s)` : `cache-policy-lint: ${jobs.length} jobs, ${PREFIXES.length} governed prefixes, 0 violations`);
process.exit(violations.length ? 1 : 0);
