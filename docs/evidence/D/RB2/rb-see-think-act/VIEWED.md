# VIEWED — RB2-w5 · rb-see-think-act s1 before/after (the act-icon single-source verification)

Every frame below was opened by w5 at 100 % and checked against its caption before this file was written.
Shots: full viewport (the Director's framing law), ?step=0 deep link, 7 s settle (the s1 beat closes at
3.9 s — the «القدرة على الرجوع — السر كله» / «feedback — the whole secret» verdict chip + green check are
present and settled in every frame). BEFORE = 9767a5f9 (pre-move: ActMotorGlyph defined in
rb-see-think-act-kit.tsx), served by the isolated worktree /tmp/w5-red on :3211. AFTER = 62c4f784
(w8's 8397a97b: ActMotorIcon from rb-kit/actuator-glyphs.tsx, ACT as prop), served by :3210.
Probe: scripts/rb2-evidence.mjs (folded per ORDERS Nov 1 04:20 from rb2-probe.mjs + rb2-one-en390.mjs — same flow, logic unchanged).

## The Director's named pair
- after/rb-sta-s1-AR-390-after.png ←→ before/rb-sta-s1-ar-390-before.png — VIEWED. The mobile vertical
  cycle: انظر (eye, cyan) → فكر (violet block) → تُجرَى (the act motor icon: green ring + 6 quantized
  spokes + hub) with the dashed return bow on the left and the two-line feedback plate. Caption parity:
  the s1 sentence («الدورة في أنقى صورة: عين، فحساب، مُحرِّك — ثم يعود السهم من العالم إلى العين») reads
  identically in both frames; the icon renders identically (iconΔ = (0,0) px). Disclosures: (a) the page
  scroll rests ~100 px further down in the after frame (the §8 card heading visible below the narration;
  the before frame shows the swatch panel) — page scroll, not scene; (b) the tutor FAB + «بيتا» pill sit
  on the narration card's corner at 390 — the KNOWN global dock item owned by w7b (ORDERS 02:40 entry 5,
  03:00 order to w0/w7b) — recorded honestly, NOT mine to fix here.
- after/rb-sta-s1-EN-1440-after.png ←→ before/rb-sta-s1-en-1440-before.png — VIEWED. The desktop
  triangle: see (eye, cyan) → think (violet) → act (the amber motor icon) + the green return arrow +
  «feedback — the whole secret» + green check; caption "the cycle in its purest form: an eye, a
  computation, a motor — and the arrow returns from the world to the eye" — MATCHES the frame in both.
  Stage-crop meanΔ 0.02/255 (best dy 0) — pixel-parity; maxΔ 69 = antialias/glow-phase noise. The cookie
  banner («By continuing you accept… OK») is visible in BOTH trees' frames — my probe's accept regex
  missed the OK button; the banner is page chrome, identical on both sides, disclosed.

## The cross pair (completeness)
- after/rb-sta-s1-AR-1440-after.png ←→ before/rb-sta-s1-ar-1440-before.png — VIEWED. AR mirror of the
  desktop triangle; the AR caption mirrors the EN one («عين، فحساب، مُحرِّك…»); the verdict chip reads
  «القدرة على الرجوع — السر كله» + green check in both; stage-crop meanΔ 0.01/255 — parity.
- after/rb-sta-s1-EN-390-after.png ←→ before/rb-sta-s1-en-390-before.png — VIEWED. EN mobile cycle;
  the two-line plate "feedback / the whole secret"; caption identical in both up to the banner line —
  in the after frame the cookie banner covers the caption's last line + the §8 card heading below (the
  banner sits ON content mid-scroll — the chrome-cover family owned by w0/w7b per ORDERS 03:00; recorded
  honestly, not mine). Stage-crop meanΔ 0.91/255 (the residual is the scroll offset + banner pixels at
  the crop edge; the icon itself: iconΔ = (0,0)).

## The verification claim, quantified
| pair | md5 before | md5 after | icon Δ (px) | stage-crop meanΔ /255 |
|------|-----------|-----------|-------------|----------------------|
| AR 390 | aa5dec164d | 95abb89a4c | (0,0) | 0.99 (chrome/scroll) |
| EN 1440 | f56b6c2f7f | 2269f35df1 | (0,0) | 0.02 |
| AR 1440 | 4df4b958ff | 58478e0728 | (0,0) | 0.01 |
| EN 390 | 387526fcef | 84763d509c | (0,0) | 0.91 (chrome/scroll) |

Method: PIL ImageChops over a 1080×560 (1440) / 340×210 (390) stage crop centred on the icon ring
(amber ring-centroid located per frame), vertical shift search ±48 px (compensates the page-scroll
offset), mean/max per-channel Δ reported at best shift. Full-page MD5s differ (timestamps/scroll) —
the SCENE is the claim, and it is pixel-stable across the move. The verbatim claim is additionally
pinned by rb-sta-kit.test.mjs §g (the spoke angles, r=50 body, r=11 hub, the 180° spin beat).

Conclusion: w8's 8397a97b moved the act icon WITHOUT moving a pixel of rb-see-think-act's s1 stage,
in both languages and both viewports; the single-source law is born RED at the pre-move tip and GREEN
on the tip (docs/evidence/D/RB2/rb-see-think-act/law/).
