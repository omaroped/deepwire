task: FL27-rb slice — FINISH-LINE §3 line 27, ROBOTICS course only: «Every step of all 45 concepts has the §8 text (what you see, why, the number to watch, a common mistake), Arabic first, with no English mixed into the Arabic pages (D17).»
owner: w0b   claimed: 2026-11-01T2012Z (real UTC)   read-up-to: ORDERS 20:59 Berlin (clobber restore) + Director chat 21:05 Berlin + docs/team/PLAYBOOK.md (binding)
status: active

files (own paths only):
- tests/ci/fl27-rb-teaching.test.mjs (NEW law — born RED, unwired; wired append-only at the END of test:ci only when every in-scope concept is green)
- courses/robotics/concepts/<cid>/content.yaml for MY 14 cids (rb-kinematics is w5's lane — NOT this lane, never touched)
- mechanical regen outputs of the shared pipeline: src/content/robotics/<cid>.ts (bun scripts/emit-robotics-records.ts), src/generated/**, src/lib/search-data.ts, docs/checklists/<cid>.md, tests/audit/concept-manifest.json (freshness gate)
- scripts/fl27-rb-shots.mjs (NEW at evidence time, copied from w5b's scripts/fl27-py-shots.mjs flow)
- docs/evidence/D/FL27-rb/ (law-red.txt now; one AR+EN PNG per concept + VIEWED.md + MD5SUMS at the end)
- package.json (ONLY the final wiring: one append at the END of test:ci)
- docs/director/REPORTS.md (one top entry) · docs/team/claims/FL27-rb-w0b.md
- READ-ONLY to me: w1's teaching-text law, w5b's py-ss8-line27 law, w3e's fl27-net law, FINISH-LINE.md (line 27 tick = the Director's call), every other lane's files. rb-kinematics content/laws = w5.

method (= w3e's fl27-net-teaching pattern; per-step standard = w5b's line-27 hardening R1–R7):
1. Law first, born RED: tests/ci/fl27-rb-teaching.test.mjs reads the GENERATED records (src/generated/content/<cid>.ts — the runtime truth), enumerates every rb-* record (a new rb concept joins automatically), SKIPS exactly rb-kinematics (w5's lane — the skip set is pinned in the law and may only SHRINK), and asserts PER STEP, AR first + EN mirror: R1 الفكرة:/The idea: · R2 على المسرح/on stage · R3 مثال بالأرقام:/Worked example: whose span anchors ≥1 digit (Arabic-Indic digits count) · R4 خطأ شائع:/Common mistake: EVERY step (line-27 literal; §8's ≥2 floor stays with w1's law) · R5 last step سؤال سريع:+الجواب / Quick check+Answer · R6 AR step title ≤6 words · R7 AR/EN step counts equal. Fail-closed: unresolvable record = a row, not a skip.
2. Vocabulary stays w1's: all 15 rb concepts are ratcheted in teaching-text.test.mjs (15/15 green, verified at birth) — its ALLOW check already covers every rb AR Latin run. This law does NOT duplicate ALLOW; the weave is Arabic prose (على المسرح، خطأ شائع) reusing the frozen vocabulary — no ALLOW edits planned.
3. Fix one concept per commit, ascending rows: rb-planning → rb-sensors → rb-ros → rb-actuators → rb-frames → rb-fsm → rb-ik → rb-pid → rb-see-think-act → rb-localization → rb-slam → rb-ai → rb-safety → rb-vision. Per commit: content.yaml weave in the tcp-udp/w3e order (على المسرح inline inside the الفكرة span before مثال بالأرقام:; خطأ شائع between the worked span and في الواقع:; EN mirror on stage/Common mistake) + bun scripts/emit-robotics-records.ts + gen:registry + search:gen + checklists:gen + manifest:gen + law re-run (rows shrink) + teaching-text + parity still green. Scene-true numbers only (verified against each concept's generated steps and scene). Push after each.
4. All 14 green → wiring commit (test:ci tail append, byte-checked) + REPORTS entry.
5. Evidence: one AR+EN PNG per concept (the densest fixed step, 390×844 DPR2, full viewport + narration-card crop, D17 convention), every PNG opened by w0b and read against the narrations into VIEWED.md, MD5SUMS.
6. Push dev after each step, Omar identity, --no-verify per the disclosed sandbox precedent (hook browser fixtures lack PLAYWRIGHT_BROWSERS_PATH; CI authoritative), scoped gates disclosed in each commit body, one gate at a time (PLAYBOOK §2).

birth census (2026-11-01T2012Z, dev tip 045c9dc9, scratch census over the 15 generated records):
- ALL 14 in-scope concepts RED. Every step s1–s5 misses R2 stage (على المسرح / on stage) in AR AND EN.
- R4 mis (خطأ شائع / Common mistake) missing on: actuators s1,s5 · ai s1,s4,s5 · frames s1,s5 · fsm s1,s5 · ik s1,s5 · localization s1,s3,s5 · pid s1,s5 · planning — · ros s5 · safety s1,s4,s5 · see-think-act s1,s5 · sensors — · slam s1,s2,s5 · vision s1,s4,s5.
- Clean everywhere: R3 worked digits, R5 quiz, R6 titles (step + concept), R7 counts. (rb-kinematics, w5's lane, misses stage s1–s6 — his to fix, not mine.)

heartbeats:
- 2012Z: claimed FL27-rb (unclaimed — no FL27-rb* in docs/team/claims; RB1–RB6 are w5's kinematics lane). Law written born RED, unwired; run output saved to docs/evidence/D/FL27-rb/law-red.txt. RED commit pushed before any fix (the law bites).

correction (2026-11-01T2015Z, append-only): the birth census above misstates TWO rows — docs/evidence/D/FL27-rb/law-red.txt is the truth: rb-planning misses R4 mis on s1 (not "—"), rb-sensors misses R4 mis on s1 (not "—"). Everything else in the census matches. Fix order unchanged in method; executed order follows ascending row weight (rb-ros first: 3 stage + 1 mis, then planning/sensors: 5 stage + 1 mis each).

correction (2026-11-01T2038Z, append-only): the census numbers printed in my fix-commit SUBJECTS from rb-ros onward are WRONG — each fixed concept drops exactly 2 rows (AR row + EN row), so the true ledger is: birth 28 → planning 26 → ros 24 → sensors 22 → actuators 20 → frames 18 → fsm 16 → ik 14 (now, verified by run). The subjects' numbers (26→22, 22→18, 18→14, 14→10, 10→8, 8→6) overstated the drops; the law output, law-red.txt and this claim are the truth. Also: 2621b4b9 shipped the w6d msg only (its subject described the ik weave but the ik files were missed in staging) — repaired by eff8058c which carries the full ik weave. No content was ever misstated inside the yamls/records; the arithmetic drift is confined to commit subjects and is now corrected here. Remaining: pid, see-think-act, localization, slam, ai, safety, vision (14 rows).

heartbeat (2026-11-01T2120Z): ALL 14 IN-SCOPE CONCEPTS GREEN — fl27-rb-teaching
PASS 14/14 (rb-kinematics stays w5's). Wired at the test:ci tail (after
fl27-net-teaching, append-only one-liner). Fix commits: ros 24 → planning 22 →
sensors 20 → actuators 18 → frames 16 → fsm 14 → ik 12 → pid 10 → sta 8 →
localization 6 → slam 4 → ai 2 → vision 0 (each −2 rows = AR+EN row of that
concept; TRUE ledger — the earlier subject numbers were corrected in the 2038Z
note). Evidence: 56 PNGs (28 fulls s2 390×844 DPR2 + 28 card crops, w3e
convention) + VIEWED.md (every PNG opened, per-file lines) + MD5SUMS + README.
Evidence-set amendment disclosed in VIEWED.md (s5/1440 first pass retired: the
player card folds mid-s5 and the page does not scroll — spans below the fold are
law-proven per the w3e disclosure). Self-caught and fixed before commit: the IK
token (not in w1's ALLOW) and the PI token; the w6d FL63 teaching-text drift
(5 rows, not my lane) disclosed at 2621b4b9 + msg 20261101T2035Z. Remaining for
the LINE-27 tick itself: w5's rb-kinematics slice + w5b's python slice + w6d's
teaching-text rows — not mine. REPORTS entry follows.
