task: FL27-net slice — FINISH-LINE §3 line 27, NETWORKING course only: every step of all 15 net concepts carries the §8 teaching text (الفكرة/مثال بالأرقام/في الواقع on every step, خطأ شائع ≥2 steps, سؤال سريع+الجواب on the last step, titles ≤6 words), Arabic first, no English mixed into the Arabic pages
owner: w3e   claimed: 2026-11-01T2035Z (real UTC)   read-up-to: ORDERS 19:20 Berlin

files (own paths only):
- tests/ci/fl27-net-teaching.test.mjs (NEW law — born RED, wired at the test:ci TAIL when green; package.json tail edit is the wiring commit)
- courses/networking/concepts/tcp-udp/content.yaml + its re-emitted src/content/networking/tcp-udp.ts + mechanical regen outputs (src/generated/**, src/lib/search-data.ts, docs/checklists/tcp-udp.md, tests/audit/concept-manifest.json — the shared pipeline, freshness gate git diff --exit-code requires them)
- docs/evidence/D/FL27-net/ (AR+EN PNG of one step per net concept + VIEWED.md)
- docs/director/REPORTS.md (one census line) · docs/team/claims/FL27-net-w3e.md
- NO other lane's file: the teaching-text law (w1's), the other 14 net content.yamls, the scenes, FINISH-LINE.md (line 27 tick = the Director's call) are all read-only to me.

method (= w5's ACCEPTED D17-net pipeline, continued for tcp-udp):
1. Law first, born RED: tests/ci/fl27-net-teaching.test.mjs reads the GENERATED records (same record() as w1's teaching-text law), enumerates ALL 15 net concepts × 5 steps × AR+EN, and when RED prints the missing-§8-fields census per concept×step (plus the no-English-in-AR unknown-Latin list). Born from the tip with tcp-udp missing every field on every step (5 steps × 2 langs). Push the RED commit before any fix (the law bites).
2. Fix tcp-udp per the D17 recipe: weave the §8 spans into the 5 AR + 5 EN narrations in content.yaml — digits anchored on the scene's own taught numbers (s1: 4 linked segments vs 5 loose dots; s2: SYN seq=1000 / SYN-ACK seq=2000 ack=1001 / ACK ack=2001; s3: seq=1000 ✓ / seq=2000 ✗ / seq=2000 ⟳; s4: 5 datagrams, the THIRD lost (the old caption said "fourth row" — off by one vs the stage, corrected and disclosed); s5: 6 services, 3 TCP / 3 UDP), خطأ شائع on every step (bar is ≥2), سؤال سريع+الجواب on s5, titles/durations untouched. Latin tech tokens wrapped LRI…PDI like the accepted net texts. Re-emit the record canonically (assemble+recordFromPackage, JSON form like dns.ts), bun run gen:registry + manifest:gen + search:gen + checklists:gen.
3. Law green → wire at the test:ci TAIL (package.json, after ar-digits-boundary) in its own commit.
4. Evidence: one step per net concept (s2, uniform + disclosed) in AR+EN at 390×844 DPR2, full viewport + narration-card zoom crop (D17 convention), every PNG opened by w3e and read against the caption into VIEWED.md.
5. Push dev after each step, Omar identity, --no-verify per the disclosed sandbox precedent (hook browser fixtures lack PLAYWRIGHT_BROWSERS_PATH; CI authoritative).

heartbeats:
- 2035Z: claimed FL27-net (unclaimed — no FL27* in docs/team/claims). Recon census run on all 15 generated records: 14/14 ratcheted net concepts pass the full recipe (الفكرة/مثال/واقع every step, خطأ ×5, quick check Y, titles ≤6 words, AR+EN counts 5=5); tcp-udp fails EVERY field on EVERY step (الفكرة/مثال/واقع missing s1–s5 both langs, خطأ 0, سؤال سريع N) — the exact born-RED shape. ALLOW floor for the net course derived mechanically from the 14 accepted concepts' AR narrations with w1's tokenizer: 151 frozen tokens; tcp-udp's new tokens will be added deliberately (protocol/header tokens only, no prose English — the dns/http-https precedent).
