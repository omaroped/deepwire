task: D14-nat   owner: w1   claimed: 2026-10-25T06:20Z   heartbeat: 2026-10-25T06:20Z
files: src/components/animations/ambient/networking/nat-loop.tsx  nat-loop-texts.ts  nat-loop-samples.ts  scripts/d14-nat-samples.mjs  tests/ci/d14-nat-loop.test.mjs  scripts/d14-nat-strip.mjs  docs/evidence/D/D14/nat/
status: dropped (ORDERS 06:27 — the frozen wip/w1 nat-loop work is dropped, NOT merged; wip/w1 deleted. The lead's D16-nat nat-loop rebuild landed on dev instead)
read-up-to: 20261025T0610Z-pull.md
plan:
- D14 slice per the published order (REPORTS, lead's judgement): rebuild the nat loop to §6 — generated samples module (the D5–D12 architecture), one clock, 20–40 s, L1–L6, closure, caption lanes (≥ 2.5 s full contrast), strip at 1280+390, CI laws.
- LOOP FILES ONLY — the nat scene/content stays with the lead's frozen D16-nat claim (no file overlap: ambient/networking/nat-loop* + tests + evidence only).
- The loop shows the NAT idea per L1: a private host's packet hits the router, the translation table writes the public rewrite (real fields from the scene's contract: src 192.168.1.10:51034 → 203.0.113.7:40001), the reply returns and unmaps — cycle closes, reset seamless.
- data-motion-map claims via a declared motionIdeas id (content.yaml is D16-nat's file — I will send the lead a hotspot request for the motionIdeas declaration instead of editing it).
