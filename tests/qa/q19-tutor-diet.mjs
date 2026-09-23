/*
 * Q1.9 — Tutor prompt diet: 5 sample questions (AR+EN) against /api/explain.
 * Done-when: payload logged <= 12 KB; 5 sample questions answered
 * (provider or deterministic fallback), evidence written to docs/evidence/Q1.9/.
 * Run: node tests/qa/q19-tutor-diet.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.9");
mkdirSync(EVIDENCE, { recursive: true });

const QUESTIONS = [
  { lang: "ar", conceptId: "ip-address", mode: "guided", stepIndex: 0, q: "ما هو عنوان IP ولماذا نحتاجه؟" },
  { lang: "ar", conceptId: "dns", mode: "guided", stepIndex: 1, q: "ماذا يحدث إذا لم يعمل نظام أسماء النطاقات؟" },
  { lang: "en", conceptId: "ip-address", mode: "guided", stepIndex: 2, q: "Why does the IP address have to be unique on its network?" },
  { lang: "en", conceptId: "py-lists", mode: "guided", stepIndex: 0, q: "How is a Python list different from a single variable?" },
  { lang: "en", conceptId: "dr-battery", mode: "loop", stepIndex: 0, q: "How do I choose the right battery capacity for my drone?" },
];

const results = [];
let failures = 0;
for (const item of QUESTIONS) {
  const res = await fetch(`${BASE}/api/explain`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ conceptId: item.conceptId, lang: item.lang, mode: item.mode, stepIndex: item.stepIndex, question: item.q, history: [] }),
  });
  const body = await res.json().catch(() => ({}));
  const ok = res.status === 200 && typeof body.answer === "string" && body.answer.length > 20;
  results.push({ ...item, question: item.q, status: res.status, provider: body.provider, offline: body.offline, answer: (body.answer ?? body.error ?? "").slice(0, 400) });
  console.log(`${ok ? "✓" : "✗"} ${item.lang}/${item.conceptId} [${body.provider ?? res.status}] ${ok ? "answered" : "FAILED"}`);
  if (!ok) failures++;
}

writeFileSync(resolve(EVIDENCE, "tutor-diet-samples.json"), JSON.stringify(results, null, 2));
console.log(failures === 0 ? "\nALL Q1.9 SAMPLES ANSWERED" : `\n${failures} SAMPLE(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
