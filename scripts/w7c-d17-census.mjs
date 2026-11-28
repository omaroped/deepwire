#!/usr/bin/env bun
/* ============================================================
   w7c — the D17 teaching-text CENSUS (Director IM 00:24, FINISH-LINE 3).

   Bank the red rows of the §8/D17 census over ALL 45 concepts × s1..s5,
   AR+EN, before any fix. This is a BANKING probe (evidence), never an
   arbiter — the law is tests/ci/teaching-text.test.mjs (already wired in
   test:ci); the census walks EVERY concept (the law only ratcheted ones)
   and reports the worked-digit counts in BOTH numeral systems (the law's
   AR check is ASCII \d today — the banked counts are the amendment's
   data).

   Run: bun scripts/w7c-d17-census.mjs   (env: DW_OUT=<dir>)

   Tokenizer = the law's three-shape tokenizer, verbatim. ALLOW = the
   law's own frozen §8 set, extracted from the law file (the two array
   blocks), comments stripped before extraction.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const REPO = path.resolve(import.meta.dirname, "..");
const GEN = path.join(REPO, "src", "generated", "content");
const LAW = path.join(REPO, "tests", "ci", "teaching-text.test.mjs");
const OUT = process.env.DW_OUT
  ? path.resolve(process.env.DW_OUT)
  : path.join(REPO, "docs", "evidence", "D", "D17-w7c", "census");

/* ---------- the law's tokenizer, verbatim ---------- */
const bare = (s) => s.replace(/[\u2066-\u2069]/g, "");
const workedSpan = (n, lang) =>
  lang === "ar"
    ? (n.match(/مثال بالأرقام:([\s\S]*?)(?=خطأ شائع:|في الواقع:|سؤال سريع:|$)/) ?? [])[1] ?? ""
    : (n.match(/Worked example:([\s\S]*?)(?=Common mistake:|In real life:|Quick check:|$)/) ?? [])[1] ?? "";
const MAC_RE = /\b[0-9A-Fa-f]{2}(?:([:-])[0-9A-Fa-f]{2})(?:\1[0-9A-Fa-f]{2}){4}\b/g;
const plainRuns = (s) =>
  (s.match(/[A-Za-z_][A-Za-z0-9_./+()-]*/g) ?? [])
    .map((t) => t.replace(/^[-./()']+|[-./()']+$/g, ""))
    .filter((t) => /[A-Za-z]/.test(t));
const latinRuns = (n) => {
  const out = [];
  const rest = n.replace(/\u2066([^\u2066-\u2069]*)\u2069/g, (_, inner) => {
    const t = inner.trim();
    if (/[A-Za-z]/.test(t)) out.push(t);
    return " ";
  });
  const noMac = bare(rest).replace(MAC_RE, (m) => { out.push(m); return " "; });
  return out.concat(plainRuns(noMac));
};

/* ---------- ALLOW, extracted from the law file ---------- */
const lawSrc = fs.readFileSync(LAW, "utf8");
function stringsBetween(startMarker, endMarker) {
  const a = lawSrc.indexOf(startMarker);
  if (a < 0) throw new Error(`marker not found: ${startMarker}`);
  const b = lawSrc.indexOf(endMarker, a);
  if (b < 0) throw new Error(`end marker not found: ${endMarker}`);
  const block = lawSrc.slice(a, b).replace(/\/\*[\s\S]*?\*\//g, " ");
  return [...block.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`));
}
const ALLOW = new Set([
  ...stringsBetween("const ALLOW = new Set([", "]);"),
  ...stringsBetween("for (const t of [", "]) ALLOW.add(t);"),
]);

/* the law's CURRENT AR worked-digit class, extracted from the law source —
   the census tracks the law (banking probe): the pre-amendment law used
   ASCII \d; the w7c D17-rbpy amendment widened it to [\d\u0660-\u0669].
   The PRE-fix bank (census/) was produced against the then-ASCII law and
   stays byte-frozen; AFTER runs evaluate rows the way the law does NOW. */
const arDigitMatch = lawSrc.match(
  /\.filter\(\(i\) => !\/(.+?)\/.test\(workedSpan\(bare\(ar\[i\]\.narration\), "ar"\)\)\)/,
);
if (!arDigitMatch) throw new Error("cannot extract the law's AR digit class");
const AR_DIGIT_RE = new RegExp(arDigitMatch[1]);

/* ---------- the 45 concepts ---------- */
const COURSES = ["robotics", "python", "networking"];
const concepts = [];
for (const mod of COURSES) {
  const dir = path.join(REPO, "courses", mod, "concepts");
  for (const cid of fs.readdirSync(dir).sort()) {
    if (fs.existsSync(path.join(dir, cid, "content.yaml"))) concepts.push({ mod, cid });
  }
}

/* ---------- walk ---------- */
const AR_DIGIT = /[\d\u0660-\u0669]/;
const rows = [];
let redCount = 0;
const red = [];
const note = (r) => {
  rows.push(r);
  if (r.status === "RED") { redCount++; red.push(r); }
};

for (const { mod, cid } of concepts) {
  const m = await import(path.join(GEN, `${cid}.ts`));
  const v = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  if (!v) { note({ concept: cid, module: mod, step: 0, lang: "-", check: "record", status: "RED", detail: "no generated record" }); continue; }
  const ar = v.steps.ar, en = v.steps.en;
  note({
    concept: cid, module: mod, step: 0, lang: "-",
    check: "AR/EN step counts", status: ar.length === en.length ? "GREEN" : "RED",
    detail: `ar=${ar.length} en=${en.length}`,
  });
  const last = ar.length - 1;
  for (const lang of ["ar", "en"]) {
    const steps = lang === "ar" ? ar : en;
    const m1 = lang === "ar" ? "الفكرة:" : "The idea:";
    const m2 = lang === "ar" ? "مثال بالأرقام:" : "Worked example:";
    const m3 = lang === "ar" ? "في الواقع:" : "In real life:";
    const m4 = lang === "ar" ? "خطأ شائع:" : "Common mistake:";
    const m5a = lang === "ar" ? "سؤال سريع:" : "Quick check:";
    const m5b = lang === "ar" ? "الجواب" : "Answer";
    const missing = [];
    let mistakes = 0;
    steps.forEach((s, i) => {
      const n = bare(s.narration);
      const miss = [m1, m2, m3].filter((mk) => !n.includes(mk));
      if (miss.length) missing.push({ step: i + 1, markers: miss });
      if (n.includes(m4)) mistakes++;
      /* worked-digit, both numeral systems banked */
      const w = workedSpan(n, lang);
      const ascii = [...w].filter((c) => /\d/.test(c)).length;
      const arIndic = [...w].filter((c) => /[\u0660-\u0669]/.test(c)).length;
      const lawRed = !AR_DIGIT_RE.test(w); /* the law's CURRENT check */
      const numAwareRed = ascii + arIndic === 0;
      note({
        concept: cid, module: mod, step: i + 1, lang,
        check: "worked-digit",
        status: lawRed ? "RED" : "GREEN",
        detail: `ascii=${ascii} arabicIndic=${arIndic} numeralAwareRed=${numAwareRed}`,
      });
      if (lang === "ar") {
        const unknown = [...new Set(latinRuns(s.narration))].filter((t) => !ALLOW.has(t));
        note({
          concept: cid, module: mod, step: i + 1, lang: "ar",
          check: "ar-latin-vs-allow",
          status: unknown.length ? "RED" : "GREEN",
          detail: unknown.join(" | "),
        });
      }
    });
    note({
      concept: cid, module: mod, step: 0, lang,
      check: "markers-per-step", status: missing.length ? "RED" : "GREEN",
      detail: missing.map((x) => `s${x.step}:${x.markers.join("+")}`).join("; "),
    });
    note({
      concept: cid, module: mod, step: 0, lang,
      check: "mistakes>=2", status: mistakes >= 2 ? "GREEN" : "RED",
      detail: `${mistakes}`,
    });
    const b = bare(steps[last]?.narration ?? "");
    note({
      concept: cid, module: mod, step: last + 1, lang,
      check: "last-step-quiz",
      status: b.includes(m5a) && b.includes(m5b) ? "GREEN" : "RED",
      detail: b.includes(m5a) && b.includes(m5b) ? "present" : "missing",
    });
  }
}

/* ---------- bank ---------- */
fs.mkdirSync(OUT, { recursive: true });
const tip = execSync("git rev-parse --short HEAD", { cwd: REPO, encoding: "utf8" }).trim();
const stamp = new Date().toISOString();
const json = {
  census: "D17 teaching-text census (Director IM 00:24) — banking probe, the law is the arbiter",
  tip, generatedAt: stamp,
  allowSize: ALLOW.size,
  concepts: concepts.length,
  rows: rows.length, redCount,
  redRows: red,
  rowsAll: rows,
};
fs.writeFileSync(path.join(OUT, "w7c-d17-census.json"), JSON.stringify(json, null, 2));
const redTxt = [
  `# D17 census — RED rows (banking probe; the law is the arbiter)`,
  `tip ${tip} · ${stamp} · ALLOW.size=${ALLOW.size} · ${concepts.length} concepts · ${rows.length} rows · ${redCount} RED`,
  ...red.map((r) => `RED ${r.concept} s${r.step} ${r.lang} [${r.check}] ${r.detail}`),
].join("\n");
fs.writeFileSync(path.join(OUT, "d17-census-red.txt"), redTxt);
console.log(redTxt);
console.log(`\nbanked: ${path.relative(REPO, path.join(OUT, "w7c-d17-census.json"))}`);
process.exit(0);
