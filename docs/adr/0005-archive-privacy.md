# ADR-0005: is the instructor archive public? — decision frame for the first push

- **Status:** PROPOSED — decision binds at S041 (first push); agent prepared the frame (🤝 S050)
- **Date:** 2026-09-19

## Current facts (verified today)

- `upload/` IS tracked: instructor transcripts (p2–p7) + course zip + the platform's
  constitution/plan documents — see `docs/baseline/upload-tracked.txt` (13 tracked files
  after D-005 removed the transfer artifacts).
- **No remote exists.** Nothing is public today. The rights record (S046) is
  WAITING-HUMAN — the instructor's permission status is UNKNOWN to the agent.
- The drones course derives from exactly this archive (17 concepts, 6 phases).

## The decision (at S041, before the first push)

| branch | condition | required action |
|---|---|---|
| **A. repo stays private** | remote is private AND intended to stay so | record "private" here + in the provider settings; no purge needed; S046 still must complete before the drones course goes PUBLIC (public launch ≠ repo visibility, but a private repo's files can still be served by accident — keep the archive out of any public artifact) |
| **B. repo is or becomes public** | any public visibility at any point | 1. S046 rights record COMPLETED and green first; 2. `git rm -r upload/كورس*.zip upload/drone-course-extracted/` + `git filter-repo` purge of the archive from ALL history (backup exists: S003 tarball); 3. archive moves to private storage; 4. keep the plan/constitution documents (their content is ours); 5. re-run the secrets scan post-purge |

## Recommendation (agent)

Assume **branch B discipline now**: treat the instructor archive as *not-yet-cleared*
and design for its removal (S046 is the gate). When the origin is created, if it is
private, branch A may be chosen explicitly — but the S046 completion remains mandatory
for the drones course's public launch regardless of repo visibility.

## Consequences

- A history purge rewrites SHAs again — tags/provenance must be re-verified after
  (cheap today; expensive after collaborators arrive — decide before S041).
- The tarball backup (S003) intentionally CONTAINS the archive — it is private-local;
  if branch B is chosen, its second copy (human's location) must be private too.

## Approval

- [ ] **Gorg decision at S041:** A (private) / B (public + purge) — ______ · date: ______
