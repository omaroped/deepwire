// ============================================================
//   Step 9 / Part 3 — Concept scaffolding generator.
//
//   `bun run new:concept <module> <id>` creates EVERY file and
//   EVERY registry entry a new concept needs, then regenerates
//   the auto-discovery artifacts (concept manifest + search
//   catalog). The new concept is instantly wired into:
//     · journey + header tabs (module phases, data-driven)
//     · the deterministic scene audit (via manifest)
//     · the visual goldens matrix (via manifest)
//     · the teaching-contract gate (contract template)
//     · the VLM sequence sampler + watch loop (via manifest)
//     · command palette + glossary (via search catalog)
//     · the lazy-registry chunk split (per-concept chunk)
//     · the quiz panel (starter bank)
//     · SEO static page (generateStaticParams walks the modules)
//   ZERO hand-maintained lists to update — that incident class
//   is structurally impossible now.
//
//   Usage:
//     bun run new:concept networking demo-scaffold
//     bun run new:concept python py-generators --phase=advanced
//   Flags:
//     --phase=<id>     target phase (default: module's last phase)
//     --title="..."    Arabic title (default: placeholder)
//     --title-en="..." English title
//     --minutes=N     --difficulty=1|2|3
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildChecklist } from "./lib/checklist";

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);

/* S172 guide–tool convergence: this block is read MECHANICALLY by
 * docs-lint — every --flag documented in docs/adding-a-module.md §1
 * must appear here, or the gate fails (guides and tools that drift
 * are two lies instead of one truth). */
/* HELP-BEGIN */
const HELP = `bun run new:concept <module> <id> [flags]

  modules: networking · robotics · python · drones
  id:      kebab-case, latin only (e.g. drone-x)

flags:
  --phase=<id>       target phase (default: the module's last phase)
  --title="..."      Arabic title (default: placeholder)
  --title-en="..."   English title (default: placeholder)
  --minutes=N        estimated minutes (default: 8)
  --difficulty=1|2|3 difficulty (default: 2)

emits (files + registry wiring + regenerated manifest/search):
  src/content/<module>/<id>.ts                    content record
  src/components/animations/<module>/<id>-scene.tsx   guided scene
  src/components/animations/<module>/<id>-labels.ts   bilingual labels
  src/components/animations/ambient/<module>/<id>-loop.tsx  ambient loop
  src/content/quizzes/generated/<id>.ts           starter quiz bank
  contracts/<id>.json                             teaching contract template
  contracts/<id>.menu.md                          clause menu, module-filtered (S171)
  docs/checklists/<id>.md                         nine-artifact checklist (S171)

authoring is not optional: the contract (>=3 clauses, >=1 causal) and the
goldens (visual-capture + governed promote) are MANDATORY before a concept
ships — the gates enforce it, docs/checklists/<id>.md walks it.`;
/* HELP-END */

if (argv.includes("--help") || argv.includes("-h")) {
  console.log(HELP);
  process.exit(0);
}

const flags: Record<string, string> = {};
const positional: string[] = [];
for (const a of argv) {
  const m = a.match(/^--([\w-]+)=(.*)$/);
  if (m) flags[m[1]] = m[2];
  else if (a.startsWith("--")) flags[a.slice(2)] = "true";
  else positional.push(a);
}

const MODULE = positional[0];
const ID = positional[1];
if (!MODULE || !ID) {
  console.error("usage: bun run new:concept <module> <id> [--phase=] [--title=] [--title-en=] [--minutes=] [--difficulty=]");
  process.exit(2);
}

const MODULE_IDS = ["networking", "robotics", "python", "drones"] as const;
if (!MODULE_IDS.includes(MODULE as (typeof MODULE_IDS)[number])) {
  console.error(`✗ unknown module "${MODULE}" — expected one of ${MODULE_IDS.join(", ")}`);
  process.exit(2);
}
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(ID)) {
  console.error(`✗ invalid concept id "${ID}" — kebab-case, latin only`);
  process.exit(2);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = (p: string) => path.join(ROOT, "src", p);

/* ---------- naming conventions (mirrors the 45) ---------- */
const pascal = (ID.split("-").map((s) => s[0].toUpperCase() + s.slice(1)).join(""));
const CONST = ID.toUpperCase().replace(/-/g, "_");
const camel = ID.split("-").map((s, i) => (i === 0 ? s : s[0].toUpperCase() + s.slice(1))).join("");
const modAccent: Record<string, string> = {
  networking: "var(--mod-networking)",
  robotics: "var(--mod-robotics)",
  python: "var(--mod-python)",
  drones: "var(--mod-drones)",
};
const modDwg: Record<string, string> = { networking: "NET", robotics: "RB", python: "PY", drones: "DR" };
const DWG_NO = "NEW";

const TITLE = flags["title"] ?? `مفهوم جديد: ${ID}`;
const TITLE_EN = flags["title-en"] ?? `New concept: ${ID}`;
const MINUTES = Number(flags["minutes"] ?? "8");
const DIFFICULTY = (Number(flags["difficulty"] ?? "2") || 2) as 1 | 2 | 3;

/* ---------- guard: must not already exist ---------- */
const toCreate = [
  SRC(`content/${MODULE}/${ID}.ts`),
  SRC(`components/animations/${MODULE}/${ID}-scene.tsx`),
  SRC(`components/animations/${MODULE}/${ID}-labels.ts`),
  SRC(`components/animations/ambient/${MODULE}/${ID}-loop.tsx`),
  SRC(`content/quizzes/generated/${ID}.ts`),
  path.join(ROOT, "contracts", `${ID}.json`),
  path.join(ROOT, "contracts", `${ID}.menu.md`), // S171: clause-menu digest, pre-filtered by module (a .md sidecar — both contract tools glob *.json only)
  path.join(ROOT, "docs", "checklists", `${ID}.md`), // S171: the per-concept checklist (nine artifacts + polish list)
];
const existing = toCreate.filter((p) => fs.existsSync(p));
if (existing.length) {
  console.error(`✗ refusing to overwrite:\n  ${existing.join("\n  ")}`);
  process.exit(2);
}
for (const reg of [
  SRC("content/index.ts"),
  SRC("content/seeds.ts"),
  SRC("content/modules.ts"),
  SRC("components/animations/registry.tsx"),
  SRC("components/animations/lazy-registry.tsx"),
  SRC("content/quizzes/index.ts"),
]) {
  if (fs.readFileSync(reg, "utf8").includes(`"${ID}"`)) {
    console.error(`✗ "${ID}" already referenced in ${path.relative(ROOT, reg)}`);
    process.exit(2);
  }
}

/* ---------- patch helper (exact anchor, fail loud) ---------- */
function patch(file: string, anchor: string, insertion: string, where: "after" | "before" = "after"): void {
  const full = fs.readFileSync(file, "utf8");
  const idx = full.indexOf(anchor);
  if (idx === -1) {
    console.error(`✗ anchor not found in ${path.relative(ROOT, file)}:\n  ${anchor.slice(0, 80)}`);
    process.exit(2);
  }
  const at = where === "after" ? idx + anchor.length : idx;
  fs.writeFileSync(file, full.slice(0, at) + insertion + full.slice(at));
}

const AR = (s: string) => s; // readability markers for authored Arabic

/* ============================================================
   1 — content record (validates against M12.1 validators:
   3 overview paragraphs × 3–5 sentences, 3 facts, 5 steps)
   ============================================================ */
const contentFile = `/* ============================================================
   ${ID} — content record (SCAFFOLD — replace placeholder prose
   with real teaching content; the validators enforce shape)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const ${camel}: BilingualConcept = {
  meta: { id: "${ID}", module: "${MODULE}", phase: 1, order: 99, minutes: ${MINUTES}, difficulty: ${DIFFICULTY} },
  ar: {
    title: ${JSON.stringify(TITLE)},
    tagline: "سطر تعريفي قصير يُكتب هنا",
    overview: [
      "هذه الفقرة الأولى من ثلاث فقرات تعريفية. اكتب هنا ما يشرح الفكرة الأساسية للمفهوم بجُمل كاملة، ثلاث جُمل إلى خمس جُمل في كل فقرة. الفقرة الأولى تُقدِّم المفهوم وتضع المتعلم في سياقه.",
      "هذه الفقرة الثانية، وهي مكان الآلية: كيف يعمل المفهوم خطوة بخطوة. اذكر العناصر الأساسية التي ستظهر في المشهد المتحرك، لأن المشهد والنص يخدمان بعضهما هنا.",
      "هذه الفقرة الثالثة، وهي مكان الأثر: لماذا يهم هذا المفهوم عمليًا، وما الذي يتغير في فهم المتعلم بعد إتمامه. اختم بجملة تربط المفهوم بما بعده في الرحلة.",
    ],
    analogy: {
      title: "تشبيه من الحياة اليومية",
      text: "اكتب هنا تشبيهًا واحدًا محكمًا يربط المفهوم بتجربة مألوفة لدى القارئ العربي.",
    },
    keyTerms: [
      { term: "Term One", ar: "المصطلح الأول", definition: "تعريف قصير دقيق للمصطلح الأول." },
      { term: "Term Two", ar: "المصطلح الثاني", definition: "تعريف قصير دقيق للمصطلح الثاني." },
      { term: "Term Three", ar: "المصطلح الثالث", definition: "تعريف قصير دقيق للمصطلح الثالث." },
    ],
    realWorld: [
      "حقيقة واقعية أولى موثوقة عن المفهوم.",
      "حقيقة واقعية ثانية من الصناعة أو التاريخ.",
      "حقيقة واقعية ثالثة تربط المفهوم بحياة المتعلم.",
    ],
  },
  en: {
    title: ${JSON.stringify(TITLE_EN)},
    tagline: "A short defining line goes here",
    overview: [
      "This is the first of three overview paragraphs. Write the core idea in full sentences, three to five per paragraph, introducing the concept and its context.",
      "This is the second paragraph, the mechanism: how the concept works step by step. Name the elements that will appear in the animated scene.",
      "This is the third paragraph, the impact: why it matters in practice and what changes for the learner. Close by linking forward in the journey.",
    ],
    analogy: {
      title: "An everyday analogy",
      text: "Write one tight analogy connecting the concept to a familiar experience.",
    },
    keyTerms: [
      { term: "Term One", ar: "Term one", definition: "A short precise definition of term one." },
      { term: "Term Two", ar: "Term two", definition: "A short precise definition of term two." },
      { term: "Term Three", ar: "Term three", definition: "A short precise definition of term three." },
    ],
    realWorld: [
      "First verifiable real-world fact.",
      "Second fact from industry or history.",
      "Third fact connecting the concept to the learner's life.",
    ],
  },
  steps: {
    ar: [
      { id: "intro", title: "مقدمة", narration: "عرّف بالمشهد: ما الذي يظهر الآن وما الذي سيتطور لاحقًا.", duration: 10 },
      { id: "core", title: "الآلية", narration: "اشرح الآلية الأولى كما تظهر أمام المتعلم في هذه الخطوة.", duration: 11 },
      { id: "depth", title: "التفصيل", narration: "عمّق الشرح: الحالة الثانية أو الجانب الخفي من الآلية.", duration: 11 },
      { id: "contrast", title: "المقارنة", narration: "قارن بين الحالتين أو بين الخيارين ليتبين الفرق.", duration: 11 },
      { id: "close", title: "الخلاصة", narration: "اجمع الخيط: ما الذي يجب أن يتذكره المتعلم من هذا المفهوم.", duration: 10 },
    ],
    en: [
      { id: "intro", title: "Introduction", narration: "Set the scene: what is on screen now and what will evolve.", duration: 10 },
      { id: "core", title: "The mechanism", narration: "Explain the first mechanism as it appears before the learner.", duration: 11 },
      { id: "depth", title: "Deeper", narration: "Go deeper: the second state or the hidden side of the mechanism.", duration: 11 },
      { id: "contrast", title: "The contrast", narration: "Compare the two states or options so the difference shows.", duration: 11 },
      { id: "close", title: "Wrap-up", narration: "Tie the thread: what the learner should remember.", duration: 10 },
    ],
  },
  loop: {
    ar: "وصف الحلقة المحيطة وعناصرها المتحركة",
    en: "The ambient loop's elements in motion",
  },
};
`;

/* ============================================================
   2 — guided scene skeleton (audit-safe by construction:
   centered chips, generous spacing, no overlap pairs)
   ============================================================ */
const sceneFile = `"use client";

/* ============================================================
   ${ID} — guided scene SCAFFOLD (960×540).
   Replace the placeholder geometry with the real bespoke
   scene; the audit (bounds / text-overlap / settle) and the
   teaching contract run on whatever you build here.
   ============================================================ */

import React from "react";
import { Scene, Chip, Device, Lbl } from "../shared";
import type { GuidedSceneProps } from "../registry";
import { ${CONST}_SCENE_LABELS } from "./${ID}-labels";

export function ${pascal}Scene({ step, labels }: GuidedSceneProps) {
  return (
    <Scene title={labels.title} dwg="DWG ${modDwg[MODULE]}-${DWG_NO} · ${ID.toUpperCase()}" accentVar="${modAccent[MODULE]}">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {step === 0 ? <StepIntro labels={labels} /> : null}
      {step === 1 ? <StepCore labels={labels} /> : null}
      {step === 2 ? <StepDepth labels={labels} /> : null}
      {step === 3 ? <StepContrast labels={labels} /> : null}
      {step === 4 ? <StepClose labels={labels} /> : null}
    </Scene>
  );
}

function StepIntro({ labels }: { labels: Record<string, string> }) {
  return (
    <g>
      <Device x={300} y={160} kind="laptop" label={labels.deviceA} color="var(--net-green)" />
      <Device x={660} y={160} kind="server" label={labels.deviceB} color="var(--net-cyan)" />
      <Chip x={480} y={300} label={labels.step0} color="var(--ink-2)" fontSize={15} />
    </g>
  );
}

function StepCore({ labels }: { labels: Record<string, string> }) {
  return (
    <g>
      <Device x={300} y={160} kind="laptop" label={labels.deviceA} color="var(--net-green)" />
      <Device x={660} y={160} kind="server" label={labels.deviceB} color="var(--net-cyan)" />
      <Chip x={480} y={300} label={labels.step1} color="var(--net-green)" fontSize={15} />
    </g>
  );
}

function StepDepth({ labels }: { labels: Record<string, string> }) {
  return (
    <g>
      <Device x={300} y={160} kind="laptop" label={labels.deviceA} color="var(--net-green)" />
      <Device x={660} y={160} kind="server" label={labels.deviceB} color="var(--net-cyan)" />
      <Chip x={480} y={300} label={labels.step2} color="var(--net-violet)" fontSize={15} />
    </g>
  );
}

function StepContrast({ labels }: { labels: Record<string, string> }) {
  return (
    <g>
      <Device x={300} y={160} kind="laptop" label={labels.deviceA} color="var(--net-green)" />
      <Device x={660} y={160} kind="server" label={labels.deviceB} color="var(--net-cyan)" />
      <Chip x={480} y={300} label={labels.step3} color="var(--net-amber)" fontSize={15} />
    </g>
  );
}

function StepClose({ labels }: { labels: Record<string, string> }) {
  return (
    <g>
      <Device x={300} y={160} kind="laptop" label={labels.deviceA} color="var(--net-green)" />
      <Device x={660} y={160} kind="server" label={labels.deviceB} color="var(--net-cyan)" />
      <Chip x={480} y={300} label={labels.step4} color="var(--ink-2)" fontSize={15} />
    </g>
  );
}
`;

/* ============================================================
   3 — labels (bilingual, AR is source of truth)
   ============================================================ */
const labelsFile = `/* ============================================================
   ${ID} — scene labels (bilingual contract)
   AR is the source of truth; EN mirrors 1:1.
   ============================================================ */

export const ${CONST}_SCENE_LABELS: Record<"ar" | "en", Record<string, string>> = {
  ar: {
    title: ${JSON.stringify(TITLE)},
    deviceA: "الجهاز أ",
    deviceB: "الجهاز ب",
    step0: "الخطوة ١: المقدمة",
    step1: "الخطوة ٢: الآلية",
    step2: "الخطوة ٣: التفصيل",
    step3: "الخطوة ٤: المقارنة",
    step4: "الخطوة ٥: الخلاصة",
  },
  en: {
    title: ${JSON.stringify(TITLE_EN)},
    deviceA: "Device A",
    deviceB: "Device B",
    step0: "Step 1: Introduction",
    step1: "Step 2: Mechanism",
    step2: "Step 3: Deeper",
    step3: "Step 4: Contrast",
    step4: "Step 5: Wrap-up",
  },
};

export const ${CONST}_LOOP_LABELS: Record<"ar" | "en", string> = {
  ar: "حلقة محيطة تجريبية: نبضة تنتقل بين عنصرين",
  en: "Scaffold ambient loop: a pulse traveling between two elements",
};
`;

/* ============================================================
   4 — ambient loop skeleton (480×270, pure SMIL, DUR const —
   the manifest derives loopPeriodSec from `const DUR = N`)
   ============================================================ */
const loopFile = `"use client";

/* ============================================================
   ${ID} — ambient loop SCAFFOLD (480×270, pure SMIL).
   const DUR is REQUIRED — gen-concept-manifest.ts reads it to
   size the audit/golden/sequence windows to the FULL cycle.
   SMIL laws: keyTimes span [0,1], every value count matches
   its keyTimes count, seamless seam (first == last value).
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

export function ${pascal}Loop(_: AmbientSceneProps) {
  /* a pulse leaves A, arrives at B, and the cycle repeats */
  const travel = pulseAnim(0.1, 0.02, 0.2, 0.9);
  const answer = pulseAnim(0.55, 0.02, 0.2, 0.7);
  return (
    <Amb title="نبضة تنتقل من العنصر الأول إلى الثاني ثم يصله الرد">
      <circle cx={80} cy={135} r={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <ALbl x={80} y={170} size={11} fill="var(--ink-2)">A</ALbl>
      <circle cx={400} cy={135} r={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <ALbl x={400} y={170} size={11} fill="var(--ink-2)">B</ALbl>
      <line x1={95} y1={135} x2={385} y2={135} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} />
      {/* the traveling pulse — A departs, then B answers (class names
          are the contract's hooks: scaffold-pulse-a / -b) */}
      <circle cx={0} cy={135} r={5} fill="var(--net-cyan)" className="scaffold-pulse-a">
        <animate attributeName="cx" values="95;385" dur={\`\${DUR / 2}s\`} repeatCount="indefinite" />
        <animate attributeName="opacity" values={travel.values} keyTimes={travel.keyTimes} dur={\`\${DUR}s\`} repeatCount="indefinite" />
      </circle>
      <circle cx={0} cy={135} r={5} fill="var(--net-green)" className="scaffold-pulse-b">
        <animate attributeName="cx" values="385;95" dur={\`\${DUR / 2}s\`} repeatCount="indefinite" begin={\`\${DUR / 2}s\`} />
        <animate attributeName="opacity" values={answer.values} keyTimes={answer.keyTimes} dur={\`\${DUR}s\`} repeatCount="indefinite" />
      </circle>
    </Amb>
  );
}
`;

/* ============================================================
   5 — quiz bank (starter: 3 MCQ, bilingual, with explanations)
   ============================================================ */
const quizFile = `/* ============================================================
   ${ID} — starter quiz bank (SCAFFOLD — authored per concept)
   Exported as a RECORD keyed by conceptId (the quiz index spreads
   records, not arrays — the sync/type gates enforce the shape).
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

const QUESTIONS: QuizQuestion[] = [
  {
    id: "${ID}-q1",
    conceptId: "${ID}",
    type: "mcq",
    prompt: { ar: "ما الفكرة الأساسية التي يشرحها هذا المفهوم؟", en: "What is the core idea this concept teaches?" },
    options: { ar: ["الخيار الصحيح", "خيار مشابه لكنه خاطئ", "خيار واضح الخطأ"], en: ["The correct option", "A plausible but wrong option", "A clearly wrong option"] },
    correctIndex: 0,
    explanation: { ar: "الشرح المرجعي للإجابة الصحيحة.", en: "The reference explanation for the correct answer." },
  },
  {
    id: "${ID}-q2",
    conceptId: "${ID}",
    type: "mcq",
    prompt: { ar: "أي جملة تصف آلية العمل بدقة؟", en: "Which sentence describes the mechanism precisely?" },
    options: { ar: ["الجملة الدقيقة", "جملة تخلط بين الأمرين", "جملة تصف مفهومًا آخر"], en: ["The precise sentence", "A sentence confusing the two", "A sentence describing another concept"] },
    correctIndex: 0,
    explanation: { ar: "لماذا هذه الجملة هي الدقيقة.", en: "Why this sentence is the precise one." },
  },
  {
    id: "${ID}-q3",
    conceptId: "${ID}",
    type: "mcq",
    prompt: { ar: "ما التطبيق العملي الأقرب لهذا المفهوم؟", en: "What is the closest practical application?" },
    options: { ar: ["التطبيق الصحيح", "تطبيق من مفهوم مجاور", "تطبيق لا علاقة له"], en: ["The correct application", "An application from a neighboring concept", "An unrelated application"] },
    correctIndex: 0,
    explanation: { ar: "الربط بين المفهوم والتطبيق.", en: "The link between concept and application." },
  },
];

export const ${CONST}_QUIZZES: Record<string, QuizQuestion[]> = {
  "${ID}": QUESTIONS,
};
`;

/* ============================================================
   6 — contract template (the teaching contract gate expects
   one per concept; clauses below assert the scaffold's own
   semantics — replace with the real teaching invariants)
   ============================================================ */
const contractFile = `{
  "concept": "${ID}",
  "version": 1,
  "teaches": "SCAFFOLD — state the causal invariant this animation must teach (e.g. \\"the response departs only after the request arrives\\")",
  "clauses": [
    {
      "id": "scaffold-title",
      "kind": "textPresent",
      "step": 0,
      "match": ${JSON.stringify(TITLE)},
      "note": "the scene presents the concept title at the intro step"
    },
    {
      "id": "scaffold-loop-causality",
      "kind": "loopOrder",
      "a": { "cls": "scaffold-pulse-a" },
      "b": { "cls": "scaffold-pulse-b" },
      "note": "scaffold loop: the cyan pulse departs before the green answer — replace with your concept's real causal invariant"
    },
    {
      "id": "scaffold-gauge-monotonic",
      "kind": "stepMonotonic",
      "match": { "cls": "scaffold-gauge-fill" },
      "measure": "w",
      "dir": "nonDecreasing",
      "step": 1,
      "note": "S082 monotonic-gauge law: a gauge fill must move WITH its input — replace the class/measure/direction with your real gauge (docs/contracts-guide.md §4b); delete only if the scene has no gauge"
    }
  ]
}
`;

/* ============================================================
   7 — S171: the clause menu, pre-filtered by module.
   contracts/clause-menu.json was authored from the drones scenes
   (S073) — for a drones concept every archetype applies; for
   other modules the digest carries the honest note + the
   planAliases bridge. Emitted as a .md sidecar beside the
   contract so the process starts at assembly, not a blank page.
   ============================================================ */
function buildMenuDigest(module: string): string {
  const menuPath = path.join(ROOT, "contracts", "clause-menu.json");
  const menu = JSON.parse(fs.readFileSync(menuPath, "utf8")) as {
    archetypes: Array<{ id: string; scenes: string[]; essence: string; templates: unknown[] }>;
    meta: { planAliases?: Record<string, string> };
  };
  const isDrones = module === "drones";
  const applicable = isDrones
    ? menu.archetypes
    : menu.archetypes.filter((a) => a.scenes.some((s) => s.startsWith(`${module.slice(0, 2)}-`)));
  const lines: string[] = [];
  lines.push(`# Clause menu — pre-filtered for \`${module}\` (S171 sidecar for contracts/${ID}.json)`);
  lines.push("");
  if (isDrones) {
    lines.push(`Authored from the 17 drones scenes (S073) — ALL ${menu.archetypes.length} archetypes apply. Authoring is assembly: fill every {hole} from the audit text dump (docs/contracts-guide.md §6) — never retype.`);
  } else {
    lines.push(`HONEST NOTE: clause-menu.json was authored from the drones scenes (S073); no ${module}-specific archetypes exist yet. The menu grows when ${module} contracts are authored — until then author from docs/contracts-guide.md §clause-kinds and record reusable archetypes back into clause-menu.json (that is how the menu stays one source).`);
  }
  lines.push("");
  for (const a of applicable) {
    lines.push(`## ${a.id}`);
    lines.push(`- scenes: ${a.scenes.join(", ")}`);
    lines.push(`- essence: ${a.essence}`);
    lines.push(`- template[0]: \`${JSON.stringify(a.templates[0])}\``);
    lines.push("");
  }
  if (menu.meta.planAliases) {
    lines.push("## planAliases (course-plan name → menu archetype)");
    lines.push("");
    for (const [k, v] of Object.entries(menu.meta.planAliases)) lines.push(`- ${k} → ${v}`);
    lines.push("");
  }
  return lines.join("\n");
}

/* ---------- write new files ---------- */
fs.mkdirSync(path.dirname(toCreate[4]), { recursive: true });
fs.mkdirSync(path.dirname(toCreate[7]), { recursive: true });
const written = [contentFile, sceneFile, labelsFile, loopFile, quizFile, contractFile, buildMenuDigest(MODULE), buildChecklist({ id: ID, module: MODULE, title: TITLE })];
for (let i = 0; i < toCreate.length; i++) {
  if (written[i] === "") continue; // placeholder slots
  fs.writeFileSync(toCreate[i], written[i]);
  console.log(`✓ created ${path.relative(ROOT, toCreate[i])}`);
}
console.log(`✓ S171: contract sidecar (clause menu, ${MODULE}-filtered) + checklist written; golden-capture command inside the checklist`);

/* ---------- patch registries ---------- */

/* content index */
patch(
  SRC("content/index.ts"),
  `import { pyLibraries } from "@/content/python/py-libraries";`,
  `\nimport { ${camel} } from "@/content/${MODULE}/${ID}";`,
);
patch(SRC("content/index.ts"), `"py-libraries": pyLibraries,`, `\n  "${ID}": ${camel},`);

/* seeds */
const seedsPath = SRC("content/seeds.ts");
{
  const full = fs.readFileSync(seedsPath, "utf8");
  const closeIdx = full.lastIndexOf("];");
  if (closeIdx === -1) { console.error("✗ seeds.ts anchor"); process.exit(2); }
  const entry = `\n  {\n    id: "${ID}", module: "${MODULE}", title: ${JSON.stringify(TITLE)}, titleEn: ${JSON.stringify(TITLE_EN)},\n    tagline: "سطر تعريفي", taglineEn: "Defining line", minutes: ${MINUTES}, difficulty: ${DIFFICULTY},\n  },\n`;
  fs.writeFileSync(seedsPath, full.slice(0, closeIdx) + entry + full.slice(closeIdx));
  console.log(`✓ patched src/content/seeds.ts`);
}

/* modules.ts — append to target phase */
{
  const file = SRC("content/modules.ts");
  const full = fs.readFileSync(file, "utf8");
  const modBlockMatch = full.match(new RegExp(`${MODULE}: \\{[\\s\\S]*?\\n  \\},`));
  if (!modBlockMatch) { console.error("✗ modules.ts module block"); process.exit(2); }
  const modBlock = modBlockMatch[0];
  const phaseId = flags["phase"] ?? (modBlock.match(/id: "([\w-]+)",/g) ?? []).slice(-1)[0]?.match(/"([\w-]+)"/)?.[1];
  const phaseRe = new RegExp(`(id: "${phaseId}",[\\s\\S]*?conceptIds: \\[[^\\]]*)\\]`);
  if (!phaseRe.test(modBlock)) { console.error(`✗ phase "${phaseId}" not found in modules.ts`); process.exit(2); }
  const patched = modBlock.replace(phaseRe, `$1, "${ID}"]`);
  fs.writeFileSync(file, full.replace(modBlock, patched));
  console.log(`✓ patched src/content/modules.ts (phase: ${phaseId})`);
}

/* eager registry (scene + labels + loop + content) */
patch(
  SRC("components/animations/registry.tsx"),
  `type AnyScene = React.ComponentType<GuidedSceneProps>;`,
  `import { ${pascal}Scene } from "./${MODULE}/${ID}-scene";\nimport { ${CONST}_SCENE_LABELS } from "./${MODULE}/${ID}-labels";\nimport { ${pascal}Loop } from "./ambient/${MODULE}/${ID}-loop";\nimport { ${CONST}_LOOP_LABELS } from "./${MODULE}/${ID}-labels";\nimport { ${camel} } from "@/content/${MODULE}/${ID}";\n\n`,
  "before",
);
patch(
  SRC("components/animations/registry.tsx"),
  `const GUIDED: Record<string, GuidedSceneEntry> = {`,
  `\n  "${ID}": { Scene: ${pascal}Scene as AnyScene, labels: ${CONST}_SCENE_LABELS as unknown as Record<Lang, Record<string, string>>, bespoke: true },`,
);
patch(
  SRC("components/animations/registry.tsx"),
  `const AMBIENT: Record<string, AmbientSceneEntry> = {`,
  `\n  "${ID}": { Loop: ${pascal}Loop, desc: ${CONST}_LOOP_LABELS as unknown as Record<Lang, string>, bespoke: true },`,
);
patch(
  SRC("components/animations/registry.tsx"),
  `const CONTENT: Record<string, BilingualConcept> = {`,
  `\n  "${ID}": ${camel},`,
);

/* lazy registry (bespoke set + all three loader maps) */
patch(
  SRC("components/animations/lazy-registry.tsx"),
  `export const BESPOKE_GUIDED_IDS: ReadonlySet<string> = new Set([`,
  `\n  "${ID}",`,
);
patch(
  SRC("components/animations/lazy-registry.tsx"),
  `const GUIDED_LOADERS: Record<string, GuidedLoader> = {`,
  `\n  "${ID}": GL(() => Promise.all([import("./${MODULE}/${ID}-scene"), import("./${MODULE}/${ID}-labels")]).then(([s, l]) => ({ Scene: s.${pascal}Scene, labels: l.${CONST}_SCENE_LABELS }))),`,
);
patch(
  SRC("components/animations/lazy-registry.tsx"),
  `const AMBIENT_LOADERS: Record<string, AmbientLoader> = {`,
  `\n  "${ID}": AL(() => Promise.all([import("./ambient/${MODULE}/${ID}-loop"), import("./${MODULE}/${ID}-labels")]).then(([l, lb]) => ({ Loop: l.${pascal}Loop, desc: lb.${CONST}_LOOP_LABELS }))),`,
);
patch(
  SRC("components/animations/lazy-registry.tsx"),
  `const CONTENT_LOADERS: Record<string, ContentLoader> = {`,
  `\n  "${ID}": () => import("@/content/${MODULE}/${ID}").then((m) => m.${camel}),`,
);

/* quiz index */
patch(
  SRC("content/quizzes/index.ts"),
  `import { PYTHON_B_QUIZZES } from "./python-b";`,
  `\nimport { ${CONST}_QUIZZES } from "./generated/${ID}";`,
);
patch(SRC("content/quizzes/index.ts"), `...PYTHON_B_QUIZZES,`, `\n  ...${CONST}_QUIZZES,`);

console.log(`✓ patched content index, seeds, modules, eager registry, lazy registry, quiz index`);

/* ---------- regenerate auto-discovery artifacts ---------- */
function run(cmd: string[], label: string): void {
  const r = spawnSync(cmd[0], cmd.slice(1), { cwd: ROOT, stdio: "inherit" });
  if (r.status !== 0) {
    console.error(`✗ ${label} failed (exit ${r.status})`);
    process.exit(2);
  }
}
run(["bun", "run", "manifest:gen"], "manifest:gen");
run(["bun", "run", "search:gen"], "search:gen");

console.log(`
Concept "${ID}" scaffolded into ${MODULE}.

S171 outputs:
  · contract template      contracts/${ID}.json
  · clause-menu sidecar    contracts/${ID}.menu.md   (pre-filtered for ${MODULE})
  · per-concept checklist  docs/checklists/${ID}.md  (nine artifacts + polish list)

Next steps (the machine handles the wiring; you author — the checklist IS the process):
  1. Replace placeholder prose in src/content/${MODULE}/${ID}.ts
  2. Build the real scene (src/components/animations/${MODULE}/${ID}-scene.tsx)
     and ambient loop (…/ambient/${MODULE}/${ID}-loop.tsx) — keep \`const DUR\`.
  3. Author the teaching contract: contracts/${ID}.json (menu sidecar beside it)
  4. bun run lint && bunx tsc --noEmit -p tsconfig.ci.json
  5. bun run build && node tests/audit/run-audit.mjs --concepts=${ID}
  6. node tests/contracts/run-contracts.mjs --concepts=${ID}
  7. Golden capture (the command the checklist carries):
       node scripts/visual-capture.mjs --concepts=${ID}
     then regress; promotion only via --promote --reason "…" --tag …
  8. Author real quiz questions in src/content/quizzes/generated/${ID}.ts
`);
