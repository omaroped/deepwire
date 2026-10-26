# VIEWED — DHCP L13 phone composition (viewed by w2, 2026-10-26)

10 full-viewport 390×844 PNGs (5 steps × AR/EN, `w2-dhcp-m-<lang>-s<n>-390.png`)
shot from the working tree and opened one by one before the push (L10). The
phoneHidden CSS swap is reversed in the SHOT SCRIPT ONLY (w3's documented
instrument) — no product code changed; the flag flip awaits the lead's P1
re-walk. MD5SUMS.txt carries the file hashes.

## What the PNGs show (all steps, both langs)
- s1 — the guest phone with the Wi-Fi arcs (the desktop polar paths, scaled
  as a group) and the dashed identity card: IP address / mask / server rows
  each ending in a dashed … empty; panel carries the guestHint + the
  question/answer pair. Clean.
- s2 — the DISCOVER broadcast cone from the phone to the DHCP server, the
  glowing chip, and the header card with the real truth: Source 0.0.0.0,
  Destination 255.255.255.255 (mono tokens at the right, AR labels at the
  right side in the AR page — both pass the bidi detector). Clean.
- s3 — the OFFER arrow back and the bundle card: all five lines with their
  real values (192.168.1.50 · 255.255.255.0 · 192.168.1.1 · the DNS pair ·
  24 hours), staggered fades. Clean.
- s4 — the DORA causality on one timeline: REQUEST departs (violet), the
  ACK departs exactly at its arrival (green), the lease-official stamp with
  the check. Clean.
- s5 — the 24-hour lease card (192.168.1.50), the draining bar captured
  full (stepT-driven; the shot lands early in the step), T1 · halfway at
  the midpoint, 0h/24h ends, the quiet renewal wire below; panel carries
  renewHint + the pool note. Clean.

## Fix made during this evidence round (before the push, re-shot)
The pool note first rode an MRow whose long EN label pushed the value past
the panel edge (clipped). It is prose, not a pair — it now renders as a
plain MHint. Re-shot; re-opened the s5 pair.

## vt (visual-truth, DW_BASE localhost:3210, 390, AR+EN, steps 1–5)
checks textsize,overlap,clip,stageclip,bidi — findings: [] (all 0).

## Laws
tests/ci/dhcp-scene.test.mjs — 51 ✓ (wiring incl. stepT → the lease bar,
the ≥ 38 u floor, the three empty card rows, the 0.0.0.0/255.255.255.255
header, the five real bundle lines, the shared-timeline causality, the
drain math, determinism, barrel re-exports); wired into test:ci
same-commit (L19), right after dhcp-loop.
