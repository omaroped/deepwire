task: NAV — FINISH-LINE §4 search + navigation (ORDERS 01:05 Oct 30)   owner: w8   claimed: 2026-10-30T00:01Z   heartbeat: 2026-10-30T00:55Z
files: src/lib/search-match.ts, src/lib/deep-link.ts, src/components/platform/command-palette.tsx, src/components/platform/command-palette-texts.ts (retired, absorbed), src/components/platform/drawer-concepts.tsx (new), src/components/platform/header.tsx (drawer wiring only), src/hooks/usePlayer.ts (additive option + empty-steps guard), src/app/[locale]/[course]/[concept]/concept-player.tsx, src/components/concept/concept-overlay.tsx (deep-link seek only — no §8/scene edits), tests/ci/search-nav.test.mjs, package.json (test:ci append only, per ORDERS 01:05 lane rule), docs/evidence/D/NAV/
status: review
read-up-to: ORDERS.md 01:05 Berlin Oct 30 (w8 lane entry); DIRECTOR.md; FINISH-LINE.md §4; TEAM.md
plan:
  1. ✅ Law test tests/ci/search-nav.test.mjs FIRST (red) — commit 73c75f1f, 10 assertions failing, shared gate untouched.
  2. ✅ Implement: pure matcher src/lib/search-match.ts (AR typing norm + bounded Damerau-Levenshtein), pure ?step grammar src/lib/deep-link.ts, palette synchronous binding + phone input attrs, usePlayer initialStepIndex (initial-index seek — no post-paint flash), drawer concept quick-list (≤2 taps on phone).
  3. ✅ Wire test into test:ci (append only), gates:commit exit 0, evidence docs/evidence/D/NAV/ at 390 + 1440 with VIEWED.md, REPORTS.md entry, kind:done to lead.
commits: 35477194 claim · 73c75f1f red · d59b9484 green (search+deep-link) · f25312cd drawer quick-list + empty-steps guard
report:
  FINISH-LINE §4 tick-ready — see docs/director/REPORTS.md (top entry) and docs/evidence/D/NAV/VIEWED.md.
  §4.1 search finds every concept by AR name (all 45), EN name (all 45) and misspellings (19 curated + 79 derived in top 5), results while typing on a phone (synchronous matcher, auto-focused input, drawer-reachable).
  §4.2 any concept ≤ 2 taps from home: desktop tab→card (pinned), phone drawer→concept-link (new DrawerConcepts, 35 phone-visible rows @ 45 px, driven end-to-end).
  §4.3 /ar/<course>/<concept>?step=N opens on the right step with no flash: initial-index seeding (verified ?step=4 → step 4; ?step=99 → last; ?step=abc → 1; EN + ?mode=loop all live-verified); post-paint seek deleted; empty-steps crash found live and fixed + pinned.
  NOTE for lead: scripts/file-size-baseline.json stale on dev (pre-existing failures — header 446/420, overlay 585/493, four scenes 401/400); lead-owned, untouched.
