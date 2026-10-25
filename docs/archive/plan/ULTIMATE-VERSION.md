# THE ULTIMATE VERSION — DeepWire (Protocol v4, checked areas only)

Focus areas in force this run: **1 CODE QUALITY · 2 UI · 3 UX · 4 FRONT END ·
5 BACK END · 6 FUNCTIONALITY · 7 ANIMATION · 16 TESTING.**
Everything else: suggestions only → `OPEN_QUESTIONS.md`.

## One page, plan backwards from here

**CODE QUALITY.** Every scene runs on the shared primitives (`shared.tsx`,
`layout/*`, `scene-text`); zero prose literals in components (Q5.4 AST law);
no file >400 lines; no milestone tags in comments; strict types at every
boundary except the single `guided()` shim; a newcomer can name the purpose
of any file in one minute.

**UI.** Every page and every element sits in the ELEMENT INVENTORY
(`docs/plan/element-inventory.md`) with an accepted upgrade: blueprint design
system tokens only (CSS vars), both themes first-class, 390px → desktop all
green, zero overlap/clipping anywhere (VLM-verifier loop, Networking loops as
the quality bar).

**UX.** The concept journey is frictionless: land → guided steps (step mode +
captions) → ambient loop → quiz → next concept. Zero dead ends; every control
reachable; feedback within one frame of any action.

**FRONT END.** Real locale routes `/[locale]/…` with server-rendered
`lang`/`dir`, hreflang + redirects (Q5.5–Q5.6); the SPA query router is gone;
state is zustand selectors, one navigation model.

**BACK END (static-first).** Courses are DATA: `courses/<id>/course.yaml` +
zod validation, generated registry, ingestion pipeline with structured
citations and a numeric plausibility gate (Q7.1–Q7.9). Adding a course = no
src edits, dry-run < 30 min.

**FUNCTIONALITY.** All 45 concepts run end-to-end (guided + ambient + quiz);
every displayed number traces to a fact receipt; validators block nonsense
before learners ever see it.

**ANIMATION.** Every guided scene and loop has an ANIMATION SPEC (concept,
learning goal, misconception prevented, causal state sequence, sourced facts,
controls). A beautiful-but-wrong animation is REJECTED. Motion tokens shared
(Q6.1); reduced-motion static frames for everything.

**TESTING.** `gates:commit` + `gates:ci` always green; unit tests for pure
logic, component tests with RTL/LTR snapshots; visual goldens + regression;
the VIEWER-ANALYZER VLM loop is part of CI for every animation change.

## Success metrics (measured in QUALITY phases)

- gates:commit/gates:ci exit 0 on every merge; 0 REJECT verdicts open
- element inventory: 100% of elements ACCEPTED (counter reported per phase)
- animation specs: 100% of guided scenes + loops
- VLM sweep: 0 overlap/clipping findings on all 45 concepts × 2 langs × 2 widths
- strict-lint findings 111 → 0; files >400 lines → 0; milestone tags → 0

## Team & capacity (B2 findings, 2026-10-01)

2 CPU cores, 4GB RAM (39% free), 7.1GB disk free, dev server resident (~2GB).
Platform subagent concurrency found empirically: 20→crash, 5→deadlines,
2 heavy→canceled, 1→OK. **Capacity line: agents: 5 roles (MASTER +
VIEWER-ANALYZER + 3 worker slots); concurrent heavy subagent slots: 2
(safety margin — ramp +1 per phase only while green). CPU 13%, RAM margin OK,
disk margin OK, zero rate-limit errors.**

## Phase budget (B3): 400 agent-phases ÷ 5 = **80 phases**

| Stage | Share | Phases | Content (mapped to Q-track) |
|---|---|---|---|
| 1 DISCOVER | 10% | P1–P8 | element inventory + animation inventory/specs skeleton + input audit |
| 2 DEFINE | 10% | P9–P16 | acceptance criteria per checked area; course data model ADR |
| 3 DESIGN SYSTEM | 10% | P17–P24 | motion tokens (Q6.1), themes, archetype style kit (Q7.5) |
| 4 ARCHITECTURE | 10% | P25–P32 | locale routing (Q5.5/5.6) ADR, generated registry (Q7.2), test conventions |
| 5 CORE BUILD | 15% | P33–P44 | locale routes, course packages, strict lint (Q8.1), file splits (Q8.2–8.4) |
| 6 CREATIVE ENRICHMENT | 15% | P45–P56 | THE SWEEP: Robotics ×4, Python ×4, Drones ×2, Lab ×2 (specs + Networking bar) |
| 7 QUALITY | 10% | P57–P64 | bilingual QA (Q5.7), flagship motion review (Q6.3), reduced-motion (Q6.2), tests (Q8.5–8.6) |
| 8 SCALE | 8% | P65–P71 | LFS (Q9.1), ingest automation (Q7.7–7.8), perf budgets |
| 9 POLISH | 7% | P72–P77 | element-level upgrade pass, transitions, empty/error states |
| 10 RELEASE | 5% | P78–P80 | docs (Q7.9), 1000-step re-sequence (Q10) → NEEDS-OMAR, final metrics |
