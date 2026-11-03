/*
 * LAW — FINISH-LINE §3 line 38 (the §8-text box; it sat at line 27 when
 * the generated-side law py-ss8-line27 was born — numbers drift), PYTHON
 * course, w7c lane, Director ORDERS 00:20 (2026-11-03): read-only §8
 * audit of every py-* concept, AR+EN, FROM SOURCE.
 *
 *   Run: bun tests/ci/py-ss8-source.test.mjs
 *
 * Companion to tests/ci/py-ss8-line27.test.mjs (w5b, ACCEPTED), which
 * walks the same §8 fields over the GENERATED records
 * (src/generated/content — the runtime truth the player renders). THIS
 * law reads the AUTHORED SOURCE (src/content/python/*.ts; all 15 files
 * verified to carry type-only imports), so a generator drift or a
 * generated-only hand-edit can never hide from the audit again.
 *
 * Scope per Director ORDERS 00:20 — the four §8 parts on EVERY step,
 * AR first + EN mirror:
 *   P1 why            — الفكرة: / The idea:
 *   P2 what you see   — على المسرح / on stage (EN ci)
 *   P3 number to watch— مثال بالأرقام: / Worked example: whose span
 *                       up to the mistake part anchors >= 1 digit
 *                       (Western or Arabic-Indic)
 *   P4 common mistake — خطأ شائع: / Common mistake:
 *
 * Rows list the missing parts per concept×locale×step (s<N>:parts).
 * A SELFTEST first proves the law goes RED on any missing part (a
 * born-GREEN run means the source is complete, never that the law is
 * blind). Fail-closed: an unimportable source file, a missing record
 * shape or fewer than 15 py files is a row, not a skip. py-modules
 * rows, if any ever fire, are REPORTED but their strings belong to the
 * w1e/w1f lane (frozen) — the law never edits anything.
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "..", "..", "src", "content", "python");

const files = readdirSync(SRC)
  .filter((f) => f.startsWith("py-") && f.endsWith(".ts"))
  .sort();
if (files.length < 15) {
  console.error(`py-ss8-source: expected >= 15 py-* source files, found ${files.length} — FAIL-CLOSED`);
  process.exit(1);
}

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const hasDigit = (s) => /[0-9]/.test(s) || [...AR_DIGITS].some((d) => s.includes(d));
/* the P3 span runs from the head marker to the mistake marker (or EOS) */
const span = (s, head, tailMark) => {
  const i = s.indexOf(head);
  if (i === -1) return "";
  const j = tailMark === null ? -1 : s.indexOf(tailMark);
  return s.slice(i + head.length, j === -1 ? s.length : j);
};

const auditStep = (a, e) => {
  const rA = [];
  const rE = [];
  if (!a.includes("الفكرة:")) rA.push("why");
  if (!a.includes("على المسرح")) rA.push("see");
  if (!a.includes("مثال بالأرقام:")) rA.push("number");
  else if (!hasDigit(span(a, "مثال بالأرقام:", "خطأ شائع:"))) rA.push("number-no-digit");
  if (!a.includes("خطأ شائع:")) rA.push("mistake");
  if (!e.includes("The idea:")) rE.push("why");
  if (!/on stage/i.test(e)) rE.push("see");
  if (!e.includes("Worked example:")) rE.push("number");
  else if (!hasDigit(span(e, "Worked example:", "Common mistake:"))) rE.push("number-no-digit");
  if (!e.includes("Common mistake:")) rE.push("mistake");
  return { rA, rE };
};

/* ---- SELFTEST: each missing part must fire, a complete step stays clean ---- */
const G_AR = "الفكرة: كل قيمة تحمل نوعها معها. على المسرح بطاقتا الاسمين n و s. مثال بالأرقام: type(5) يعطي <class 'int'> والنص يعطي <class 'str'>. خطأ شائع: يظن مبتدئ أن النوع مكتوب على الاسم.";
const G_EN = "The idea: every value carries its type. On stage two name badges, n and s. Worked example: type(5) gives <class 'int'> and the text gives <class 'str'>. Common mistake: beginners think the type is written on the name.";
strictEq("selftest: complete AR+EN narration stays clean", JSON.stringify(auditStep(G_AR, G_EN)), '{"rA":[],"rE":[]}');
strictEq("selftest: AR why fires", auditStep(G_AR.replace("الفكرة: ", ""), G_EN).rA.join("+"), "why");
strictEq("selftest: AR see fires", auditStep(G_AR.replace("على المسرح ", ""), G_EN).rA.join("+"), "see");
strictEq("selftest: AR number fires", auditStep(G_AR.replace("مثال بالأرقام: ", ""), G_EN).rA.join("+"), "number");
strictEq("selftest: AR number-no-digit fires", auditStep(G_AR.replace("type(5)", "type(x)"), G_EN).rA.join("+"), "number-no-digit");
strictEq("selftest: AR mistake fires", auditStep(G_AR.replace("خطأ شائع: ", ""), G_EN).rA.join("+"), "mistake");
strictEq("selftest: EN why fires", auditStep(G_AR, G_EN.replace("The idea: ", "")).rE.join("+"), "why");
strictEq("selftest: EN see fires", auditStep(G_AR, G_EN.replace("On stage ", "")).rE.join("+"), "see");
strictEq("selftest: EN number fires", auditStep(G_AR, G_EN.replace("Worked example: ", "")).rE.join("+"), "number");
strictEq("selftest: EN number-no-digit fires", auditStep(G_AR, G_EN.replace("type(5)", "type(x)")).rE.join("+"), "number-no-digit");
strictEq("selftest: EN mistake fires", auditStep(G_AR, G_EN.replace("Common mistake: ", "")).rE.join("+"), "mistake");
if (failures() > 0) {
  console.error("py-ss8-source: SELFTEST FAILED — the law cannot prove it goes RED on a missing §8 part");
  process.exit(1);
}

/* ---- CORPUS: the authored python source ---- */
let checked = 0;
let stepsAr = 0;
let stepsEn = 0;
const rows = [];

for (const f of files) {
  const cid = f.replace(/\.ts$/, "");
  let c;
  try {
    const m = await import(join(SRC, f));
    c = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  } catch (e) {
    rows.push(`${cid}: source unimportable — ${String(e.message).slice(0, 90)}`);
    continue;
  }
  if (!c) { rows.push(`${cid}: no record export with meta.id === ${cid}`); continue; }
  if (c.meta?.module !== "python") { rows.push(`${cid}: meta.module is ${c.meta?.module}, expected python`); continue; }

  const ar = c.steps?.ar ?? [];
  const en = c.steps?.en ?? [];
  if (ar.length === 0) { rows.push(`${cid}: no AR steps`); continue; }
  strictEq(`${cid}: AR and EN step counts match`, ar.length, en.length);

  const missAr = [];
  const missEn = [];
  for (let i = 0; i < ar.length; i++) {
    stepsAr += 1;
    stepsEn += 1;
    const { rA, rE } = auditStep(ar[i]?.narration ?? "", en[i]?.narration ?? "");
    if (rA.length) missAr.push(`s${i + 1}:${rA.join("+")}`);
    if (rE.length) missEn.push(`s${i + 1}:${rE.join("+")}`);
  }
  if (missAr.length) rows.push(`${cid} AR: ${missAr.join(", ")}`);
  if (missEn.length) rows.push(`${cid} EN: ${missEn.join(", ")}`);
  checked += 1;
}

strictEq("py-ss8-source: python concepts enumerated (fail-closed floor)", checked >= 15, true);

const total = failures() + rows.length;
if (total > 0) {
  console.error(`py-ss8-source (FINISH-LINE §3 line 38 — the §8 text FROM SOURCE, python): ${total} FAILURES — missing §8 parts per concept×locale×step:`);
  for (const r of rows) console.error(`  ✗ ${r}`);
  process.exit(1);
}
console.log(`py-ss8-source: ${checked} python concepts read from src/content/python — ${stepsAr} AR + ${stepsEn} EN step narrations audited, every step carries the four §8 parts (why, what you see, number to watch, common mistake) — PASS`);
process.exit(0);
