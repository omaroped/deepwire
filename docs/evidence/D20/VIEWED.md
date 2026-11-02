# D20 — VIEWED — Scene 1 slice (S1: home + search), AR + EN

> REV 2 (post-stream-drop): all four PNGs re-opened at full size and every claim
> re-checked against the pixels; MD5SUMS re-verified (md5sum -c, all OK). Two
> AR-palette strings in rev 1 did not match the drawn pixels and are corrected below
> (magnifier side, «فتح بـ Enter»). EN frame claims re-verified line-by-line: unchanged.

> REV 3 (ORDERS 09:17): both SEARCH frames re-shot banner-free — consent seeded pre-paint
> (localStorage deepwire-terms-v1 = {version beta-1, hash …}) via the rig's addInitScript
> raw statements (the first re-shot attempt used the string-form arrow seed — dead code,
> banner rode the frames; root cause fixed) plus an accept-fallback guard that saw 0 bars.
> Frames replaced in place, MD5SUMS updated. Every rev-2 string claim re-verified against
> the new pixels — unchanged. Newly visible with the banner gone: the AR palette runs full
> height with the footer at the bottom edge; the EN key-terms list shows a fifth row (NIC)
> below NAT and the next row's cut top edge at the fold.

All four PNGs opened personally at full size BEFORE this file was written; every chrome
string below is quoted from the pixels and cross-checked against the i18n catalog
(src/lib/i18n/catalog/ar.ts · en.ts) — the ORDERS 22:30 rule: chrome is read from the
frame, never from memory. Where a small-render string was ambiguous, the source-verified
catalog/content string is named and the confidence is stated. Rig: local dev server
(bun next dev -p 3200), chromium-1200 driven by the repo's playwright 1.62.1, viewport
390×844 DPR 2, mobile + touch, light "paper" theme, locale ar/en.

## d20-s1-home-ar-390.png — AR home, fresh load, idle frame

- Header (cream, hairline bottom border): white circular icon buttons from the RIGHT:
  hamburger ≡, sun (theme), «EN» (lang toggle), open book (glossary), columns (labs);
  far LEFT: dark rounded-square badge with the white letters «DW».
- Peach hero panel, rounded: a white pill at its top-right with a blue dot and the
  chrome «منصة تعليمية متحركة · الشبكات» — the wording the ORDERS 22:30 lesson anchored
  (…متحركة), confirmed in-frame.
- Serif headline, right-aligned, drawn over two lines: «تقنية تُرى، لا تُقرأُ» / «فحسب»
  (catalog hero.title = "تقنية تُرى، لا تُقرأ فحسب"; the drawn line break falls after
  تُقرأُ).
- Paragraph, right-aligned: «مفاهيم الشبكات والروبوتات وبايثون تُشرح عبر رسوم متحركة
  دقيقة ومُيسَّرة خطوة بخطوة — بالعربية أولًا، وبتعبيرات تقنية عالمية.»
- White stat pill with a green dot at its right edge: «229 قانونًا آليًا تتحقق مما
  تشرحه كل حركة — ما تراه مُقاسٌ لا مُدَّعى» (catalog verifiedClauses, {count}=229;
  the digits render WESTERN in this AR chrome — pre-existing digit-style class,
  disclosed, not this lane).
- CTA row: dark-red pill button «ابدأ التعلمَ ↓» on the right; to its left the small
  line «6–10 دقائق لكل مفهوم» with a tiny circular gauge glyph.
- Terminal card (white, mac traffic dots red/amber/green): «$» prompt and the Arabic
  typing animation frozen mid-word: «نظام أس▍» (block cursor).
- Cookie banner pinned over the lower frame: cream bar, «بمتابعة استخدامك فأنت توافق
  على شروط الاستخدام وسياسة الخصوصية» and a dark-red button «موافق» at the left
  (pre-existing chrome; present until dismissed — it rides every frame and the take;
  disclosed).
- Bottom edge: the journey chart peeks — dotted paper background, two blue dashed arcs
  with node dots, Arabic labels «جهاز» (left) and «خادم» (right).

## d20-s1-home-en-390.png — EN home (mirror of the same flow)

- Header LTR: «DW» dark badge far LEFT; icon cluster RIGHT: columns, book, «ع» (lang
  toggle renders the Arabic letter ع — the mirror of AR's «EN»), sun, hamburger.
- Badge pill, blue dot LEFT: "Animated learning platform · Networking".
- Headline (serif, LTR): "Technology you can see, not just read".
- Paragraph: "Networking, robotics and Python concepts explained through precise
  step-by-step animation — Arabic-first, with international technical vocabulary."
- Stat pill, green dot LEFT: "229 machine clauses verify what every animation teaches
  — measured, not asserted".
- CTA: dark-red pill "Start learning ↓"; below it "⏱ 6–10 minutes per concept".
- Terminal: «$ Domain Na▍» (typing animation mid-word, Latin this time).
- Cookie banner: "By continuing you accept the Terms & Privacy Policy" + dark-red "OK"
  button at the RIGHT (mirrored). Journey chart top edge below: teal node + dashed
  path, no labels visible in this frame.

## d20-s1-search-ar-390.png — AR, drawer → «البحث والاختصارات» → palette, typed «شبكات»

- Command palette panel over the dimmed home. Input row: magnifier glyph at the RIGHT
  end (outside the focus border, at the row's right edge — REV 2 correction: rev 1
  said LEFT), the typed text «شبكات» right-aligned (RTL), 2 px dark-red focus border
  around the input, «Ctrl K» kbd chip at the far left. (Rig log: the placeholder before
  typing was «ابحثوا عن مفهوم أو مصطلح أو وحدة…».)
- Section label «الوحدات»: one selected row (tan background, chevron ‹ at its LEFT
  edge): blue hierarchy glyph in a white rounded square on the row's RIGHT, text
  right-aligned: «الشبكات» + meta line «15 مفهومًا · 3 مراحل» — WESTERN digits 15/3 in
  the AR meta line (pre-existing digit-style class, disclosed).
- Section «المفاهيم»: one row «تقسيم الشبكات» + «الشبكات · العناوين والبنية · 10
  دقائق».
- Section «المصطلحات»: six rows, each pairing a LATIN monospace term (glossary keys
  render Latin in the AR chrome — pre-existing, disclosed) with an Arabic gloss and a
  blue glyph square on the row's RIGHT: Prefix Length «طول البادئة · في تقسيم
  الشبكات»; CIDR «التوجيه عديم الفئات · في تقسيم الشبكات»; Network Address «عنوان
  الشبكة · في تقسيم الشبكات»; Borrowed Bits «البِتات المستعارة · في تقسيم الشبكات»;
  Broadcast Address «عنوان البثّ · في تقسيم الشبكات»; VLSM «الأقنعة متغيرة الطول · في
  تقسيم الشبكات».
- No consent banner (REV 3 re-shot, consent seeded pre-paint; guard 0 → 0): the palette
  panel runs full height and the palette footer bar sits at the frame's bottom edge.
- Palette footer bar (RTL): «تنقّل بالأسهم» with ↑↓ glyphs at the right; «فتح بـ Enter»
  with ↵ in the middle (REV 2 correction: rev 1 dropped the drawn preposition بـ);
  «إغلاق» + an «esc» kbd chip at the left.

## d20-s1-search-en-390.png — EN mirror, typed "network"

- Input: magnifier LEFT, "network", red focus border, "Ctrl K" chip RIGHT.
- "Modules": selected row "Networking / 15 concepts · 3 phases", chevron › RIGHT.
- "Concepts": "IP Address / Networking · The Basics · 6 min"; "Network Address
  Translation / Networking · Addressing & Structure · 8 min"; "Virtual Private Network
  / Networking · Transport & The Web · 8 min"; "The OSI Model / Networking ·
  Addressing & Structure · 9 min".
- "Key terms": "Network Address / Network address · in Subnetting"; "Network Layer /
  Network layer · in The OSI Model"; "Network Portion / Network portion · in IP
  Address"; "NAT / Network address translation · in Network Ad…" (truncated by the row
  edge as drawn).
- No consent banner (REV 3 re-shot, consent seeded pre-paint; guard 0 → 0). "Key terms"
  now shows a fifth row below NAT: "NIC / Network interface card · in MAC Address", and
  the next row's top edge is cut by the panel fold as drawn. Footer: "↕ Navigate with
  arrows · ↵ Open with Enter · esc Esc to close" over two drawn rows at the very bottom.

## clips/d20-s1-take1-ar.webm — the AR scene-1 slice (20.32 s, 390×844, VP8, 882 KB)

- One continuous page session: idle home → hamburger tap → drawer sheet → search row
  tap → palette → «شبكات» typed char-by-char → results narrow → hold.
- Verified by opening 8 sampled frames (system ffmpeg, fps=1/4 + targeted ss
  extractions; reproducible from the committed webm):
  - t≈0 vf-01: home, terminal shows «$▍» (cursor only).
  - t≈4 vf-02: home, terminal mid-type «عنوان IP▍».
  - t≈8 vf-03: home, terminal «DNS نظام أسماء النطاقات▍»; header/hero identical to the
    AR home PNG.
  - t≈10.8 d-10.8: home still (terminal «نظام أسماء النطا▍»).
  - t≈11.4 d-11.4: the DRAWER sheet mid-view: drag-handle pill, ⊗ close button at the
    LEFT, title «الوحدات» at the right; module row «الشبكات» (tan/selected, ring glyph)
    followed by concept quick-rows — cleanly read: «عنوان IP», «نظام أسماء النطاقات
    DNS», «المنافذ», «عنوان MAC», «المزيد», «نموذج OSI», «تقسيم الشبكات», «الموجّه
    مقابل المبدّل» (low-res smear on two rows; those two match the source concept
    titles for dhcp/router-switch, stated as source-corroborated).
  - t≈12–14.6 vf-04 / drawer-135 / drawer-146: palette open, typed text growing «شبا» →
    «شب» → «شبك» with the result set NARROWING live (VPN + loops + variables rows
    dropping out until only الشبكات / تقسيم الشبكات / the six terms remain).
  - t≈16 vf-05: final result set identical to d20-s1-search-ar-390.png.
- This is the SCENE-1 SLICE (rehearsal take), not the final continuous master take —
  the 2:50 master records after all scenes are rehearsed, per the shot list.

## Disclosures (scene 1)

- Cookie banner overlays every frame and the take until dismissed (pre-existing
  chrome); no banner interaction was scripted for the slice.
- Western digits in AR palette meta rows (15 مفهومًا · 3 مراحل, the 229 pill) and
  Latin glossary keys in AR term rows — pre-existing classes, not this lane.
- AR headline tashkeel as drawn; quoted from pixels and matched to the catalog.
- Frames are dev-server captures; the master take will be shot on the standalone
  build per the shot list (dev overlay absence verified on these frames — none of
  the four PNGs shows a dev indicator).
