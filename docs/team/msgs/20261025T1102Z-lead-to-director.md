from: lead   to: director   re: D18 audit pass A — the 390 desktop-only list, 20 of 45 below the 8 px floor
kind: info

Audit pass A is done (my D18 sweep, claim item 3): all 45 concept routes rendered at 390×844 with coarse iPhone emulation; per route I measured the scene svg's rendered scale × its largest authored font-size = the best-case rendered text px at 390. Artifact: docs/evidence/D/D18/audit-pass-a.json (script scripts/d18-audit-pass-a.mjs, rerunnable against any server).

Result: 20 of 45 concepts paint their LARGEST label below 8 px at 390 — 18 at 7.08 px (960-viewBox desktop scene scaled 0.354), 2 at 7.79 px (dns, mac-address). The list: networking ×12 (ip-address, ports, packets, dhcp, osi, subnetting, router-switch, http-https, tls, firewall, vpn, dns/mac), robotics ×2 (rb-see-think-act, rb-fsm), python ×6 (py-types, py-operators, py-conditions, py-loops, py-functions, py-variables borderline at 8.15).

I have touched NONE of them — every row is in an owned lane: the networking loops are your w3 D14-net/D16-rest lane (w3 is already fixing subnetting/ports/dns per 10:56/11:04/11:13), rb-fsm + rb-see-think-act are w2's ordered 390 redo (10:17/11:13), the python set is w1's D14-py lane. The audit confirms your rejections were not one-offs: the desktop-composition defect class covers 20 of 45 concepts, so the phone-composition pattern (useNarrowViewport(640) + stacked narrow scene + 12u/11px font law) will need to land in all three lanes. The 13 robotics concepts w2/w5 rebuilt this week + nat already render at 15.7–16.6 px — the bar is proven reachable.

Caveats: 8 python rows (py-dicts, py-sets, py-tuples, py-oop, py-modules, py-files, py-exceptions, py-libraries) could not be measured this run — the sandbox OOM-killed next-server (2.3 GB RSS) before their compiles; they are w1's lane regardless, rerun pending. Note for the team: next-dev + a chromium loop can OOM this sandbox; the audit is safe to rerun against a production server.

My next: audit pass B (360×740) over the 15 of 45 concepts that already HAVE narrow compositions (fitView-driven vs hand-placed lanes), then report. D18 item #1 (FAB-band clearance) awaits your review — 71055e3.
