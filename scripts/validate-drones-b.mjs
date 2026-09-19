/* ============================================================
   DR-CONTENT-B — structural validator for drones batch B
   Runs the project's own validateContent/validateSteps on all
   9 records (ar + en) + law checks + quiz-bank shape checks.
   Usage: bun scripts/validate-drones-b.mjs
   ============================================================ */

import { validateContent, validateSteps } from "../src/content/types.ts";
import { CONCEPT_SEEDS } from "../src/content/seeds.ts";
import { drBattery } from "../src/content/drones/dr-battery.ts";
import { drFlightTime } from "../src/content/drones/dr-flight-time.ts";
import { drPowerGrid } from "../src/content/drones/dr-power-grid.ts";
import { drFlightController } from "../src/content/drones/dr-flight-controller.ts";
import { drRcChain } from "../src/content/drones/dr-rc-chain.ts";
import { drControlModes } from "../src/content/drones/dr-control-modes.ts";
import { drRadioLink } from "../src/content/drones/dr-radio-link.ts";
import { drGcs } from "../src/content/drones/dr-gcs.ts";
import { drBuildToFly } from "../src/content/drones/dr-build-to-fly.ts";
import { DRONES_B_QUIZZES } from "../src/content/quizzes/drones-b.ts";

const RECORDS = [
  drBattery,
  drFlightTime,
  drPowerGrid,
  drFlightController,
  drRcChain,
  drControlModes,
  drRadioLink,
  drGcs,
  drBuildToFly,
];

/* phase/order per the DR-CONTENT-B task spec */
const SPEC = {
  "dr-battery": { phase: 4, order: 9 },
  "dr-flight-time": { phase: 4, order: 10 },
  "dr-power-grid": { phase: 4, order: 11 },
  "dr-flight-controller": { phase: 5, order: 12 },
  "dr-rc-chain": { phase: 5, order: 13 },
  "dr-control-modes": { phase: 5, order: 14 },
  "dr-radio-link": { phase: 6, order: 15 },
  "dr-gcs": { phase: 6, order: 16 },
  "dr-build-to-fly": { phase: 6, order: 17 },
};

const CONCEPT_IDS = Object.keys(SPEC);

const errors = [];
const push = (msg) => errors.push(msg);

/* ---------- 1. project validators on every language pack ---------- */
for (const rec of RECORDS) {
  const id = rec.meta.id;
  for (const [lang, content] of [["ar", rec.ar], ["en", rec.en]]) {
    errors.push(...validateContent(content, `${id}[${lang}]`));
    errors.push(...validateSteps(rec.steps[lang], `${id}.steps[${lang}]`));
  }
}

/* ---------- 2. steps: exactly 5, index-aligned ids + durations 8–14 ---------- */
for (const rec of RECORDS) {
  const id = rec.meta.id;
  const { ar, en } = rec.steps;
  if (ar.length !== 5) push(`${id}: steps.ar must have exactly 5 steps (got ${ar.length})`);
  if (en.length !== 5) push(`${id}: steps.en must have exactly 5 steps (got ${en.length})`);
  for (let i = 0; i < Math.max(ar.length, en.length); i++) {
    const a = ar[i];
    const e = en[i];
    if (a && e && a.id !== e.id) push(`${id}: step[${i}] id misaligned ar="${a.id}" en="${e.id}"`);
    if (a && e && a.duration !== e.duration)
      push(`${id}: step[${i}] duration misaligned ar=${a.duration} en=${e.duration}`);
    for (const s of [a, e]) {
      if (s && !(s.duration >= 8 && s.duration <= 14))
        push(`${id}: step[${i}] duration ${s.duration}s outside 8–14s`);
    }
  }
}

/* ---------- 3. meta fidelity vs seeds + task spec ---------- */
for (const rec of RECORDS) {
  const id = rec.meta.id;
  const seed = CONCEPT_SEEDS[id];
  if (!seed) {
    push(`${id}: no seed found`);
    continue;
  }
  if (rec.meta.module !== "drones") push(`${id}: module must be "drones"`);
  if (rec.meta.minutes !== seed.minutes)
    push(`${id}: minutes ${rec.meta.minutes} != seed ${seed.minutes}`);
  if (rec.meta.difficulty !== seed.difficulty)
    push(`${id}: difficulty ${rec.meta.difficulty} != seed ${seed.difficulty}`);
  if (rec.ar.title !== seed.title) push(`${id}: ar.title not verbatim from seed`);
  if (rec.ar.tagline !== seed.tagline) push(`${id}: ar.tagline not verbatim from seed`);
  if (rec.en.title !== seed.titleEn) push(`${id}: en.title not verbatim from seed`);
  if (rec.en.tagline !== seed.taglineEn) push(`${id}: en.tagline not verbatim from seed`);
  const spec = SPEC[id];
  if (rec.meta.phase !== spec.phase) push(`${id}: phase ${rec.meta.phase} != spec ${spec.phase}`);
  if (rec.meta.order !== spec.order) push(`${id}: order ${rec.meta.order} != spec ${spec.order}`);
  if (rec.ar.keyTerms.length !== 6) push(`${id}: ar.keyTerms must be 6 (got ${rec.ar.keyTerms.length})`);
  if (rec.en.keyTerms.length !== 6) push(`${id}: en.keyTerms must be 6 (got ${rec.en.keyTerms.length})`);
  for (const [lang, content] of [["ar", rec.ar], ["en", rec.en]]) {
    content.keyTerms.forEach((t, i) => {
      if (!t.term || !/^[A-Za-z0-9 .\-\/+&]+$/.test(t.term))
        push(`${id}.keyTerms[${lang}][${i}]: term "${t.term}" not Latin`);
      if (!t.ar?.trim() || !t.definition?.trim())
        push(`${id}.keyTerms[${lang}][${i}]: gloss/definition missing`);
    });
  }
  if (!rec.loop?.ar?.trim() || !rec.loop?.en?.trim()) push(`${id}: loop description missing`);
}

/* ---------- 4. no Arabic-Indic digits anywhere in record strings ---------- */
const ARABIC_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/;
const walk = (v, path) => {
  if (typeof v === "string") {
    if (ARABIC_DIGITS.test(v)) push(`${path}: Arabic-Indic digit found: "${v.slice(0, 60)}..."`);
  } else if (Array.isArray(v)) {
    v.forEach((x, i) => walk(x, `${path}[${i}]`));
  } else if (v && typeof v === "object") {
    for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
  }
};
RECORDS.forEach((rec) => walk(rec, rec.meta.id));

/* ---------- 5. quiz bank shape ---------- */
if (Object.keys(DRONES_B_QUIZZES).length !== CONCEPT_IDS.length)
  push(`quiz bank must be keyed by exactly ${CONCEPT_IDS.length} concepts`);

for (const cid of CONCEPT_IDS) {
  const bank = DRONES_B_QUIZZES[cid];
  if (!bank) {
    push(`quiz bank missing concept ${cid}`);
    continue;
  }
  if (bank.length !== 5) push(`${cid}: quiz bank must have 5 questions (got ${bank.length})`);
  const types = bank.map((q) => q.type).sort();
  const expected = ["matching", "mcq", "mcq", "mcq", "ordering"].sort().join(",");
  if (types.join(",") !== expected)
    push(`${cid}: quiz mix must be 3 mcq + 1 ordering + 1 matching (got ${types.join(",")})`);
  bank.forEach((q, i) => {
    const expectedId = `${cid}-q${i + 1}`;
    if (q.id !== expectedId) push(`${cid}: question[${i}] id must be ${expectedId} (got ${q.id})`);
    if (q.conceptId !== cid) push(`${cid}: question[${i}] conceptId mismatch (${q.conceptId})`);
    for (const lang of ["ar", "en"]) {
      if (!q.prompt?.[lang]?.trim()) push(`${q.id}: prompt.${lang} missing`);
      const exp = q.explanation?.[lang] ?? "";
      if (!exp.trim()) push(`${q.id}: explanation.${lang} missing`);
      if (exp.length > 240) push(`${q.id}: explanation.${lang} ${exp.length} chars > 240`);
    }
    if (q.type === "mcq") {
      for (const lang of ["ar", "en"]) {
        const opts = q.options?.[lang] ?? [];
        if (opts.length < 2) push(`${q.id}: options.${lang} must have ≥2 options`);
        if (opts.some((o) => !o?.trim())) push(`${q.id}: options.${lang} has an empty option`);
        if (q.correctIndex < 0 || q.correctIndex >= opts.length)
          push(`${q.id}: correctIndex ${q.correctIndex} out of range for ${opts.length} options`);
      }
      const arLen = q.options?.ar?.length ?? 0;
      const enLen = q.options?.en?.length ?? 0;
      if (arLen !== enLen) push(`${q.id}: options count mismatch ar=${arLen} en=${enLen}`);
    }
    if (q.type === "ordering") {
      for (const lang of ["ar", "en"]) {
        const items = q.items?.[lang] ?? [];
        if (items.length < 3) push(`${q.id}: items.${lang} must have ≥3 items`);
        if (items.some((it) => !it?.trim())) push(`${q.id}: items.${lang} has an empty item`);
      }
      if ((q.items?.ar?.length ?? 0) !== (q.items?.en?.length ?? 0))
        push(`${q.id}: items count mismatch ar/en`);
    }
    if (q.type === "matching") {
      for (const lang of ["ar", "en"]) {
        const pairs = q.pairs?.[lang] ?? [];
        if (pairs.length < 3) push(`${q.id}: pairs.${lang} must have ≥3 pairs`);
        pairs.forEach((p, j) => {
          if (!p.term?.trim() || !p.def?.trim())
            push(`${q.id}: pairs.${lang}[${j}] term/def missing`);
        });
      }
      if ((q.pairs?.ar?.length ?? 0) !== (q.pairs?.en?.length ?? 0))
        push(`${q.id}: pairs count mismatch ar/en`);
    }
  });
}

/* no stray quiz concepts outside our batch */
for (const key of Object.keys(DRONES_B_QUIZZES)) {
  if (!CONCEPT_IDS.includes(key)) push(`quiz bank has stray concept key ${key}`);
}

/* ---------- verdict ---------- */
if (errors.length > 0) {
  console.error(`FAILED — ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `Validated ${RECORDS.length} records (${RECORDS.length * 2} language packs) + ${
    Object.values(DRONES_B_QUIZZES).flat().length
  } quiz questions across ${CONCEPT_IDS.length} banks.`
);
console.log("ALL CHECKS PASSED");
