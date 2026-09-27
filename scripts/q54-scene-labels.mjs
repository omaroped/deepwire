/* ============================================================
   Q5.4 follow-up — scene-labels plumbing completion.
   1. registry.tsx: static imports of *_SCENE_LABELS whose trees
      moved to companions re-point to the companion module.
   2. lazy-registry.tsx: dynamic m.X_SCENE_LABELS rides on the
      scene module — each touched scene .tsx gains a one-line
      re-export `export { X } from "./<companion>";` so the
      lazy mapper keeps fetching component + labels together.
   ============================================================ */
import ts from "typescript";
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const ARROOT = path.join(ROOT, "src/components/animations");
const report = JSON.parse(fs.readFileSync(new URL("./q54-report.json", import.meta.url), "utf8"));
// source rel → companion file name
const companionOf = new Map();
for (const r of report) if (r.companion) companionOf.set(r.rel, r.companion);

const SCENE_LABELS = /_SCENE_LABELS$/;

/* ---- 1. registry static re-pointing ---- */
{
  const rel = "src/components/animations/registry.tsx";
  const abs = path.join(ROOT, rel);
  const src = fs.readFileSync(abs, "utf8");
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  const newImports = new Set();
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause?.namedBindings || !ts.isNamedImports(st.importClause.namedBindings)) continue;
    const els = st.importClause.namedBindings.elements;
    const keep = [], repoint = [];
    for (const el of els) (SCENE_LABELS.test(el.name.text) ? repoint : keep).push(el.name.text);
    if (!repoint.length) continue;
    const mod = st.moduleSpecifier.text;
    const sourceRel = "src/components/animations/" + mod.replace(/^\.\//, "") + ".tsx";
    const companion = companionOf.get(sourceRel);
    if (!companion) continue; // tree did not move (labels file module) — leave as-is
    newImports.add(`import { ${repoint.join(", ")} } from "./${companion.replace(/\.ts$/, "")}";`);
    edits.push(keep.length
      ? { start: st.getStart(sf), end: st.getEnd(), text: `import { ${keep.join(", ")} } from "${mod}";` }
      : { start: st.getFullStart(), end: st.getEnd(), text: "" });
  }
  if (newImports.size) {
    let out = src;
    for (const e of [...edits].sort((a, b) => b.start - a.start)) out = out.slice(0, e.start) + e.text + out.slice(e.end);
    const importMatches = [...out.matchAll(/^import[\s\S]*?from\s+"[^"]+";[ \t]*$/gm)];
    const last = importMatches[importMatches.length - 1];
    const pos = last.index + last[0].length;
    for (const line of newImports) out = out.slice(0, pos) + "\n" + line + out.slice(pos);
    fs.writeFileSync(abs, out);
    console.log(`${rel}: repointed ${newImports.size} static scene-labels imports`);
  } else {
    console.log(`${rel}: no static re-points needed`);
  }
}

/* ---- 2. lazy-registry dynamic → re-export in source .tsx ---- */
{
  const rel = "src/components/animations/lazy-registry.tsx";
  const abs = path.join(ROOT, rel);
  const src = fs.readFileSync(abs, "utf8");
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  // moved const name → {sourceRel, companion}
  const movedByName = new Map();
  for (const r of report) {
    if (!r.companion) continue;
    for (const n of r.movedConsts ?? []) movedByName.set(n, { sourceRel: r.rel, companion: r.companion });
  }
  const reexports = new Map(); // sourceRel → Set(line)
  const visit = (node) => {
    if (ts.isPropertyAccessExpression(node) && node.expression.getText(sf) === "m") {
      const wanted = node.name.text;
      const moved = movedByName.get(wanted);
      if (moved) {
        let cur = node;
        let mod = null;
        while (cur) {
          if (ts.isCallExpression(cur)) {
            const ex = cur.expression;
            if (ex.kind === ts.SyntaxKind.ImportKeyword) { mod = cur.arguments[0].text; break; }
            if (ts.isPropertyAccessExpression(ex) && ex.name.text === "then" &&
                ts.isCallExpression(ex.expression) && ex.expression.expression.kind === ts.SyntaxKind.ImportKeyword) {
              mod = ex.expression.arguments[0].text; break;
            }
          }
          cur = cur.parent;
        }
        if (mod) {
          const sourceRel = "src/components/animations/" + mod.replace(/^\.\//, "") + ".tsx";
          if (sourceRel === moved.sourceRel) {
            if (!reexports.has(sourceRel)) reexports.set(sourceRel, new Set());
            reexports.get(sourceRel).add(`export { ${wanted} } from "./${moved.companion.replace(/\.ts$/, "")}";`);
          } else {
            console.log(`  WARN ${wanted}: dynamic import targets ${sourceRel} but const moved from ${moved.sourceRel}`);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  ts.forEachChild(sf, visit);
  for (const [sourceRel, lines] of reexports) {
    const absSrc = path.join(ROOT, sourceRel);
    let text = fs.readFileSync(absSrc, "utf8");
    for (const line of lines) {
      if (text.includes(line)) continue;
      text = text.replace(/^(import[\s\S]*?from\s+"[^"]+";[ \t]*)$/m, (m0) => m0 + "\n" + line);
      if (!text.includes(line)) text = line + "\n" + text; // fallback: top
    }
    fs.writeFileSync(absSrc, text);
    console.log(`${sourceRel}: +re-export ${[...lines].join(" | ")}`);
  }
}
console.log("done");
