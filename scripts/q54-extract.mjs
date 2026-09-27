/* ============================================================
   Q5.4 (ADR-0015 D4) — codemod: extract Arabic-bearing string
   data out of .tsx into .ts companions (labels/texts trees).

   Mechanism (byte-preserving by construction — every moved
   string is a verbatim source-text slice):
   1. TOP-LEVEL MOVES: `const NAME = <pure-data>` containing
      Arabic (+ transitively-referenced local type/interface
      decls) move wholesale into the companion; the .tsx imports
      the consts (and any types it still references) back.
   2. IN-BODY EXTRACTS: a violating literal inside a function/
      JSX climbs to its maximal pure-data ancestor (Object/
      Array literal, string literal, as-const wrappers); that
      expression becomes `export const <FILE>_T<n>` in the
      companion and the occurrence is replaced by the identifier.
   3. JSXTEXT: decoded (`&quot;` etc.) + JSON.stringify'd into
      the companion; the child is replaced by `{NAME}`.

   Overlap law: once a range is replaced/deleted, any node inside
   it is skipped (no double extraction).

   Companion naming: <basename>-texts.ts, except the five
   NO_LABELS guided scenes (their inline X_SCENE_LABELS trees
   follow the *-labels.ts convention; registry import paths are
   updated separately).

   Leftover shapes (impure data, spread, template with foreign
   identifiers) are REPORTED, never silently mangled.
   ============================================================ */
import ts from "typescript";
import fs from "fs";
import path from "path";

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ROOT = process.cwd();

/* ---------- helpers ---------- */

function staticArabic(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return ARABIC.test(node.text);
  if (ts.isJsxText(node)) return ARABIC.test(node.text);
  if (ts.isTemplateExpression(node)) {
    if (node.text && ARABIC.test(node.text)) return true;
    return node.templateSpans.some((s) => s.literal.text && ARABIC.test(s.literal.text));
  }
  return false;
}

function hasArabic(node) {
  let found = false;
  const walk = (n) => {
    if (found || !n) return;
    if (staticArabic(n)) { found = true; return; }
    ts.forEachChild(n, walk);
  };
  walk(node);
  return found;
}

/** pure data: literals, arrays/objects thereof, parens, as/satisfies wrappers, keywords */
function isPureData(node) {
  if (!node) return false;
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return true;
  if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword || node.kind === ts.SyntaxKind.NullKeyword) return true;
  if (ts.isNoSubstitutionTemplateLiteral(node)) return true;
  if (ts.isTemplateExpression(node)) return node.templateSpans.every((s) => isPureData(s.expression));
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) return isPureData(node.expression);
  if (ts.isArrayLiteralExpression(node)) return node.elements.every((e) => !ts.isSpreadElement(e) && isPureData(e));
  if (ts.isObjectLiteralExpression(node)) {
    return node.properties.every((p) => {
      if (ts.isPropertyAssignment(p)) {
        const keyOk = ts.isIdentifier(p.name) || ts.isStringLiteral(p.name) || ts.isNumericLiteral(p.name);
        return keyOk && isPureData(p.initializer);
      }
      if (ts.isShorthandPropertyAssignment(p)) return true;
      return false;
    });
  }
  return false;
}

function decodeEntities(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

const sanitize = (s) => s.replace(/[^A-Za-z0-9]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "").toUpperCase();

/* ---------- per-file transform ---------- */

function processFile(rel, companionFor) {
  const abs = path.join(ROOT, rel);
  const src = fs.readFileSync(abs, "utf8");
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const base = path.basename(rel).replace(/\.tsx$/, "");
  const companionName = companionFor(base, rel);
  const edits = []; // {start, end, text}
  const moved = []; // {text, kind, name}
  const extracts = []; // {name, declText}
  const leftovers = [];
  const movedRanges = [];
  const replacedRanges = [];

  const inRanges = (ranges, node) => ranges.some(([s, e]) => node.getStart(sf) >= s && node.getEnd() <= e);

  // ---- 1. top-level moves ----
  const typeDecls = new Map();
  for (const st of sf.statements) {
    if (ts.isTypeAliasDeclaration(st) || ts.isInterfaceDeclaration(st) || ts.isEnumDeclaration(st)) {
      typeDecls.set(st.name.text, st);
    }
  }
  const movedTypeNames = new Set();
  function queueType(name) {
    if (movedTypeNames.has(name)) return;
    const st = typeDecls.get(name);
    if (!st) return;
    movedTypeNames.add(name);
    moved.push({ text: st.getFullText(sf), name, kind: "type" });
    edits.push({ start: st.getFullStart(), end: st.getEnd(), text: "" });
    movedRanges.push([st.getFullStart(), st.getEnd()]);
    const body = st.getText(sf);
    for (const t of typeDecls.keys()) if (new RegExp(`\\b${t}\\b`).test(body)) queueType(t);
  }

  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st) || st.declarationList.declarations.length !== 1) continue;
    const decl = st.declarationList.declarations[0];
    if (decl.initializer && isPureData(decl.initializer) && hasArabic(decl.initializer)) {
      let text = st.getFullText(sf);
      const name = decl.name.getText(sf);
      // the companion must export every moved const so the .tsx can import it back
      if (!st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
        text = text.replace(/\bconst\b/, "export const");
      }
      moved.push({ text, name, kind: "const" });
      edits.push({ start: st.getFullStart(), end: st.getEnd(), text: "" });
      movedRanges.push([st.getFullStart(), st.getEnd()]);
      const ann = decl.type ? decl.type.getText(sf) : "";
      for (const t of typeDecls.keys()) if (new RegExp(`\\b${t}\\b`).test(ann)) queueType(t);
    }
  }

  // ---- 2. in-body extracts + 3. JSXText ----
  let counter = 0;
  const prefix = sanitize(base);

  function climbMaximal(node) {
    let cur = node;
    for (;;) {
      const p = cur.parent;
      if (!p) break;
      if (ts.isPropertyAssignment(p) && p.initializer === cur) { cur = p; continue; }
      if (ts.isObjectLiteralExpression(p) || ts.isArrayLiteralExpression(p) || ts.isParenthesizedExpression(p)) { cur = p; continue; }
      if ((ts.isAsExpression(p) || ts.isSatisfiesExpression(p)) && p.expression === cur) { cur = p; continue; }
      break;
    }
    return cur;
  }

  function visit(node) {
    if (inRanges(movedRanges, node) || inRanges(replacedRanges, node)) return;

    if (ts.isJsxText(node) && ARABIC.test(node.text) && node.getText(sf).trim() !== "") {
      counter += 1;
      const name = `${prefix}_X${counter}`;
      extracts.push({ name, declText: `export const ${name} = ${JSON.stringify(decodeEntities(node.getText(sf)))};` });
      edits.push({ start: node.getStart(sf), end: node.getEnd(), text: `{${name}}` });
      replacedRanges.push([node.getStart(sf), node.getEnd()]);
      return;
    }
    if (staticArabic(node)) {
      if (ts.isTemplateExpression(node) && !isPureData(node)) {
        leftovers.push({ line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1, why: "template with non-data holes" });
        ts.forEachChild(node, visit);
        return;
      }
      const maximal = climbMaximal(node);
      if (!isPureData(maximal)) {
        leftovers.push({ line: sf.getLineAndCharacterOfPosition(maximal.getStart(sf)).line + 1, why: "impure maximal ancestor" });
        ts.forEachChild(node, visit);
        return;
      }
      counter += 1;
      const name = `${prefix}_T${counter}`;
      extracts.push({ name, declText: `export const ${name} = ${maximal.getText(sf)};` });
      const p = maximal.parent;
      let repText = name;
      if (ts.isJsxAttribute(p)) repText = `{${name}}`; // bare string attribute value
      edits.push({ start: maximal.getStart(sf), end: maximal.getEnd(), text: repText });
      replacedRanges.push([maximal.getStart(sf), maximal.getEnd()]);
      return;
    }
    ts.forEachChild(node, visit);
  }
  ts.forEachChild(sf, visit);

  if (!moved.length && !extracts.length) {
    return { rel, changed: false, leftovers };
  }

  // ---- apply edits (descending) ----
  let out = src;
  for (const e of [...edits].sort((a, b) => b.start - a.start)) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }

  // ---- companion: imports for FOREIGN type references ----
  // moved consts/types may reference types imported by the .tsx (e.g. SandboxSpec);
  // copy those import specifiers into the companion (same relative specifier works —
  // companion lives in the same directory).
  const foreignTypes = new Set();
  const movedTexts = moved.map((m) => m.text).join("\n");
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause) continue;
    const imported = [];
    if (st.importClause.name) imported.push(st.importClause.name.text);
    if (st.importClause.namedBindings && ts.isNamedImports(st.importClause.namedBindings)) {
      for (const el of st.importClause.namedBindings.elements) imported.push(el.name.text);
    }
    for (const n of imported) {
      if (new RegExp(`\\b${n}\\b`).test(movedTexts) && !typeDecls.has(n) && !movedTypeNames.has(n) && !moved.some((m) => m.kind === "const" && m.name === n)) {
        foreignTypes.add(`type { ${n} } from "${st.moduleSpecifier.text}"`);
      }
    }
  }

  // ---- write companion (merge if it already exists) ----
  const companionPath = path.join(path.dirname(abs), companionName);
  const head = `/* Q5.4 (ADR-0015 D4): extracted from ${path.basename(rel)} —\n   Arabic truth + EN mirror live here; the component renders by reference.\n   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */\n`;
  const wanted = [
    ...moved.filter((m) => m.kind === "type").map((m) => ({ name: m.name, text: m.text.trimStart() })),
    ...moved.filter((m) => m.kind === "const").map((m) => ({ name: m.name, text: m.text.trimStart() })),
    ...extracts.map((e) => ({ name: e.name, text: e.declText })),
  ];
  if (fs.existsSync(companionPath)) {
    const existing = fs.readFileSync(companionPath, "utf8");
    const add = [];
    let cursor = 0;
    for (const w of wanted) {
      if (existing.includes(w.text)) { cursor++; continue; } // byte-identical duplicate — skip
      if (new RegExp(`\\b(?:const|type|interface|enum) ${w.name}\\b`).test(existing)) {
        w.name = `${w.name}_B${cursor}`; // same name, different body — suffix, report
        w.text = w.text.replace(new RegExp(`\\b${w.name.replace(/_B\d+$/, "")}\\b`), w.name);
        console.log(`    MERGE-SUFFIX: ${w.name} in ${companionName}`);
      }
      add.push(w.text);
    }
    if (add.length) fs.writeFileSync(companionPath, existing + "\n" + add.join("\n\n") + "\n");
  } else {
    let text = head;
    for (const f of foreignTypes) text += `import ${f};\n`;
    if (foreignTypes.size) text += "\n";
    for (const w of wanted) text += w.text + "\n\n";
    fs.writeFileSync(companionPath, text);
  }

  // ---- synthesize import in .tsx ----
  const constNames = [...moved.filter((m) => m.kind === "const").map((m) => m.name), ...extracts.map((e) => e.name)];
  const typeNames = [...movedTypeNames].filter((t) => new RegExp(`\\b${t}\\b`).test(out));
  const specs = [...new Set([...constNames, ...typeNames.map((t) => `type ${t}`)])];
  if (specs.length) {
    const importLine = `import { ${specs.join(", ")} } from "./${companionName.replace(/\.ts$/, "")}";`;
    const importMatches = [...out.matchAll(/^import[\s\S]*?from\s+"[^"]+";[ \t]*$/gm)];
    if (importMatches.length) {
      const last = importMatches[importMatches.length - 1];
      const pos = last.index + last[0].length;
      out = out.slice(0, pos) + "\n" + importLine + out.slice(pos);
    } else {
      out = importLine + "\n\n" + out;
    }
  }

  fs.writeFileSync(abs, out);
  return {
    rel,
    changed: true,
    companion: companionName,
    movedConsts: moved.filter((m) => m.kind === "const").map((m) => m.name),
    movedTypes: [...movedTypeNames],
    extracts: extracts.length,
    leftovers,
  };
}

/* ---------- driver ---------- */

const plan = JSON.parse(fs.readFileSync(new URL("./q54-plan.json", import.meta.url), "utf8"));
const results = [];
for (const entry of plan) {
  const r = processFile(entry.file, () => entry.companionFor);
  results.push(r);
  const tag = r.changed ? "OK " : "—  ";
  console.log(`${tag} ${r.rel}  companion=${r.companion ?? "-"} moved=${r.movedConsts?.length ?? 0} types=${r.movedTypes?.length ?? 0} extracts=${r.extracts ?? 0} leftovers=${r.leftovers?.length ?? 0}`);
  if (r.leftovers?.length) r.leftovers.forEach((l) => console.log(`    LEFTOVER line ${l.line}: ${l.why}`));
}
fs.writeFileSync(new URL("./q54-report.json", import.meta.url), JSON.stringify(results, null, 2));
console.log("\nDONE");
