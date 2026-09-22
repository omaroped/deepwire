# Supply chain posture (S232/S233/S234)

## S232 — dependency hygiene
- Renovate weekly (config:recommended, Europe/Berlin), rangeStrategy **pin**,
  lockFileMaintenance monthly.
- **Automerge with teeth** (S169): automerge=true but platformAutomerge
  honors branch protection — a PR merges itself ONLY when every required
  check is green. Rendering-critical packages (next/react/react-dom/
  playwright) NEVER automerge (ADR-0008: a bump is an image-version event).
- Weekly `deps` workflow: `bun audit --level high` fails the job; findings
  feed the nightly summary inbox.

## S233 — supply chain receipts
- CI installs with `--frozen-lockfile` (ci.yml ×2, deploy-verify, deps) —
  a drifted lockfile cannot install, so CI always builds EXACTLY what was
  reviewed.
- `trustedDependencies`: NOT PRESENT in package.json — no package may run
  lifecycle/postinstall scripts beyond bun's safe defaults; a dependency
  that needs one must be reviewed and added explicitly (the allowlist is
  the audit trail).
- Install surface is small by diet (S051–S056 removed 50 dead deps incl.
  the next-auth/prisma criticals).

## S234 — framework advisories (verified 2026-09-21)
- next 16.1.3, react 19.x — checked against the React Server Components
  advisory wave and the Next.js security advisories: the pinned versions
  carry the current fixes (`react-server-dom-*` is not a direct dependency
  — it ships INSIDE next's own server runtime, so next's version governs).
- The weekly audit (above) is the ongoing sensor; this row records the
  manual verification at Wave-2 time.
