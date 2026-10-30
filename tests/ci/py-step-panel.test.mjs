/*
 * PY-STEP-PANEL — the D15 per-step law (§8, tightened from L6 of
 * py-code-panel.test.mjs, which only looked at whole files).
 *
 *   Run: bun tests/ci/py-step-panel.test.mjs
 *
 * Law: every DESKTOP step of each of the 15 py scenes (the components
 * dispatched by `step === N ? <StepX …/>` in py-<c>-scene.tsx) renders
 * BOTH the shared <PyCodePanel and the <PyVarsTable — directly in its
 * body or through a helper component it renders (one level, resolved
 * in the concept's own desktop files) — OR carries a "D15 skip:"
 * comment with a reason, in its body or just above its declaration.
 *
 * OWE-LIST: concepts whose per-step work is owned by another lane and
 * not finished yet. Each entry names the owner; remove the entry when
 * the work lands (the law then holds for it too).
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const sceneDir = join(here, "..", "..", "src", "components", "animations", "python");

const CONCEPTS = ["py-loops", "py-functions", "py-lists", "py-dicts", "py-sets", "py-conditions", "py-tuples", "py-libraries", "py-files", "py-variables", "py-types", "py-modules", "py-oop", "py-exceptions", "py-operators"];
const OWED = {
  "py-exceptions": "w5 (D15 py-exceptions lane)",
  /* steps found red by this law on its first run (30 Oct 2026), outside
     the D15 final batch — unassigned, for the lead to hand out */
  "py-lists s4": "unassigned (StepSlice: panel, no vars table)",
  "py-lists s5": "unassigned (StepComprehension: panel, no vars table)",
  "py-conditions s2": "unassigned (StepTwo: local CodeRow, no shared panel or table)",
  "py-types s4": "unassigned (StepStr: panel, no vars table)",
};

/* the concept's desktop sources: scene + parts + kit (never mobile) */
function desktopSources(c) {
  return readdirSync(sceneDir)
    .filter((f) => f.startsWith(`${c}-`) && f.endsWith(".tsx") && !f.includes("mobile"))
    .map((f) => readFileSync(join(sceneDir, f), "utf8"));
}

/* body of `function Name(` up to the next top-level function, plus the
   400 chars above it (where a D15 skip comment sits) */
function findFn(srcs, name) {
  for (const s of srcs) {
    const m = new RegExp(`\\nexport function ${name}\\(|\\nfunction ${name}\\(`).exec(s);
    if (!m) continue;
    const rest = s.slice(m.index + 1);
    const next = rest.search(/\n(export )?function /);
    return { head: s.slice(Math.max(0, m.index - 400), m.index), body: next === -1 ? rest : rest.slice(0, next) };
  }
  return null;
}

let checked = 0;
for (const c of CONCEPTS) {
  const srcs = desktopSources(c);
  const scene = readFileSync(join(sceneDir, `${c}-scene.tsx`), "utf8");
  const steps = [...scene.matchAll(/step === (\d) \? <(\w+)/g)].map((m) => ({ n: Number(m[1]) + 1, name: m[2] }));
  ok(`${c}: dispatches 5 desktop steps (found ${steps.length})`, steps.length === 5);
  if (OWED[c]) { console.log(`  owe-list: ${c} exempt — owed by ${OWED[c]}`); continue; }
  for (const st of steps) {
    const fn = findFn(srcs, st.name);
    ok(`${c} s${st.n} (${st.name}): component found`, fn !== null);
    if (!fn) continue;
    let text = fn.body;
    for (const [, comp] of fn.body.matchAll(/<([A-Z]\w+)/g)) {
      if (comp === st.name) continue;
      const h = findFn(srcs, comp);
      if (h) text += h.body;
    }
    const lastHead = fn.head.slice(fn.head.lastIndexOf("}") + 1);
    const skip = /D15 skip:[^\n]{10,}/.test(fn.body) || /D15 skip:[^\n]{10,}/.test(lastHead);
    const both = text.includes("<PyCodePanel") && text.includes("<PyVarsTable");
    const owe = OWED[`${c} s${st.n}`];
    if (owe) {
      /* an owed step must still be owed: once it passes, strike it from the list */
      ok(`${c} s${st.n} (${st.name}): on the owe-list (${owe}) and still red — remove the entry when fixed`, !(both || skip));
      console.log(`  owe-list: ${c} s${st.n} exempt — owed by ${owe}`);
      continue;
    }
    ok(`${c} s${st.n} (${st.name}): renders PyCodePanel + PyVarsTable, or a "D15 skip:" reason`, both || skip);
    checked++;
  }
}
console.log(`py-step-panel: ${checked} desktop steps checked, ${Object.keys(OWED).length} owe-list entries`);
process.exit(failures() === 0 ? 0 : 1);
