/* ============================================================
   Q5.3 (ADR-0015) — ambient-loop codemod: ambText → labels tree

   For every python/robotics ambient loop:
   1. collect ambText(lang, "AR", "EN") calls with plain-literal args
   2. replace each call with L.<key> (key derived from the EN text)
   3. emit `type LoopLabels` + `export const X_LOOP_LABELS:
      Record<"ar" | "en", LoopLabels>` before the component
   4. add `const L = X_LOOP_LABELS[lang ?? "ar"];` at component top
   5. drop `ambText` from the "../shared" import

   Calls with non-literal args (templates with expressions) are left
   in place and reported for the t()-interpolation hand fix.
   Run: node scripts/q53-loops-codemod.mjs
   ============================================================ */
import fs from "fs";
import path from "path";
import ts from "typescript";

const ROOTS = [
  "src/components/animations/ambient/python",
  "src/components/animations/ambient/robotics",
];

function listLoopFiles() {
  const out = [];
  for (const root of ROOTS) {
    for (const f of fs.readdirSync(root)) {
      if (f.endsWith("-loop.tsx")) out.push(path.join(root, f));
    }
  }
  return out;
}

function keyFromEn(en, taken) {
  const words = en
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const build = (n) => {
    if (words.length === 0) return "s";
    const cased = words
      .slice(0, n)
      .map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1)))
      .join("");
    return /^[0-9]/.test(cased) ? "s" + cased : cased || "s";
  };
  for (let n = Math.min(3, words.length); n <= words.length + 1; n++) {
    let k = build(Math.min(n, Math.max(1, words.length)));
    if (!taken.has(k)) {
      taken.add(k);
      return k;
    }
    // try shorter prefixes before numeric suffixes
    for (let m = 2; m >= 1; m--) {
      const k2 = build(Math.min(m, words.length));
      if (!taken.has(k2)) {
        taken.add(k2);
        return k2;
      }
    }
    let i = 2;
    while (taken.has(k + i)) i++;
    taken.add(k + i);
    return k + i;
  }
  throw new Error("unreachable key derivation");
}

const litValue = (node) => {
  if (!node) return null;
  if (ts.isStringLiteral(node)) return node.text;
  if (
    ts.isTemplateExpression(node) === false &&
    ts.isTemplateLiteral(node) === false
  )
    return null;
  if (ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  return null; // templates WITH expressions → hand fix
};

function processFile(file) {
  const src = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

  /* locate the exported component and its lang binding */
  let compFn = null;
  sf.forEachChild((node) => {
    if (ts.isFunctionDeclaration(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
      compFn = node;
    }
  });
  if (!compFn || !compFn.name) return { file, status: "no-exported-fn" };
  const compName = compFn.name.text;

  const bindsLang =
    compFn.parameters.length === 1 &&
    ts.isObjectBindingPattern(compFn.parameters[0].name) &&
    compFn.parameters[0].name.elements.some(
      (e) => (e.propertyName ? e.propertyName.getText() : e.name.getText()) === "lang"
    );
  if (!bindsLang) return { file, status: "no-lang-binding" };

  /* collect ambText calls anywhere inside the component */
  const calls = [];
  const visit = (node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "ambText"
    ) {
      calls.push(node);
    }
    ts.forEachChild(node, visit);
  };
  visit(compFn);

  if (calls.length === 0) return { file, status: "no-calls" };

  const taken = new Set();
  const items = [];
  for (const c of calls) {
    if (c.arguments.length !== 3) return { file, status: "arity", at: c.getStart() };
    const ar = litValue(c.arguments[1]);
    const en = litValue(c.arguments[2]);
    if (ar === null || en === null)
      return { file, status: "non-literal-args", at: c.getStart(), text: c.getText().slice(0, 120) };
    items.push({ start: c.getStart(), end: c.getEnd(), ar, en, key: keyFromEn(en, taken) });
  }

  /* labels const name from file: rb-laws-loop.tsx → RB_LAWS_LOOP_LABELS */
  const base = path.basename(file, ".tsx");
  const constName = base.replace(/-/g, "_").toUpperCase() + "_LABELS";

  /* collision check for the type name */
  if (/type LoopLabels|interface LoopLabels/.test(src))
    return { file, status: "labels-type-collision" };

  /* apply edits bottom-up */
  const edits = [];
  for (const it of items) edits.push({ start: it.start, end: it.end, text: `L.${it.key}` });

  /* import fix: remove ambText from the "../shared" import */
  let importFixed = false;
  sf.forEachChild((node) => {
    if (
      ts.isImportDeclaration(node) &&
      node.moduleSpecifier.getText().includes("../shared") &&
      node.importClause?.namedBindings &&
      ts.isNamedImports(node.importClause.namedBindings)
    ) {
      const els = node.importClause.namedBindings.elements.filter(
        (e) => e.name.text !== "ambText"
      );
      const names = els.map((e) => e.getText());
      edits.push({
        start: node.getStart(),
        end: node.getEnd(),
        text: `import { ${names.join(", ")} } from "../shared";`,
      });
      importFixed = true;
    }
  });
  if (!importFixed) return { file, status: "no-shared-import" };

  /* labels block before the exported function (above its leading comments —
     use the line start of the function's first modifier/name token) */
  const fnStart = compFn.getStart();
  const lineStart = src.lastIndexOf("\n", fnStart) + 1;
  const labelEntriesAr = items.map((it) => `    ${it.key}: ${JSON.stringify(it.ar)},`).join("\n");
  const labelEntriesEn = items.map((it) => `    ${it.key}: ${JSON.stringify(it.en)},`).join("\n");
  const labelKeys = items.map((it) => `  ${it.key}: string;`).join("\n");
  const labelsBlock =
    `/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.\n` +
    `   Replaces the deleted ambText() helper; literals law enforced by eslint. */\n` +
    `type LoopLabels = {\n${labelKeys}\n};\n\n` +
    `export const ${constName}: Record<"ar" | "en", LoopLabels> = {\n` +
    `  ar: {\n${labelEntriesAr}\n  },\n` +
    `  en: {\n${labelEntriesEn}\n  },\n` +
    `};\n\n`;
  edits.push({ start: lineStart, end: lineStart, text: labelsBlock });

  /* const L after the component opening brace */
  const bodyStart = compFn.body.getStart() + 1; // right past "{"
  edits.push({ start: bodyStart, end: bodyStart, text: `\n  const L = ${constName}[lang ?? "ar"];` });

  edits.sort((a, b) => b.start - a.start);
  let out = src;
  for (const e of edits) out = out.slice(0, e.start) + e.text + out.slice(e.end);

  fs.writeFileSync(file, out);
  return { file, status: "ok", calls: items.length, constName };
}

const files = listLoopFiles();
let ok = 0;
for (const f of files) {
  const r = processFile(f);
  if (r.status === "ok") {
    ok++;
    console.log(`✓ ${r.file} — ${r.calls} calls → ${r.constName}`);
  } else {
    console.log(`✗ ${r.file} — ${r.status}${r.text ? " :: " + r.text : ""}`);
  }
}
console.log(`\n${ok}/${files.length} files migrated`);
