/*
 * P2 law (w4, ORDERS 2026-10-25 14:30 "PRODUCT RESET" — serves PRODUCT.md
 * §3 N1/N2): the analytics wiring exists and carries NO personal data.
 *   1. @vercel/analytics is a real dependency and <Analytics/> is in the
 *      root layout (otherwise no event ever reaches the dashboard).
 *   2. The four ordered events are fired with the exact names
 *      concept_start / step_complete / quiz_submit / concept_complete.
 *   3. The payloads are limited to conceptId / step / score — no email,
 *      name, id, ip, token, or free-form user text keys.
 * Offline — asserts source structure; the live dashboard is Omar's toggle.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

/* 1 — dependency + root layout */
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
expect("@vercel/analytics is a dependency", Boolean(pkg.dependencies?.["@vercel/analytics"]));

const layoutPath = resolve(root, "src/app/[locale]/layout.tsx");
const layout = readFileSync(layoutPath, "utf8");
expect(
  "root layout renders <Analytics /> from @vercel/analytics/react",
  layout.includes('@vercel/analytics/react') && /<Analytics\s*\/>/.test(layout),
);

/* 2 — the four ordered events, exact names */
const overlay = readFileSync(resolve(root, "src/components/concept/concept-overlay.tsx"), "utf8");
for (const ev of ["concept_start", "step_complete", "quiz_submit", "concept_complete"]) {
  expect(`event "${ev}" is tracked`, overlay.includes(`track("${ev}"`));
}

/* 3 — no personal data in the payloads: every track( call in the
 * concept shell must carry only conceptId / step / score keys */
{
  const calls = overlay.match(/track\("([a-z_]+)",\s*\{([^}]*)\}\)/g) ?? [];
  expect("all four events use object payloads", calls.length >= 4, `${calls.length} calls`);
  const allowed = new Set(["conceptId", "step", "score"]);
  const bad = [];
  for (const c of calls) {
    const keys = [...c.matchAll(/([A-Za-z_$][\w$]*)\s*:/g)].map((m) => m[1]).filter((k) => !["track"].includes(k));
    for (const k of keys) if (!allowed.has(k)) bad.push(k);
  }
  expect("event payloads carry no personal-data keys (only conceptId/step/score)", bad.length === 0, bad.join(", ") || "clean");
}

/* quiz_submit carries the score: the panel's onAttempt signature is (passed, score) */
const panel = readFileSync(resolve(root, "src/components/concept/quiz/quiz-panel.tsx"), "utf8");
expect(
  "quiz_submit carries the score (onAttempt: passed + score 0..1)",
  panel.includes("onAttempt?: (passed: boolean, score: number) => void") && panel.includes("onAttempt?.(passed, finalScore)"),
);

console.log(failures === 0 ? "p2-analytics: PASS" : `p2-analytics: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
