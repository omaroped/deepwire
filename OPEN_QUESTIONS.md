# OPEN_QUESTIONS.md — Protocol v4 unchecked-area suggestions (no action without owner)

> Triage 2026-10-05 (agent W2-a): every original row now carries a terminal state —
> **RESOLVED** (one-line resolution + evidence pointer) or **NEEDS-OMAR** (genuinely open
> owner decision). No row left ambiguous. Triaged against docs/plan/Q-PROGRESS.md (Q5.5–Q7.3
> closed by the parallel session), the opt-w1..opt-final campaign (commits 022f403..ba7c2ac),
> and the courses/** canonical YAML (Q7.4).

## RESOLVED

- ~~[a11y — UNCHECKED area] Q6.4 (keyboard & focus in RTL) and Q6.2 (prefers-reduced-motion)~~ →
  **RESOLVED:** both closed by the Q-track — Q6.2 DONE (commit 52e168d: MotionConfig
  reducedMotion at overlay root + SMIL pause wiring), Q6.4 DONE (commit 4fc1b05:
  docs/qa/q64-notes.md, axe 0 serious). Evidence: docs/plan/Q-PROGRESS.md rows Q6.2/Q6.4;
  no "area 12 check" is owed anymore.
- ~~[performance — UNCHECKED] bundle budget scripts exist (`measure-initial-js.mjs`); recommend
  checking area 11 to make perf budgets blocking~~ → **RESOLVED:** budgets are now blocking —
  scripts/budgets.mjs + budgets.json wired into gates:full/gates:ci by the opt campaign
  (commit 8fcb5d7, ratcheted through ba7c2ac); W10-P10.2 final: initialJs 199.3 KB gz under the
  S129 fail line. Evidence: budgets.json, package.json `gates:*`, worklog W1/W10 entries (archive).
- ~~[RTL parity — UNCHECKED as separate area] bilingual QA (Q5.7) is in-scope under area 4/7;
  no separate RTL workstream will be opened unless owner checks area 10~~ → **RESOLVED (as
  recommended):** no separate RTL workstream was opened; Q5.7 bilingual sweep DONE (commit
  a5ad9ba: docs/qa/q57-findings.md + docs/qa/sheets/), and /ar /en URL locale routing landed
  later (Q5.5 + opt-w3 catalog split). Evidence: docs/plan/Q-PROGRESS.md row Q5.7.
- ~~[content — P02 DISCOVER] 4 narration-vs-scene number conflicts (py-sets discard 7vs9,
  py-tuples a/b + coords + 79km, py-loops counter direction) — SME must pick the truth~~ →
  **RESOLVED by Q7.4:** content is canonical in courses/** YAML (3-way byte parity 62/62) and
  the conflicts were adjudicated there — py-tuples now stages coordinates (21.4225, 39.8262)→
  «الكعبة» in BOTH narration and staging, "79 km" removed (`rg 79
  courses/python/concepts/py-tuples/content.yaml` → 0 hits); belt-and-braces: Q7.8 plausibility
  scan (2,644 numbers, 0 impossible) wired into gates:ci.
- ~~[content — P02 DISCOVER] py-variables has no quiz receipt (only Python concept uncovered)~~ →
  **RESOLVED:** pyVariablesQuiz exists in src/content/quizzes/flagship.ts (py-variables-q1/q2/q3,
  conceptId "py-variables") — all 15 python concepts now hold ≥1 quiz receipt (python-a/b banks
  cover the other 14; census 2026-10-05).

## NEEDS-OMAR (genuinely open owner decisions)

- [3D — UNCHECKED] no 3D scenes exist or are planned (no three/babylon deps in package.json);
  if Omar wants the drone GCS in 3D, check area 8. Unchanged since the original row.
- [content — P02 DISCOVER] py-libraries is still content-only and remains the single DECLARED
  storyboard-fallback exception (count-census S123; strict gate matrix S178 counts it covered,
  guided/ambient 61/62). Whether Omar wants a bespoke guided scene + ambient loop for parity
  with the other 14 is still an open product decision.
- [content — P02 DISCOVER] EN pages still stage RTL-native Arabic sample data (سارة/الرياض/
  فراولة in py-dicts/py-functions/py-sets scene texts + src/generated/content). The originally
  flagged `print(رسم)` instance no longer exists, but keep (RTL-native identity) vs add EN
  mirrors remains an owner curriculum decision (P02 deliberately left it "not auto-fixed").
