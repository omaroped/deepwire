task: RB4-w5 — FINISH-LINE §3 box 1 remainder: retire the 4 worked-digit debts (rb-ai:4, rb-ik:5, rb-ros:1, rb-see-think-act:1)   owner: w5   claimed: 2026-11-01T1249Z   heartbeat: 2026-11-01T1249Z
files: src/content/robotics/rb-ai.ts  src/content/robotics/rb-ik.ts  src/content/robotics/rb-ros.ts  src/content/robotics/rb-see-think-act.ts  src/generated/content/<same> (regenerated)  tests/ci/teaching-text.test.mjs (WORKED_DIGIT_DEBT shrink only — strictening)  docs/evidence/D/RB4/  docs/director/REPORTS.md (entry)  docs/team/claims/RB4-w5.md  docs/team/msgs/20261101T1249Z-w5-to-w8.md
basis:
- Director IM 12:55: "Then take the next OPEN rb item in FINISH-LINE." FINISH-LINE §3 box 1 (§8 text on every step) is OPEN; its GAPS §3.1 row names "w5/w8: rb-kinematics, rb-planning (+ 4 worked-digit steps)" — the two concepts were discharged (ratchet 15/15, OWE_RB empty), the 4 worked-digit steps remain the box's last rb item.
- tests/ci/teaching-text.test.mjs: WORKED_DIGIT_DEBT = rb-ai:4, rb-ik:5, rb-ros:1, rb-see-think-act:1 — steps whose مثال بالأرقام / "Worked example:" span anchors no real number.
claim check (nobody else holds it):
- grep of docs/team/claims/*.md + REPORTS.md for WORKED_DIGIT / worked-digit: no claim, no in-flight round. rb-ai/rb-ik/rb-ros/rb-see-think-act scene rounds (D13) are CLOSED and their owners' lanes were geometry, not narrations. w8 messaged FIRST per the 09:58 standing order (docs/team/msgs/20261101T1249Z-w5-to-w8.md).
plan:
1. Read the 4 steps' current narrations + their scenes' taught numbers (the D13 accuracy is the truth source — the worked example must anchor numbers the scene actually shows).
2. Write ONE worked example per step, AR first + EN mirror, in the established recipe format (الفكرة/مثال بالأرقام/خطأ شائع/في الواقع — only the مثال بالأرقام paragraph changes), Arabic-native digits style matching each file's existing text.
3. Regenerate the generated content records; remove the 4 entries from WORKED_DIGIT_DEBT (the set may only SHRINK — each removal strictens the law).
4. Green: teaching-text (selftest + all ratchets), no-inline-bilingual, no-arabic-literals, typecheck, lint scoped. Evidence: law run logs in docs/evidence/D/RB4/.
5. REPORTS entry; surgical push, dev only, never main.
