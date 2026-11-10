/* LAW — D17 census: robotics steps missing §8 text = 0, ALL 15 concepts (rb-kinematics included; empty skip-list). Clone of fl27-rb-teaching without the skip. Run: bun tests/ci/d17-rb-census.test.mjs */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const GEN = join(HERE, "..", "..", "src", "generated", "content");

/* rb-kinematics: w5's lane (Director chat 21:05 Berlin) — may only SHRINK */
const SKIP = new Set([]);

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
ok("rb-kinematics exists in the registry (the skip is real, not a name drift)", cids.includes("rb-kinematics"));
ok("fl27-rb-teaching: in-scope robotics concepts enumerated (fail-closed floor)", checked >= 15);

const total = failures() + rows.length;
if (total > 0) {
  console.error(`fl27-rb-teaching (FINISH-LINE §3 line 27, robotics): ${total} FAILURES — missing §8 fields per concept×step:`);
  for (const f of rows) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`fl27-rb-teaching: ${checked} robotics concepts (ALL 15, kinematics included), every step carries the §8 fields (why, what you see, number to watch, common mistake) — PASS`);
process.exit(0);
