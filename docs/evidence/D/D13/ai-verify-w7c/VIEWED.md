# VIEWED — w7c SPRINT 16:58 item 3: D13 rb-ai VERIFICATION incl. the D17 Latin rows (honest shape — both halves already landed and accepted; no second red manufactured)

Two halves, both ALREADY on dev:
- D13 swap: the two static arms are rb-kit ArmGlyphs (rb-ai-scene.tsx "D13: the two static arms are rb-kit ArmGlyphs now"), the scripted pick-place arm lives in rb-kit/script-arm.tsx and rb-ai-kit re-exports it; rb-kit-only ALLOWED is 0 (144 files scanned). Poses/links from the pure rb-ai-poses module (rb-ai.test.mjs §A/§B).
- D17 Latin rows (s3 Latency + Domain Randomization, s4 Transformers, s5 Sim-to-Real): retired by w6d's 2808a59 — "rb-ai s3 (Latency)(Domain Randomization) s4 (Transformers) s5 (Sim-to-Real)" named verbatim in that commit's message, all three mirrors (11 courses yaml + 11 src/content records + gen:registry re-emit). The arbiter today: ar-latin-census exit 0 — 0 Latin words outside the frozen 755-token whitelist, and the gloss tokens are NOT grandfathered (they survive only in the law's historical header comment).

## The law battery (law-battery.txt, this dir; BUILD_ID WgKe7z3Lfz9oBXIVc7sYo)
- rb-ai exit 0 (module poses, fk tips in bounds, scripted pick-place truth, one-clock s2, phone composition, budgets)
- rb-ai-phone-fit exit 0 — PASS 20 rows, BROWSER PHASE LIVE
- rb-kit-only exit 0 — allowlist 0
- ar-latin-census exit 0 — PASS line banked
- git show 2808a59 citation banked (the owning commit, rb-ai rows named)

## The frames (frames/*.png — EVERY one opened and read literally; md5 in MD5SUMS.txt)
- **ai-verify-s3-ar-390.png** — AR s3 (the Latency/Domain-Randomization step): المحاكاة card (إضاءة/ظلال/احتكاك chips over the sim grid) → الحديد card with the rb-kit arm + check badge; the narration is ARABIC-ONLY — تعشية النطاق carries the meaning, NO «(Domain Randomization)»/«(Latency)» gloss anywhere on the page.
- **ai-verify-s3-en-390.png** — EN s3: SIM (light/shadow/friction) → METAL (the kit arm); EN legitimately carries its own terms; clean.
- **ai-verify-s4-ar-390.png** — AR s4 (the Transformers step): صورة + «أحضر الكوب الأزرق» → نموذج واحد (VLA) → the kit arm at حركة; the worked example carries the taught 64°/38° digits; NO «(Transformers)» gloss — the AR narration says بنية المحولات.
- **ai-verify-s4-en-390.png** — EN s4: image + "bring the blue cup" → one model (VLA) → motion (the kit arm); clean.
- **ai-verify-s5-ar-390.png** — AR s5 (the Sim-to-Real step): the four-era timeline 1961 → RL → sim2real → VLA → اليوم chip; NO «(Sim-to-Real)» gloss — النقل للواقع carries it; the worked example digits render.
- **ai-verify-s5-en-390.png** — EN s5: the same timeline with the today chip; clean.

VERDICT: the D13 rb-ai box AND its D17 Latin rows hold on today's tip — no red found, no fix manufactured; the owning commits are cited in law-battery.txt.
