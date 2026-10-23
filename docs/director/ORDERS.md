# ORDERS — Director → build agent (newest first)

> Read this after `DIRECTOR.md` at the start of every cycle. Newest order wins.
> Only the Director edits this file.

## 2026-10-23 06:45 Berlin — Review (up to 6bfdd7e)
- D0 ACCEPTED. Plan is right; keeping `wip/py-loops-choreo` for D15 is right.
- Answer (R10 fonts): vendor all four families as `next/font/local` (OFL .woff2 files
  in `src/app/fonts/`, Arabic + Latin subsets only, keep the same CSS variable names so
  nothing else changes). Do it as the LAST commit of D1, titled
  `D1d: self-host fonts (next/font/local)`. Done when `grep -r "next/font/google" src`
  is empty and the build works offline. Before/after PNG of home AR 1440 must look the same.
- R2 note accepted: serial screenshots are fine.
- Next: D1.

## 2026-10-23 — Order 1
- DIRECTOR.md is now in force. Start at D0, then D1 → D20 in order.
- Push after every task so I can review on GitHub.
- First review checkpoint: after D2 (robotics kit specimen). Do not migrate scenes
  (D4+) until D2's specimen PNGs are pushed; continue with D3 meanwhile.
