# Detector inventory (S288) — every Appendix-B defect class vs its live detector

> Verified by grep against the wired code, not from memory. A row whose
> detector is NOT YET BUILT is the honest worklist — it becomes a step in
> this wave, not a silent assumption. Re-verified quarterly (S292).

| # | Defect class | Detector | Wire point | Status |
|---|---|---|---|---|
| 1 | SMIL values/keyTimes length mismatch | Law-0 static check (S293, this wave) | gates:fast | **BUILDING (S293)** |
| 2 | Direction-blind primitive (DimLine ticks) | toolkit goldens ×4 directions | visual goldens (S406) | ✅ via goldens matrix (9 frames/dir-class; 4-direction sweep lands S406) |
| 3 | Audit window shorter than true loop | period truth (S294) + seam continuity (S295) | audit runner + gates | **BUILDING (S294/S295)** |
| 4 | Hand-maintained concept list rot | manifest-driven discovery + freshness gate | manifest:gen + git diff --exit-code | ✅ WIRED (D-011 proven) |
| 5 | Low-contrast text fills | runtime contrast gate (S298, this wave) | audit | **BUILDING (S298)** |
| 6 | backdrop-filter/transform re-anchors fixed | overlay-geometry E2E | S779 (W5) | DEFERRED-BY-PLAN (W5 step exists) |
| 7 | Overflow visible in one state only | keyTime-edge + dense grid sampling | S293 + S314 | **BUILDING (S293; dense grid S314)** |
| 8 | SWC orphan temp-var crash | scan-swc-temps on BUILT chunks | ci.yml + gates:fast | ✅ WIRED (S128) |
| 9 | Docs drift from code | docs-lint + count tokens + readme tokens | gates:fast | ✅ WIRED (S022/S027/S175) |
| 10 | Untracked/untied evidence | evidence ADR + canonical/<sha> + MANIFEST.sha256 | audit runner, contracts | ✅ WIRED (S012–S014, S177) |
| 11 | Subset coverage claiming "proven" | gate-matrix --strict + quiz census | ci.yml + gates | ✅ WIRED (S178/S178-red-closed) |
| 12 | Uncommitted work at risk | session guard | pre-push | ✅ WIRED (S059) |
| 13 | Storyboard fallback masquerading | census exception registry (py-libraries registered) | quiz-census + gate-matrix guided column | ✅ WIRED (the 1/62 fallback is a REGISTERED exception) |
| 14 | Agent grades own homework | mutation corpus (S164 10/10) + VLM rubric (S317) + human rounds (S319) | ci + W3 | ✅ corpus WIRED; VLM rubric **BUILDING (S317)**; human round S319 |
| 15 | Template rigidity as quality | reading-time model (S371) + learner tests (S382) | W3 | **BUILDING (S371/S382)** |

**Count: 9 wired · 5 building in this wave · 1 deferred-by-plan with its step named.**
