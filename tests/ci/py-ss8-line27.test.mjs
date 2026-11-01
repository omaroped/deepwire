/*
 * LAW — FINISH-LINE §3 line 27 (PYTHON course, w5b lane, ORDERS 20:50 +
 * Director chat 20:45): «Every step of all 45 concepts has the §8 text
 * (what you see, why, the number to watch, a common mistake), Arabic
 * first, with no English mixed into the Arabic pages (D17).»
 *
 *   Run: bun tests/ci/py-ss8-line27.test.mjs
 *
 * Companion to tests/ci/teaching-text.test.mjs (which keeps the ≥2-steps
 * خطأ شائع floor and the ALLOW vocabulary): this law hardens the PYTHON
 * course to the line-27 per-step standard and reports the missing §8
 * fields per py concept×step. It reads the GENERATED records
 * (src/generated/content/<cid>.ts — the runtime truth the player
 * renders), never regex-scrapes the yaml, and enumerates EVERY record
 * with meta.module === "python" (15 today; a new python concept joins
 * automatically).
 *
 * Per step, AR first + EN mirror:
 *   R1 why            — الفكرة: / The idea:            every step
 *   R2 what you see   — على المسرح / on stage (EN ci)  every step
 *   R3 number to watch— مثال بالأرقام: / Worked example:
 *                       whose span anchors >= 1 digit  every step
 *   R4 common mistake — خطأ شائع: / Common mistake:    EVERY step
 *                       (line 27 literal; DIRECTOR §8's >= 2 is the floor)
 *   R5 quick check    — سؤال سريع: + الجواب / Quick check + Answer
 *                                                        last step
 *   R6 AR step title <= 6 words (DIRECTOR §8 item 1)
 *   R7 AR and EN step counts equal
 *
 * Fail-closed: an unresolvable import, a missing record or a record
 * without steps is a row, not a skip. BORN RED 2026-11-01 at dev tip
 * 9a83889b: 14 rows across 4 of 15 concepts (py-conditions, py-libraries,
 * py-types, py-variables) — evidence docs/evidence/D/FL27/law-red.txt.
 * Unwired at birth (d18-landscape precedent); wired append-only at the
 * END of test:ci only when 15/15 green.
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const GEN = join(HERE, "..", "..", "src", "generated", "content");

async function record(cid) {
  const m = await import(join(GEN, `${cid}.ts`));
  const v = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  if (!v) throw new Error(`no generated record for ${cid}`);
  return v;
}

/* enumerate the python course from the generated registry (fail-closed) */
const cids = readdirSync(GEN)
  .filter((f) => f.startsWith("py-") && f.endsWith(".ts"))
  .map((f) => f.replace(/\.ts$/, ""))
  .sort();
if (cids.length === 0) {
  console.error("py-ss8-line27: no python records found under src/generated/content — FAIL-CLOSED");
  process.exit(1);
}

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const hasDigit = (s) => /[0-9]/.test(s) || AR_DIGITS.split("").some((d) => s.includes(d));

let checked = 0;
const rows = [];

for (const cid of cids) {
  let c;
  try {
    c = await record(cid);
  } catch (e) {
    console.error(`${cid}: record unresolvable — ${e.message}`);
    rows.push(`${cid}: record unresolvable`);
    continue;
  }
  if (c.meta?.module !== "python") continue; // auto-scoped to the python course

  const ar = c.steps?.ar ?? [];
  const en = c.steps?.en ?? [];
  if (ar.length === 0) {
    console.error(`${cid}: no AR steps — FAIL-CLOSED row`);
    rows.push(`${cid}: no AR steps`);
    continue;
  }
  strictEq(`${cid}: AR and EN step counts match (R7)`, ar.length, en.length);

  const n = ar.length;
  const missAr = [];
  const missEn = [];
  let misAr = 0;
  let misEn = 0;

  for (let i = 0; i < n; i++) {
    const a = ar[i]?.narration ?? "";
    const e = en[i]?.narration ?? "";
    const rA = [];
    const rE = [];
    if (!a.includes("الفكرة:")) rA.push("idea");
    if (!a.includes("على المسرح")) rA.push("stage");
    if (!a.includes("مثال بالأرقام:")) rA.push("ex");
    else if (!hasDigit(a.slice(a.indexOf("مثال بالأرقام:") + 14, a.indexOf("خطأ شائع:") === -1 ? a.length : a.indexOf("خطأ شائع:")))) rA.push("ex-no-digit");
    if (a.includes("خطأ شائع:")) misAr += 1; else rA.push("mis");
    if (!e.includes("The idea:")) rE.push("idea");
    if (!/on stage/i.test(e)) rE.push("stage");
    if (!e.includes("Worked example:")) rE.push("ex");
    else if (!hasDigit(e.slice(e.indexOf("Worked example:") + 15, e.indexOf("Common mistake:") === -1 ? e.length : e.indexOf("Common mistake:")))) rE.push("ex-no-digit");
    if (e.includes("Common mistake:")) misEn += 1; else rE.push("mis");
    if (i === n - 1) {
      if (!a.includes("سؤال سريع:") || !a.includes("الجواب")) rA.push("quiz");
      if (!/Quick check/.test(e) || !/Answer/.test(e)) rE.push("quiz");
    }
    const tw = (ar[i]?.title ?? "").trim().split(/\s+/).filter(Boolean).length;
    if (tw > 6) missAr.push(`s${i + 1}:title(${tw}w)`);
    if (rA.length) missAr.push(`s${i + 1}:${rA.join("+")}`);
    if (rE.length) missEn.push(`s${i + 1}:${rE.join("+")}`);
  }

  if (misAr < 2) missAr.push(`mis-count(${misAr})<2`);
  if (misEn < 2) missEn.push(`mis-count(${misEn})<2`);

  strictEq(`${cid}: §8 fields complete on every AR step (R1-R6)`, missAr.join(","), "");
  strictEq(`${cid}: §8 fields complete on every EN step (R1-R6)`, missEn.join(","), "");
  checked += 1;
}

strictEq("py-ss8-line27: python concepts enumerated (fail-closed floor)", checked >= 15, true);

const total = failures() + rows.length;
if (total > 0) {
  console.error(`py-ss8-line27 (FINISH-LINE §3 line 27, python): ${total} FAILURES — missing §8 fields per concept×step:`);
  for (const f of rows) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`py-ss8-line27: ${checked} python concepts, every step carries the §8 fields (why, what you see, number to watch, common mistake) — PASS`);
process.exit(0);
