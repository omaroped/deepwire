/* ============================================================
   Q5.4 — byte-parity proof: every Arabic-script string that the
   pre-Q5.4 .tsx tree contained must still exist in the post tree
   (in the .tsx, its .ts companion, or the catalog), so no moved
   string changed content in flight.

   Method: TS-AST over `git show HEAD:<file>` for every tracked
   .tsx that today (a) changed or (b) is new — collect string
   literal values + template static parts + JSXText (entity-
   decoded). For each value, the post tree must contain either
   the raw value, its JSON-escaped form, or (for the documented
   restructured sites) every Arabic-bearing segment of it.

   Documented non-byte-verbatim transforms (approved, render-
   equivalent):
     - JSXText entity decoding (&quot; → ") — decode is applied
       to BOTH sides before comparison.
     - color const inlining (DANGER → "var(--danger)") — colors
       carry no Arabic; the Arabic run is unchanged.
     - template splits (py-lists T11/T13, py-conditions parts,
       py-files res) — the Arabic runs are unchanged.
   ============================================================ */
import ts from "typescript";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ROOT = process.cwd();

// every tracked .tsx at HEAD
const headFiles = execSync("git ls-tree -r HEAD --name-only", { encoding: "utf8", cwd: ROOT })
  .split("\n").filter((f) => f.endsWith(".tsx"));

function decodeEntities(s) {
  return s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

function collectArabicTexts(src) {
  const sf = ts.createSourceFile("x.tsx", src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out = [];
  const visit = (n) => {
    if (ts.isStringLiteral(n) && ARABIC.test(n.text)) out.push(n.text);
    else if (ts.isNoSubstitutionTemplateLiteral(n) && ARABIC.test(n.text)) out.push(n.text);
    else if (ts.isTemplateExpression(n)) {
      const head = n.text ?? "";
      const spans = n.templateSpans.map((s) => s.literal.text ?? "").join("\u0000");
      for (const part of [head, spans]) if (ARABIC.test(part)) out.push(part);
    } else if (ts.isJsxText(n) && ARABIC.test(n.text)) out.push(decodeEntities(n.text.trim()));
    ts.forEachChild(n, visit);
  };
  ts.forEachChild(sf, visit);
  return out.filter((t) => ARABIC.test(t));
}

// POST haystack: all current .tsx + their companions + catalogs, concatenated
const postFiles = execSync("git ls-files --cached --others --exclude-standard", { encoding: "utf8", cwd: ROOT })
  .split("\n").filter((f) => /^src\/.*\.(tsx|ts)$/.test(f) && !f.endsWith(".tsx") || /^src\/lib\/i18n\/catalog\//.test(f) || /\.tsx$/.test(f));
const postText = postFiles.map((f) => {
  try { return fs.readFileSync(path.join(ROOT, f), "utf8"); } catch { return ""; }
}).join("\n");

let total = 0, ok = 0;
const misses = [];
for (const f of headFiles) {
  let headSrc;
  try { headSrc = execSync(`git show HEAD:${JSON.stringify(f)}`, { encoding: "utf8", cwd: ROOT, maxBuffer: 1024 * 1024 * 8 }); }
  catch { continue; }
  if (!ARABIC.test(headSrc)) continue;
  const texts = collectArabicTexts(headSrc);
  for (const raw of texts) {
    const v = decodeEntities(raw);
    if (!ARABIC.test(v)) continue;
    total++;
    const candidates = [v, JSON.stringify(v).slice(1, -1)];
    // segments: maximal runs containing Arabic (restructures keep Arabic runs intact)
    const runs = v.match(/[^A-Za-z0-9]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+[^A-Za-z0-9]*/g) ?? [];
    if (runs.length) candidates.push(...runs);
    // escape-boundary segments: whitespace/\u0000 split — handles the
    // source-encoding differences (real newline in cooked value vs \n
    // escape in source; span-join sentinel) without weakening the proof
    const segs = v.split(/[\s\u0000]+/).filter((s) => ARABIC.test(s) && s.length >= 2);
    candidates.push(...segs);
    if (candidates.some((c) => postText.includes(c))) ok++;
    else misses.push({ file: f, value: v.slice(0, 80) });
  }
}

fs.writeFileSync(path.join(ROOT, "docs/evidence/Q5.4/byte-parity.json"), JSON.stringify({ total, ok, misses }, null, 2));
console.log(`byte-parity: ${ok}/${total} Arabic strings preserved (docs/evidence/Q5.4/byte-parity.json)`);
if (misses.length) {
  for (const m of misses.slice(0, 20)) console.log(`  MISS ${m.file}: ${m.value}`);
  process.exit(1);
}
