# FL33 — VIEWED.md (w4)

FINISH-LINE §4 line 33 — "From the home page, any concept takes at most 2 taps."
Law: tests/ci/home-two-taps.test.mjs (180 rows: 45 concepts × {390, 1440} × {ar, en}).
Red birth: 61745393 (178/180 — nat@ar:390 + nat@en:390, 3 taps via the drawer-carried
glossary). Fix: the header glossary trigger un-hidden below sm (src/components/platform/
header.tsx) → the glossary is tap 1 at 390 and nat's term-card pill is tap 2.

w4 VIEWED all 12 frames below in-session at 100% (390-wide device frames).

## after/ (the fixed tree — 5 toggles in the row; the 2-tap path)

- fl33-nat-home-ar-390.png — the AR toggles row reads (RTL): DW · analytics ·
  **المصطلحات (book icon — the new trigger)** · EN · theme · hamburger. No overflow, no
  wrap, nothing clipped; the row holds the 358 px budget (~228 px used).
- fl33-nat-glossary-ar-390.png — tap 1 landed: قائمة المصطلحات open (258 مصطلحا),
  the NAT term card «ترجمة عناوين الشبكة (NAT)» with its open-concept pill on screen —
  the tap-2 target is visible without further scrolling.
- fl33-nat-landed-ar-390.png — tap 2 landed: the canonical nat route
  (/ar/networking/nat) — course badge الشبكات, the lesson header, the
  deepwire://networking/nat/visualizer deep link, the player booted.
- fl33-nat-home-en-390.png — EN mirror: DW · analytics · **Glossary (book icon)** · ع ·
  theme · hamburger. Same geometry as AR.
- fl33-nat-glossary-en-390.png — the EN dialog with the NAT term card and its
  "Network Address Translation (NAT)" pill on screen.
- fl33-nat-landed-en-390.png — /en/networking/nat booted (Networking badge,
  deepwire://networking/nat/visualizer).

## before/ (the red-birth tree — 4 toggles; the 3-tap state)

- fl33-nat-home-ar-390.png — the AR row has FOUR toggles: analytics · EN · theme ·
  hamburger — no glossary trigger. This is the state the red birth measured.
- fl33-nat-drawer-ar-390.png — tap 1 (hamburger): the drawer carries the surfaces;
  قائمة المصطلحات is the 3rd surface row — tap 2 of 3 — and nat's own drawer row is
  absent (phoneHidden → max-md:hidden).
- fl33-nat-glossary-ar-390.png — after tap 2 the glossary is finally open with the NAT
  card visible; the pill is the THIRD tap. This is exactly the row the law failed.
- fl33-nat-home-en-390.png — EN mirror: no glossary trigger in the row.
- fl33-nat-drawer-en-390.png — EN drawer: Playgrounds / Search & commands / **Glossary**
  / Progress dashboard — the glossary lives one drawer deep.
- fl33-nat-glossary-en-390.png — EN glossary open after the drawer detour; the NAT pill
  is the 3rd tap.

## Honest notes

- The law counts TAPS; scrolling and typing are not taps (the term list scroll to bring
  nat's card into view is a swipe, disclosed here and in the law header).
- The nat LESSON on a phone shows "this lesson's animation is not ready for phones yet"
  — that is the authored phoneHidden decision about the nat SCENE (its phone composition
  is w3's lane), untouched here. Line 33's scope is navigation: reaching the concept's
  canonical route. The route, player shell and deep link all arrive correctly in 2 taps.
- d18-phone was re-run as a control on BOTH trees (pre-fix and post-fix) and dies the
  same way (exit 124, browser killed mid-walk) — the documented sandbox hang (w0b's
  0730Z REPORTS entry), environmental, not this change; CI authoritative.
