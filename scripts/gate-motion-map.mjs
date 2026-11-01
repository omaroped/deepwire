#!/usr/bin/env node
/* ============================================================
   S303 — Gate D: motion-map — Law #3 machine-checked
   "NO MEANINGLESS MOTION — every moving element maps to a named
   concept" (LAWS.md #3) stops being an assertion and becomes data:

     · content declares the concept's pedagogical vocabulary:
       motionIdeas: [{ id, ar, en, steps }]          (src/content/*)
     · every moving element claims one idea:
       data-motion-map="{elementId}:{ideaId[+ideaId…]}"

   Findings (ratchet, tests/motion/motion-map-baseline.json):
     unmapped    — a motion source with no claim (the decorative mover)
     tombstone   — a claim on an element that never moves (asserts a falsehood)
     dead-idea   — a declared idea no element ever visualizes (dead pedagogy)
     unknown-idea— a claim referencing an undeclared idea (ungoverned vocabulary)

   The parser/registry live in scripts/lib/motion-map-lib.mjs — ONE
   implementation shared with the S304 table generator, so the law
   and its report cannot drift. Full spec: docs/motion-quality-gates.md
   (Gate D). Fixture contract: tests/motion-map-fixture.test.mjs.

   Fixture mode: `node scripts/gate-motion-map.mjs <root>` scans a
   self-contained fixture tree (its own manifest + src/) with the
   baseline bypassed.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { ambientScanFiles, checkRegistry, parseMotionIdeas, scanScene } from "./lib/motion-map-lib.mjs";

const REPO = process.cwd();
const POSITIONAL = process.argv.slice(2).filter((a) => !a.startsWith("--"))[0];
const ROOT = path.resolve(POSITIONAL ?? "."); /* fixture-root override */
const UPDATE = process.argv.includes("--update-baseline");
const BASELINE = path.join(REPO, "tests", "motion", "motion-map-baseline.json");
const registryErrors = checkRegistry();

/* ---------- the gate over every concept ---------- */

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const findings = []; /* ratchetable */
const hard = []; /* never baselined: schema/claim-format errors */
let filesScanned = 0;
let sources = 0;
let mapped = 0;

for (const c of manifest.concepts) {
  const guided = path.join(ROOT, "src", "components", "animations", c.module, `${c.id}-scene.tsx`);
  /* ambient = the loop root + its sibling sub-modules (RB3-w5: the
     claims live on the real bodies in <id>-loop-*.tsx) */
  const ambientFiles = ambientScanFiles(ROOT, c.module, c.id);
  const content = path.join(ROOT, "src", "content", c.module, `${c.id}.ts`);

  const { ideas, schemaErrors } = parseMotionIdeas(content);
  const declared = new Set(ideas.map((x) => x.id));
  for (const e of schemaErrors) hard.push(`${c.id}: ${e}`);
  for (const idea of ideas) {
    for (const s of idea.steps) {
      if (!Number.isInteger(s) || s < 0 || s > 5) hard.push(`${c.id}: motionIdeas/${idea.id} step ${s} outside 0–5`);
    }
  }

  const claimed = new Set();
  for (const [kind, p] of [["guided", guided], ...ambientFiles.map((p) => ["ambient", p])]) {
    if (!fs.existsSync(p)) continue;
    filesScanned++;
    /* fixture scans fall back to the same relative position in the real
   repo — fixtures import the REAL shared components */
const mirror = path.join(REPO, path.relative(ROOT, path.dirname(p)));
const records = scanScene(fs.readFileSync(p, "utf8"), p, mirror);
    for (const rec of records) {
      const isMotion = rec.selfMotion || rec.hasSmilChild;
      if (rec.unmapped) {
        sources++;
        findings.push(`${kind}/${c.id}: unmapped ${rec.unmapped}`);
        continue;
      }
      if (isMotion) sources++;
      if (!rec.claim) continue;
      /* the claim format: elementId:ideaId[+ideaId…] */
      const cm = /^([a-z][a-z0-9-]*)\s*:\s*([a-z0-9+\-]+)$/.exec(rec.claim.trim());
      if (!cm) {
        hard.push(`${kind}/${c.id}: malformed data-motion-map "${rec.claim}" on ${rec.name} (want elementId:ideaId[+ideaId])`);
        continue;
      }
      const [, elementId, ideaList] = cm;
      const ideaIds = ideaList.split("+");
      if (isMotion) mapped++;
      for (const ideaId of ideaIds) {
        claimed.add(ideaId);
        if (!declared.has(ideaId)) {
          findings.push(`${kind}/${c.id}: unknown-idea ${ideaId} on ${elementId}`);
        }
      }
      if (!isMotion) {
        findings.push(`${kind}/${c.id}: tombstone ${elementId} (${rec.name} never moves)`);
      }
    }
  }

  if (declared.size) {
    for (const idea of ideas) {
      if (!claimed.has(idea.id)) findings.push(`${c.id}: dead-idea ${idea.id} (declared, never visualized)`);
    }
  }
}

/* ---------- verdict ---------- */

const FIXTURE = path.resolve(ROOT) !== path.resolve(REPO);
if (registryErrors.length) {
  console.error("✗ gate-motion-map: registry self-check FAILED (instrument truth)");
  for (const e of registryErrors) console.error("  ✗ " + e);
  process.exit(1);
}

if (UPDATE && !FIXTURE) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ generatedAt: "ratchet", count: findings.length, entries: findings }, null, 2) + "\n");
  console.log(`gate-motion-map: baseline updated — ${findings.length} finding(s)`);
  process.exit(0);
}

let baseline = { entries: [] };
try { baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")); } catch {}
const known = new Set(baseline.entries ?? []);
if (FIXTURE) known.clear(); /* the must-fail contract is always fresh */

const fresh = findings.filter((f) => !known.has(f));
if (fresh.length) {
  console.error(`✗ gate-motion-map: ${fresh.length} NEW finding(s) (baseline ${known.size})`);
  for (const f of fresh.slice(0, 12)) console.error("  ✗ " + f);
  if (fresh.length > 12) console.error(`  … and ${fresh.length - 12} more`);
  process.exit(1);
}
if (hard.length) {
  console.error(`✗ gate-motion-map: ${hard.length} schema/format error(s) — never baselined`);
  for (const h of hard.slice(0, 12)) console.error("  ✗ " + h);
  process.exit(1);
}
if (FIXTURE) {
  if (findings.length) {
    console.log(`gate-motion-map[fixture]: ${findings.length} finding(s):`);
    for (const f of findings) console.log("  · " + f);
  } else {
    console.log("gate-motion-map[fixture]: clean");
  }
  process.exit(0);
}
console.log(`✓ gate-motion-map: ${filesScanned} scene files — ${sources} motion sources, ${mapped} mapped; ${findings.length} known, 0 new; registry verified`);
