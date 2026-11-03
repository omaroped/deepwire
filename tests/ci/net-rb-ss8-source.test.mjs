/*
 * LAW — FINISH-LINE §3 line 38 (the §8-text box) covers ALL 45 concepts,
 * not just python. The python half is pinned by tests/ci/py-ss8-source.test.mjs
 * (w7c, ACCEPTED 62bf54b/74750f7). This law extends the SAME source audit —
 * same markers, same selftest, fail-closed — to the other two tracks
 (networking + robotics), w7c lane, Director ORDERS 01:18 (2026-11-03):
 * "extend the same source audit (same markers, same selftest) to every other
 * track in src/content, as a new born-RED law or new rows."
 *
 *   Run: bun tests/ci/net-rb-ss8-source.test.mjs
 *
 * Reads the AUTHORED SOURCE (src/content/{networking,robotics}/*.ts) the
 * same way py-ss8-source reads python; course-content-parity pins these
 * records byte-for-byte to the authoring packages and the generated
 * registry, so policing the source polices every mirror.
 *
 * Scope per step, AR first + EN mirror (identical to py-ss8-source):
 *   P1 why            — الفكرة: / The idea:
 *   P2 what you see   — على المسرح / on stage (EN ci)
 *   P3 number to watch— مثال بالأرقام: / Worked example: whose span
 *                       up to the mistake part anchors >= 1 digit
 *                       (Western or Arabic-Indic)
 *   P4 common mistake — خطأ شائع: / Common mistake:
 *
 * Rows list the missing parts per track×concept×locale×step (s<N>:parts).
 * A SELFTEST first proves the law goes RED on any missing part (a
 * born-GREEN run means the source is complete, never that the law is
 * blind). Fail-closed: an unimportable source file, a missing record
 * shape or fewer than 15 files per track is a row, not a skip.
 * BORN RED 2026-11-03 at dev tip eb17578: 14 rows across 7 networking
 * concepts + rb-kinematics, EVERY row the P2 "see" part — evidence
 * docs/evidence/D/FL38/w7c/net-rb-ss8-red-census.txt. The law never
 * edits anything.
 */
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "src", "content");

const TRACKS = [
  { module: "networking", floor: 15 },
  { module: "robotics", floor: 15 },
];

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
  console.error("net-rb-ss8-source: SELFTEST FAILED — the law cannot prove it goes RED on a missing §8 part");
  process.exit(1);
}

/* ---- CORPUS: the authored networking + robotics source ---- */
let checked = 0;
let stepsAr = 0;
let stepsEn = 0;
const rows = [];

for (const t of TRACKS) {
  const SRC = join(ROOT, t.module);
  let files = [];
  try {
    files = readdirSync(SRC).filter((f) => f.endsWith(".ts")).sort();
  } catch (e) {
    rows.push(`${t.module}: directory unreadable — ${String(e.message).slice(0, 90)}`);
    continue;
  }
  if (files.length < t.floor) {
    rows.push(`${t.module}: expected >= ${t.floor} source files, found ${files.length} — FAIL-CLOSED`);
    continue;
  }

  for (const f of files) {
    const cid = f.replace(/\.ts$/, "");
    let c;
    try {
      const m = await import(join(SRC, f));
      c = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
    } catch (e) {
      rows.push(`${t.module}/${cid}: source unimportable — ${String(e.message).slice(0, 90)}`);
      continue;
    }
    if (!c) { rows.push(`${t.module}/${cid}: no record export with meta.id === ${cid}`); continue; }
    if (c.meta?.module !== t.module) { rows.push(`${t.module}/${cid}: meta.module is ${c.meta?.module}, expected ${t.module}`); continue; }

    const ar = c.steps?.ar ?? [];
    const en = c.steps?.en ?? [];
    if (ar.length === 0) { rows.push(`${t.module}/${cid}: no AR steps`); continue; }
    strictEq(`${t.module}/${cid}: AR and EN step counts match`, ar.length, en.length);

    const missAr = [];
    const missEn = [];
    for (let i = 0; i < ar.length; i++) {
      stepsAr += 1;
      stepsEn += 1;
      const { rA, rE } = auditStep(ar[i]?.narration ?? "", en[i]?.narration ?? "");
      if (rA.length) missAr.push(`s${i + 1}:${rA.join("+")}`);
      if (rE.length) missEn.push(`s${i + 1}:${rE.join("+")}`);
    }
    if (missAr.length) rows.push(`${t.module}/${cid} AR: ${missAr.join(", ")}`);
    if (missEn.length) rows.push(`${t.module}/${cid} EN: ${missEn.join(", ")}`);
    checked += 1;
  }
}

strictEq("net-rb-ss8-source: net+rb concepts enumerated (fail-closed floor)", checked >= 30, true);

const total = failures() + rows.length;
if (total > 0) {
  console.error(`net-rb-ss8-source (FINISH-LINE §3 line 38 — the §8 text FROM SOURCE, networking + robotics): ${total} FAILURES — missing §8 parts per track×concept×locale×step:`);
  for (const r of rows) console.error(`  ✗ ${r}`);
  process.exit(1);
}
console.log(`net-rb-ss8-source: ${checked} concepts read from src/content/{networking,robotics} — ${stepsAr} AR + ${stepsEn} EN step narrations audited, every step carries the four §8 parts (why, what you see, number to watch, common mistake) — PASS`);
process.exit(0);
