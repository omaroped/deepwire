/* ============================================================
 * LAW — FL27-rb (w0b): FINISH-LINE §3 line 27 for the ROBOTICS
 * course ONLY — every step of all rb concepts carries the §8
 * teaching text (what you see, why, the number to watch, a common
 * mistake), Arabic first, with no English mixed into the Arabic
 * pages.
 *
 *   Run: bun tests/ci/fl27-rb-teaching.test.mjs
 *
 * Structure copies w3e's fl27-net-teaching pattern (enumerate the
 * course from the GENERATED records, print the missing-§8-fields
 * census per concept×step when RED); the per-step standard is the
 * line-27 hardening of the python twin tests/ci/py-ss8-line27
 * (w5b). Reads src/generated/content/<cid>.ts — the runtime truth
 * the player renders — never regex-scrapes the yaml. Per step,
 * AR first + EN mirror:
 *   R1 why            — الفكرة: / The idea:            every step
 *   R2 what you see   — على المسرح / on stage (EN ci)  every step
 *   R3 number to watch— مثال بالأرقام: / Worked example:
 *                       whose span anchors >= 1 digit  every step
 *   R4 common mistake — خطأ شائع: / Common mistake:    EVERY step
 *                       (line 27 literal; DIRECTOR §8's >= 2 floor
 *                       stays with w1's teaching-text law)
 *   R5 quick check    — سؤال سريع: + الجواب / Quick check + Answer
 *                                                        last step
 *   R6 AR step title <= 6 words (DIRECTOR §8 item 1)
 *   R7 AR and EN step counts equal
 *
 * VOCABULARY stays with w1's tests/ci/teaching-text.test.mjs: every
 * rb concept is ratcheted there (15/15) and its ALLOW check covers
 * every rb AR Latin run — this law does not duplicate ALLOW; new AR
 * prose reuses the frozen vocabulary (the weave is Arabic; no ALLOW
 * edits planned).
 *
 * SCOPE: rb-kinematics is w5's lane (Director chat 21:05 Berlin) —
 * the SKIP set below holds exactly that one id and may only SHRINK;
 * when w5's fix lands, the row shrinks and the concept joins via the
 * readdir enumeration automatically. A new rb concept joins
 * automatically too.
 *
 * Fail-closed: an unresolvable import, a missing record or a record
 * without steps is a row, not a skip. BORN RED 2026-11-01 at dev tip
 * 045c9dc9: all 14 in-scope concepts fail R2 on every step and R4 on
 * the disclosed steps (birth census in docs/team/claims/FL27-rb-w0b.md;
 * this run's output kept at docs/evidence/D/FL27-rb/law-red.txt).
 * Unwired at birth (d18-landscape precedent); wired append-only at
 * the END of test:ci only when every in-scope concept is green.
 * ============================================================ */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const GEN = join(HERE, "..", "..", "src", "generated", "content");

/* rb-kinematics: w5's lane (Director chat 21:05 Berlin) — may only SHRINK */
const SKIP = new Set(["rb-kinematics"]);

async function record(cid) {
  const m = await import(join(GEN, `${cid}.ts`));
  const v = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  if (!v) throw new Error(`no generated record for ${cid}`);
  return v;
}

/* enumerate the robotics course from the generated registry (fail-closed) */
const cids = readdirSync(GEN)
  .filter((f) => f.startsWith("rb-") && f.endsWith(".ts"))
  .map((f) => f.replace(/\.ts$/, ""))
  .sort();
if (cids.length === 0) {
  console.error("fl27-rb-teaching: no robotics records found under src/generated/content — FAIL-CLOSED");
  process.exit(1);
}

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const hasDigit = (s) => /[0-9]/.test(s) || AR_DIGITS.split("").some((d) => s.includes(d));

let checked = 0;
const rows = [];

for (const cid of cids) {
  if (SKIP.has(cid)) continue; // w5's lane — see SCOPE

  let c;
  try {
    c = await record(cid);
  } catch (e) {
    console.error(`${cid}: record unresolvable — ${e.message}`);
    rows.push(`${cid}: record unresolvable`);
    continue;
  }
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

/* ----- scope floors ----- */
strictEq("the rb skip-list holds exactly w5's lane (may only shrink)", [...SKIP].sort().join(","), "rb-kinematics");
ok("rb-kinematics exists in the registry (the skip is real, not a name drift)", cids.includes("rb-kinematics"));
ok("fl27-rb-teaching: in-scope robotics concepts enumerated (fail-closed floor)", checked >= 14);

const total = failures() + rows.length;
if (total > 0) {
  console.error(`fl27-rb-teaching (FINISH-LINE §3 line 27, robotics): ${total} FAILURES — missing §8 fields per concept×step:`);
  for (const f of rows) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`fl27-rb-teaching: ${checked} robotics concepts (rb-kinematics is w5's lane), every step carries the §8 fields (why, what you see, number to watch, common mistake) — PASS`);
process.exit(0);
