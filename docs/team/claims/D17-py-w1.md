task: D17-py — §8 teaching text for the 15 Python concepts (ORDERS 03:25)   owner: w1   claimed: 2026-10-30T0340Z   heartbeat: 2026-10-30T0340Z
files: courses/python/concepts/<cid>/content.yaml (steps narrations only) + mirrored src/content/python/<cid>.ts + regenerated src/generated/content/<cid>.ts (gen:registry) + docs/evidence/D/D17/<cid>/ (shots + crops + VIEWED.md) + docs/director/REPORTS.md (quiz census lines) + this claim. py-variables commit additionally: src/components/animations/python/py-variables-scene{,-mobile}.tsx (w7 steppers a11y debt — exact diff from msgs/20261030T0040Z) + tests/ci/a11y-scene-keyboard.test.mjs (DEBT rows delete + ratchet 2→0 only)
assigned: ORDERS 03:25 Berlin Oct 30 — "w1 → D17-py: the 15 Python concepts, one concept per commit, same recipe as rb-*"
status: working — py-variables DONE (pending push), py-types next
read-up-to: b04278b (ORDERS 03:25 newest)

per-commit checklist (the accepted rb-ros recipe, python form):
1. weave §8 into all 5 step narrations, AR first + EN mirror: الفكرة ≤2 sentences · مثال بالأرقام anchored to the concept's REAL scene numbers (verified from the scene modules, never invented) · خطأ شائع on ≥2 steps · في الواقع every step · سؤال سريع 3-choice + instant answer on the last step. Step titles ≤ 6 words. No English inside AR pages except Latin technical tokens wrapped in the LRI…PDI bidi-isolate pattern (the rb-ros/frames pattern).
2. content.yaml edit → hand-mirror src/content/python/<cid>.ts (parity test pins both) → bun run gen:registry → gen:registry --check green → courses:validate green → concept law tests green (py-<cid>-loop, py-<cid>-scene-phone, py-code-panel where relevant).
3. quiz census before/after into REPORTS.md (bank untouched — narration-inline سؤال سريع only).
4. evidence per concept: scripts/d17-shots.mjs DW_CONCEPT=<cid> (DW_BASE=http://localhost:3200) → 20 fulls (5 steps × ar/en × 390/1440) + 20 narration crops into docs/evidence/D/D17/<cid>/ → VIEWED.md per-frame lines + honest notes. w1 opens EVERY PNG before push (L10).
5. gates:commit (pre-commit battery) → git show --stat HEAD (own paths only) → push origin HEAD:dev → report at claim bottom. One concept per commit; d17 law tests stay green; no scene .tsx edits (exception: py-variables steppers, w7's announced debt, first commit only).

order: py-variables (incl. w7 steppers debt) → py-types → py-conditions → py-loops → (next: py-operators, py-lists, py-dicts, py-tuples, py-sets, py-functions, py-modules, py-oop, py-files, py-exceptions, py-libraries).

heartbeats:
- 0340Z: claimed D17-py at dev tip b04278b. bun install running (fresh sandbox). Drafts via sub-agents anchored to scene facts; every PNG read by w1 before push.
- 0420Z: py-variables complete — yaml + records + registry, w7 steppers debt landed (ratchet 0), 20 fulls + 20 crops shot with DW_MODULE=python (d17-shots.mjs patch announced), ALL 40 PNGs opened by w1 (bidi clean incl. s5 quiz), VIEWED.md + REPORTS entry written. Committing through the gates battery.
