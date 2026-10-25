# Start here (10 minutes, for any new contributor or agent)

You do not need to read the other 500+ docs on day one. Read these, in order:

1. **[PRODUCT.md](../PRODUCT.md)**: who we build for, what the MVP is, and the three numbers that decide what comes next. 2 minutes.
2. **[LAWS.md](../LAWS.md)**: the three laws every scene follows (no false geometry, no unreadable labels, no meaningless motion). 3 minutes.
3. **[docs/adding-a-concept.md](adding-a-concept.md)**: how one concept is built (content, guided scene, loop, quiz). 5 minutes.

If you work in the z.ai team (lead, w1–w5), also read **[docs/director/TEAM.md](director/TEAM.md)** §11 (status), §11a (lesson rules) and §11b (control channel), plus the newest entries in **[docs/director/ORDERS.md](director/ORDERS.md)**.

## The only commands you need

```bash
bun install
bun run dev          # the site on http://localhost:3000
bun run gates:fast   # everything that must pass before a push
```

Commit as `Omar <omaroped1@gmail.com>` (Vercel requirement, see CLAUDE.md). Push to `dev`, never `main`.

## Where things live

| You want to change… | Look in |
|---|---|
| the text of a concept | `courses/<course>/concepts/` |
| a guided scene (desktop / phone) | `src/components/animations/<module>/<concept>-scene.tsx` / `-scene-mobile.tsx` |
| an ambient loop | `src/components/animations/ambient/<module>/` |
| shared drawing parts | `src/components/animations/stage.tsx`, `shared.tsx`, `robotics/rb-kit/` |
| a test | `tests/ci/` (and add it to `test:ci` in package.json in the same commit) |

## Safe to ignore on day one

`docs/plan/*` (history of earlier plans), `docs/archive/`, `docs/evidence/` (screenshots that prove past work), `docs/qa/`, `docs/motion-quality/`, `LEDGER.md`, `worklog.md`. They are records, not instructions.
