/*
 * LAW — no narration repeats a sentence, in any concept, any locale.
 * (Director IM ORDERS 19:20 — the rb-planning ar.0 "map" narration carried
 * «خطأ شائع: ظنّ أن حجم الخلية تفصيل يمكن إهماله — …» TWICE in a row, in
 * all three mirrors. The law is born RED on exactly that hit; the fix
 * lands in the same slice.)
 *
 *   Run: bun tests/ci/narration-no-repeat.test.mjs
 *
 * The law reads the AUTHORING packages (courses/<course>/concepts/<cid>/
 * content.yaml, via the ADR-0017 assembler) — course-content-parity pins
 * the src/content record and the generated registry byte-for-byte to this
 * source, so policing the yaml polices every mirror.
 *
 * Scope: every `steps.<locale>[i].narration` of every concept. A narration
 * is split into sentences (boundaries = [.!?؟…] followed by whitespace,
 * after whitespace collapse — decimals like 0.5 never split, since the
 * marker must be immediately followed by space) and no normalized sentence
 * may occur more than once within the same narration.
 */
import { assembleAll } from "../../src/lib/course-package/assemble";

let checked = 0;
const hits = [];

const normalize = (s) => s.replace(/\s+/g, " ").trim();
const splitSentences = (narration) =>
  normalize(narration)
    .split(/(?<=[.!?؟…])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

for (const [courseId, pkg] of assembleAll("courses")) {
  for (const concept of pkg.concepts) {
    const cid = concept.meta?.id ?? "(unknown-concept)";
    const content = concept.content;
    const stepsByLocale = content?.steps;
    if (!stepsByLocale || typeof stepsByLocale !== "object") continue;
    for (const [locale, steps] of Object.entries(stepsByLocale)) {
      if (!Array.isArray(steps)) continue;
      for (let i = 0; i < steps.length; i++) {
        const step = steps[i];
        const narration = step?.narration;
        if (typeof narration !== "string" || !narration.trim()) continue;
        checked++;
        const seen = new Map();
        for (const sentence of splitSentences(narration)) {
          seen.set(sentence, (seen.get(sentence) ?? 0) + 1);
        }
        for (const [sentence, count] of seen) {
          if (count > 1) {
            const snippet = sentence.length > 72 ? `${sentence.slice(0, 72)}…` : sentence;
            hits.push(
              `${courseId}/${cid} ${locale} step ${i} (${step.id ?? "?"}) — sentence ×${count}: «${snippet}»`
            );
          }
        }
      }
    }
  }
}

if (hits.length > 0) {
  console.error(`narration-no-repeat: ${hits.length} FAILURE(S) — a narration repeats a sentence (law born RED, Director IM ORDERS 19:20):`);
  for (const h of hits) console.error(`  ✗ ${h}`);
  process.exit(1);
}
console.log(`narration-no-repeat: ${checked} narrations across every concept and locale, no sentence repeats — PASS`);
process.exit(0);
