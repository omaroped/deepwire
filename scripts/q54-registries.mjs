/* ============================================================
   Q5.4 (ADR-0015 D4) — registry/lazy-registry transform.

   1. Import re-pointing: bindings named *_LOOP_LABELS /
      *_AMBIENT_LABELS (moved to <module>-texts.ts companions by
      q54-extract.mjs) now import from the companion; component
      bindings keep importing from the .tsx.
   2. Inline `desc: { ar: "...", en: "..." }` objects inside the
      AL(() => import(...).then(m => ({ Loop, desc }))) mappers
      are extracted VERBATIM into a shared src/components/
      animations/loop-descriptions.ts as DESC_<CONCEPT> consts;
      both registries reference them by name (lazy-registry
      duplicates registry descs byte-for-byte — one home now).
   ============================================================ */
import ts from "typescript";
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const FILES = [
  "src/components/animations/registry.tsx",
  "src/components/animations/lazy-registry.tsx",
];
const SHARED = path.join(ROOT, "src/components/animations/loop-descriptions.ts");
const LABELS_NAME = /_(LOOP|AMBIENT)_LABELS$/;

const sanitize = (s) => s.replace(/[^A-Za-z0-9]/g, "_").toUpperCase();
const sharedWanted = []; // {name, text}

function isArabicObj(node) {
  if (!ts.isObjectLiteralExpression(node)) return false;
  const props = node.properties;
  if (props.length !== 2) return false;
  const keys = props.map((p) => (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) ? p.name.text : null));
  if (!keys.includes("ar") || !keys.includes("en")) return false;
  return props.some(
    (p) => ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer) && /[\u0600-\u06FF]/.test(p.initializer.text)
  );
}

function processFile(rel) {
  const abs = path.join(ROOT, rel);
  const src = fs.readFileSync(abs, "utf8");
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  const newImports = new Set(); // companion import lines
  let sharedNames = [];

  // ---- 1. import re-pointing ----
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause?.namedBindings || !ts.isNamedImports(st.importClause.namedBindings)) continue;
    const els = st.importClause.namedBindings.elements;
    const keep = [];
    const repoint = [];
    for (const el of els) {
      (LABELS_NAME.test(el.name.text) ? repoint : keep).push(el.name.text);
    }
    if (!repoint.length) continue;
    const mod = st.moduleSpecifier.text; // "./ambient/drones/dr-power-grid-loop"
    const companionMod = mod.endsWith("-texts") ? mod : `${mod}-texts`;
    // does the companion exist?
    const companionAbs = path.join(path.dirname(abs), companionMod + ".ts");
    if (!fs.existsSync(companionAbs)) throw new Error(`companion missing: ${companionAbs}`);
    newImports.add(`import { ${repoint.join(", ")} } from "${companionMod}";`);
    if (keep.length) {
      edits.push({ start: st.getStart(sf), end: st.getEnd(), text: `import { ${keep.join(", ")} } from "${mod}";` });
    } else {
      edits.push({ start: st.getFullStart(), end: st.getEnd(), text: "" });
    }
  }

  // ---- 2. inline desc extraction ----
  function visit(node) {
    if (isArabicObj(node) && ts.isPropertyAssignment(node.parent) && node.parent.name.getText(sf) === "desc") {
      // derive concept key: climb PropertyAssignment(desc) → ObjectLiteral → Paren → Arrow → Call(AL) → PropertyAssignment(key)
      let cur = node.parent;
      let key = null;
      for (let i = 0; i < 8 && cur; i++) {
        const p = cur.parent;
        if (p && ts.isPropertyAssignment(p) && p.initializer === cur && !(ts.isIdentifier(p.name) && p.name.text === "desc")) {
          key = ts.isIdentifier(p.name) ? p.name.text : ts.isStringLiteral(p.name) ? p.name.text : null;
          break;
        }
        cur = p;
      }
      const name = key ? `DESC_${sanitize(key)}` : `DESC_${sanitize(String(node.getStart(sf)))}`;
      sharedWanted.push({ name, text: `export const ${name} = ${node.getText(sf)};` });
      sharedNames.push(name);
      edits.push({ start: node.getStart(sf), end: node.getEnd(), text: name });
      return;
    }
    ts.forEachChild(node, visit);
  }
  ts.forEachChild(sf, visit);

  let out = src;
  for (const e of [...edits].sort((a, b) => b.start - a.start)) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }
  if (sharedNames.length) {
    const uniq = [...new Set(sharedNames)];
    const importLine = `import { ${uniq.join(", ")} } from "./loop-descriptions";`;
    const importMatches = [...out.matchAll(/^import[\s\S]*?from\s+"[^"]+";[ \t]*$/gm)];
    const last = importMatches[importMatches.length - 1];
    const pos = last.index + last[0].length;
    out = out.slice(0, pos) + "\n" + importLine + out.slice(pos);
  }
  for (const line of newImports) {
    const importMatches = [...out.matchAll(/^import[\s\S]*?from\s+"[^"]+";[ \t]*$/gm)];
    const last = importMatches[importMatches.length - 1];
    const pos = last.index + last[0].length;
    out = out.slice(0, pos) + "\n" + line + out.slice(pos);
  }
  fs.writeFileSync(abs, out);
  return { rel, repointed: newImports.size, descs: sharedNames.length };
}

const results = [];
for (const f of FILES) results.push(processFile(f));

// ---- shared module ----
if (!fs.existsSync(SHARED)) {
  let text = `/* Q5.4 (ADR-0015 D4): loop descriptions — single home for the\n   registry/lazy-registry ambient-loop desc pairs (AR truth + EN mirror).\n   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */\n\n`;
  const seen = new Set();
  for (const w of sharedWanted) {
    if (seen.has(w.name)) continue;
    // byte-identical duplicates collapse silently; conflicting bodies would be a bug
    if ([...seen].some((s) => s === w.name)) continue;
    seen.add(w.name);
    text += w.text + "\n\n";
  }
  fs.writeFileSync(SHARED, text);
} else {
  const existing = fs.readFileSync(SHARED, "utf8");
  const seen = new Set();
  const add = [];
  for (const w of sharedWanted) {
    if (existing.includes(w.text) || seen.has(w.name)) continue;
    seen.add(w.name);
    add.push(w.text);
  }
  fs.writeFileSync(SHARED, existing + (add.length ? "\n" + add.join("\n\n") + "\n" : ""));
}

console.log(JSON.stringify(results, null, 2));
console.log("shared consts:", new Set(sharedWanted.map((w) => w.name)).size);
