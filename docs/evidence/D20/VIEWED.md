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

> REV 4 (scene 2 added): the dns slice — 8 stills + clips/d20-s2-take1-ar.webm, all
> banner-free (consent seeded pre-paint per ORDERS 09:17; the rig's guard logged 0 bars
> on every load). Interactions were hydration-gated and the played stills are PAUSE-FROZEN
> mid-step (~6 s / ~8.5 s after pressing the player's own Play) — the guided loop
> auto-advances while playing, so stepT is not frame-locked. Every string below is quoted
> from the pixels; DOM-verified fallbacks are named where the small render was ambiguous.

> REV 5 (ORDERS 15:00 rejection): rev 4's step1-ar tab line was REJECTED — the pink
> active tab is «جولة مُوجّهة», not «حلقة متحركة» (the pair was swapped; corrected
> below). All 8 s2 stills were then re-opened at full size against every rev-4 line,
> with the tabs row and all four played-state segment strips cropped and upscaled ×2
> for a literal read. Three more segment lines corrected the same way: r2-played-ar —
> the second-from-right pill is only PART filled (~half, growing from its RIGHT edge),
> not "filled"; r3-played-ar — the current middle pill is mostly filled from its RIGHT
> edge with a small PALE remainder at its LEFT end (rev 4 mislabeled the remainder
> "pink"); r3-played-en — the third pill's fill grown from its LEFT edge with only a
> small pale remainder at its right end, not "filled". The r2-played-en and r3-born
> segment lines and every other rev-4 claim re-verified against the pixels unchanged.
> No frames re-shot and no PNG touched — md5sum -c clean (the 390 clips are w6d's now).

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

## Scene 2 (S2: dns) — 390×844 DPR 2, both locales, plus the AR take clip

### d20-s2-dns-step1-ar-390.png — AR dns, deep-linked player, born-paused 1/5

- Concept header (RTL): «الشبكات» blue chip at the right, title «نظام أسماء الن…» (drawn
  with the trailing ellipsis as drawn), ✳ spark glyph, the pause control ▯▯ inside a dark-red
  ring, × close at the far left.
- Tabs row: «جولة مُوجّهة» (active, pink wash) / «حلقة متحركة», a globe pill (empty), ⤢ expand.
- Stage card: «نظام أسماء النطاقات DNS» + «DWG NET-02 · DNS RESOLUTION»; two address pills
  «example.com» ? «93.184.216.34» (western digits as drawn), «المتصفح» laptop icon and
  «الخادم» server-stack icon joined by a dashed line.
- Caption card: «من الاسم إلى العنوان» + 1/5; paragraph begins «الفكرة: المتصفح يعرف الاسم
  والخادم يعرف الرقم، والشبكة لا تفهم إلا الأرقام…» and fills the card (western digits in
  the drawn IP).
- Player bar (RTL, left→right as drawn): «1x ⌢» speed chip, «1/5», ⟲ restart, ⏮, the big
  dark-red ▶ (born-paused), ⏭. Five segment pills above the bar are ALL PALE (no fill at
  stepT=0 — consistent with the L77 right-anchored fill law: nothing completed yet).

### d20-s2-dns-r3-ar-390.png — AR dns ?step=3, born-paused 3/5

- Stage: «المحلِّل (Resolver)» teal stack top, dashed amber arrow down to «الخادم الجذري»
  olive stack with the «؟ .com» chip; purple «إحالة إلى خادم ‎.com.» and BELOW IT a second
  drawn line cut by the stage card's bottom edge (a «..» sliver as drawn) — 390 CLIP finding.
- Caption: «الجذر يُحيل ولا يجيب» 3/5; paragraph ends «السؤال رقم 1 من الثالثة — «من يعرف
  نطاق .com؟» —» cut mid-sentence at the caption card's bottom (western digit 1 in the
  drawn caption — pre-existing digit class, disclosed).
- Segments: the TWO RIGHTMOST pills filled dark (steps 1–2 completed; the fill runs
  right→left — the L77 right-anchor law, mirrored for RTL). Bar shows ▶ (born-paused), 3/5.

### d20-s2-dns-r2-played-ar-390.png — AR step 2, played then PAUSED (~6 s in)

- Stage: «المتصفح» + «المحلِّل (Resolver)» with the dashed link; purple badge «استعلام
  تِكراري» riding a dashed arrow that curves toward the right edge.
- The numbered chain panel: row «١ — من يعرف نطاق ‎.com ؟», row «٢ — من يعرف example.com ؟»
  (arabic-indic chips ١ ٢ on each row's LEFT end as drawn); the THIRD row's top edge only is
  visible before the stage card's bottom edge cuts it — 390 CLIP finding (DOM-verified third
  row: «٣ ما عنوانه؟», arabic-indic ✓). The caption says «ثلاث بطاقات مرقمة 1 و2 و3» — three
  cards promised, 2.5 drawn at 390.
- Caption: «سلسلة الاستعلام» 2/5 — the drawn caption carries WESTERN digits («…مرقمة 1 و2
  و3…»), pre-existing digit class, disclosed; the STAGE chips are arabic-indic.
- Segments (REV 5 correction, ×2 crop read): the rightmost pill filled; the
  second-from-right pill ~half filled growing from its RIGHT edge (step 2 mid-fill at
  pause — the L77 right-anchor law mirrored for RTL), the rest pale; bar ▶ (paused via
  the pause control — the pause was pressed and the icon reverted to ▶).

### d20-s2-dns-r3-played-ar-390.png — AR step 3, played then PAUSED (~8.5 s in)

- Same referral stage as the born frame (pause-frozen); caption cut at «…«من يعرف نطاق
  .com؟» —».
- Segments (REV 5 correction, ×2 crop read): the TWO rightmost pills filled; the current
  middle pill mostly filled from its RIGHT edge with a small PALE remainder at its left
  end (step 3 near-complete at pause — the L77 right-anchor law mirrored for RTL).

### d20-s2-dns-step1-en-390.png — EN dns, born-paused 1/5 (mirror)

- Header LTR: «Networking» blue chip left, «The Domain N…» (truncated with the drawn
  ellipsis), ✳, ▯▯ pause control in the red ring, × far right. Tabs «Guided» (active) /
  «Loop», empty globe pill, ⤢.
- Stage: «The Domain Name System (DNS)» + «DWG NET-02 · DNS RESOLUTION»; pills
  «example.com» ? «93.184.216.34»; «Browser» / «Server» icons + dashed line.
- Caption: «From name to address» 1/5; paragraph cut mid-sentence at «…with a» (as drawn).
- Bar (LTR): ⏮, ▶ (big, born-paused), ⏭, ⟲, then «1/5» and «⌢ 1x» at the right. All five
  segment pills PALE.

### d20-s2-dns-r2-played-en-390.png — EN step 2, played then PAUSED (~6 s in)

- Stage: «Browser» + «Resolver», purple «Recursive query» badge on a dashed arrow curving
  right; numbered rows: «1 — Who knows the .com domain?» (the drawn render shows «. com»
  spacing — low confidence at this size; DOM-verified string quoted) and «2 — Who knows
  example.com?»; the third row's top sliver is cut by the stage card's bottom edge (DOM
  verified: «3 What is its address?») — the AR clip finding mirrored.
- Caption: «The query chain» 2/5, paragraph cut at «…Worked» (as drawn).
- Segments: leftmost pill filled, the SECOND pill's fill partially grown from its LEFT edge
  (the L77 law mirrored left-anchored for LTR); bar ▶ (paused).

### d20-s2-dns-r3-en-390.png — EN ?step=3, born-paused 3/5

- Stage: «Resolver» teal stack, dashed amber arrow to «Root server» olive stack with
  «.com ?» chip; purple «Referral to the . com server» (spacing as drawn); the dashed arrow
  continues to a small card clipped by the stage card's bottom edge (sliver as drawn).
- Caption: «The root refers, never answers» 3/5 — the EN paragraph FITS the card completely
  (ends «…referral to the .com server.»), unlike the AR cut.
- Segments: the TWO LEFTMOST pills filled (left-anchored ✓); bar ▶ born-paused, 3/5.

### d20-s2-dns-r3-played-en-390.png — EN step 3, played then PAUSED (~8.5 s in)

- Same stage paused; caption identical to the born frame.
- Segments (REV 5 correction, ×2 crop read): the TWO leftmost pills filled; the third
  pill's fill grown from its LEFT edge with only a small pale remainder at its right end
  (step 3 near-complete at pause — left-anchored for LTR), the rest pale.

### clips/d20-s2-take1-ar.webm — the AR scene-2 slice (38.68 s, 390×844, VP8, 1.4 MB)

- One continuous page session: the lesson article view holding born-paused (the player sits
  below the fold) → the first next-tap scrolls the player into view → steps played with the
  loop AUTO-ADVANCING through 2→5 (cache step «الذاكرة المؤقتة», TTL 3600s drawn, 5/5).
- The step-1 play press MISSED (the play button was not yet matched pre-hydration — the rig
  logged play:false there; disclosed): the take holds step 1 paused, then plays 2–4 and the
  loop finishes at 5/5. The master take will script the full 1→5 walk per the shot list.
- Verified by opening SIX sampled frames (ffmpeg ss): t=2 article hold; t=16/t=18 the 2/5
  «سلسلة الاستعلام» numbered rows; t=20 the 3/5 referral; t=28/t=29.5 the 5/5 cache stage
  («الجواب المرجعي» / «الذاكرة المؤقتة», «TTL 3600s» pill).
- Flagged, not scripted: the speed chip draws «1x» in the 2/5 frames and «1.25x»/«1.5x» in
  the 5/5 frames — the speed changed during the take; the rig pressed no speed control.

### Scene-2 disclosures

- The shot-list acceptance expected a «٣ ← ٢ ← ١» single-line readout in dns r3 — NOT FOUND
  on any drawn frame (8 stills + 6 clip samples + DOM text sweeps): the chain draws as three
  STACKED numbered rows (chips ١ ٢ ٣ — arabic-indic ✓, on the row's left) in step 2, and
  step 3 draws the referral prose. Flagging to the Director: either the law targets the
  desktop layout or a later frame state, or the readout is owed.
- 390-clip findings (born-RED class, both locales): (a) r2 — the third numbered row
  («٣ ما عنوانه؟» / «3 What is its address?») clipped by the stage card's bottom edge while
  the caption promises three cards; (b) r3 — the referral's second line / referral-target
  card clipped at the stage card's bottom edge; (c) AR captions cut mid-sentence at 390
  (steps 1 and 3; EN r2 also cut at «Worked»; EN r3 fits).
- Western digits in the AR r2 caption («1 و2 و3») and the AR step-3 caption («رقم 1») —
  pre-existing digit class, not this lane; the stage chips are arabic-indic ١ ٢ ٣.
- No consent banner on any frame or the clip (consent seeded pre-paint per ORDERS 09:17;
  guard 0 → 0 on every load).
