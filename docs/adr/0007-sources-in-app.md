# ADR-0007: Show sources in-app? (the "المصادر" accordion)

- Status: WAITING-HUMAN (recommendation prepared; decision: Gorg)
- Date: 2026-09-21
- Decides: whether each concept page/overlay renders a visible sources
  accordion backed by the facts registry (facts/facts.json, S118)
- Related: S118 (facts with receipts), S120 (citation style), S106–S111
  (the golden baseline), M84 (SEO/crawler briefs)

## Context

The platform now has a machine-checked facts registry: 14 governed course
facts, each carrying a bilingual statement, a source receipt (transcript
locator + mechanically resolved quote), and verification provenance. Today
the receipts are internal — they guard contracts, scenes and quizzes, but
the learner never sees them.

Transparency-as-feature argues the receipts belong in the UI: a
"المصادر" (sources) accordion per concept. Transparency is one of the
platform's stated values, and the receipts are real — showing them turns
"trust us" into "check us".

## The cost (why this is a decision, not a default)

1. **Every concept's rendered content changes.** A new UI region triggers:
   - re-capture of the affected golden frames (guided + loop states per
     lang × theme) — today 2,232 frames platform-wide;
   - a full visual re-baseline PR with wall review (S106/S113 discipline);
   - contract re-verification (the new region must not collide with the
     label-yield / no-overlap laws — the accordion sits OUTSIDE the 960×540
     stage, but the overlay layout contract may need a clause).
2. **SEO churn**: M84's crawler briefs and per-concept OG text describe the
   page structure; adding a region means regenerating briefs and re-verifying
   the SSG routes' metadata.
3. **Editorial burden becomes public**: a receipt that says "transcript p4 ·
   section X" is now user-facing copy — it needs the W5 editorial pass before
   shipping, not after. Shipping half-edited receipts in the UI is worse than
   not shipping them.
4. **RTL/BiDi surface growth**: locator strings mix Arabic and Latin tokens
   (transcript p4, RFC 2131) — each is a BiDi-isolation surface (M04/M05
   laws) needing visual verification in both languages.

## Options

1. **Ship now, per-concept, in the W1 close-out (v0.9.1)** — maximum
   transparency signal, maximum churn now (est. re-baseline of all 62
   concepts + editorial pass compressed).
2. **Ship in W5 (Arabic & A11y pass) after the editorial sweep** — receipts
   become user-facing only once their copy is vetted; the golden churn
   schedules into a wave that already re-touches content; transparency lands
   one wave later. *(recommended)*
3. **Never ship in-app; publish a sources appendix page** — zero overlay
   churn (a separate route, no golden impact on the stage), but the
   transparency is one click away instead of adjacent to the lesson.
4. **Hybrid (2 + 3)**: publish the appendix route now (cheap, separate), and
   the per-concept accordion in W5. The appendix becomes the crawler-visible
   transparency signal immediately.

## Recommendation

**Option 4**, executed as: appendix route (data already exists — the
registry is queryable server-side) in W2; per-concept accordion in W5 after
the editorial pass, with its golden re-baseline batched into W5's planned
content re-captures. Rationale: transparency arrives early where it is cheap,
and late where it is expensive; the visual gate churn is scheduled
consciously, not discovered.

## Decision

- [ ] Approved as recommended (option 4)
- [ ] Approved with changes: ______________________
- [ ] Rejected — revisit at: ______________________

Sign-off: ______________ (Gorg) · Date: ____________
