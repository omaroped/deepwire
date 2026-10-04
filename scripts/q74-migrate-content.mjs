/* ============================================================
   Q7.4 / ADR-0017 D5 — the content migration tool.

   bun scripts/q74-migrate-content.mjs [--write]

   For every concept whose content.yaml still carries the
   TRANSITIONAL pointer form ({ record, export } into
   src/content/**), this tool:

     1. imports the original record (the parity reference),
     2. proves it is pure data (leaf scan + YAML round-trip),
     3. converts it into the package authoring form
        ({ ar, en, steps, loop, motionIdeas? } — paragraphs /
        gloss vocabulary), mirroring the inverse of
        src/lib/course-package/content-record.ts,
     4. PRE-VERIFIES byte-parity: recordFromPackage(course,
        { meta, content }) must deep-equal the original record
        (the ONE documented exception: the legacy meta.order field
        — dead data, zero runtime consumers, pinned global 1..17
        in the 15 drone records by scripts/validate-drones-*.mjs
        while meta.yaml carries the per-phase position; the
        migration never rewrites either side),
     5. writes courses/<id>/concepts/<cid>/content.yaml
        (--write; otherwise a dry-run report),
     6. re-reads the written YAML and re-verifies parity.

   Any failure aborts the run with a named message — fail-closed,
   same contract as the D3 CLI. The original src/content record
   files stay in place: they are the parity references AND live
   imports of src/content/index.ts (the /api/explain server
   module), scripts/gen-concept-manifest.ts, the phone proto, and
   the scan-course-numbers governed-numbers gate.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import YAML from "yaml";
import { assembleAll } from "../src/lib/course-package/assemble";
import { recordFromPackage } from "../src/lib/course-package/content-record";

const WRITE = process.argv.includes("--write");
const ROOT = path.resolve("courses");

function deepEqual(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((x, i) => deepEqual(x, b[i]));
  }
  if (a && b && typeof a === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => k in b && deepEqual(a[k], b[k]));
  }
  return false;
}

/* record value → package authoring form (key order = the emitted file's) */
function toPackageContent(rec) {
  const half = (c) => ({
    title: c.title,
    tagline: c.tagline,
    body: {
      paragraphs: [...c.overview],
      analogy: { title: c.analogy.title, text: c.analogy.text },
      keyTerms: c.keyTerms.map((t) => ({ term: t.term, gloss: t.ar, definition: t.definition })),
      realWorld: [...c.realWorld],
    },
  });
  const out = { ar: half(rec.ar), en: half(rec.en), steps: rec.steps, loop: rec.loop };
  if (rec.motionIdeas !== undefined) out.motionIdeas = rec.motionIdeas;
  return out;
}

function isPlainData(v, at, out) {
  if (v === null) return out;
  const t = typeof v;
  if (t === "string" || t === "number" || t === "boolean") return out;
  if (t !== "object") { out.push(`${at}: ${t}`); return out; }
  if (Array.isArray(v)) { v.forEach((x, i) => isPlainData(x, `${at}[${i}]`, out)); return out; }
  const proto = Object.getPrototypeOf(v);
  if (proto !== Object.prototype && proto !== null) { out.push(`${at}: non-plain object`); return out; }
  for (const [k, x] of Object.entries(v)) isPlainData(x, `${at}.${k}`, out);
  return out;
}

const packages = assembleAll(ROOT);
if (packages.size === 0) {
  console.error("q74-migrate — no course packages found");
  process.exit(1);
}

let migrated = 0, kept = 0, failed = 0;
const failures = [];

for (const [dirId, pkg] of packages) {
  const course = pkg.course;
  for (const concept of pkg.concepts) {
    const cid = concept.meta.id;
    const content = concept.content;
    if (content && (content.record !== undefined || content.story !== undefined)) {
      /* transitional pointer → migrate */
      const relModule = String(content.record).replace(/^content\//, "");
      const recPath = path.resolve("src", `${String(content.record)}.ts`);
      if (!fs.existsSync(recPath)) {
        failures.push(`${dirId}/${cid}: record module src/${String(content.record)}.ts not found`);
        failed++;
        continue;
      }
      const mod = await import(pathToFileURL(recPath).href);
      const rec = mod[content.export];
      if (!rec) {
        failures.push(`${dirId}/${cid}: export "${content.export}" missing in src/${String(content.record)}.ts`);
        failed++;
        continue;
      }
      const leaf = isPlainData(rec, cid, []);
      if (leaf.length) {
        failures.push(`${dirId}/${cid}: NOT pure data — ${leaf.slice(0, 3).join("; ")}`);
        failed++;
        continue;
      }
      let rtOk = true;
      try {
        if (!deepEqual(YAML.parse(YAML.stringify(rec, { lineWidth: 0 })), rec)) {
          failures.push(`${dirId}/${cid}: YAML round-trip diverges`);
          rtOk = false;
        }
      } catch (e) {
        failures.push(`${dirId}/${cid}: YAML ${String(e.message).split("\n")[0]}`);
        rtOk = false;
      }
      if (!rtOk) { failed++; continue; }

      const pkgContent = toPackageContent(rec);
      /* meta.order is the ONE documented exception (see header):
         legacy global position in 15 drone records vs the per-phase
         meta.yaml datum. Strip it on BOTH sides; every other field
         (incl. phase, module, minutes, difficulty) must match. */
      const stripOrder = (r) => {
        const { order: _dead, ...meta } = r.meta;
        return { ...r, meta };
      };
      if (rec.meta.order !== concept.meta.order)
        console.log(`  · documented meta.order drift: ${dirId}/${cid} record=${rec.meta.order} meta.yaml=${concept.meta.order}`);
      try {
        const assembled = recordFromPackage(course, { meta: concept.meta, content: pkgContent });
        if (!deepEqual(stripOrder(assembled), stripOrder(rec))) {
          failures.push(`${dirId}/${cid}: assembled record ≠ original record (pre-write)`);
          failed++;
          continue;
        }
      } catch (e) {
        failures.push(`${dirId}/${cid}: assemble failed — ${e.message}`);
        failed++;
        continue;
      }

      const yamlText = YAML.stringify(pkgContent, { lineWidth: 0, aliasDuplicateObjects: false });
      const target = path.join(ROOT, dirId, "concepts", cid, "content.yaml");
      if (WRITE) {
        fs.writeFileSync(target, yamlText);
        const reparsed = YAML.parse(fs.readFileSync(target, "utf8"));
        const reassembled = recordFromPackage(course, { meta: concept.meta, content: reparsed });
        if (!deepEqual(stripOrder(reassembled), stripOrder(rec))) {
          failures.push(`${dirId}/${cid}: re-read YAML diverges from the original record (post-write)`);
          failed++;
          continue;
        }
      }
      migrated++;
      console.log(`${WRITE ? "✓ migrated" : "· dry-run"} ${dirId}/${cid} ← src/${String(content.record)}.ts`);
    } else if (content && content.ar !== undefined) {
      kept++;
      console.log(`  already inline: ${dirId}/${cid}`);
    } else {
      failures.push(`${dirId}/${cid}: content missing or unrecognized form`);
      failed++;
    }
  }
}

console.log(
  `\nq74-migrate ${WRITE ? "(WRITE)" : "(dry-run)"} — migrated: ${migrated}, already-inline: ${kept}, failed: ${failed}`
);
if (failures.length) {
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
