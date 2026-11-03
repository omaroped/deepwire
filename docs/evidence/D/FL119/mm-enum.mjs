import fs from "node:fs";
import path from "node:path";
import { ambientScanFiles, parseMotionIdeas, scanScene } from "/home/user_skills/.deepwire/w0b/deepwire/scripts/lib/motion-map-lib.mjs";

const ROOT = "/home/user_skills/.deepwire/w0b/deepwire";
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/audit/concept-manifest.json"), "utf8"));
const baseline = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/motion/motion-map-baseline.json"), "utf8"));
const known = new Set(baseline.entries ?? []);

const rows = [];
for (const c of manifest.concepts) {
  const guided = path.join(ROOT, "src/components/animations", c.module, `${c.id}-scene.tsx`);
  const ambientFiles = ambientScanFiles(ROOT, c.module, c.id);
  const content = path.join(ROOT, "src/content", c.module, `${c.id}.ts`);
  const { ideas } = parseMotionIdeas(content);
  const declared = new Set(ideas.map((x) => x.id));
  const claimed = new Set();
  for (const [kind, p] of [["guided", guided], ...ambientFiles.map((p) => ["ambient", p])]) {
    if (!fs.existsSync(p)) continue;
    const mirror = path.join(ROOT, path.relative(ROOT, path.dirname(p)));
    const records = scanScene(fs.readFileSync(p, "utf8"), p, mirror);
    for (const rec of records) {
      const isMotion = rec.selfMotion || rec.hasSmilChild;
      if (rec.unmapped) {
        const f = `${kind}/${c.id}: unmapped ${rec.unmapped}`;
        rows.push({ f, fresh: !known.has(f), kind, id: c.id, file: path.relative(ROOT, p), line: rec.line, cap: rec.unmapped, carrier: rec.name });
        continue;
      }
      if (!rec.claim) continue;
      const cm = /^([a-z][a-z0-9-]*)\s*:\s*([a-z0-9+\-]+)$/.exec(rec.claim.trim());
      if (!cm) continue;
      for (const ideaId of cm[2].split("+")) {
        claimed.add(ideaId);
        const f = `${kind}/${c.id}: unknown-idea ${ideaId} on ${cm[1]}`;
        if (!declared.has(ideaId)) rows.push({ f, fresh: !known.has(f), kind, id: c.id, file: path.relative(ROOT, p), line: rec.line, cap: `unknown-idea ${ideaId}`, carrier: cm[1] });
      }
      if (!isMotion) {
        const f = `${kind}/${c.id}: tombstone ${cm[1]} (${rec.name} never moves)`;
        rows.push({ f, fresh: !known.has(f), kind, id: c.id, file: path.relative(ROOT, p), line: rec.line, cap: `tombstone ${cm[1]}`, carrier: cm[1] });
      }
    }
  }
  if (declared.size) for (const idea of ideas) {
    if (!claimed.has(idea.id)) {
      const f = `${c.id}: dead-idea ${idea.id} (declared, never visualized)`;
      rows.push({ f, fresh: !known.has(f), kind: "guided", id: c.id, file: path.relative(ROOT, content), line: 0, cap: `dead-idea ${idea.id}`, carrier: "-" });
    }
  }
}
const fresh = rows.filter(r => r.fresh);
console.log(`total findings ${rows.length}, fresh ${fresh.length}`);
for (const r of fresh) console.log(`${r.f}\n    file=${r.file} line=${r.line} carrier=${r.carrier}`);
