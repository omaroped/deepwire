#!/usr/bin/env node
/* ============================================================
   S304 — motion-map tables + the idea registry.

   Generates, for every manifest concept:
     docs/motion-map/{concept}.md   element → idea → step table
   plus the shared vocabulary registry:
     docs/motion-map/REGISTRY.md    canonical cross-concept ideas
                                    (src/content/motion-vocabulary.ts)
                                    + per-concept vocabularies + the
                                    cross-concept usage matrix

   GENERATED — edit scenes/content, not these files. gates:fast
   regenerates and `git diff --exit-code` fails on drift, so the
   tables cannot go stale silently (they feed the S305 SME review
   and the W7 contract assistant).

   Runs under bun (imports the TS vocabulary directly). The scene
   parser is the GATE's parser (scripts/lib/motion-map-lib.mjs) —
   the law and its report cannot disagree.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { ambientScanFiles, checkRegistry, parseMotionIdeas, scanScene } from "./lib/motion-map-lib.mjs";
import { MOTION_VOCABULARY } from "../src/content/motion-vocabulary.ts";

const REPO = process.cwd();
const OUT = path.join(REPO, "docs", "motion-map");
const manifest = JSON.parse(fs.readFileSync(path.join(REPO, "tests", "audit", "concept-manifest.json"), "utf8"));

const registryErrors = checkRegistry();
if (registryErrors.length) {
  console.error("✗ gen-motion-map: registry self-check FAILED");
  for (const e of registryErrors) console.error("  ✗ " + e);
  process.exit(1);
}

const GENERATED_HEADER = (kind, name) =>
  `<!-- generated — edit scenes, not this file (regenerate: bun run motion:map) -->\n\n# ${kind} · ${name}\n`;

fs.mkdirSync(OUT, { recursive: true });

/* per-concept data, collected for the registry too */
const conceptData = [];
const usage = new Map(); /* idea id → Set<concept id> */

for (const c of manifest.concepts) {
  const content = path.join(REPO, "src", "content", c.module, `${c.id}.ts`);
  const guided = path.join(REPO, "src", "components", "animations", c.module, `${c.id}-scene.tsx`);
  /* ambient = the loop root + its sibling sub-modules (RB3-w5: the
     claims live on the real bodies in <id>-loop-*.tsx) */
  const ambientFiles = ambientScanFiles(REPO, c.module, c.id);
  const { ideas } = parseMotionIdeas(content);
  const ideaById = new Map(ideas.map((i) => [i.id, i]));

  const rows = [];
  for (const [kind, p] of [["guided", guided], ...ambientFiles.map((p) => ["ambient", p])]) {
    if (!fs.existsSync(p)) continue;
    const records = scanScene(fs.readFileSync(p, "utf8"), p, path.dirname(p));
    for (const rec of records) {
      const isMotion = rec.selfMotion || rec.hasSmilChild;
      if (!isMotion) continue; /* tombstones are the GATE's business */
      if (!rec.claim) continue; /* unmapped sources are the GATE's business (baselined) */
      const { elementId, ideaIds } = rec.claim.match(/^([a-z][a-z0-9-]*):(.+)$/)
        ? { elementId: RegExp.$1, ideaIds: RegExp.$2.split("+") }
        : { elementId: "?", ideaIds: [] };
      const steps = [...new Set(ideaIds.flatMap((id) => ideaById.get(id)?.steps ?? []))].sort();
      rows.push({ kind, elementId, ideaIds, steps, carrier: rec.name });
      for (const id of ideaIds) {
        if (!usage.has(id)) usage.set(id, new Set());
        usage.get(id).add(c.id);
      }
    }
  }

  conceptData.push({ concept: c, ideas, rows });
}

/* ---------- per-concept tables ---------- */

let tables = 0;
for (const { concept: c, ideas, rows } of conceptData) {
  const lines = [];
  lines.push(GENERATED_HEADER(c.module, `${c.id} — ${c.title}`));
  lines.push(
    `Every row: a moving element, the idea it teaches, and which guided steps the idea serves. The S305 SME review asks exactly one question per row: *does the motion match the idea?*`
  );
  lines.push("");
  if (!ideas.length && !rows.length) {
    lines.push("> No `motionIdeas[]` declared for this concept yet — annotation is");
    lines.push("> progressive; the unmapped movers are carried by the gate's ratchet");
    lines.push("> baseline (`tests/motion/motion-map-baseline.json`) until mapped.");
    lines.push("");
  } else {
    lines.push("| scene | element | idea | teaches (steps) | carrier |");
    lines.push("|---|---|---|---|---|");
    for (const r of rows) {
      const teaches = r.ideaIds
        .map((id) => {
          const idea = ideas.find((i) => i.id === id);
          return idea ? `${idea.en}${r.steps.length ? ` (steps ${r.steps.join(", ")})` : " (ambient rhythm)"}` : `⚠ undeclared: ${id}`;
        })
        .join(" + ");
      lines.push(`| ${r.kind} | \`${r.elementId}\` | ${r.ideaIds.map((i) => `\`${i}\``).join(" + ")} | ${teaches} | ${r.carrier} |`);
    }
    lines.push("");
    const declaredNotShown = ideas.filter((i) => !rows.some((r) => r.ideaIds.includes(i.id)));
    if (declaredNotShown.length) {
      lines.push(`Declared but never visualized (the gate fails these as dead-ideas): ${declaredNotShown.map((i) => `\`${i.id}\``).join(", ")}`);
      lines.push("");
    }
  }
  fs.writeFileSync(path.join(OUT, `${c.id}.md`), lines.join("\n") + "\n");
  tables++;
}

/* ---------- the registry ---------- */

const reg = [];
reg.push("<!-- generated — edit src/content/motion-vocabulary.ts and the content files, not this file (regenerate: bun run motion:map) -->");
reg.push("");
reg.push("# Motion-idea registry (S304)");
reg.push("");
reg.push("The shared vocabulary of motion ideas. Canonical cross-concept ids live in");
reg.push("`src/content/motion-vocabulary.ts`; concept-local ideas live in each concept's");
reg.push("`motionIdeas[]`. A claim always references the concept's OWN declaration —");
reg.push("reuse a canonical id there when the concept visualizes a canonical idea.");
reg.push("");
reg.push("## Canonical cross-concept ideas");
reg.push("");
reg.push("| id | teaches (ar) | teaches (en) | visualized by |");
reg.push("|---|---|---|---|");
for (const v of MOTION_VOCABULARY) {
  const users = usage.get(v.id);
  reg.push(`| \`${v.id}\` | ${v.ar} | ${v.en} | ${users && users.size ? [...users].map((c) => `\`${c}\``).join(", ") : "— (reserved, not yet claimed)"} |`);
}
reg.push("");
reg.push("## Concept vocabularies");
reg.push("");
reg.push("| concept | ideas declared | claims |");
reg.push("|---|---|---|");
for (const { concept: c, ideas, rows } of conceptData) {
  if (!ideas.length) continue;
  reg.push(`| \`${c.id}\` | ${ideas.map((i) => `\`${i.id}\``).join(", ")} | ${rows.length} |`);
}
reg.push("");
reg.push("## Cross-concept usage (id → concepts, ≥2 = cross-concept)");
reg.push("");
const cross = [...usage.entries()].filter(([, set]) => set.size >= 2);
if (!cross.length) {
  reg.push("_None yet — canonical ids above are reserved; concepts adopt them as their");
  reg.push("motion is annotated. The detector is automatic: an id claimed by two concepts");
  reg.push("appears here._");
} else {
  for (const [id, set] of cross.sort((a, b) => b[1].size - a[1].size)) {
    reg.push(`- \`${id}\` → ${[...set].map((c) => `\`${c}\``).join(", ")}`);
  }
}
reg.push("");
fs.writeFileSync(path.join(OUT, "REGISTRY.md"), reg.join("\n") + "\n");

console.log(`gen-motion-map: ${tables} concept tables + REGISTRY.md (${MOTION_VOCABULARY.length} canonical ids)`);
