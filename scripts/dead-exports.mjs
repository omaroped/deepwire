#!/usr/bin/env node
/* ============================================================
 * W4-P4.2-A — dead-export sweep (lib/hooks/stores only)
 *
 * Finds exported symbols in src/lib/**, src/hooks/**, src/stores/**
 * with zero references outside their own file. Dynamic-import aware:
 *  - file importers are detected by resolving every quoted module
 *    specifier (static AND import()/require) across src, tests,
 *    scripts, eslint-rules — so a lazy `await import("@/stores/x")`
 *    counts as an import.
 *  - symbol refs are counted by word-boundary rg-equivalent over
 *    src (minus own file), tests/, scripts/, contracts/ (docs
 *    contracts), courses/ (generator input → feeds src/generated),
 *    docs/ (report-only signal).
 * A symbol is DEAD-candidate only if:
 *  (a) 0 refs outside its own file (src scope)
 *  (b) its file itself is imported somewhere — if the file has 0
 *      importers the FILE is the candidate (file-level dead)
 *  (c) 0 refs in tests/, scripts/, contracts/, courses/
 * Guards reported, not silently dropped:
 *  - `export * from` barrels (can't attribute refs)
 *  - symbol names defined in >1 scanned file (collision →
 *    conservative: refs to the twin keep the candidate alive)
 *  - files exec'd as CLI entries (package.json / scripts text)
 * SKIP by design: src/components (JSX too varied), src/generated,
 * src/content, src/app.
 * Output: human report on stdout. Exit 0 always (report-only tool).
 * ============================================================ */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_DIRS = ["src/lib", "src/hooks", "src/stores"];
const REF_DIRS = {
  src: "src",
  tests: "tests",
  scripts: "scripts",
  contracts: "contracts",
  courses: "courses",
  docs: "docs", // report-only, does not gate DEAD
};
const CODE_EXT = new Set([".ts", ".tsx", ".mts", ".js", ".jsx", ".mjs", ".cjs"]);

function walk(dir, out = []) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return out;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    const p = path.posix.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (CODE_EXT.has(path.extname(e.name))) out.push(p);
  }
  return out;
}

const scanFiles = SCAN_DIRS.flatMap((d) => walk(d)).sort();
const scopeFiles = {};
for (const [k, dir] of Object.entries(REF_DIRS)) scopeFiles[k] = walk(dir);

/* ---------- export extraction ---------- */
function extractExports(relPath) {
  const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const exports = []; // {name, kind, line}
  let hasDefault = false;
  let wildcard = false;
  const lineOf = (idx) => src.slice(0, idx).split("\n").length;

  const push = (name, kind, idx) => {
    if (name && /^[A-Za-z_$][\w$]*$/.test(name)) exports.push({ name, kind, line: lineOf(idx) });
  };

  let m;
  const reFn = /\bexport\s+(?:declare\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)/g;
  while ((m = reFn.exec(src))) if (!m[0].includes("default")) push(m[1], "function", m.index);

  const reVar = /\bexport\s+(?:declare\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)/g;
  while ((m = reVar.exec(src))) push(m[1], "const", m.index);

  const reClass = /\bexport\s+(?:declare\s+)?(?:abstract\s+)?class\s+([A-Za-z_$][\w$]*)/g;
  while ((m = reClass.exec(src))) push(m[1], "class", m.index);

  const reType = /\bexport\s+(?:declare\s+)?(?:type|interface|enum)\s+([A-Za-z_$][\w$]*)/g;
  while ((m = reType.exec(src))) push(m[1], "type", m.index);

  // destructured var exports: export const { a, b: B = 1 } = ...
  const reDestr = /\bexport\s+(?:const|let|var)\s*\{([^}]*)\}/g;
  while ((m = reDestr.exec(src))) {
    for (let clause of m[1].split(",")) {
      clause = clause.split("=")[0].trim();
      if (!clause) continue;
      const parts = clause.split(":").map((s) => s.trim());
      const name = parts.length > 1 ? parts[1] : parts[0];
      if (name && name !== "...") push(name, "const-destr", m.index);
    }
  }

  // named export lists: export { a, b as c }; export type { T } [from '...']
  const reList = /\bexport\s+(type\s+)?\{([^}]*)\}(?:\s*from\s*['"]([^'"]+)['"])?/g;
  while ((m = reList.exec(src))) {
    const isType = !!m[1];
    const from = m[3];
    for (let clause of m[2].split(",")) {
      clause = clause.trim();
      if (!clause) continue;
      const asM = clause.match(/^(.+?)\s+as\s+([\w$]+)$/);
      const local = asM ? asM[1].replace(/^type\s+/, "").trim() : clause.replace(/^type\s+/, "").trim();
      const exported = asM ? asM[2] : local;
      if (exported === "default") { hasDefault = true; continue; }
      if (from) push(exported, isType ? "re-export-type" : "re-export", m.index);
      else push(exported, isType ? "type-list" : "export-list", m.index);
    }
  }

  if (/\bexport\s+\*\s+as\s+[\w$]+\s+from/.test(src)) wildcard = true; // namespaced — opaque
  if (/\bexport\s+\*\s+from\s*['"]/.test(src)) wildcard = true;
  if (/\bexport\s+default\b/.test(src)) hasDefault = true;

  return { exports, hasDefault, wildcard };
}

/* ---------- module specifier resolution (import-aware) ---------- */
function collectSpecifiers(relPath) {
  const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const specs = [];
  const re = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\brequire\s*\(\s*|\bexport\s+\*\s+from\s*|\bexport\s+[^'"]*?\bfrom\s*)['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(src))) specs.push(m[1]);
  return specs;
}

function resolveSpec(spec, importerRel) {
  let base = null;
  if (spec.startsWith("@/")) base = path.posix.join("src", spec.slice(2));
  else if (spec.startsWith("./") || spec.startsWith("../")) {
    base = path.posix.normalize(path.posix.join(path.posix.dirname(importerRel), spec));
  } else return null; // bare package or non-relative
  const cands = [
    base,
    `${base}.ts`, `${base}.tsx`, `${base}.mts`, `${base}.js`, `${base}.mjs`, `${base}.jsx`,
    `${base}/index.ts`, `${base}/index.tsx`, `${base}/index.mjs`,
  ];
  for (const c of cands) if (fs.existsSync(path.join(ROOT, c)) && fs.statSync(path.join(ROOT, c)).isFile()) return c;
  return null;
}

// importer files: everything that can quote a specifier
const importerFiles = [
  ...walk("src"),
  ...walk("tests"),
  ...walk("scripts"),
  ...walk("eslint-rules"),
  ...walk("mini-services"),
];
const importersOf = new Map(); // relPath -> [{file, spec}]
for (const f of importerFiles) {
  for (const spec of collectSpecifiers(f)) {
    const resolved = resolveSpec(spec, f);
    if (!resolved) continue;
    if (!importersOf.has(resolved)) importersOf.set(resolved, []);
    importersOf.get(resolved).push({ file: f, spec });
  }
}

// CLI/entry usage: file path mentioned in package.json scripts or any scripts/ file text
const pkgRaw = fs.readFileSync(path.join(ROOT, "package.json"), "utf8");
const scriptsRaw = scopeFiles.scripts
  .filter((f) => /\.(mjs|cjs|js|sh|py|ts)$/.test(f))
  .map((f) => [f, fs.readFileSync(path.join(ROOT, f), "utf8")]);
function execRefs(relPath) {
  const hits = [];
  const noExt = relPath.replace(/\.(ts|tsx|mts)$/, "");
  if (pkgRaw.includes(noExt) || pkgRaw.includes(relPath)) hits.push("package.json");
  for (const [f, txt] of scriptsRaw) if (txt.includes(noExt) || txt.includes(relPath)) hits.push(f);
  return hits;
}

/* ---------- word-boundary reference counting ---------- */
const refTexts = {};
for (const [k, files] of Object.entries(scopeFiles)) {
  refTexts[k] = files.map((f) => ({ f, txt: fs.readFileSync(path.join(ROOT, f), "utf8") }));
}
function countRefs(name, scope, excludeFile) {
  const re = new RegExp(`(?<![\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])`, "g");
  let count = 0;
  const files = [];
  for (const { f, txt } of refTexts[scope]) {
    if (excludeFile && f === excludeFile) continue;
    const n = (txt.match(re) || []).length;
    if (n > 0) { count += n; files.push(`${f}:${n}`); }
  }
  return { count, files };
}

/* ---------- run ---------- */
const defsByName = new Map(); // collision detection across scanned files
const fileReports = [];
let templateImportSites = [];

for (const rel of scanFiles) {
  const { exports, hasDefault, wildcard } = extractExports(rel);
  const imps = (importersOf.get(rel) || []).filter((i) => i.file !== rel);
  const exec = execRefs(rel);
  if (wildcard) {
    // find the wildcard targets for the report
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const targets = [...src.matchAll(/export\s+\*\s+(?:as\s+[\w$]+\s+)?from\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
    fileReports.push({ rel, exports, hasDefault, wildcard: targets, imps, exec: execRefs(rel), candidates: [] });
    continue;
  }
  // template-literal dynamic import guard (string-built specifiers)
  const srcTxt = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (/import\s*\(\s*`/.test(srcTxt)) templateImportSites.push(rel);

  for (const e of exports) {
    if (!defsByName.has(e.name)) defsByName.set(e.name, []);
    defsByName.get(e.name).push({ file: rel, ...e });
  }
  fileReports.push({ rel, exports, hasDefault, wildcard: null, imps, exec, candidates: [] });
}

const report = { fileDead: [], symbolCandidates: [], barrels: [], entryOnly: [], testOnly: [], notes: [] };

for (const fr of fileReports) {
  if (fr.wildcard) {
    report.barrels.push({ file: fr.rel, targets: fr.wildcard, importers: fr.imps.map((i) => i.file) });
    continue;
  }
  if (fr.imps.length === 0) {
    // file-level dead candidate (exec refs do NOT count as app importers, but note them)
    report.fileDead.push({
      file: fr.rel,
      bytes: fs.statSync(path.join(ROOT, fr.rel)).size,
      exports: fr.exports.map((e) => `${e.kind} ${e.name} (L${e.line})`),
      exec: fr.exec,
      importers: [],
    });
    continue;
  }

  if (fr.exports.length === 0) continue;
  const ownText = fs.readFileSync(path.join(ROOT, fr.rel), "utf8");
  for (const e of fr.exports) {
    const counts = {};
    for (const scope of Object.keys(REF_DIRS)) {
      counts[scope] = countRefs(e.name, scope, fr.rel);
    }
    const dead =
      counts.src.count === 0 &&
      counts.tests.count === 0 &&
      counts.scripts.count === 0 &&
      counts.contracts.count === 0 &&
      counts.courses.count === 0;
    if (dead) {
      const collisions = (defsByName.get(e.name) || []).filter((d) => d.file !== fr.rel);
      const ownRe = new RegExp(`(?<![\\w$])${e.name.replace(/\$/g, "\\$")}(?![\\w$])`, "g");
      const inFileRefs = (ownText.match(ownRe) || []).length; // 1 = definition only => zero refs anywhere
      report.symbolCandidates.push({
        file: fr.rel,
        name: e.name,
        kind: e.kind,
        line: e.line,
        inFileRefs,
        docsHits: counts.docs.files,
        collisions,
        importers: fr.imps.map((i) => `${i.file} (${i.spec})`),
      });
    }
  }

  // informational: files whose importers are all outside src/
  const srcImporters = fr.imps.filter((i) => i.file.startsWith("src/"));
  if (srcImporters.length === 0 && fr.imps.length > 0) {
    const bucket = fr.imps.every((i) => i.file.startsWith("tests/")) ? "testOnly" : "entryOnly";
    report[bucket].push({
      file: fr.rel,
      importers: fr.imps.map((i) => i.file),
      exports: fr.exports.map((x) => x.name),
      exec,
    });
  }
}

/* ---------- output ---------- */
const J = (o) => JSON.stringify(o);
console.log(`# dead-exports sweep — scan=${SCAN_DIRS.join(", ")} (${scanFiles.length} files)`);
console.log(`# template-literal dynamic import sites (opaque for importers map): ${J(templateImportSites)}`);

console.log(`\n## FILE-LEVEL DEAD candidates (0 importers): ${report.fileDead.length}`);
for (const f of report.fileDead) console.log(`  ${f.file} (${f.bytes}B) exports=[${f.exports.join(", ")}] exec=${J(f.exec)}`);

console.log(`\n## SYMBOL candidates (0 refs outside own file in src+tests+scripts+contracts+courses): ${report.symbolCandidates.length}`);
for (const c of report.symbolCandidates)
  console.log(
    `  ${c.file} :: ${c.kind} ${c.name} (L${c.line}) in-file=${c.inFileRefs} docs=${J(c.docsHits)} collisions=${J(c.collisions.map((x) => `${x.file}:${x.name}`))} importedBy=${c.importers.length}`
  );

console.log(`\n## barrels/wildcards (opaque): ${report.barrels.length}`);
for (const b of report.barrels) console.log(`  ${b.file} -> ${J(b.targets)} importers=${J(b.importers)}`);

console.log(`\n## test-only imported (no src importers): ${report.testOnly.length}`);
for (const t of report.testOnly) console.log(`  ${t.file} importers=${J(t.importers)} exports=${J(t.exports)} exec=${J(t.exec)}`);

console.log(`\n## tool/entry-only imported (no src importers): ${report.entryOnly.length}`);
for (const t of report.entryOnly) console.log(`  ${t.file} importers=${J(t.importers)} exports=${J(t.exports)} exec=${J(t.exec)}`);
