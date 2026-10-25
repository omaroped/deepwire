/*
 * P2 law (w4, ORDERS 2026-10-25 14:30 "PRODUCT RESET" — serves PRODUCT.md
 * §3 N1/N2): the analytics wiring exists and carries NO personal data.
 *   1. @vercel/analytics is a real dependency and <Analytics/> is in the
 *      root layout (otherwise no event ever reaches the dashboard).
 *   2. The four ordered events are fired with the exact names
 *      concept_start / step_complete / quiz_submit / concept_complete.
 *   3. The payloads are limited to conceptId / step / score / firstTry —
 *      no email, name, id, ip, token, or free-form user text keys.
 *   4. quiz_submit carries firstTry, computed BEFORE recordQuizAttempt
 *      writes (ORDERS 14:51 must-fix — N2 first-try pass rate must be
 *      measurable; after the write every submit looks like a retake).
 *   5. <Analytics/> comes from @vercel/analytics/next (App Router entry,
 *      so route changes are tracked), not /react.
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
  "root layout renders <Analytics /> from @vercel/analytics/next (App Router entry)",
  layout.includes('@vercel/analytics/next') && /<Analytics\s*\/>/.test(layout),
);
expect(
  "root layout does NOT import <Analytics/> from @vercel/analytics/react",
  !layout.includes('@vercel/analytics/react'),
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
  const allowed = new Set(["conceptId", "step", "score", "firstTry"]);
  const bad = [];
  for (const c of calls) {
    const keys = [...c.matchAll(/([A-Za-z_$][\w$]*)\s*:/g)].map((m) => m[1]).filter((k) => !["track"].includes(k));
    for (const k of keys) if (!allowed.has(k)) bad.push(k);
  }
  expect("event payloads carry no personal-data keys (only conceptId/step/score/firstTry)", bad.length === 0, bad.join(", ") || "clean");
}

/* quiz_submit carries the score: the panel's onAttempt signature is (passed, score) */
const panel = readFileSync(resolve(root, "src/components/concept/quiz/quiz-panel.tsx"), "utf8");
expect(
  "quiz_submit carries the score (onAttempt: passed + score 0..1)",
  panel.includes("onAttempt?: (passed: boolean, score: number) => void") && panel.includes("onAttempt?.(passed, finalScore)"),
);

/* 4 — firstTry (ORDERS 14:51 must-fix): the quiz_submit payload carries
 * firstTry, and the source computes it BEFORE recordQuizAttempt writes.
 * Source-order assertion: the getState().quizAttempts read must appear
 * before the recordQuizAttempt call, and the recordQuizAttempt call
 * before the track("quiz_submit") call, inside the same onAttempt body. */
{
  const m = overlay.match(/onAttempt=\{\([\s\S]*?\}\}/);
  expect("onAttempt handler exists in the concept shell", Boolean(m));
  if (m) {
    const body = m[0];
    expect("quiz_submit carries firstTry", body.includes("firstTry") && body.includes('track("quiz_submit"'));
    const readAt = body.indexOf("getState().quizAttempts[conceptId]");
    const writeAt = body.indexOf("recordQuizAttempt(conceptId");
    const trackAt = body.indexOf('track("quiz_submit"');
    expect("firstTry is computed BEFORE recordQuizAttempt writes", readAt !== -1 && writeAt !== -1 && readAt < writeAt, `read@${readAt} write@${writeAt}`);
    expect("quiz_submit fires AFTER the attempt is recorded", writeAt !== -1 && trackAt !== -1 && writeAt < trackAt, `write@${writeAt} track@${trackAt}`);
    expect("firstTry is true only on zero earlier attempts", body.includes("?? 0) === 0"));
  }
}

console.log(failures === 0 ? "p2-analytics: PASS" : `p2-analytics: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
