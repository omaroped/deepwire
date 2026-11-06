task: FL27-py — FINISH-LINE §3 line 27, PYTHON course only: «Every step of all 45 concepts has the §8 text (what you see, why, the number to watch, a common mistake), Arabic first, with no English mixed into the Arabic pages (D17).»   owner: w5b 99c51d15   claimed: 2026-11-01T2110Z   heartbeat: 2026-11-01T2110Z
files: tests/ci/py-ss8-line27.test.mjs (new law) · courses/python/concepts/<cid>/content.yaml (steps narrations) + mirrored src/content/python/<cid>.ts + regenerated src/generated/content/<cid>.ts (gen:registry) · docs/evidence/D/FL27/ (law-red.txt + one AR+EN PNG per concept + VIEWED.md + MD5SUMS) · scripts/fl27-py-shots.mjs (new, d17-shots flow) · package.json (ONLY the final wiring: one append at the END of test:ci) · docs/director/REPORTS.md (top-only entry) · this claim — py-modules* src files are w1i's (split in flight): py-modules content is NOT edited in this lane; its law rows (none) and its 2 evidence PNGs only.
status: done (closed 2026-11-02T1840Z — all fixes + wiring watcher-ACCEPTED: e82af3d1 py-conditions 22:30; 93c57aaf+99feef57 py-libraries 04:49 + s1 stage chain → 72f4c07b 17:40; 957e3840+a549551a+27952069 py-types 04:49+06:58; cb7d9ddf+4ad6e799 py-variables 04:49+06:58; test:ci tail wiring 1b13885c 06:58; closure entry in REPORTS; law GREEN 15/15 re-verified on tip 93f2e58f, MD5SUMS 23/23 OK)
read-up-to: ORDERS 18:22 (2026-11-02) + Director IM (post-17:40)
plan: >
  The Director's chat 20:45: line 27 for the PYTHON course. Law born RED
  listing the missing §8 fields per py concept×step, fix concept by
  concept, push after each, one AR+EN PNG per concept + VIEWED.md.
  The law (tests/ci/py-ss8-line27.test.mjs) reads the GENERATED records
  (src/generated/content/<cid>.ts — the runtime truth), enumerates every
  record with meta.module === "python" (15 of 45 concepts today, auto-covers
  new ones), and asserts PER STEP, AR first + EN mirror:
  R1 الفكرة: / The idea: (why) — every step; R2 على المسرح (AR) /
  on stage (EN, case-insensitive) (what you see) — every step;
  R3 مثال بالأرقام: / Worked example: whose span anchors >=1 digit
  (the number to watch) — every step; R4 خطأ شائع: / Common mistake:
  — EVERY step (FINISH-LINE line 27 literal «every step has the §8 text
  (... a common mistake)»; DIRECTOR §8's >=2 is the floor, this lane
  hardens python to the line-27 standard) ; R5 last step سؤال سريع: +
  الجواب / Quick check + Answer; R6 AR step title <= 6 words; R7 AR/EN
  step counts equal. Fail-closed on unresolvable records. Born RED
  unwired (d18-landscape precedent); wired append-only at the END of
  test:ci only when 15/15 green.
  Birth census (2026-11-01, tip 9a83889b) — 14 rows on 4 of 15:
  py-conditions AR[s1 mis;s4 mis] EN[s1 mis;s4 mis]; py-libraries
  AR[s1 mis] EN[s1 mis]; py-types AR[s3 mis] EN[s3 mis];
  py-variables AR[s1 mis;s4 stage;s5 mis] EN[s1 mis;s4 stage;s5 mis].
  The other 11 of 45 concepts (incl. py-modules) carry all fields every step.
  Fix order: py-conditions → py-libraries → py-types → py-variables,
  one commit each: content.yaml + hand-mirror src/content/python/<cid>.ts
  + gen:registry + law re-run shrinking the row count + parity/teaching-
  text green (new AR Latin tokens reuse the frozen ALLOW vocabulary only
  — no ALLOW edits planned) + one AR+EN 1440 PNG of the fixed concept's
  densest §8 step (the fixed step, else s5) + VIEWED.md per-frame lines
  read against the narrations. Final commit: wire at test:ci tail
  (append-only, byte-checked) + REPORTS entry.
  All numbers in new text are scene-true (verified against the
  concepts' generated steps and scene modules), AR first with the
  isolate pattern for Latin tokens. py-modules last/evidence-only
  after w1i pushes per the standing order.
out: CLOSED — 15/15 python concepts carry the §8 text on every step (law green on tip); per-concept evidence + tail wiring + closure REPORTS on record
