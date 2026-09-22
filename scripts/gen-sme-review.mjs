#!/usr/bin/env node
/* ============================================================
   S305 — the SME review protocol: per-concept review sheets.

   For every manifest concept, seeds docs/sme-review/{concept}.md:
     · the concept title (AR/EN) and the PLAYING-SCENE deep links
       (guided + loop) — the reviewer needs no dev tooling;
     · the claim rows from the SAME parser as the gate and the
       S304 tables (scripts/lib/motion-map-lib.mjs) — the law and
       its review material cannot disagree;
     · an empty verdict column (OK / NOTE / FIX / DEFER) and a
       findings section — HAND-FILED, the review's record.

   Sheets are working documents: the generator only seeds MISSING
   sheets (--force re-seeds deliberately); filed verdicts and the
   reviewer line are never overwritten. docs/sme-review/STATUS.md
   IS regenerated truth: annotation + review coverage at a glance.

   Runs under bun. `bun run review:gen`.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { checkRegistry, parseMotionIdeas, scanScene } from "./lib/motion-map-lib.mjs";

const REPO = process.cwd();
const OUT = path.join(REPO, "docs", "sme-review");
const FORCE = process.argv.includes("--force");
const manifest = JSON.parse(fs.readFileSync(path.join(REPO, "tests", "audit", "concept-manifest.json"), "utf8"));

const registryErrors = checkRegistry();
if (registryErrors.length) {
  console.error("✗ gen-sme-review: registry self-check FAILED");
  for (const e of registryErrors) console.error("  ✗ " + e);
  process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });

/* ---------- collect rows per concept (same filter as S304 tables) ---------- */

function conceptRows(c, ideaById) {
  const guided = path.join(REPO, "src", "components", "animations", c.module, `${c.id}-scene.tsx`);
  const ambient = path.join(REPO, "src", "components", "animations", "ambient", c.module, `${c.id}-loop.tsx`);
  const rows = [];
  for (const [kind, p] of [["guided", guided], ["ambient", ambient]]) {
    if (!fs.existsSync(p)) continue;
    const records = scanScene(fs.readFileSync(p, "utf8"), p, path.dirname(p));
    for (const rec of records) {
      if (!(rec.selfMotion || rec.hasSmilChild)) continue; /* tombstones are the GATE's business */
      if (!rec.claim) continue; /* unmapped sources are the GATE's business (baselined) */
      const m = rec.claim.match(/^([a-z][a-z0-9-]*):(.+)$/);
      const elementId = m ? m[1] : "?";
      const ideaIds = m ? m[2].split("+") : [];
      const steps = [...new Set(ideaIds.flatMap((id) => ideaById.get(id)?.steps ?? []))].sort();
      rows.push({ kind, elementId, ideaIds, steps, carrier: rec.name });
    }
  }
  return rows;
}

/* ---------- seed sheets (never clobber) ---------- */

let seeded = 0;
let kept = 0;
for (const c of manifest.concepts) {
  const sheetPath = path.join(OUT, `${c.id}.md`);
  if (fs.existsSync(sheetPath) && !FORCE) {
    kept++;
    continue;
  }

  const content = path.join(REPO, "src", "content", c.module, `${c.id}.ts`);
  const { ideas } = fs.existsSync(content) ? parseMotionIdeas(content) : { ideas: [] };
  const ideaById = new Map(ideas.map((i) => [i.id, i]));
  const rows = conceptRows(c, ideaById);

  const lines = [];
  lines.push(`<!-- seeded by bun run review:gen — verdicts & findings below the table are HAND-FILED -->`);
  lines.push("");
  lines.push(`# SME review · ${c.module} · ${c.id} — ${c.title}`);
  lines.push("");
  lines.push(`**Play the scene:** [guided](/?m=${c.module}&c=${c.id}&mode=guided) · [loop](/?m=${c.module}&c=${c.id}&mode=loop) — ${c.titleEn}`);
  lines.push("");
  if (!ideas.length && !rows.length) {
    lines.push("> **Not yet annotated.** No `motionIdeas[]` is declared and no claim is mapped;");
    lines.push("> the gate's ratchet baseline (`tests/motion/motion-map-baseline.json`) carries the");
    lines.push("> unmapped movers. Review this concept AFTER annotation lands — verdicts on an");
    lines.push("> unmapped scene would review a claim that does not exist yet.");
    lines.push("");
  } else {
    lines.push(`Four questions per row: match · timing · readability · no false claims (docs/sme-review/PROTOCOL.md).`);
    lines.push("");
    lines.push("| scene | element | idea | teaches (steps) | carrier | verdict |");
    lines.push("|---|---|---|---|---|---|");
    for (const r of rows) {
      const teaches = r.ideaIds
        .map((id) => {
          const idea = ideas.find((i) => i.id === id);
          return idea ? `${idea.en}${r.steps.length ? ` (steps ${r.steps.join(", ")})` : " (ambient rhythm)"}` : `⚠ undeclared: ${id}`;
        })
        .join(" + ");
      lines.push(`| ${r.kind} | \`${r.elementId}\` | ${r.ideaIds.map((i) => `\`${i}\``).join(" + ")} | ${teaches} | ${r.carrier} |  |`);
    }
    lines.push("");
  }
  lines.push(`## Findings`);
  lines.push("");
  lines.push(`<!-- file per PROTOCOL.md verdict vocabulary; one bullet per finding: verdict · row · what · action -->`);
  lines.push("");
  lines.push(`reviewer: _pending_`);
  lines.push("");

  fs.writeFileSync(sheetPath, lines.join("\n") + "\n");
  seeded++;
}

/* ---------- STATUS.md (regenerated truth) ---------- */

const reviewed = [];
const status = [];
status.push(`<!-- generated — regenerate: bun run review:gen -->`);
status.push("");
status.push(`# SME review status (S305)`);
status.push("");
status.push(`Protocol: docs/sme-review/PROTOCOL.md · sheets: docs/sme-review/{concept}.md (seeded, verdicts hand-filed).`);
status.push("");
status.push(`| concept | module | annotated | rows | sheet | reviewed |`);
status.push(`|---|---|---|---|---|---|`);
for (const c of manifest.concepts) {
  const content = path.join(REPO, "src", "content", c.module, `${c.id}.ts`);
  const { ideas } = fs.existsSync(content) ? parseMotionIdeas(content) : { ideas: [] };
  const ideaById = new Map(ideas.map((i) => [i.id, i]));
  const rows = conceptRows(c, ideaById);
  const annotated = ideas.length > 0;
  const sheetPath = path.join(OUT, `${c.id}.md`);
  const sheet = fs.existsSync(sheetPath);
  let reviewer = "";
  if (sheet) {
    const m = fs.readFileSync(sheetPath, "utf8").match(/^reviewer:\s*(.+)$/m);
    if (m && !/_pending_/.test(m[1])) {
      reviewer = m[1].trim();
      reviewed.push(c.id);
    }
  }
  status.push(`| \`${c.id}\` | ${c.module} | ${annotated ? `${ideas.length} ideas` : "—"} | ${rows.length || "—"} | ${sheet ? "✓" : "✗"} | ${reviewer || "pending"} |`);
}
status.push("");
status.push(`**Reviewed:** ${reviewed.length}/62 — ${reviewed.length ? reviewed.join(", ") : "none yet"}.`);
status.push("");

fs.writeFileSync(path.join(OUT, "STATUS.md"), status.join("\n") + "\n");

console.log(`✓ gen-sme-review: seeded ${seeded}, kept ${kept} (filed sheets untouched) · STATUS.md refreshed · reviewed ${reviewed.length}/62`);
if (!seeded && !kept) {
  console.error("✗ gen-sme-review: no concepts processed — manifest empty?");
  process.exit(1);
}
