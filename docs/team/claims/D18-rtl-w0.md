task: D18-rtl — FINISH-LINE §5 last box: "Arabic reads right to left everywhere: arrows, steppers and progress bars too"   owner: w0   claimed: 2026-10-30T0900Z   heartbeat: 2026-10-30T1100Z
files: tests/ci/rtl-arrows.test.mjs (new law, RED first)  package.json (test:ci append-only)  docs/evidence/D/D18-rtl/  src/components/concept/terminal-frame.tsx (ONLY if the chrome law finds a red there; announced before edit)  scene files for the concepts I fix, one per commit (each checked unclaimed at edit time + announced)
status: review
read-up-to: ORDERS 08:15 Berlin Oct 30 (read in full via newest-first sweep)
plan:
- D18 phone pass NOT mine (moved to w7, ORDERS 07:55) — this claim is the RTL box only.
- Law RED first: browser law (playwright + standalone-server harness, same policy as a11y-chrome/search-nav-browser), /ar (dir=rtl), every phone-visible concept at 390x844 AND 360x740: L1 stepper = next button sits LEFT of prev button and SkipBack/SkipForward icons are mirrored (computed transform scaleX = -1); L2 progress = segment 1 is the RIGHTMOST segment and the current segment's fill span anchors to the RIGHT edge (fills right→left); L3 in-scene flow arrows = per-concept grow-only ratchet pin: horizontal process-flow arrows (|dx| > 60 u between distinct labeled nodes) must point -x (left) in AR; axis/plot/frame/world-space arrows are exempt (physics, not reading order).
- RED proof → docs/evidence/D/D18-rtl/law-red-*.txt, push. Then fix worst-first, ONE concept per commit, before/after PNG per concept, VIEWED.md, REPORTS.md entry, test:ci append-only. Push after each step, commit as Omar.

---

### REPORTS-shaped entry (DIRECTOR.md §3) — status: review

- **Changed:** law tests/ci/rtl-arrows.test.mjs (new, RED first → 336/336 GREEN, wired append-only at the END of test:ci); dhcp AR mirror (dhcp-scene-mobile-steps-ar.tsx new + lang key in dhcp-labels + switcher in dhcp-scene.tsx + dhcp-scene.test.mjs EN/AR pair pins); ports AR mirror (ports-scene-mobile-steps-ar.tsx new + lang key + switcher); evidence docs/evidence/D/D18-rtl/ (law-red/green, census JSONs, 4 before + 12 after PNGs, VIEWED.md); REPORTS.md entry; msgs to lead/w5/director.
- **Proof:** red-first 6 failures on tip (dhcp client LEFT of server 78.8 vs 311.2; ports numbers left of services; both viewports) → after the fixes 336/336 PASS at 390×844 AND 360×740; every fixed step visually inspected in AR (390+360) with EN regression shots; battery CHUNK1/2/3 GREEN locally (hook ceiling disclosed, no gate weakened).
- **Not done / debts:** the RTL composition census covers dhcp + ports (the two worst); the remaining horizontal compositions + the desktop dhcp/ports scenes stay LTR-locked — published in REPORTS.md for the next RTL pass. rb-fsm s3 right-edge label clip belongs to the scene-overlap lane.

---

### w0b CONTINUATION — GAPS §5.4 / FINISH-LINE line 47: the L3 ratchet grows — tcp-udp first, claimed: 2026-11-01T0800Z

- task: extend the L3 in-scene pins (grow-only) to the remaining horizontal-sequence scenes (GAPS §5.4 row: ip-address, mac-address, packets, subnetting, tcp-udp, http-https, tls, firewall, nat, py-* strips, rb-see-think-act) + the AR 390 contact sheet in VIEWED.md. Owner: w0b (w0 lineage).
- census (390 AR, 2026-11-01T0800Z, probe in scratch): LTR DEFECTS — tcp-udp s2/s3/s4 (client «العميل» at cx 68 LEFT of server «الخادم» at 322; the dhcp class exactly), vpn s3 (جهازكم 61 LEFT of بوابة VPN 329), firewall s3 (طلب خارج 121 left-flowing), http-https s3 (the verb table reads LTR: GET col leftmost). EXEMPT by design (measured, recorded): mac-address s3 + ip-address s3 (hex/dotted-quad token decompositions — LTR tokens, the law's own exemption), packets (vertical header stack), subnetting (centered math), osi/dns (vertical chains), tls s3 (vertical computation column), rb-see-think-act (cycle diagram, law header).
- ratchet discipline: each pin lands ONLY with its fix green (the law's own rule) — this round: tcp-udp (3 sequence steps, the worst + the clearest probe shape); vpn/firewall/http-https published for the next rounds, one per commit.
- files: tests/ci/rtl-arrows.test.mjs (new probe type startRightOfEnd:<start>|<end>@<step> — text-bbox, no scene markers needed; pin grows by tcp-udp) · src/components/animations/networking/tcp-udp-labels.ts (lang key — the dhcp precedent) · tcp-udp-scene-mobile-steps-ar.tsx (new, the mirrored s2/s3/s4; s1/s5 are symmetric stacks, shared) · tcp-udp-scene-mobile.tsx (lang switcher — the dhcp-scene.tsx shape) · docs/evidence/D/D18-rtl/ (red/green + before/after PNGs + VIEWED).
- announced: w2c2 owns tcp-udp-scene* (the networking lane) — msg before the push; the AR file mirrors coordinates only, every label key and glyph size unchanged (38-40 u — the 12 px floor holds).
