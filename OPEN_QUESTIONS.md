# OPEN_QUESTIONS.md — Protocol v4 unchecked-area suggestions (no action without owner)

- [a11y — UNCHECKED area] Q6.4 (keyboard & focus in RTL) and Q6.2 (prefers-reduced-motion)
  remain in the Q-track backlog; protocol says suggest-only: recommend owner checks area 12
  in a future run so these become in-scope. (repo laws already enforce label size/contrast)
- [performance — UNCHECKED] bundle budget scripts exist (`measure-initial-js.mjs`); recommend
  checking area 11 to make perf budgets blocking.
- [RTL parity — UNCHECKED as separate area] bilingual QA (Q5.7) is in-scope under area 4/7
  verification; no separate RTL workstream will be opened unless owner checks area 10.
- [3D — UNCHECKED] no 3D scenes planned; if owner wants the drone GCS in 3D, check area 8.
- [content — P02 DISCOVER] py-libraries is content-only (storyboard+ambient fallbacks render it
  today); does owner want a bespoke guided scene + ambient loop for parity with the other 14?
- [curriculum — P02 DISCOVER] EN pages stage Arabic sample data (print(رسم), تمر/فراولة/موز,
  اسم/سارة/الرياض) — VLM flags as localization leak; keep (RTL-native identity) or add EN mirrors?
- [content — P02 DISCOVER] 4 narration-vs-scene number conflicts (py-sets discard 7vs9, py-tuples
  a/b + coords + 79km, py-loops counter direction) — SME must pick the truth before BUILD re-stages.
- [content — P02 DISCOVER] py-variables has no quiz receipt (only Python concept uncovered).
