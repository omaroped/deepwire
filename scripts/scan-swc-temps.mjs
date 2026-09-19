#!/usr/bin/env node
/* ============================================================
   M85.1 — SWC orphan-tempvar bundle scanner (regression proof)
   SWC codegen can drop the `var` hoist for optional-chain temps
   (_ref, _$_name_part…) when `?.` + `??` sits in JSX positions.
   Scans every built JS chunk for USE of an undeclared SWC temp.

   Pass: zero orphans. Any hit = the production crash class.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.argv[2] ?? ".next/static/chunks");
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) walk(path.join(d, e.name));
    else if (e.name.endsWith(".js")) files.push(path.join(d, e.name));
  }
})(ROOT);

/* SWC temp var shapes: _ref, _refN, _$_ident_part.
   Exclusions: property access (e._ref / x?._ref), object-literal keys
   (_ref: C), and substring hits inside longer identifiers/strings
   (forward_ref). A temp USE reads `_ref.foo`, `(_ref)`, `_ref?…`. */
const TEMP_USE = /(?<![.\]?$_A-Za-z0-9"])(_\$_[A-Za-z0-9_$]+|_ref\d*)(?![\w:])/g;
const TEMP_DECL = /\b(?:var|let|const)\s+([A-Za-z0-9_$ ,]+?)(?=[;=])/g;

let orphans = 0;
const seen = new Map();
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  /* declared names anywhere in the chunk (incl. function params) */
  const declared = new Set();
  for (const m of src.matchAll(TEMP_DECL)) {
    for (const n of m[1].split(",")) {
      const t = n.trim();
      if (t) declared.add(t);
    }
  }
  for (const m of src.matchAll(/\(([^)]{0,300})\)\s*=>/g)) {
    for (const n of m[1].split(",")) {
      const t = n.trim().split(/[=:]/)[0].trim();
      if (t) declared.add(t);
    }
  }
  for (const m of src.matchAll(TEMP_USE)) {
    const name = m[1];
    if (declared.has(name)) continue;
    if (name === "_ref" && src.includes("var _ref")) continue;
    orphans++;
    const key = `${path.basename(f)}:${name}`;
    if (!seen.has(key)) {
      seen.set(key, true);
      const idx = m.index ?? 0;
      console.log(`ORPHAN ${key} :: …${src.slice(Math.max(0, idx - 60), idx + 60).replace(/\n/g, " ")}…`);
    }
  }
}

console.log(`\nscanned ${files.length} chunks under ${path.basename(ROOT)}`);
console.log(orphans === 0 ? "✅ ZERO orphan SWC temp vars" : `❌ ${orphans} orphan uses — production crash class!`);
process.exit(orphans === 0 ? 0 : 1);
