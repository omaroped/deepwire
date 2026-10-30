/**
 * LAW — FINISH-LINE §3: "Every concept has a quiz whose wrong answers
 * each explain why they are wrong."
 *
 * Owner: w8 (docs/team/claims/CODE-w8.md). RED FIRST: on dev tip 7813d948
 * not a single mcq wrong answer in either quiz corpus carried a per-option
 * why (docs/evidence/D/CODE/quiz-why-red.txt — full red record). Never
 * weaken: the ratchet only grows; a ratcheted concept may never regress.
 *
 * What it enforces, across BOTH quiz corpora:
 *   A. courses/<course>/concepts/<id>/quiz.yaml (course-package format):
 *      every mcq WRONG option (index ≠ correctIndex) carries
 *      why: { ar, en } — non-empty, ≤ 240 chars per side (the census
 *      explanation cap), and not a copy of the option text. The CORRECT
 *      option must NOT carry why (its teaching lives in the explanation).
 *   B. src/content/quizzes/*.ts (production banks behind quizFor):
 *      every mcq question carries wrongWhy: { ar, en }[] parallel to
 *      options — every wrong index a non-empty string, the correct
 *      index "".
 *   C. RATCHET (grow-only, ORDERS 05:50 pattern): RATCHET lists concepts
 *      fully compliant in BOTH corpora; the size pin may only grow.
 *      Any ratcheted concept failing A or B fails the law.
 *   D. Anti-half-work: any question with PARTIAL why coverage (some
 *      wrong options explained, others not) fails — finish it or strip it.
 *   E. The debt is printed every run: non-ratcheted concepts with
 *      unexplained wrong answers are counted aloud, never hidden.
 *
 * First tranche (this law's birth): nat, rb-pid, rb-actuators, rb-frames,
 * rb-ik, rb-fsm — 48 mcq questions, 144 wrong answers, both corpora
 * (docs/evidence/D/CODE/quiz-why-green.txt).
 *
 * Second tranche: dhcp, dns, firewall, http-https, ip-address — BANK-ONLY
 * concepts (the D16 networking rebuild keeps their quizzes in the production
 * banks; no course-package quiz.yaml exists for them). §C amended from
 * "both corpora must exist" to a corpus manifest: a ratcheted concept is
 * pinned on EVERY corpus it participates in (≥ 1 required). This admits
 * bank-only concepts without loosening anything — compliance enforcement
 * in the §A/§B loops above is unchanged and hits every ratcheted concept
 * for every corpus it has. Red record (the old §C check cannot ratchet
 * bank-only concepts at all): docs/evidence/D/CODE/quiz-why-tranche2-red.txt;
 * green: quiz-why-tranche2-green.txt.
 *
 * Third tranche: mac-address, osi, packets, ports, router-switch (bank-only,
 * green: quiz-why-tranche3-green.txt). Fourth tranche: subnetting, tcp-udp,
 * tls, vpn — networking debt closed (green: quiz-why-tranche4-green.txt).
 * Fifth tranche: py-conditions, py-dicts, py-exceptions, py-files,
 * py-functions — python opens (green: quiz-why-tranche5-green.txt). Sixth
 * tranche: py-libraries, py-lists, py-loops, py-modules, py-oop (green:
 * quiz-why-tranche6-green.txt). Seventh tranche: py-operators, py-sets,
 * py-tuples, py-types, py-variables — python debt closed (green:
 * quiz-why-tranche7-green.txt). Eighth tranche: rb-ai, rb-kinematics,
 * rb-planning, rb-ros, rb-safety — BOTH corpora (green:
 * quiz-why-tranche8-green.txt). Ninth tranche (FINAL): rb-sensors,
 * rb-slam, rb-vision (both corpora) and rb-localization, rb-see-think-act
 * (bank-only) — the 39-concept debt is 0; every quiz wrong answer in both
 * corpora explains why (green: quiz-why-tranche9-green.txt).
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = import.meta.dirname;
const ROOT = join(HERE, "..", "..");
const COURSES = join(ROOT, "courses");
const BANKS = join(ROOT, "src/content/quizzes/index.ts");

/* ---------- C. the ratchet (grow only) ---------- */
const RATCHET = ["nat", "rb-pid", "rb-actuators", "rb-frames", "rb-ik", "rb-fsm", "dhcp", "dns", "firewall", "http-https", "ip-address", "mac-address", "osi", "packets", "ports", "router-switch", "subnetting", "tcp-udp", "tls", "vpn", "py-conditions", "py-dicts", "py-exceptions", "py-files", "py-functions", "py-libraries", "py-lists", "py-loops", "py-modules", "py-oop", "py-operators", "py-sets", "py-tuples", "py-types", "py-variables", "rb-ai", "rb-kinematics", "rb-planning", "rb-ros", "rb-safety", "rb-sensors", "rb-slam", "rb-vision", "rb-localization", "rb-see-think-act"];

const cap = (s) => s.length <= 240;
const clean = (s) => typeof s === "string" && s.trim().length > 0 && s.trim() !== "»«";

/* ---------- A. the yaml corpus ---------- */
let yamlMcq = 0, yamlWrong = 0, yamlExplained = 0;
const yamlDebt = new Map(); // concept -> [questionId, unexplained count]
if (existsSync(COURSES)) {
  for (const course of readdirSync(COURSES)) {
    const conceptsDir = join(COURSES, course, "concepts");
    if (!existsSync(conceptsDir)) continue;
    for (const concept of readdirSync(conceptsDir)) {
      const p = join(conceptsDir, concept, "quiz.yaml");
      if (!existsSync(p)) continue;
      let doc;
      try { doc = parse(readFileSync(p, "utf8")); } catch (e) {
        ok(`${course}/${concept}: quiz.yaml parses`, false);
        continue;
      }
      const isRatcheted = RATCHET.includes(concept);
      for (const q of doc.questions ?? []) {
        if (q.kind !== "mcq") continue;
        yamlMcq++;
        const opts = q.options ?? [];
        const whys = opts.map((o) => (o && typeof o === "object" ? o.why : undefined));
        const explainedIdx = whys.map((w, i) => (w ? i : -1)).filter((i) => i >= 0 && i !== q.correctIndex);
        const wrongIdx = opts.map((_, i) => i).filter((i) => i !== q.correctIndex);
        yamlWrong += wrongIdx.length;
        // D. all-or-nothing per question (any why present → all wrong ones must be)
        if (explainedIdx.length > 0 && explainedIdx.length !== wrongIdx.length) {
          ok(`§D ${course}/${concept} ${q.id}: PARTIAL why coverage — finish every wrong option or strip them all`, false);
        }
        // E. correct option must not carry why (junk guard)
        if (whys[q.correctIndex]) {
          ok(`§A ${course}/${concept} ${q.id}: the CORRECT option must not carry why — its teaching lives in the explanation`, false);
        }
        for (const i of wrongIdx) {
          const w = whys[i];
          const good = w && clean(w.ar) && clean(w.en) && cap(w.ar) && cap(w.en)
            && w.ar !== opts[i].ar && w.en !== opts[i].en;
          if (good) yamlExplained++;
          else {
            if (isRatcheted) ok(`§A ${course}/${concept} ${q.id} option[${i}]: wrong answer must explain why (bilingual, ≤ 240 chars, not a restatement)`, false);
            else if (!yamlDebt.has(concept)) yamlDebt.set(concept, [q.id]);
          }
        }
        if (isRatcheted) ok(`§A ${course}/${concept} ${q.id}: explanation still teaches (bilingual)`, clean(q.explanation?.ar) && clean(q.explanation?.en));
      }
    }
  }
}

/* ---------- B. the production TS banks ---------- */
const { ALL_QUIZ_BANKS } = await import(BANKS);
let tsMcq = 0, tsWrong = 0, tsExplained = 0;
const tsDebt = new Map();
for (const [concept, bank] of Object.entries(ALL_QUIZ_BANKS)) {
  const isRatcheted = RATCHET.includes(concept);
  for (const q of bank ?? []) {
    if (q.type !== "mcq") continue;
    tsMcq++;
    const opts = q.options?.en ?? [];
    const ww = q.wrongWhy;
    const wrongIdx = opts.map((_, i) => i).filter((i) => i !== q.correctIndex);
    tsWrong += wrongIdx.length;
    const explained = wrongIdx.filter((i) =>
      (typeof ww?.ar?.[i] === "string" && ww.ar[i].trim().length > 0) &&
      (typeof ww?.en?.[i] === "string" && ww.en[i].trim().length > 0));
    if (explained.length > 0 && explained.length !== wrongIdx.length) {
      ok(`§D content/quizzes ${concept} ${q.id}: PARTIAL wrongWhy coverage — finish every wrong option or strip them all`, false);
    }
    if ((typeof ww?.ar?.[q.correctIndex] === "string" && ww.ar[q.correctIndex].trim().length > 0) ||
        (typeof ww?.en?.[q.correctIndex] === "string" && ww.en[q.correctIndex].trim().length > 0)) {
      ok(`§B content/quizzes ${concept} ${q.id}: wrongWhy at correctIndex must stay "" — its teaching lives in the explanation`, false);
    }
    for (const i of wrongIdx) {
      const ar = ww?.ar?.[i], en = ww?.en?.[i];
      const good =
        typeof ar === "string" && ar.trim().length > 0 && ar.length <= 240 && ar !== (q.options?.ar ?? [])[i] &&
        typeof en === "string" && en.trim().length > 0 && en.length <= 240 && en !== opts[i];
      if (good) tsExplained++;
      else {
        if (isRatcheted) ok(`§B content/quizzes ${concept} ${q.id} wrongWhy[${i}]: wrong answer must explain why (bilingual bank: one string per side, ≤ 240 chars)`, false);
        else if (!tsDebt.has(concept)) tsDebt.set(concept, q.id);
      }
    }
  }
}

/* ---------- C. ratchet pins (corpus manifest) ---------- */
// Which corpora each ratcheted concept participates in. Compliance in every
// listed corpus is enforced by the §A/§B loops above for ratcheted concepts;
// the manifest only pins EXISTENCE so a corpus can never silently vanish.
const CORPUS = {
  nat: ["yaml", "bank"], "rb-pid": ["yaml", "bank"], "rb-actuators": ["yaml", "bank"],
  "rb-frames": ["yaml", "bank"], "rb-ik": ["yaml", "bank"], "rb-fsm": ["yaml", "bank"],
  dhcp: ["bank"], dns: ["bank"], firewall: ["bank"], "http-https": ["bank"], "ip-address": ["bank"],
  "mac-address": ["bank"], osi: ["bank"], packets: ["bank"], ports: ["bank"], "router-switch": ["bank"],
  subnetting: ["bank"], "tcp-udp": ["bank"], tls: ["bank"], vpn: ["bank"],
  "py-conditions": ["bank"], "py-dicts": ["bank"], "py-exceptions": ["bank"], "py-files": ["bank"], "py-functions": ["bank"],
  "py-libraries": ["bank"], "py-lists": ["bank"], "py-loops": ["bank"], "py-modules": ["bank"], "py-oop": ["bank"],
  "py-operators": ["bank"], "py-sets": ["bank"], "py-tuples": ["bank"], "py-types": ["bank"], "py-variables": ["bank"],
  "rb-ai": ["yaml", "bank"], "rb-kinematics": ["yaml", "bank"], "rb-planning": ["yaml", "bank"], "rb-ros": ["yaml", "bank"], "rb-safety": ["yaml", "bank"],
  "rb-sensors": ["yaml", "bank"], "rb-slam": ["yaml", "bank"], "rb-vision": ["yaml", "bank"], "rb-localization": ["bank"], "rb-see-think-act": ["bank"],
};
strictEq("§C quiz-why ratchet (grow only — 0 at birth, 6/11/16/20/25/30/35/40 across tranches 1-8; red records quiz-why-red.txt / quiz-why-tranche2-red.txt)", RATCHET.length, 45);
for (const c of RATCHET) {
  ok(`§C ratcheted concept ${c}: listed in the corpus manifest with at least one corpus`, Array.isArray(CORPUS[c]) && CORPUS[c].length > 0);
  if (CORPUS[c].includes("yaml")) ok(`§C ratcheted concept ${c}: yaml corpus present`, existsSync(join(COURSES, "networking", "concepts", c, "quiz.yaml")) || existsSync(join(COURSES, "robotics", "concepts", c, "quiz.yaml")));
  if (CORPUS[c].includes("bank")) ok(`§C ratcheted concept ${c}: production bank present`, Array.isArray(ALL_QUIZ_BANKS[c]) && ALL_QUIZ_BANKS[c].length > 0);
}

/* ---------- verdict + visible debt ---------- */
console.log(`quiz-wrong-answer-why: yaml ${yamlExplained}/${yamlWrong} wrong answers explained (${yamlMcq} mcq) · banks ${tsExplained}/${tsWrong} (${tsMcq} mcq) · ratchet ${RATCHET.length}`);
const debt = new Set([...yamlDebt.keys(), ...tsDebt.keys()]);
if (debt.size > 0) {
  console.log(`quiz-wrong-answer-why: ⏳ tracked debt — concepts still to explain (ratchet must grow over them): ${[...debt].sort().join(", ")}`);
}
const n = failures();
if (n > 0) {
  console.error(`quiz-wrong-answer-why: ✗ ${n} failure(s) — FINISH-LINE §3`);
  process.exit(1);
}
console.log("quiz-wrong-answer-why: ✓ every ratcheted quiz wrong answer explains why");
process.exit(0);
