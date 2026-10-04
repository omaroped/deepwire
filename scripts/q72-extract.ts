/* ============================================================
   Q7.2 one-off extraction — courses/** seeded from the current
   hand-written trio (modules.ts, seeds.ts, registry.tsx).

   Reads (bun imports + rigid text conventions of the registry):
     - src/content/modules.ts   → course.yaml (titles, icon, phases)
     - src/content/seeds.ts     → concepts/<cid>/meta.yaml
     - registry.tsx text        → concepts/<cid>/scene.yaml pointers
                                  (guided scene + labels + ambient loop
                                  + desc modules) and content records
   Emits courses/<courseId>/** and self-verifies: the assembled
   packages must pass validatePackage with ZERO errors.

   The 4 course taglines are the ONLY authored strings (no module
   tagline existed anywhere) — flagged in the worklog for review.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { MODULES, MODULE_IDS } from "../src/content/modules";
import { CONCEPT_SEEDS } from "../src/content/seeds";
import { validatePackage } from "../src/lib/course-package/validators";

const ROOT = path.join(process.cwd(), "courses");
const registrySrc = fs.readFileSync("src/components/animations/registry.tsx", "utf8");

/* ---------- authored course taglines (the only new strings) ---------- */
const COURSE_TAGLINES = {
  networking: { ar: "كيف يتحدث كل جهاز إلى كل جهاز", en: "How every device talks to every other device" },
  robotics: { ar: "كيف يرى الروبوت ويقرر ويتحرك", en: "How a robot senses, decides, and moves" },
  python: { ar: "لغة برمجة تُقرأ كالجُمل", en: "A programming language that reads like sentences" },
  drones: { ar: "فيزياء الطائرات المسيرة على الشاشة", en: "The physics of drones, on screen" },
};

/* paper/base accent hexes (terminal theme overrides only the -text variants) */
const ACCENTS = {
  networking: "#3e7cb1",
  robotics: "#8c6d46",
  python: "#4f7a52",
  drones: "#6d34c9",
};

/* ---------- parse registry.tsx conventions ---------- */
function parseRegistry(src: string) {
  const scenes = new Map(); // sceneExport -> { module, export }
  const sameLabels = new Map(); // labelsExport -> { module, export } (labels exported FROM the scene module)
  for (const m of src.matchAll(/^import \{ ([\w, ]+) \} from "\.\/([a-z0-9-]+)\/([a-z0-9-]+)-scene";/gm)) {
    const mod = `${m[2]}/${m[3]}-scene`;
    for (const name of m[1].split(",").map((s: string) => s.trim()).filter(Boolean)) {
      if (name.endsWith("_SCENE_LABELS")) sameLabels.set(name, { module: mod, export: name });
      else scenes.set(name, { module: mod, export: name });
    }
  }
  const sepLabels = new Map(); // labelsExport -> { module, export }
  for (const m of src.matchAll(/^import \{ (\w+_SCENE_LABELS) \} from "\.\/([a-z0-9-]+)\/([a-z0-9-]+)-labels";/gm)) {
    sepLabels.set(m[1], { module: `${m[2]}/${m[3]}-labels`, export: m[1] });
  }
  const guided = new Map(); // cid -> { sceneExport, labelsExport }
  for (const m of src.matchAll(/"?([a-z0-9-]+)"?: guided\((\w+), (\w+)\)/g)) {
    guided.set(m[1], { sceneExport: m[2], labelsExport: m[3] });
  }
  const loops = new Map(); // loopExport -> { module, export }
  for (const m of src.matchAll(/^import \{ (\w+) \} from "\.\/ambient\/([a-z0-9-]+)\/([a-z0-9-]+)-loop";/gm)) {
    loops.set(m[1], { module: `ambient/${m[2]}/${m[3]}-loop`, export: m[1] });
  }
  const loopTexts = new Map(); // labelsExport -> { module, export }
  for (const m of src.matchAll(/^import \{ (\w+_LOOP_LABELS) \} from "\.\/ambient\/([a-z0-9-]+)\/([a-z0-9-]+)-loop-texts";/gm)) {
    loopTexts.set(m[1], { module: `ambient/${m[2]}/${m[3]}-loop-texts`, export: m[1] });
  }
  const sharedDescs = new Set<string>();
  for (const m of src.matchAll(/^import \{ ([A-Z_, ]+) \} from "\.\/loop-descriptions";/gm)) {
    for (const name of m[1].split(",").map((s: string) => s.trim()).filter(Boolean)) sharedDescs.add(name);
  }
  const ambient = new Map(); // cid -> { loopExport, descExport }
  for (const m of src.matchAll(/"?([a-z0-9-]+)"?: \{\s*Loop: (\w+),\s*desc: (\w+),\s*bespoke: true,/g)) {
    ambient.set(m[1], { loopExport: m[2], descExport: m[3] });
  }
  const contentImports = new Map(); // export ident -> { module, export }
  for (const m of src.matchAll(/^import \{ (\w+) \} from "@\/content\/([a-z0-9-]+)\/([a-z0-9-]+)";/gm)) {
    contentImports.set(m[1], { module: `content/${m[2]}/${m[3]}`, export: m[1] });
  }
  // CONTENT map block: both "cid": ident, and bare `  ident,` shorthand
  const contentBlock = src.slice(src.indexOf("const CONTENT: Record<string, BilingualConcept> = {"));
  const contentMap = new Map(); // cid -> export ident
  for (const line of contentBlock.split("\n")) {
    let m = line.match(/"([a-z0-9-]+)": (\w+),/);
    if (m && !line.includes(": {") && !line.includes("guided(")) {
      if (contentImports.has(m[2])) contentMap.set(m[1], m[2]);
      continue;
    }
    m = line.match(/^\s{2}([a-z0-9-]+),$/);
    if (m && contentImports.has(m[1])) contentMap.set(m[1], m[1]);
  }
  return { scenes, sepLabels, sameLabels, guided, loops, loopTexts, sharedDescs, ambient, contentImports, contentMap };
}

const R = parseRegistry(registrySrc);
const seedIds = Object.keys(CONCEPT_SEEDS);

/* ---------- coverage assertions BEFORE writing ---------- */
const problems: string[] = [];
if (R.guided.size !== 61) problems.push(`guided entries: ${R.guided.size} ≠ 61`);
if (R.ambient.size !== 61) problems.push(`ambient entries: ${R.ambient.size} ≠ 61`);
if (R.contentMap.size !== 62) problems.push(`content map: ${R.contentMap.size} ≠ 62`);
for (const cid of seedIds) {
  if (!R.contentMap.has(cid)) problems.push(`no content record for ${cid}`);
  if (cid !== "py-libraries" && !R.guided.has(cid)) problems.push(`no guided entry for ${cid}`);
  if (cid !== "py-libraries" && !R.ambient.has(cid)) problems.push(`no ambient entry for ${cid}`);
}
const ghosts = [...R.guided.keys()].filter((k) => !seedIds.includes(k));
if (ghosts.length) problems.push(`guided entries without seeds: ${ghosts.join(",")}`);
if (problems.length) {
  console.error("EXTRACTION PRECHECK FAILED:\n" + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}

/* ---------- emit courses/** ---------- */
fs.rmSync(ROOT, { recursive: true, force: true });

const allConceptPkg: Record<string, unknown>[] = []; // for validation

for (const courseId of MODULE_IDS) {
  const M = MODULES[courseId];
  const courseDir = path.join(ROOT, courseId);
  fs.mkdirSync(path.join(courseDir, "concepts"), { recursive: true });

  const phases = M.phases.map((p, i) => ({
    id: p.id,
    title: { ar: p.title, en: p.titleEn },
    order: i + 1,
    conceptIds: [...p.conceptIds],
  }));

  const course = {
    id: courseId,
    title: { ar: M.title, en: M.titleEn },
    tagline: COURSE_TAGLINES[courseId],
    accent: { light: ACCENTS[courseId], dark: ACCENTS[courseId] },
    icon: M.icon,
    order: MODULE_IDS.indexOf(courseId) + 1,
    status: "live",
    phases,
  };
  fs.writeFileSync(path.join(courseDir, "course.yaml"), YAML.stringify(course, { lineWidth: 0 }).trimEnd() + "\n");

  for (const [phaseIdx, phase] of M.phases.entries()) {
    for (const [pos, cid] of phase.conceptIds.entries()) {
      const seed = CONCEPT_SEEDS[cid];
      if (!seed) { console.error(`✗ missing seed ${cid}`); process.exit(1); }
      const cdir = path.join(courseDir, "concepts", cid);
      fs.mkdirSync(cdir, { recursive: true });

      const meta = {
        id: cid,
        course: courseId,
        minutes: seed.minutes,
        difficulty: seed.difficulty,
        phase: phase.id,
        order: pos + 1,
        title: { ar: seed.title, en: seed.titleEn },
        tagline: { ar: seed.tagline, en: seed.taglineEn },
      };
      fs.writeFileSync(path.join(cdir, "meta.yaml"), YAML.stringify(meta, { lineWidth: 0 }).trimEnd() + "\n");

      const scene: Record<string, unknown> = { concept: cid };
      const g = R.guided.get(cid);
      if (g) {
        const sceneInfo = R.scenes.get(g.sceneExport);
        if (!sceneInfo) { console.error(`✗ no scene import for ${g.sceneExport}`); process.exit(1); }
        scene.bespoke = sceneInfo.module;
        scene.guidedExport = g.sceneExport;
        const sep = R.sepLabels.get(g.labelsExport) ?? R.sameLabels.get(g.labelsExport);
        scene.labels = sep ? { module: sep.module, export: g.labelsExport } : { export: g.labelsExport };
      } else {
        scene.storyboard = courseId; // py-libraries → shared python storyboard
      }
      const a = R.ambient.get(cid);
      if (a) {
        const loopInfo = R.loops.get(a.loopExport);
        if (!loopInfo) { console.error(`✗ no loop import for ${a.loopExport}`); process.exit(1); }
        const descShared = R.sharedDescs.has(a.descExport);
        const descTexts = R.loopTexts.get(a.descExport);
        const desc = descShared
          ? { module: "loop-descriptions", export: a.descExport }
          : descTexts
            ? { module: descTexts.module, export: a.descExport }
            : null;
        if (!desc) { console.error(`✗ no desc source for ${cid} (${a.descExport})`); process.exit(1); }
        scene.loop = { module: loopInfo.module, export: a.loopExport, desc };
      }
      fs.writeFileSync(path.join(cdir, "scene.yaml"), YAML.stringify(scene, { lineWidth: 0 }).trimEnd() + "\n");

      const contentIdent = R.contentMap.get(cid);
      const contentInfo = R.contentImports.get(contentIdent);
      if (!contentInfo) { console.error(`✗ no content import for ${cid} (${contentIdent})`); process.exit(1); }
      const content = { record: contentInfo.module, export: contentInfo.export };
      fs.writeFileSync(path.join(cdir, "content.yaml"), YAML.stringify(content, { lineWidth: 0 }).trimEnd() + "\n");

      allConceptPkg.push({ meta, content, scene });
    }
  }
  console.log(`✓ courses/${courseId}: ${M.phases.reduce((n, p) => n + p.conceptIds.length, 0)} concepts`);
}

/* ---------- self-verify: assembled packages must validate clean ---------- */
let failed = false;
for (const courseId of MODULE_IDS) {
  const dir = path.join(ROOT, courseId);
  const course = YAML.parse(fs.readFileSync(path.join(dir, "course.yaml"), "utf8"));
  const concepts = allConceptPkg.filter((c) => (c.meta as { course: string }).course === courseId);
  const errs = validatePackage({ course, concepts });
  if (errs.length) {
    failed = true;
    for (const e of errs.slice(0, 10)) console.error(`✗ ${courseId}: ${e}`);
  } else {
    console.log(`✓ ${courseId}: validatePackage clean (${concepts.length} concepts)`);
  }
}
console.log(failed ? "EXTRACTION FAILED VALIDATION" : "EXTRACTION OK — all packages validate");
process.exit(failed ? 1 : 0);
