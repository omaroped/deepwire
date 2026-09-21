# Runbook — offline

PWA failure = the shell changed shape without the SW precache list — compare sw.js cache entries vs the failing route.

Reproduce: `bun run test:pwa` (cuts the network itself).

Never fix by bumping the SW version alone — the test asserts CONTENT, not just version.


Owner: platform owner · Expected duration: ≈ 2 min · Escalation: a content change that breaks offline serving without touching SW code is a build-boundary bug, not an SW bug — trace the URL class.
