// ============================================================
//   Step 9 — Concept manifest generator (AUTO-DISCOVERY).
//
//   Single generated artifact `tests/audit/concept-manifest.json`
//   that every gate (scene audit, visual goldens, contracts,
//   sequence review, watch loop) consumes. Concept IDs derive
//   from src/content/modules.ts + steps from the content index —
//   NO hand-maintained lists anywhere. A new concept wired into
//   modules.ts + content appears in every gate after
//   `bun run manifest:gen` — zero gate wiring.
//
//   Run:  bun scripts/gen-concept-manifest.ts
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { MODULES, MODULE_IDS } from "../src/content/modules";
import { CONCEPT_SEEDS } from "../src/content/seeds";
import { getContentRecord } from "../src/content/index";

interface ConceptEntry {
  id: string;
  module: string;
  phase: string;
  phaseTitle: string;
  phaseTitleEn: string;
  order: number; // 1-based position within the module sequence
  steps: number;
  title: string;
  titleEn: string;
  minutes: number;
  difficulty: number;
  /** ambient loop SMIL period (max element dur in the loop file).
   *  The audit/golden/sequence windows must cover the FULL cycle —
   *  discovered in Step 9: the old fixed 6s window never saw the
   *  second half of 9-14s loops. */
  loopPeriodSec: number;
}

/* ---------- ambient loop period extraction ----------
   Parses the GENERATED eager registry (Q7.2: the concept → ambient
   component → file mapping lives in src/generated/eager-registry.ts,
   emitted from courses/** per ADR-0017 D4) and reads `const DUR = N`
   from each ambient file — the SMIL period every gate must cover. */
function extractLoopPeriods(): Record<string, number> {
  const regPath = path.resolve(import.meta.dir, "../src/generated/eager-registry.ts");
  const reg = fs.readFileSync(regPath, "utf8");
  const imports = [...reg.matchAll(/import \{ (\w+) \} from "@\/components\/animations\/ambient\/([\w/-]+)";/g)].map((m) => [m[1], m[2]] as const);
  const fileByComp = Object.fromEntries(imports);
  const entries = [...reg.matchAll(/"?([\w-]+)"?:\s*\{\s*Loop:\s*(\w+)/g)].map((m) => [m[1], m[2]] as const);
  /* D4f: a loop's period may live in a pure sibling module (rb-ik keeps
     DUR in rb-ik-loop-samples.ts so the CI test and the strip script read
     the SAME clock). D14-py: the period may ALSO be an imported constant
     (const DUR = PY_LOOP_DUR, defined in @/lib/python/iteration.ts) —
     chase the identifier through named imports (relative + @/ alias),
     depth-bounded, and read its numeric definition from the defining
     module. The OLD pattern (inline `const DUR = N`) still wins at hop 0. */
  const OPT_T = "(?:\\s*:\\s*[\\w<>\\[\\]]+)?"; /* optional type annotation */
  const numDurs = (src: string, idents: string[]): number[] =>
    [...src.matchAll(new RegExp(`const (?:${idents.join("|")})${OPT_T} = ([\\d.]+)`, "g"))].map((m) => Number(m[1]));
  const resolveSpec = (spec: string, fromDir: string): string | null => {
    if (spec.startsWith("@/")) return path.resolve(import.meta.dir, "../src", spec.slice(2));
    if (spec.startsWith("./") || spec.startsWith("../")) return path.resolve(fromDir, spec);
    return null;
  };
  const periodFrom = (loopPath: string): number | null => {
    const seen = new Set<string>();
    let wanted = ["DUR"]; /* identifiers that may hold the period */
    let stack = [loopPath];
    for (let hop = 0; hop < 4 && stack.length; hop++) {
      const next: string[] = [];
      for (const f of stack) {
        if (seen.has(f) || !fs.existsSync(f)) continue;
        seen.add(f);
        const src = fs.readFileSync(f, "utf8");
        const nums = numDurs(src, wanted);
        if (nums.length) return Math.max(...nums);
        /* alias chains: const DUR = TUPLES_DUR / const TUPLES_DUR = PY_LOOP_DUR */
        const aliasRe = new RegExp(`const (?:${wanted.join("|")})${OPT_T} = ([A-Za-z_]\\w*)`, "g");
        for (const m of src.matchAll(aliasRe)) {
          if (!wanted.includes(m[1])) wanted.push(m[1]);
        }
        for (const im of src.matchAll(/import\s*\{([^}]+)\}\s*from\s*"([^"]+)"/g)) {
          const names = im[1].split(",").map((s) => s.trim().split(" as ")[0]).filter(Boolean);
          if (!names.some((n) => wanted.includes(n))) continue;
          const base = resolveSpec(im[2], path.dirname(f));
          if (!base) continue;
          for (const ext of [".ts", ".tsx"]) next.push(base + ext);
        }
      }
      stack = next;
    }
    return null;
  };
  const periods: Record<string, number> = {};
  for (const [concept, comp] of entries) {
    const file = fileByComp[comp];
    const p = file ? path.resolve(import.meta.dir, "../src/components/animations/ambient", file + ".tsx") : null;
    const period = p && fs.existsSync(p) ? periodFrom(p) : null;
    periods[concept] = period ?? MODULE_FALLBACK_PERIOD;
  }
  return periods;
}

/** module-ambient fallback max dur (Wire2 9s / GlowNode 11s mix) */
const MODULE_FALLBACK_PERIOD = 11;
const LOOP_PERIODS = extractLoopPeriods();

const concepts: ConceptEntry[] = [];
const problems: string[] = [];

for (const modId of MODULE_IDS) {
  const mod = MODULES[modId];
  let order = 0;
  for (const phase of mod.phases) {
    for (const id of phase.conceptIds) {
      order += 1;
      const seed = CONCEPT_SEEDS[id];
      const content = getContentRecord(id);
      if (!seed) problems.push(`${id}: missing from CONCEPT_SEEDS`);
      if (!content) problems.push(`${id}: missing from content index`);
      const steps = content?.steps.ar.length ?? 0;
      const stepsEn = content?.steps.en.length ?? 0;
      if (steps !== stepsEn) problems.push(`${id}: AR steps (${steps}) != EN steps (${stepsEn})`);
      concepts.push({
        id,
        module: modId,
        phase: phase.id,
        phaseTitle: phase.title,
        phaseTitleEn: phase.titleEn,
        order,
        steps: steps || 5,
        title: seed?.title ?? "",
        titleEn: seed?.titleEn ?? "",
        minutes: seed?.minutes ?? 0,
        difficulty: seed?.difficulty ?? 1,
        loopPeriodSec: LOOP_PERIODS[id] ?? MODULE_FALLBACK_PERIOD,
      });
    }
  }
}

/* cross-checks: every seed is claimed by exactly one module phase */
const claimed = new Set(concepts.map((c) => c.id));
for (const seedId of Object.keys(CONCEPT_SEEDS)) {
  if (!claimed.has(seedId)) problems.push(`${seedId}: seed exists but no module phase claims it`);
}

if (problems.length) {
  console.error("✗ concept manifest problems:");
  for (const p of problems) console.error("  · " + p);
  process.exit(1);
}

const manifest = {
  /* D-011: the wall-clock timestamp broke the freshness gate (gates:fast
     requires byte-identical re-runs of generated files). generatedAt is
     gone; provenance lives in this file's git history (ADR-0001). */
  generator: "scripts/gen-concept-manifest.ts",
  deterministic: true,
  moduleIds: MODULE_IDS as unknown as string[],
  conceptCount: concepts.length,
  concepts,
};

const OUT = path.resolve(import.meta.dir, "../tests/audit/concept-manifest.json");
fs.writeFileSync(OUT, JSON.stringify(manifest, null, 2) + "\n");
console.log(`✓ manifest: ${concepts.length} concepts across ${MODULE_IDS.length} modules → ${path.relative(process.cwd(), OUT)}`);
for (const modId of MODULE_IDS) {
  const n = concepts.filter((c) => c.module === modId).length;
  console.log(`  · ${modId}: ${n} concepts, ${MODULES[modId].phases.length} phases`);
}
