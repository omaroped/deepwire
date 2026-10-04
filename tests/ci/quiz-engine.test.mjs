/*
 * Q8.5 unit tests — the quiz grader (pure, no DOM).
 * Engine: src/lib/quiz/types.ts (gradeQuestion/gradeQuiz/PASS_THRESHOLD).
 * Fixtures: the smallest authored bank file src/content/quizzes/flagship.ts —
 * tcp-udp (4 q, all three types), dns (4 q), ip-address (5 q).
 * Laws pinned here:
 *  1. MCQ: choice === correctIndex; null/undefined choice → wrong;
 *     cross-type answers are ALWAYS wrong (mcq answer vs ordering q).
 *  2. Ordering: identity only — a.order[i] === i for every i; any
 *     permutation (reversed, rotated, single swap, shifted prefix) fails.
 *  3. Matching: every DECLARED pair must map term→def exactly; a
 *     missing pair fails; an EXTRA key is ignored (grader checks the
 *     declared pairs only).
 *  4. gradeQuiz: fraction of correct (4/5 → 0.8), empty bank → 0
 *     (no division by zero), answers for unknown ids ignored, grading
 *     never mutates the answers record.
 *  5. PASS_THRESHOLD is 0.7 and the pass law is score >= threshold.
 *  6. Retry state: the retry reducer itself lives in QuizPanel (DOM,
 *     out of scope for pure tests) — its pure contract is pinned
 *     instead: a fresh attempt's empty answers always grade 0, so a
 *     retry restarts from zero, never from the previous score.
 * Run: bun tests/ci/quiz-engine.test.mjs
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { gradeQuestion, gradeQuiz, PASS_THRESHOLD } from "../../src/lib/quiz/types.ts";
import { ipAddressQuiz, dnsQuiz, tcpUdpQuiz, quizFor } from "../../src/content/quizzes/flagship.ts";

/* ---------- fixture sanity (real authored data) ---------- */
strictEq("ip-address bank has 5 questions", ipAddressQuiz.length, 5);
strictEq("tcp-udp bank has 4 questions", tcpUdpQuiz.length, 4);
strictEq("dns bank has 4 questions", dnsQuiz.length, 4);
ok("tcp-udp bank exercises all three types", ["mcq", "ordering", "matching"].every((t) => tcpUdpQuiz.some((q) => q.type === t)));
ok(
  "question ids unique within each fixture bank",
  [ipAddressQuiz, dnsQuiz, tcpUdpQuiz].every(
    (bank) => new Set(bank.map((q) => q.id)).size === bank.length
  )
);
ok(
  "every question carries its bank's conceptId",
  ipAddressQuiz.every((q) => q.conceptId === "ip-address") &&
    dnsQuiz.every((q) => q.conceptId === "dns") &&
    tcpUdpQuiz.every((q) => q.conceptId === "tcp-udp")
);
ok(
  "mcq correctIndex is always inside the options bounds",
  [...ipAddressQuiz, ...dnsQuiz, ...tcpUdpQuiz].every(
    (q) => q.type !== "mcq" || (q.correctIndex >= 0 && q.correctIndex < q.options.en.length)
  )
);
ok("quizFor resolves the flagship banks", quizFor("dns") === dnsQuiz && quizFor("ip-address") === ipAddressQuiz);

/* answer builders derived from the fixtures themselves (no hardcoded keys) */
const correctFor = (q) => {
  if (q.type === "mcq") return { type: "mcq", choice: q.correctIndex };
  if (q.type === "ordering") return { type: "ordering", order: q.items.en.map((_, i) => i) };
  return { type: "matching", termToDef: Object.fromEntries(q.pairs.en.map((p) => [p.term, p.def])) };
};
const allCorrect = (bank) => Object.fromEntries(bank.map((q) => [q.id, correctFor(q)]));

/* ---------- 1 — MCQ scoring ---------- */
const q1 = ipAddressQuiz[0]; // mcq, correctIndex 0
strictEq("mcq: correct choice → true", gradeQuestion(q1, { type: "mcq", choice: 0 }), true);
strictEq("mcq: wrong choice → false", gradeQuestion(q1, { type: "mcq", choice: 1 }), false);
strictEq("mcq: last choice → false", gradeQuestion(q1, { type: "mcq", choice: 3 }), false);
strictEq("mcq: null choice → false", gradeQuestion(q1, { type: "mcq", choice: null }), false);
strictEq("mcq: missing answer → false", gradeQuestion(q1, undefined), false);
strictEq("mcq: cross-type answer (ordering shape) → false", gradeQuestion(q1, { type: "ordering", order: [0] }), false);
strictEq("mcq: cross-type answer (matching shape) → false", gradeQuestion(q1, { type: "matching", termToDef: {} }), false);
const q2 = tcpUdpQuiz[1]; // mcq: why doesn't UDP retransmit
strictEq("mcq: second fixture, wrong index → false", gradeQuestion(q2, { type: "mcq", choice: 2 }), false);
strictEq("mcq: second fixture, correct → true", gradeQuestion(q2, correctFor(q2)), true);

/* ---------- 2 — Ordering validation ---------- */
const ord5 = ipAddressQuiz[2]; // 5-step ordering
strictEq("ordering: identity → true", gradeQuestion(ord5, { type: "ordering", order: [0, 1, 2, 3, 4] }), true);
strictEq("ordering: reversed → false", gradeQuestion(ord5, { type: "ordering", order: [4, 3, 2, 1, 0] }), false);
strictEq("ordering: single adjacent swap → false", gradeQuestion(ord5, { type: "ordering", order: [1, 0, 2, 3, 4] }), false);
strictEq("ordering: rotation → false", gradeQuestion(ord5, { type: "ordering", order: [1, 2, 3, 4, 0] }), false);
strictEq("ordering: correct prefix, shifted rest → false", gradeQuestion(ord5, { type: "ordering", order: [0, 1, 2, 4, 3] }), false);
strictEq("ordering: missing entry (undefined slot) → false", gradeQuestion(ord5, { type: "ordering", order: [0, 1, 2, 3] }), false);
/* shipped tolerance, symmetric with matching's extra-key law: .every walks the
   DECLARED items, so trailing entries beyond N are unchecked. Unreachable from
   the UI (quiz-bodies builds a permutation of exactly N indexes) — pinned as
   grader behavior, not refactored. */
strictEq("ordering: extra trailing entry is ignored (declared slots only)", gradeQuestion(ord5, { type: "ordering", order: [0, 1, 2, 3, 4, 5] }), true);
const ord3 = tcpUdpQuiz[0]; // SYN / SYN-ACK / ACK
strictEq("ordering: 3-item handshake identity → true", gradeQuestion(ord3, { type: "ordering", order: [0, 1, 2] }), true);
strictEq("ordering: 3-item reversed handshake → false", gradeQuestion(ord3, { type: "ordering", order: [2, 1, 0] }), false);
strictEq("ordering: cross-type answer (mcq shape) → false", gradeQuestion(ord3, { type: "mcq", choice: 0 }), false);

/* ---------- 3 — Matching validation ---------- */
const match4 = dnsQuiz[3]; // 4 server/role pairs
strictEq("matching: all declared pairs correct → true", gradeQuestion(match4, correctFor(match4)), true);
const oneWrong = correctFor(match4);
oneWrong.termToDef["Root server"] = "Manages an entire extension like .com";
strictEq("matching: one wrong def → false", gradeQuestion(match4, oneWrong), false);
const oneMissing = correctFor(match4);
delete oneMissing.termToDef["Resolver"];
strictEq("matching: one missing pair → false", gradeQuestion(match4, oneMissing), false);
const withExtra = correctFor(match4);
withExtra.termToDef["Phantom term"] = "Anything";
strictEq("matching: extra key is ignored (declared pairs only)", gradeQuestion(match4, withExtra), true);
strictEq("matching: empty map → false", gradeQuestion(match4, { type: "matching", termToDef: {} }), false);
const match2 = tcpUdpQuiz[2]; // file download / voice call …
strictEq("matching: 2nd fixture all correct → true", gradeQuestion(match2, correctFor(match2)), true);
const swapped = correctFor(match2);
swapped.termToDef["File download"] = "UDP";
strictEq("matching: swapped protocol → false", gradeQuestion(match2, swapped), false);
strictEq("matching: cross-type answer (ordering shape) → false", gradeQuestion(match2, { type: "ordering", order: [0, 1] }), false);

/* ---------- 4 — gradeQuiz laws ---------- */
strictEq("gradeQuiz: all correct → 1", gradeQuiz(ipAddressQuiz, allCorrect(ipAddressQuiz)), 1);
strictEq("gradeQuiz: empty answers → 0", gradeQuiz(ipAddressQuiz, {}), 0);
strictEq("gradeQuiz: 4 of 5 → 0.8", gradeQuiz(ipAddressQuiz, { ...allCorrect(ipAddressQuiz), [ipAddressQuiz[0].id]: { type: "mcq", choice: 1 } }), 0.8);
strictEq("gradeQuiz: 3 of 5 → 0.6", gradeQuiz(ipAddressQuiz, { ...allCorrect(ipAddressQuiz), [ipAddressQuiz[0].id]: { type: "mcq", choice: 1 }, [ipAddressQuiz[1].id]: { type: "mcq", choice: 2 } }), 0.6);
strictEq("gradeQuiz: empty bank → 0 (no division by zero)", gradeQuiz([], allCorrect(ipAddressQuiz)), 0);
strictEq(
  "gradeQuiz: answers for unknown ids are ignored",
  gradeQuiz(tcpUdpQuiz, { ...allCorrect(tcpUdpQuiz), "ghost-id": { type: "mcq", choice: 0 } }),
  1
);
const snapshotAnswers = allCorrect(dnsQuiz);
const before = JSON.stringify(snapshotAnswers);
gradeQuiz(dnsQuiz, snapshotAnswers);
strictEq("gradeQuiz: grading never mutates the answers record", JSON.stringify(snapshotAnswers), before);

/* ---------- 5 — pass threshold ---------- */
strictEq("PASS_THRESHOLD is 0.7", PASS_THRESHOLD, 0.7);
ok("4/5 (0.8) passes the threshold", gradeQuiz(ipAddressQuiz, { ...allCorrect(ipAddressQuiz), [ipAddressQuiz[0].id]: { type: "mcq", choice: 1 } }) >= PASS_THRESHOLD);
ok("3/5 (0.6) fails the threshold", !(gradeQuiz(ipAddressQuiz, { ...allCorrect(ipAddressQuiz), [ipAddressQuiz[0].id]: { type: "mcq", choice: 1 }, [ipAddressQuiz[1].id]: { type: "mcq", choice: 2 } }) >= PASS_THRESHOLD));
ok("all-correct passes", gradeQuiz(tcpUdpQuiz, allCorrect(tcpUdpQuiz)) >= PASS_THRESHOLD);
ok("threshold is exclusive at the failing side (0.69 < 0.7)", !(0.69 >= PASS_THRESHOLD));

/* ---------- 6 — retry contract (pure part) ---------- */
/* QuizPanel.retry() resets to {} — the pure law it relies on: an empty
   answers record always grades 0 regardless of the previous attempt. */
strictEq("retry: fresh empty answers grade 0 (tcp-udp)", gradeQuiz(tcpUdpQuiz, {}), 0);
strictEq("retry: fresh empty answers grade 0 (dns)", gradeQuiz(dnsQuiz, {}), 0);
ok("retry: a partially-kept answers record can never exceed its kept fraction", gradeQuiz(ipAddressQuiz, { [ipAddressQuiz[0].id]: correctFor(ipAddressQuiz[0]) }) === 0.2);

process.exit(failures() === 0 ? 0 : 1);
