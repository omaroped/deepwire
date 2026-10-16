#!/usr/bin/env bun
/* ============================================================
   DR-CONTENT-A validator — checks the 8 drones batch-A records
   + the drones-a quiz bank against the content laws:
   (a) validateContent/validateSteps zero errors (ar + en)
   (b) step ids/durations index-aligned AR↔EN
   (c) exactly 5 steps per language, durations 8–14s
   (d) quiz shape: 5 questions (3 mcq + 1 ordering + 1 matching),
       bilingual, ids `${conceptId}-qN`, correctIndex in range,
       options ≥2, explanations ≤240 chars per side
   (e) meta matches seeds (title/tagline/minutes/difficulty)
   ============================================================ */

import { validateContent, validateSteps } from "../src/content/types.ts";
import { CONCEPT_SEEDS } from "../src/content/seeds.ts";
import { drAnatomy } from "../src/content/drones/dr-anatomy.ts";
import { drTypes } from "../src/content/drones/dr-types.ts";
import { drQuadDynamics } from "../src/content/drones/dr-quad-dynamics.ts";
import { drFourForces } from "../src/content/drones/dr-four-forces.ts";
import { drSkyConditions } from "../src/content/drones/dr-sky-conditions.ts";
import { drBrushless } from "../src/content/drones/dr-brushless.ts";
import { drEscPwm } from "../src/content/drones/dr-esc-pwm.ts";
import { drPropulsionChoice } from "../src/content/drones/dr-propulsion-choice.ts";
import { DRONES_A_QUIZZES } from "../src/content/quizzes/drones-a.ts";

const RECORDS = {
  "dr-anatomy": drAnatomy,
  "dr-types": drTypes,
  "dr-quad-dynamics": drQuadDynamics,
  "dr-four-forces": drFourForces,
  "dr-sky-conditions": drSkyConditions,
  "dr-brushless": drBrushless,
  "dr-esc-pwm": drEscPwm,
  "dr-propulsion-choice": drPropulsionChoice,
};

const EXPECTED_PHASE_ORDER = {
  "dr-anatomy": [1, 1],
  "dr-types": [1, 2],
  "dr-quad-dynamics": [2, 3],
  "dr-four-forces": [2, 4],
  "dr-sky-conditions": [2, 5],
  "dr-brushless": [3, 6],
  "dr-esc-pwm": [3, 7],
  "dr-propulsion-choice": [3, 8],
};

const errors = [];
const passed = [];
const check = (cond, msg) => {
  if (cond) passed.push(msg);
  else errors.push(msg);
};

for (const [id, rec] of Object.entries(RECORDS)) {
  const seed = CONCEPT_SEEDS[id];

  /* (e) meta vs seeds + phase/order per task spec */
  check(rec.meta.id === id, `${id}: meta.id matches key`);
  check(rec.meta.module === "drones", `${id}: meta.module is "drones"`);
  check(seed != null, `${id}: seed exists in seeds.ts`);
  if (seed) {
    check(rec.meta.minutes === seed.minutes, `${id}: minutes ${rec.meta.minutes} matches seed`);
    check(rec.meta.difficulty === seed.difficulty, `${id}: difficulty ${rec.meta.difficulty} matches seed`);
    check(rec.ar.title === seed.title, `${id}: AR title verbatim from seeds`);
    check(rec.ar.tagline === seed.tagline, `${id}: AR tagline verbatim from seeds`);
    check(rec.en.title === seed.titleEn, `${id}: EN title matches seed titleEn`);
    check(rec.en.tagline === seed.taglineEn, `${id}: EN tagline matches seed taglineEn`);
  }
  const [phase, order] = EXPECTED_PHASE_ORDER[id];
  check(rec.meta.phase === phase, `${id}: phase ${rec.meta.phase} as specified`);
  check(rec.meta.order === order, `${id}: order ${rec.meta.order} as specified`);

  /* (a) project validators */
  const arErrs = [...validateContent(rec.ar, `${id}:ar`), ...validateSteps(rec.steps.ar, `${id}:ar:steps`)];
  const enErrs = [...validateContent(rec.en, `${id}:en`), ...validateSteps(rec.steps.en, `${id}:en:steps`)];
  check(arErrs.length === 0, `${id}: validateContent/validateSteps clean for AR`);
  check(enErrs.length === 0, `${id}: validateContent/validateSteps clean for EN`);
  arErrs.forEach((e) => errors.push(e));
  enErrs.forEach((e) => errors.push(e));

  /* (c) exactly 5 steps, 8–14s each */
  check(rec.steps.ar.length === 5, `${id}: 5 AR steps`);
  check(rec.steps.en.length === 5, `${id}: 5 EN steps`);
  const dursOk =
    rec.steps.ar.every((s) => s.duration >= 8 && s.duration <= 14) &&
    rec.steps.en.every((s) => s.duration >= 8 && s.duration <= 14);
  check(dursOk, `${id}: all step durations within 8–14s`);

  /* (b) index alignment */
  const alignOk = rec.steps.ar.every((s, i) => {
    const e = rec.steps.en[i];
    return e && s.id === e.id && s.duration === e.duration;
  });
  check(alignOk, `${id}: step ids + durations index-aligned AR↔EN`);

  /* keyTerms: 6 items, Latin term + gloss + definition */
  check(rec.ar.keyTerms.length === 6, `${id}: 6 keyTerms (AR)`);
  check(rec.en.keyTerms.length === 6, `${id}: 6 keyTerms (EN)`);
  check(
    rec.ar.keyTerms.every((k) => k.term.trim() && k.ar.trim() && k.definition.trim()),
    `${id}: keyTerms complete (AR)`,
  );

  /* loop lines present */
  check(Boolean(rec.loop?.ar?.trim()) && Boolean(rec.loop?.en?.trim()), `${id}: bilingual loop line present`);
}

/* (d) quiz bank */
const quizKeys = Object.keys(DRONES_A_QUIZZES);
check(quizKeys.length === 8, `quiz bank: exactly 8 concept keys (got ${quizKeys.length})`);
for (const key of quizKeys) {
  check(RECORDS[key] != null, `quiz bank: key ${key} matches a record id`);
  const bank = DRONES_A_QUIZZES[key];
  check(bank.length === 5, `${key}: 5 questions (got ${bank.length})`);
  const counts = { mcq: 0, ordering: 0, matching: 0 };
  bank.forEach((q, i) => {
    const n = i + 1;
    check(q.id === `${key}-q${n}`, `${key}: question ${n} id is ${key}-q${n} (got ${q.id})`);
    check(q.conceptId === key, `${key}: question ${n} conceptId matches key`);
    counts[q.type] += 1;
    check(Boolean(q.prompt?.ar?.trim()) && Boolean(q.prompt?.en?.trim()), `${key}-q${n}: bilingual prompt`);
    const expAr = q.explanation?.ar?.length ?? 0;
    const expEn = q.explanation?.en?.length ?? 0;
    check(expAr <= 240, `${key}-q${n}: AR explanation ≤240 chars (${expAr})`);
    check(expEn <= 240, `${key}-q${n}: EN explanation ≤240 chars (${expEn})`);
    if (q.type === "mcq") {
      const optAr = q.options?.ar ?? [];
      const optEn = q.options?.en ?? [];
      check(optAr.length >= 2, `${key}-q${n}: ≥2 options`);
      check(optAr.length === optEn.length, `${key}-q${n}: AR/EN options same length`);
      check(
        Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < optAr.length,
        `${key}-q${n}: correctIndex ${q.correctIndex} within range`,
      );
      check(optAr.every((o) => o.trim()) && optEn.every((o) => o.trim()), `${key}-q${n}: no empty options`);
    } else if (q.type === "ordering") {
      const itAr = q.items?.ar ?? [];
      const itEn = q.items?.en ?? [];
      check(itAr.length >= 2, `${key}-q${n}: ≥2 ordering items`);
      check(itAr.length === itEn.length, `${key}-q${n}: AR/EN items same length`);
      check(itAr.every((o) => o.trim()) && itEn.every((o) => o.trim()), `${key}-q${n}: no empty ordering items`);
    } else if (q.type === "matching") {
      const pAr = q.pairs?.ar ?? [];
      const pEn = q.pairs?.en ?? [];
      check(pAr.length >= 2, `${key}-q${n}: ≥2 matching pairs`);
      check(pAr.length === pEn.length, `${key}-q${n}: AR/EN pairs same length`);
      check(
        pAr.every((p) => p.term?.trim() && p.def?.trim()) && pEn.every((p) => p.term?.trim() && p.def?.trim()),
        `${key}-q${n}: matching pairs complete`,
      );
    } else {
      errors.push(`${key}-q${n}: unknown question type ${q.type}`);
    }
  });
  check(counts.mcq === 3, `${key}: 3 mcq (got ${counts.mcq})`);
  check(counts.ordering === 1, `${key}: 1 ordering (got ${counts.ordering})`);
  check(counts.matching === 1, `${key}: 1 matching (got ${counts.matching})`);
}

/* report */
if (errors.length > 0) {
  console.error(`FAILED — ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log(`records: 8/8 validated (content + steps + alignment + seeds meta)`);
console.log(`quiz: ${quizKeys.length} banks × 5 questions (3 mcq + 1 ordering + 1 matching), bilingual, ids/answers/explanations verified`);
console.log("ALL CHECKS PASSED");
