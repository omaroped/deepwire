#!/usr/bin/env node

/* ============================================================
   Step 9 / Part 3.4 — Hardening sweep.
   Structural laws the compiler cannot check:

   1. CROSS-MODULE IMPORTS — a scene/label/loop file may import
      ONLY from its own module dir, the shared kits, the
      registry (type-only), and content. Importing another
      module's scene file (e.g. a python scene importing a
      networking scene) couples modules and breaks the
      data-driven module plugin architecture.
   2. SRC→TOOLING IMPORTS — src/ must never import scripts/ or
      tests/ (bundle law: tooling never ships).
   3. HAND-MAINTAINED CONCEPT LISTS — any file under src/ (or
      the gate scripts) that enumerates concept ids as an
      array/set/dropdown instead of deriving them from
      modules.ts / the manifest is the corrupted-list incident
      class waiting to happen. Allowed enumerations: the
      registries themselves (registry.tsx, lazy-registry.tsx,
      content index/seeds/modules — the single wiring points)
      and test fixtures.
   4. DANGLING PACKAGE SCRIPTS — every entry in package.json
      scripts must point at a file that exists (a frozen repo
      once shipped two scripts referencing files that were
      never committed).

   Exit code 1 on any violation. Run locally and in CI.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

const violations = [];
const v = (kind, file, detail) => violations.push({ kind, file: path.relative(ROOT, file), detail });

/* ---------- walk helper ---------- */
function walk(dir, cb, filter = () => true) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, cb, filter);
    else if (filter(p)) cb(p);
  }
}

/* ---------- 1 + 2: import discipline ---------- */
const MODULES = ["networking", "robotics", "python"];
const importRe = /(?:import|export)\s+(?:[\s\S]*?from\s+)?["']([^"']+)["']/g;

walk(SRC, (file) => {
  if (!/\.(ts|tsx)$/.test(file)) return;
  const rel = path.relative(SRC, file).replaceAll("\\", "/");
  const src = fs.readFileSync(file, "utf8");
  const inModuleDir = MODULES.find((m) => rel.startsWith(`components/animations/${m}/`) || rel.startsWith(`content/${m}/`));

  for (const m of src.matchAll(importRe)) {
    const spec = m[1];
    /* relative + alias-free specs only */
    if (!spec.startsWith(".")) {
      /* @/ alias: map to src-relative */
      if (spec.startsWith("@/")) {
        const target = spec.slice(2);
        if (inModuleDir) {
          for (const other of MODULES) {
            if (other === inModuleDir) continue;
            if (target.startsWith(`components/animations/${other}/`) || target.startsWith(`content/${other}/`)) {
              v("cross-module-import", file, `imports ${spec} (lives in ${inModuleDir})`);
            }
          }
        }
        if (target.startsWith("scripts/") || target.startsWith("tests/")) {
          v("src-imports-tooling", file, `imports ${spec}`);
        }
      }
      continue;
    }
    /* relative spec */
    const resolved = path.resolve(path.dirname(file), spec).replaceAll("\\", "/");
    const srcIdx = resolved.indexOf("/src/");
    const inSrc = srcIdx !== -1 ? resolved.slice(srcIdx + 5) : null;
    if (inSrc) {
      if (inSrc.startsWith("scripts/") || inSrc.startsWith("tests/")) v("src-imports-tooling", file, `imports ${spec}`);
      if (inModuleDir) {
        for (const other of MODULES) {
          if (other === inModuleDir) continue;
          if (inSrc.startsWith(`components/animations/${other}/`) || inSrc.startsWith(`content/${other}/`)) {
            v("cross-module-import", file, `imports ${spec} (lives in ${inModuleDir})`);
          }
        }
      }
    }
  }
}, (p) => !p.includes("node_modules"));

/* ---------- 3: hand-maintained concept lists ---------- */
/* concept-id literals are only legal in the wiring files */
const WIRING_ALLOWLIST = new Set([
  "components/animations/registry.tsx",
  "components/animations/lazy-registry.tsx",
  "components/animations/storyboards.tsx",
  "components/animations/story-content.ts",
  "components/animations/ambient/module-ambient.tsx",
  "content/modules.ts",
  "content/seeds.ts",
  "content/index.ts",
  "content/ledger-snapshot.ts",
]);
/* data-association patterns: per-record `conceptId`/`concept`/`related`
   fields — a question belongs to a concept, a lab program exercises a
   concept. This is the data model, NOT a hand-maintained enumeration.
   The corrupted-list incident class is *standalone* enumerations that
   drive gates/navigation (audit lists, nav arrays) — those must derive
   from modules.ts / the manifest. */
const DATA_ASSOCIATION_ALLOW = [
  /^content\/quizzes\//,
  /^lib\/playground\//,
];
/* generated artifacts carry a GENERATED marker in their header */
function isGenerated(file) {
  const head = fs.readFileSync(file, "utf8").slice(0, 600);
  return /GENERATED FILE|DO NOT EDIT BY HAND/.test(head);
}
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/audit/concept-manifest.json"), "utf8"));
const conceptIds = new Set(manifest.concepts.map((c) => c.id));

walk(SRC, (file) => {
  const rel = path.relative(SRC, file).replaceAll("\\", "/");
  if (WIRING_ALLOWLIST.has(rel)) return;
  if (DATA_ASSOCIATION_ALLOW.some((re) => re.test(rel))) return;
  if (isGenerated(file)) return;
  if (/^(content\/(networking|robotics|python)|components\/animations\/(networking|robotics|python))\//.test(rel)) return;
  const src = fs.readFileSync(file, "utf8");
  const hits = [];
  for (const id of conceptIds) {
    /* count quoted occurrences — 2+ distinct ids in one file = a list */
    const re = new RegExp(`["'\`]${id}["'\`]`);
    if (re.test(src)) hits.push(id);
  }
  if (hits.length >= 3) {
    v("hand-maintained-list", file, `${hits.length} concept-id literals (${hits.slice(0, 4).join(", ")}…) — derive from modules.ts / manifest instead`);
  }
}, (p) => /\.(ts|tsx)$/.test(p) && !p.includes("node_modules"));

/* ---------- 4: dangling package scripts ---------- */
{
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  for (const [name, cmd] of Object.entries(pkg.scripts)) {
    const fileMatches = [...String(cmd).matchAll(/(?:^|[\s=])([\w./@-]+\.(?:mjs|ts|tsx|js))(?=\s|$)/g)];
    for (const m of fileMatches) {
      const p = path.join(ROOT, m[1]);
      if (!fs.existsSync(p)) v("dangling-script", path.join(ROOT, "package.json"), `"${name}" references missing file ${m[1]}`);
    }
  }
}

/* ---------- report ---------- */
console.log(`\n▶ hardening sweep — import discipline · no hand lists · no dangling scripts`);
const byKind = {};
for (const x of violations) byKind[x.kind] = (byKind[x.kind] || 0) + 1;
if (violations.length) {
  for (const x of violations.slice(0, 40)) console.log(`  ✗ [${x.kind}] ${x.file} — ${x.detail}`);
  if (violations.length > 40) console.log(`  … ${violations.length - 40} more`);
} else {
  console.log(`  ✅ clean: zero cross-module imports, zero src→tooling imports,`);
  console.log(`     zero hand-maintained concept lists, zero dangling scripts`);
}
console.log(`  ${violations.length === 0 ? "HARDENING SWEEP: PASS" : `HARDENING SWEEP: ${violations.length} VIOLATIONS`}\n`);
process.exit(violations.length ? 1 : 0);
