/* ============================================================
   Q7.6 — the scene-choice rule: NEW concepts use scene
   archetypes. A bespoke TS scene module (the record/export
   pointer form: scene.bespoke + guidedExport + labels) is only
   allowed on a concept that either
     1. is GRANDFATHERED — its id is in scripts/archetype-
        grandfather.json (the manifest's population at rule
        freeze; the list SHRINKS ONLY as concepts migrate), or
     2. carries the escape hatch — courses/<course>/concepts/
        <cid>/adr-lite.md exists with any (non-empty) content.
   Everything else FAILS validation, closed.

   Layering (mirrors validators.ts / validate.ts / D3+D4):
     - archetypeRuleError            pure core, fixture-testable
     - loadGrandfatherSet            fs read, cwd-independent
     - collectArchetypeRuleErrors    fs-aware per-course collector
   Consumers: src/lib/course-package/validate.ts (courses:validate)
   and scripts/generate-registry.mjs (gen:registry) — both
   ingestion points, so the law and its enforcement cannot drift.
   Docs: docs/adding-a-concept.md
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const GRANDFATHER_REL = "scripts/archetype-grandfather.json";
export const ADR_LITE_FILE = "adr-lite.md";

type Obj = Record<string, unknown>;

function isObj(x: unknown): x is Obj {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** Which guided-scene pointer form does this scene use?
 *  Mirrors the Q7.2 pointer forms + the Q7.5 archetype pointer:
 *    bespoke   — bespoke TS module (record/export form)  ← the rule fires here
 *    archetype — scene-archetype pointer (library: Q7.5)  ← the preferred form
 *    storyboard/inline — shared storyboard / Q7.1 fixture forms
 *    none      — malformed scene (the schema validator reports that) */
export function scenePointerKind(scene: unknown): "bespoke" | "archetype" | "storyboard" | "inline" | "none" {
  if (!isObj(scene)) return "none";
  if (scene.bespoke !== undefined) return "bespoke";
  if (scene.archetype !== undefined) return "archetype";
  if (scene.storyboard !== undefined) return "storyboard";
  if (scene.steps !== undefined) return "inline";
  return "none";
}

/** Pure rule core — no fs. Returns null (allowed) or a named,
 *  actionable error string. Bespoke pointer on a NEW concept
 *  without the ADR-lite hatch is the one failing combination. */
export function archetypeRuleError(
  conceptId: string,
  scene: unknown,
  ctx: { grandfathered: ReadonlySet<string>; hasAdrLite: boolean }
): string | null {
  if (scenePointerKind(scene) !== "bespoke") return null; /* archetype/storyboard/inline = OK */
  if (ctx.grandfathered.has(conceptId)) return null; /* transitional allowance */
  if (ctx.hasAdrLite) return null; /* documented escape hatch */
  return (
    `concept ${conceptId}: bespoke scene module on a NEW concept (Q7.6 scene-choice rule) — ` +
    `use a scene archetype (scene.archetype; docs/adding-a-concept.md) or write ` +
    `courses/<course>/concepts/${conceptId}/${ADR_LITE_FILE} (any content counts; the why, one honest paragraph)`
  );
}

/** Repo root derived from THIS file (src/lib/course-package/) so the
 *  loader is cwd-independent; `baseDir` overrides it for tests. */
function repoRoot(baseDir?: string): string {
  if (baseDir) return baseDir;
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
}

/** The grandfather set. Missing file = { ok: false } — callers must
 *  fail closed (a deleted allowlist must not silently grandfather
 *  nobody... or everybody: it must STOP the pipeline with a hint). */
export function loadGrandfatherSet(
  baseDir?: string
): { ok: true; set: Set<string> } | { ok: false; missingPath: string } {
  const p = path.join(repoRoot(baseDir), GRANDFATHER_REL);
  if (!fs.existsSync(p)) return { ok: false, missingPath: p };
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return { ok: false, missingPath: p }; /* unparseable = missing, fail-closed */
  }
  const list = isObj(raw) && Array.isArray(raw.grandfathered) ? raw.grandfathered : [];
  return { ok: true, set: new Set(list.filter((x): x is string => typeof x === "string")) };
}

/** Does the escape hatch actually open? The file must exist AND carry
 *  content — "any content" counts, an empty file does not (a hatch
 *  with nothing written in it is a rubber stamp, not a decision). */
export function adrLiteActive(courseDir: string, conceptId: string): { active: boolean; vacuous: boolean; p: string } {
  const p = path.join(courseDir, "concepts", conceptId, ADR_LITE_FILE);
  if (!fs.existsSync(p)) return { active: false, vacuous: false, p };
  const vacuous = fs.readFileSync(p, "utf8").trim().length === 0;
  return { active: !vacuous, vacuous, p };
}

/** fs-aware collector for one course package — the assembled concept
 *  objects ({ meta, scene, ... }) straight from assemble.ts. Concepts
 *  with malformed meta are skipped here (the schema validator already
 *  names them); the rule only judges well-formed ids. */
export function collectArchetypeRuleErrors(opts: {
  courseDir: string;
  courseId: string;
  concepts: Record<string, unknown>[];
  grandfathered: ReadonlySet<string>;
}): string[] {
  const errs: string[] = [];
  for (const raw of opts.concepts) {
    if (!isObj(raw)) continue;
    const meta = isObj(raw.meta) ? raw.meta : {};
    const cid = typeof meta.id === "string" ? meta.id : "";
    if (!cid) continue;
    const adr = adrLiteActive(opts.courseDir, cid);
    const e = archetypeRuleError(cid, raw.scene, { grandfathered: opts.grandfathered, hasAdrLite: adr.active });
    if (!e) continue;
    errs.push(adr.vacuous ? `${e} (the ${ADR_LITE_FILE} present is EMPTY — any content counts; write the why)` : e.replace("courses/<course>/", `courses/${opts.courseId}/`));
  }
  return errs;
}
