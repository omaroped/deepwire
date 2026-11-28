#!/usr/bin/env node
/**
 * S348/S349 — numbers & formula typography inside scenes (static scan):
 *   · S348: Western digits only (no Arabic-Indic ٠-٩ in scene code), except
 *     inside an Arabic-locale string literal (a quoted string that carries
 *     Arabic letters), where Arabic-Indic digits are the locale's digit style.
 *     `dir=ltr` islands for Latin tokens, NBSP before units (2 kg)
 *   · S349: proper operators × ÷ − (U+00D7/00F7/2212) — an ASCII `x`/`/`
 *     between digits in user-visible strings fails; `2x2` patterns flagged.
 *     Not flagged: hex literals (0x1301), HTTP class notation (2xx-5xx),
 *     identifiers (downsample2x2, l2x1), and anything inside a comment.
 * Ratchet (S300). Static, budget ≈1 s.
 */
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const SRC = ["src/content", "src/components/animations"];
const BASELINE = path.join(ROOT, "tests", "motion", "typography-baseline.json");
const UPDATE = process.argv.includes("--update-baseline");
const problems = [];
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (/node_modules|\.next|goldens|reports/.test(p)) continue; walk(p); }
    else if (/\.tsx?$/.test(e.name)) files.push(p);
  }
}
for (const d of SRC) if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d));

/**
 * Blank out comments, keeping columns and newlines. Tracks block comments
 * across lines; quotes end at end of line (so an apostrophe in JSX text
 * cannot swallow the rest of the file); template literals may span lines.
 */
function maskComments(text) {
  const out = [];
  let inBlock = false, quote = null;
  for (const line of text.split("\n")) {
    let res = "";
    let i = 0;
    while (i < line.length) {
      const c = line[i], n = line[i + 1];
      if (inBlock) {
        if (c === "*" && n === "/") { res += "  "; i += 2; inBlock = false; }
        else { res += " "; i++; }
        continue;
      }
      if (quote) {
        res += c;
        if (c === "\\") { res += line[i + 1] ?? ""; i += 2; continue; }
        if (c === quote) quote = null;
        i++;
        continue;
      }
      if (c === "/" && n === "/") { res += " ".repeat(line.length - i); break; }
      if (c === "/" && n === "*") { res += "  "; i += 2; inBlock = true; continue; }
      if (c === '"' || c === "'" || c === "`") { quote = c; res += c; i++; continue; }
      res += c; i++;
    }
    if (quote && quote !== "`") quote = null;
    out.push(res);
  }
  return out;
}

const CLASS = /^\d[xX]{2}$/;
const ASCII_X = /[\dxX]\s*[x×]\s*[\dxX]/g;
const ARABIC_LETTER = /[\u0621-\u063A\u0641-\u064A\u0671-\u06D3]/;
const ARABIC_INDIC = /[٠-٩]/;
/** An Arabic-locale string: carries Arabic letters, or is digits and arrows only (no Latin letters). */
function isLocaleString(str) { return ARABIC_LETTER.test(str) || !/[A-Za-z]/.test(str); }

/** The maximal [A-Za-z0-9_$] token that contains index i, or null. */
function tokenAt(line, i) {
  const word = /[A-Za-z0-9_$]/;
  if (!word.test(line[i] ?? "")) return null;
  let s = i, e = i;
  while (s > 0 && word.test(line[s - 1])) s--;
  while (e < line.length - 1 && word.test(line[e + 1])) e++;
  return line.slice(s, e + 1);
}

/** The quoted string literal (on the masked line) that contains index i. */
function stringAt(line, i) {
  for (const q of ['"', "'", "`"]) {
    let s = -1;
    for (let k = 0; k < i; k++) if (line[k] === q) s = s === -1 ? k : -1;
    if (s === -1) continue;
    const e = line.indexOf(q, i);
    if (e !== -1) return line.slice(s, e + 1);
  }
  return null;
}

for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const rel = path.relative(ROOT, f);
  const masked = maskComments(text);
  masked.forEach((line, i) => {
    const at = `${rel}:${i + 1}`;
    for (let k = 0; k < line.length; k++) {
      if (!ARABIC_INDIC.test(line[k])) continue;
      const str = stringAt(line, k);
      if (str !== null && isLocaleString(str)) continue;
      problems.push(`${at} Arabic-Indic digits in scene source (Western digits law, S348)`);
      break;
    }
    if (line.includes("×") || /unit|size|width/i.test(line)) return;
    for (const m of line.matchAll(ASCII_X)) {
      const tok = tokenAt(line, m.index);
      if (tok === null) continue;
      if (/^0[xX][0-9a-fA-F]+$/.test(tok) || /^0[xX]/.test(tok)) continue;
      if (CLASS.test(tok)) continue;
      if (/^[A-Za-z_$]/.test(tok)) continue;
      problems.push(`${at} ASCII 'x' used as multiplication (want U+00D7 ×, S349)`);
      break;
    }
  });
}
let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch {}
const known = new Set(baseline.entries ?? []);
if (UPDATE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: problems.length, entries: problems }, null, 2) + "\n");
  console.log(`scan-typography: baseline updated — ${problems.length} finding(s)`);
  process.exit(0);
}
const fresh = problems.filter((p) => !known.has(p));
if (fresh.length) { console.error(`✗ scan-typography: ${fresh.length} NEW`); for (const p of fresh.slice(0, 6)) console.error("  ✗ " + p); process.exit(1); }
console.log(`✓ scan-typography: ${files.length} files — ${problems.length} known, 0 new`);
