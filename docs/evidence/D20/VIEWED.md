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

> REV 6 (scene 3 added): the rb-see-think-act slice — 8 stills + clips/d20-s3-take1-ar.webm,
> all banner-free (consent seeded pre-paint; the guard logged 0 bars on every load). Same
> rig as rev 4 (390×844 DPR 2, chromium headless-shell 1200 via the executablePath
> workaround) on the dev server after a clean .next rebuild — the sandbox reset had
> corrupted the Turbopack cache and every route 404'd until it was wiped. The played
> stills are PAUSE-FROZEN; this time the pause was pressed on the PLAYER BAR's own button
> (the rig's last-match selector), so the bar reverts to ▶ while the header ring keeps
> ▯▯ as drawn — in the dns stills the pressed control was the ring itself (it drew ▷).
> The take's blank lead-in (the Turbopack load stall) was trimmed at the first painted
> frame and the clip re-encoded VP8 — disclosed per §10; the trimmed clip is one
> continuous page session, 50.68 s.

> REV 7 (ORDERS 15:58 rejection): rev 6's step1-en plate line was REJECTED — "fits
> tight" was wrong. Full-res re-read (×10 NEAREST zooms + per-row pixel scans): the
> plate is too short for its two lines and line 2 "the whole secret" is SLICED
> MID-GLYPH by a horizontal clip at the plate's bottom edge (glyph bottoms cut at
> y≈848/1688; the beige stage resumes below the cut). The rejection's left-edge read
> («he whole secret») did NOT reproduce at full resolution — the leading t is complete
> (crossbar whole; first dark pixel x77 against the plate edge x64; a cut face would
> read as a constant vertical edge, measured face is glyph-shaped) — quoted as
> measured, not as expected, and flagged back. The plate region is pixel-identical
> between step1-en and step1-played-en (the slice rides BOTH frames; the pair's only
> other stage difference is the think-box pulse phase, x346–x430 / y547–y634). All 8
> s3 stills re-opened against every rev-6 line: the other lines stand (the AR plate
> fits clean; the played pills measure 58/121 px ≈ 48% fill — right-anchored AR,
> left-anchored EN). No frame re-shot, no PNG touched (md5sum -c clean); the plate
> fix is w2c5's.

> REV 8 (scene 4 added): the py-variables slice — 8 stills + clips/d20-s4-take1-ar.webm,
> all banner-free (consent seeded pre-paint; the guard logged 0 bars on every load).
> Same rig and executablePath workaround as rev 6; the dev server was warm this round —
> the take paints from its first frame (no blank lead-in to trim), and one ~2 s
> «جارٍ تجهيز الدرس…» loader blip rides the overlay open inside the take (reproduced on
> two takes — the overlay lazy-loads the lesson content on every open; DISCLOSED below
> and flagged). Every string below is quoted from the pixels; DOM-verified fallbacks are
> named where the small render was ambiguous.

> REV 9 (scene 5 added): the py-variables QUIZ slice — 6 stills + clips/d20-s5-take1-ar.webm,
> all banner-free (consent seeded pre-paint; the guard logged html[data-terms]=0 and
> 0 [data-terms-bar] nodes on every load, stills and clip). English in this rev per
> orders. Every string below is quoted from the pixels; the rig's DOM logs name
> button states (disabled/enabled) where the render is small. The two standing scene-4
> findings (the s5 instruction line sliced by the code panel; the ~2 s loader blip) stay
> FLAGGED for the product owner — untouched here per orders (no code changed in this rev).

> REV 10 (ORDERS 18:58 — the walkthrough cut): clips/d20-walkthrough-ar.webm — ONE AR
> file assembled from the five ACCEPTED takes, no new shooting, no code change. ffmpeg
> concat s1→s5 + fps=30 (CFR 30 as ordered) + libvpx VP8 800k realtime deadline
> (default-deadline VP8 blew the sandbox time budget — disclosed), 390×844, no audio,
> 166.80 s = 5004 frames @ 30.00 fps, md5 63e2cf0aa1a2654579ba6e0a8039478a (MD5SUMS
> re-verified, all OK). Every cut point logged in "## The walkthrough cut" at the end
> of this file. Watch method: frame-walk at 10 s spacing (18 frames, 0.5→166.5) +
> ±1 s around all four joins + source-take boundary probes, on an intermediate h264
> mp4 of the SAME filter graph, then the SHIPPED webm itself re-walked at 8 timestamps
> (0.5/10.5/20.8/30.5/60.0/110.5/150.5/166.5) — identical content at every probe.
> Disclosed and flagged, NOT fixed (no re-shoot, no code): the consent banner rides the
> whole s1 segment (the accepted s1 take predates the banner-free seeding rule); short
> white lead-in flashes at the file start and after each join (each take opens blank);
> the two standing s5 findings stay flagged per orders.
>
> REV 11 (ORDERS 20:28 — the walkthrough v2 cut): df03e7c4 was PARTIAL — the consent
> bar rode the home page at t=3 s and the joins showed white lead-ins. Fixes, exactly as
> ordered: (1) s1 RE-SHOT — clips/d20-s1-take2-ar.webm (Playwright chromium-1200 via the
> executablePath workaround, 390×844 DPR 2, /ar home → Ctrl+K palette → typed شبكات →
> live results, ≈23.9 s at the rig's 25 fps, md5 8409aeac…), consent deepwire-terms-v1
> seeded via addInitScript BEFORE first paint — guard data-terms-bar=0 on home, palette
> open and typed (three probes); the old take1 file is kept on disk for the record.
> (2) WHITE TRIM AT EVERY JOIN — per-frame YAVG measured with ffmpeg signalstats on all
> five sources: NOT ONE frame exceeds 245 anywhere (limited-range video: pure white
> decodes to Y≈235, so the literal ">245" rule fires zero frames — disclosed); the
> flashes the order targets are (a) pure-white lead-ins (YAVG flat 234–236) at the head
> of s1new 0.00–0.92, s2 0.00–0.76, s5 0.00–0.88, and (b) flat unpainted loader canvases
> (YAVG 216.5–219, zero inter-frame motion) at the head of s3 0.00–4.32 and s4
> 0.00–3.64, each followed by a «جارٍ تجهيز الدرس…» loader fade that is itself not
> content. Trimmed to the first CONTENT frame: s1new 0.92, s2 0.76, s3 5.90, s4 4.96
> (first-frame YDIF jumps measured at s3 4.32/5.8 and s4 3.64/4.84; the deeper 5.90/4.96
> cut skips the loader fade, not just the flat canvas), s5 0.88. (3) RE-CUT AT CFR 30 —
> per-take trim + fps=30 to a lossless-ish x264 crf16 intermediate (frame-exact trims
> need re-encode; disclosed), then concat + fps=30 + libvpx VP8 800k realtime deadline,
> 390×844, no audio — clips/d20-walkthrough-ar.webm REPLACED: 14,232,495 bytes, md5
> 5ea0ae96… (MD5SUMS re-verified 41/41 OK), 156.87 s @ 30.00 fps (VP8 r_frame_rate
> 30/1), segment lengths 22.93/37.93/44.70/17.27/34.03. RELEASE-NOTES-AR.md untouched
> (accepted at 20:28). (4) THE WATCH, on the shipped webm: YAVG windows at head, all
> four joins and the tail show ZERO frames >245 and ZERO flat-235 runs; frames opened
> literally at 0.02, 3.0, 21.93/22.93/23.93 (join 1), 59.87/60.87/61.87 (join 2),
> 104.57/105.57/106.57 (join 3), 121.83/122.83/123.83 (join 4), 156.5 and 156.83 (end):
> t=0.02 header chrome painting (content, no banner); t=3.0 the AR home hero with NO
> consent bar — the ordered defect is gone (terminal typing «IP عنوان», stat pill 229,
> «ابدأ التعلمَ ↓»); every join lands content→content: search overlay whole → dns
> lesson first paint → dns 5/5 cache step → RBT-07 stage 1/5 «الحلقة التي يُنشِئ عليها
> كل شيء» directly → RBT-07 4/5 hertz table → PY-01 stage 1/5 «صندوق يحمل اسمًا»
> directly → PY-01 5/5 x=4/y=105 → the py-variables reading view → the course grid to
> the last frame. New cut table (v2):
>
> | # | v2 timeline | source (trim head) | content at the join |
> |---|-------------|--------------------|---------------------|
> | open | 0.000 | s1 take2 (−0.92 s white) | header paint → home hero |
> | join 1 | 22.93 | s1 → s2 (−0.76 s white) | search overlay whole → dns first paint |
> | join 2 | 60.87 | s2 → s3 (−5.90 s canvas+loader) | dns 5/5 cache → RBT-07 stage 1/5 |
> | join 3 | 105.57 | s3 → s4 (−4.96 s canvas+loader) | RBT-07 4/5 → PY-01 stage 1/5 |
> | join 4 | 122.83 | s4 → s5 (−0.88 s white) | PY-01 5/5 → py-variables reading view |
> | end | 156.87 | s5 close | course grid, content to the last frame |
>
> STRAY GLYPH REPORT (ordered at 20:28: "report what it is. Do not edit content without
> a cause."): the glyph rides the s5 segment's OPENING frames, not the committed t≈110
> (at 110 the v1 file showed the s4 loader canvas); in the v1 cut it sat at ≈133.5, in
> v2 at ≈123.9. WHAT IT IS: a bold double-ring «∞» drawn ON TOP of the article text
> immediately after «ليست» in «علامة الإسناد = في بايثون ليست مساواة رياضية بل أمر
> تنفيذ…», overlapping the start of «مساواة». CAUSE FOUND: it is the empty card-slot
> skeleton placeholder — src/app/globals.css ≈914 `.dw-card-slot::after { content: "∞";
> position: absolute; inset: 0; place-items: center; opacity: 0.3 }` (the 42 px variant
> `.concept-backdrop::after` sits at ≈762) — while the lesson card slot is still empty,
> its centered ∞ placeholder lands on the overview paragraph. The DOM string is CLEAN —
> codepoints probed live at this HEAD: …U+0633 U+062A U+0020 U+0645… (ت, space, م — no
> isolate, no mark), font "DW Plex Arabic"; it is a render/overlay artifact of the
> skeleton, not a content defect. NOT fixed here (no code changed in this lane; the
> card-slot skeleton belongs to the platform owner) — flagged with the two standing s5
> findings. Same class of ghost, faint and brief: the skeleton ∞ shows for ≈1 s at the
> first paint of the s2 segment (join 1) and inside the s3/s4 loader fades that were
> trimmed out of v2.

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
- "Modules": selected row "Networking / 15 concepts · 3 phases" (a module grid row), chevron › RIGHT.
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

## Scene 3 (S3: rb-see-think-act) — 390×844 DPR 2, both locales, plus the AR take clip

### d20-s3-sta-step1-ar-390.png — AR sta, born-paused 1/5

- Concept header (RTL): «الروبوتات» olive chip at the right, title «حلقة الإحساس و…»
  (drawn with the trailing ellipsis), ✳ spark, ▯▯ pause control in the dark-red ring,
  × close at the far left.
- Tabs row: «جولة مُوجّهة» (active, pink wash) / «حلقة متحركة», a globe pill (empty),
  ⤢ expand — the same drawn pair the corrected dns line carries.
- Stage card: «اِرَ — فكِّر — تحرَّك» + «DWG RBT-07 · SEE THINK ACT» (mono, Latin as
  drawn); the vertical cycle: cyan eye ring «انظر» top, violet think box «فكِّر» middle,
  green motor ring «تحرَّك» bottom; forward arrows see→think→act; the dashed return bow
  curves LEFT from act up to the eye (arrowhead at the eye); white feedback plate
  bottom-left: «التغذية الراجعة» / «السرُّ كله» on two lines (the split-on-" — " fix).
- Caption card: «الحلقة التي يُبنى عليها كل شيء» 1/5; the paragraph FITS the card
  completely (ends «…من العالم إلى العين يغلقها.») — no cut in AR step1.
- Player bar (RTL, left→right): «1x ⌢», «1/5», ⟲, ⏮, the big dark-red ▶ (born-paused),
  ⏭. Five segment pills ALL PALE. Page chrome below (graduation-cap button, BETA chip)
  as in the dns frames.

### d20-s3-sta-step1-played-ar-390.png — AR step 1, played ~6 s then PAUSED

- Same cycle pause-frozen mid-beat; caption identical.
- Segments: the rightmost pill roughly half filled growing from its RIGHT edge (step 1
  mid-fill at pause — the L77 right-anchor law mirrored for RTL), the rest pale.
- Bar ▶ (paused via the player bar's own button); the header ring keeps ▯▯ as drawn
  (see the REV 6 note).

### d20-s3-sta-r3-ar-390.png — AR sta ?step=3, born-paused 3/5

- Stage: the converge floor — the dashed DESIRED path and the solid ACTUAL path run
  bottom-left → upper-right, the actual bowing below the desired at the start; the
  vacuum glyph sits at the path's start (born stepT=0); the red ERROR BAR HUD top-right
  nearly full with a small pale remainder at the track's RIGHT end (the HUD rect is
  left-anchored in the stage svg — not RTL-mirrored; drawn as such in both locales).
- Caption: «الحلقة تُغلق» 3/5; the paragraph FITS (ends «…يبدأ عريضًا بعد تجاوز
  الصندوق.»).
- Segments: the TWO RIGHTMOST pills filled (steps 1–2 completed — right-anchored ✓);
  bar ▶ born-paused, 3/5.

### d20-s3-sta-r3-played-ar-390.png — AR step 3, played ~8.5 s then PAUSED (the re-plan + drive hold)

- The vacuum has DRIVEN ~60% along the path and the solid actual now nearly HUGS the
  dashed desired (the re-plan ride on pixels); the red error bar has shrunk to a small
  dark pill at the track's left end (~15% as drawn).
- Caption identical to the born frame.
- Segments: the TWO rightmost pills filled; the middle (current) pill mostly filled
  from its RIGHT edge with a pale remainder at its left end — the same pattern the
  corrected dns r3-played-ar line carries; bar ▶ (paused via the bar button).

### d20-s3-sta-step1-en-390.png — EN sta, born-paused 1/5 (mirror)

- Header LTR: «Robotics» olive chip left, «The Sense-Thin…» (drawn ellipsis), ✳, ▯▯
  ring, × far right. Tabs «Guided» (active, pink) / «Loop», empty globe pill, ⤢.
- Stage: «See — Think — Act» over two drawn lines + «DWG RBT-07 · SEE THINK ACT»; the
  cycle: eye «see» cyan, think box «think» violet, motor «act» green; the dashed return
  bow to the eye; feedback plate bottom-left: "feedback" / "the whole secret" — the
  plate is too short for its two lines: line 1 fits, line 2 is SLICED MID-GLYPH by a
  horizontal clip at the plate's bottom edge (glyph bottoms cut — a 390 CLIP finding,
  the plate fix is w2c5's); the visible line 2 spans x77–x276 against the plate's
  x64–x288 (the leading and trailing t COMPLETE at ×10 — see the REV 7 note).
- Caption: «The loop everything is built on» 1/5; the paragraph is CUT mid-sentence at
  «…purest form: a» (as drawn).
- Bar (LTR): ⏮, ▶ big born-paused, ⏭, ⟲, then «1/5» and «⌢ 1x» at the right; all five
  segment pills PALE.

### d20-s3-sta-step1-played-en-390.png — EN step 1, played ~6 s then PAUSED

- Same stage pause-frozen; caption identical; the feedback-plate slice identical too
  (the plate region is pixel-identical between the two EN step1 frames — the clip
  rides both).
- Segments: the leftmost pill partially filled from its LEFT edge (step 1 mid-fill at
  pause — left-anchored for LTR), the rest pale; bar ▶ (paused via the bar button);
  the header ring keeps ▯▯ as drawn.

### d20-s3-sta-r3-en-390.png — EN sta ?step=3, born-paused 3/5

- Stage: the same converge floor; the error bar nearly full, pale remainder at the
  track's right end (the left-anchored HUD as drawn).
- Caption: «Closing the loop» 3/5 — the EN paragraph is CUT mid-sentence at «…until the
  actual path hugs the» (as drawn; unlike the dns EN r3 which fit — this concept's EN
  caption runs longer).
- Segments: the TWO LEFTMOST pills filled (left-anchored ✓); bar ▶ born-paused, 3/5.

### d20-s3-sta-r3-played-en-390.png — EN step 3, played ~8.5 s then PAUSED

- The robot driven ~60% along the path, actual hugging the desired; the error bar
  shrunk to a small dark pill at the track's left end.
- Caption identical to the born EN frame (cut at «hugs the»).
- Segments: the TWO leftmost pills filled; the third pill's fill grown from its LEFT
  edge with a pale remainder at its right end (near-complete at pause); bar ▶ (paused
  via the bar button).

### clips/d20-s3-take1-ar.webm — the AR scene-3 slice (50.68 s, 390×844, VP8, 2.2 MB)

- One continuous page session: the lesson article hold (headline «حلقة الإحساس
  والتفكير والعمل», chip «الروبوتات · 6 دقائق») → the rig's play press opens the
  guided player born-paused → the loop PLAYS and AUTO-ADVANCES 1→4: t≈6 the overlay
  born frame; t≈12 the 1/5 beat (labels انظر/فكِّر/تحرَّك + the feedback plate drawn,
  the rightmost pill filling from its right); t≈20/t≈26 the 2/5 «المكنسة العمياء»
  blind ride (the vacuum on the dashed lane, the red obstacle box, «!»); t≈34 the 3/5
  «الحلقة تُغلق» converge (dashed desired vs solid actual, the red strip small); t≈44
  the 4/5 «ساعة الحلقة» clock rows (5 Hz / 50 Hz / 8 kHz chips + tick bands; the three
  row labels low-res in the clip sample — they match the source CLOCK_ROWS labels,
  stated as source-corroborated). The take CLOSES holding 4/5 — the steps run ~11–12 s
  each (longer than dns), so 5/5 is not reached inside the 50.68 s window.
- The raw recording carried ~62 s of blank white lead-in (the Turbopack load stall) —
  trimmed at the first painted frame and re-encoded VP8 (realtime deadline); the
  trimmed clip is the continuous session only. Disclosed.
- Verified by opening SEVEN sampled frames (ffmpeg ss: t=2/6/12/20/26/34/44 of the
  trimmed clip) — the states quoted above.
- NO DRAG on camera — there is nothing to drag: the DOM sweep found 0 draggable
  elements and 0 drag strings (no «اسحب», no "Drag the") in the whole page HTML, the
  STA components carry no pointer handlers (the only robotics pointer handler is
  rb-ik's — a different concept, another lane), and the article sections draw no
  interactive stage. The shot list's "drag target to a new corner / the drag obeys the
  finger" acceptance has NO product surface on /ar/robotics/rb-see-think-act. Flagged
  to the Director as a product finding (the same born-RED class as the dns
  «٣ ← ٢ ← ١» readout): either the drag belongs to another route (the rb-ik lab drags
  the 3R arm's target) or the interaction is owed.

### Scene-3 disclosures

- The shot-list S3 acceptance mapped to what exists: "See/Think/Act captions in AR" ✓
  (the cycle labels + the AR captions «الحلقة التي يُبنى عليها كل شيء» / «المكنسة
  العمياء» / «الحلقة تُغلق» / «ساعة الحلقة»); "the robot visibly re-targets and drives"
  ✓ as the converge ride (the actual re-bends toward the desired and the vacuum drives
  it, the error bar shrinking); "the drag obeys the finger" NOT FOUND (flagged above).
- The stage svg is NOT RTL-mirrored (the cycle labels sit right of their rings in AR
  too; the error bar fills left-anchored in both locales) — drawn as such, disclosed.
- The played stills' pause input: the player bar's own button (the rig's last-match
  selector) — the header ring keeps ▯▯; in the dns stills the ring itself was the
  pressed control and drew ▷. Bar/ring states quoted as drawn.
- EN captions cut mid-sentence at 390: step 1 («purest form: a») and r3 («hugs the»);
  the AR captions FIT both steps (unlike dns, where the AR side was the cut one).
- The take closes at 4/5 (steps ~11–12 s); the master take will budget the full 1→5
  walk per the shot list.
- EN step1 feedback plate (REV 7): line 2 "the whole secret" is sliced at the plate's
  bottom edge in BOTH step1-en frames (born + played; w2c5 owns the plate fix — no
  re-shoot per ORDERS 15:58). The rejection's left-edge read («he whole secret») was
  re-tested at ×10 NEAREST + per-row scans: the leading t is complete — the cut is the
  horizontal bottom clip (y≈848/1688). Measured, not argued.
- No consent banner on any frame or the clip (consent seeded pre-paint; guard 0 → 0
  on every load).

## Scene 4 (S4: py-variables) — 390×844 DPR 2, both locales, plus the AR take clip

### d20-s4-pyv-step1-ar-390.png — AR py-variables, deep-linked ?step=1, born-paused 1/5

- Concept header (RTL): «بايثون» olive-green chip at the right, title «المتغيرات», ✳
  spark, ▯▯ pause control in the dark-red ring, × close at the far left.
- Tabs row: «جولة مُوجَّهة» (active, pink wash; the damma and shadda as drawn at ×3) /
  «حلقة متحركة», a globe pill (empty), ⤢ — the same drawn pair the s2/s3 lines carry.
- Stage: instruction «المتغير: صندوق يحمل اسمًا، وفيه قيمة»; the code chip «x = 5» (x
  purple, the 5 amber) wrapped in the green running-line bar — the bar ON the running
  statement (the S4 acceptance); the «المتغيرات» box at the right with one row «x | 5»
  (the cell 5 green = freshly set); the big white value card below the «x» tag drawn
  holding «3»; «DWG PY-01 · VARIABLES» plate; corner brackets.
- Caption: «صندوق يحمل اسمًا» 1/5; paragraph CUT mid-sentence at «…2 ثم 3 ثم 4 ثم 5
  ويستقر» (nothing drawn below — the card ends there; WESTERN digits 2/3/4/5 in the AR
  caption — pre-existing digit class, disclosed).
- Player bar (RTL, left→right): «1x ⌢» speed chip, «1/5» (western digits as drawn), ⟲,
  ⏮, the big dark-red ▶ (born-paused), ⏭. Five segment pills ALL PALE.

### d20-s4-pyv-step1-played-ar-390.png — AR step 1, played ~6 s then PAUSED

- Same stage pause-frozen; the big value card now holds «5» (the mount count-up settled
  on the taught value); caption identical (still cut at «ويستقر»).
- Segments (pixel-measured): the rightmost pill filled from its RIGHT edge — the fill
  runs 67 of the pill's 121 px ≈ 55% (step 1 mid-fill at pause; the L77 right-anchor
  law mirrored for RTL), the rest pale.
- Bar ▶ (paused via the player bar's own button); the header ring keeps ▯▯ as drawn.

### d20-s4-pyv-s5-ar-390.png — AR ?step=5, born-paused 5/5 (the live sandbox)

- Stage: instruction over two drawn lines «انقرا الأزرار لتغيير القيمتين وشاهدوا» /
  «المجموع يتحدث فورًا» — the SECOND line's bottom is SLICED by the code panel's top
  edge (glyph bottoms cut mid-glyph; BOTH locales — a 390 CLIP finding, the s3 EN plate
  slice class; flagged to the Director).
- Code block: «x = 3» / «y = 100» / «print(x + y)» with the green running-line bar ON
  the print line; the «المتغيرات» table rows «x | 3» and «y | 100»; the live readout
  «x+y 103» centered between the stepper pairs (x+y purple, 103 green); the stepper
  circles with green rings: from the right «−» then «+» (the x pair), from the left
  «+5» then «−5» (the y pair); «DWG PY-01 · VARIABLES» plate.
- Caption: «جرِّبوا بأنفسكم» 5/5; paragraph CUT mid-sentence at «…3 مع 100 تعطي 103
  فورًا في اللوحة، وكل ضغطة زر» (western digits as drawn — pre-existing class).
- Segments: the FOUR rightmost pills filled, the leftmost pale (steps 1–4 completed —
  right-anchored ✓); bar ▶ born-paused, «5/5» (western digits as drawn).

### d20-s4-pyv-s5-tapped-ar-390.png — AR s5 after one tap on each x/y stepper

- The rig tapped «+» (the x pair) once and «+5» (the y pair) once: the code block now
  «x = 4» / «y = 105»; the table rows «x | 4» and «y | 105»; the readout «x+y 109» —
  4 + 105 = 109: the readout MATCHES the table (the S4 acceptance on pixels).
- Everything else identical to the born frame (caption, segments, bar ▶ born-paused).

### d20-s4-pyv-step1-en-390.png — EN py-variables, born-paused 1/5 (mirror)

- Header LTR: «Python» olive-green chip left, «Variables», ✳, ▯▯ ring, × far right.
  Tabs «Guided» (active, pink) / «Loop», empty globe pill, ⤢.
- Stage: instruction "A variable: a box with a name, holding a / value" (two drawn
  lines, intact); the code chip «x = 5» in the green running-line bar; the «variables»
  box with the row «x | 5» (5 green); the big white value card holding «2» (see the
  disclosures — the born numeral is a mount-phase cycler: AR caught «3», EN caught
  «2»); «DWG PY-01 · VARIABLES» plate.
- Caption: «A box with a name» 1/5; the paragraph FITS the card completely (ends
  «…you call whenever you want to reach the value.» — no cut in EN step1, unlike the
  AR cut).
- Bar (LTR): ⏮, ▶ big born-paused, ⏭, ⟲, then «1/5» and «⌢ 1x» at the right; all five
  segment pills PALE.

### d20-s4-pyv-step1-played-en-390.png — EN step 1, played ~6 s then PAUSED

- Same stage pause-frozen; the big value card now holds «5»; caption identical (fits).
- Segments (pixel-measured): the leftmost pill filled from its LEFT edge — the fill
  runs 67 of 121 px ≈ 55% (left-anchored for LTR), the rest pale; bar ▶ (paused via
  the bar button); the header ring keeps ▯▯ as drawn.

### d20-s4-pyv-s5-en-390.png — EN ?step=5, born-paused 5/5 (the live sandbox, mirror)

- Stage: instruction "Click the steppers to change both values / and watch the sum
  update instantly" — the SECOND line's bottom SLICED by the code panel's top edge
  (the AR finding mirrored; both locales).
- Code block «x = 3» / «y = 100» / «print(x + y)» with the bar ON the print line;
  «variables» table «x | 3», «y | 100»; readout «x+y 103»; the stepper circles
  MIRRORED vs AR: from the left «−» then «+» (the x pair), from the right «−5» then
  «+5» (the y pair); «DWG PY-01 · VARIABLES» plate.
- Caption: «Try it yourself» 5/5; paragraph CUT mid-sentence at «…a live panel that
  computes x + y» (as drawn).
- Segments: the FOUR leftmost pills filled, the rightmost pale (left-anchored ✓); bar
  ▶ born-paused, 5/5.

### d20-s4-pyv-s5-tapped-en-390.png — EN s5 after one tap on each x/y stepper

- The rig tapped «+» (the x pair, left in EN) once and «+5» (the y pair, right) once:
  the code block now «x = 4» / «y = 105»; the table «x | 4», «y | 105»; the readout
  «x+y 109» — matches the table.
- Everything else identical to the born EN frame.

### clips/d20-s4-take1-ar.webm — the AR scene-4 slice (22.24 s, 390×844, VP8, ~1.0 MB)

- One continuous page session: the lesson article hold (headline «المتغيرات», chip
  «بايثون · 5 دقائق») → the rig's play press opens the guided player → «الخطوة
  التالية» tapped 4× (1/5 → 5/5) → one tap on «+» (x 3→4, readout «x+y 104») → one
  tap on «+5» (y 100→105, readout «x+y 109») → ~5 s hold on the result.
- Verified by opening EIGHT sampled frames (ffmpeg ss): t=0 the article; t≈3–7 the
  «جارٍ تجهيز الدرس…» loader blip riding the overlay open (DISCLOSED below);
  t≈11 the 3/5 «إعادة الإسناد تستبدل» mid-walk (the «x = 7» stage); t≈14 the 5/5
  sandbox with «x = 4» / «y = 100» and readout «x+y 104» (the caption's literal read
  is the still's «جرِّبوا بأنفسكم» — the clip sample is low-res); t≈19.5 «y = 105» /
  «x+y 109» (the +5 tap landed on camera); the take CLOSES holding 5/5 with the
  tapped values.
- The take's big bar button draws ⏸ from the overlay open onward (the article play
  press leaves the playing state; step 5 is terminal and HOLDS — no auto-advance
  across the hold; the 1/5→5/5 walk was the rig's own «الخطوة التالية» taps). Quoted
  as drawn.
- No blank lead-in this round (the dev server was warm; the take paints from its
  first frame) — no trim; straight VP8 re-encode (realtime deadline), one continuous
  session.

### Scene-4 disclosures

- The shot-list S4 acceptance, mapped to the pixels: "running code line with the bar
  on the running statement" ✓ (the green bar ON «x = 5» at step 1 and ON
  «print(x + y)» at s5, both locales); "live vars table rows x, y update on tap" ✓
  (both tapped stills); "x+y readout matches the table" ✓ (103 = 3+100 born, 109 =
  4+105 tapped, both locales); "tap x/y steppers" ✓ (the steppers exist and work at
  390 — SVG groups labelled «−» «+» «−5» «+5», the rig dispatched clicks by those
  labels); "hold on the result" ✓ (the take's closing hold).
- 390-clip findings (born-RED class): (a) the s5 instruction's second line
  («المجموع يتحدث فورًا» / "and watch the sum update instantly") is SLICED by the
  code panel's top edge in BOTH locales; (b) captions cut mid-sentence at 390: AR
  step 1 at «…ويستقر», AR s5 at «…وكل ضغطة زر», EN s5 at «…computes x + y» — while
  the EN step-1 caption FITS (the mirror image of the s3 pattern, where the EN side
  was the cut one at step 1).
- The big value card's numeral at born is NOT step-clock-frozen: the DOM holds all
  four numerals (2/3/4/5 stacked at the same y — a mount-phase cycler); the born
  stills caught «3» (AR) and «2» (EN) at the same rig wait, and both played stills
  settled on «5». The step-driven chrome (code line, table, segments, bar) IS
  born-paused deterministic (identical across locales). Flagged: the born-paused law
  has a mount-cycler caveat on this element (content lane).
- The take's loader blip: a «جارٍ تجهيز الدرس…» spinner rides the overlay open for
  ~2 s (reproduced on two takes — the overlay lazy-loads the lesson content on every
  open, even with the route warm). Disclosed in the frame list; flagged as a product
  finding (the shot list expects the stage to be the shot).
- Western digits in the AR captions (2/3/4/5; 3/100/103) and the AR bar counters
  (1/5, 5/5) — pre-existing digit class, not this lane.
- No consent banner on any frame or the clip (consent seeded pre-paint; guard 0 → 0
  on every load).

## Scene 5 (S5: the py-variables quiz) — 390×844 DPR 2, both locales, plus the AR take clip

The rig opened /{locale}/python/py-variables (the overlay bootstraps open over the
article), tapped the narration panel's next-step button 4× (1/5 → 5/5), scrolled to the
quiz, then: tapped a WRONG option on q1 by label → the card's «تحقَّق من الإجابة» /
"Check answer" button → inline feedback; then tapped the CORRECT option on q2 by label →
check → accepted. The quiz options draw SHUFFLED at first attempt (deterministic per
attempt); the orders below are the drawn ones. The two mcq questions carry their
per-card check button; the panel's submit-all button stayed disabled throughout (2 of 4
answered — matching q3 and ordering q4 untouched by the shot list).

## d20-s5-quiz-q1-ar-390.png — AR q1 born (player advanced to 5/5, quiz scrolled to)

- Overlay header: ✕, the «00» pager pill, «المتغيرات» with the spark icon, chip
  «بايثون». Above the quiz the deep-dive tail rides in: numbered chips 2 and 3
  (Western digits), row 2 naming «import this», «data2» و«temp_x»; row 3 naming
  «Reference Counting» و«C»; row 1's tail line is cut by the fixed header.
- «اختبر فهمك» heading with the award icon. The q1 card: counter «1/4» (left), prompt
  «ماذا يفعل السطر x = 7 بعد أن كان x = 5؟» whole. Options in the DRAWN order:
  «يجمع 7 إلى 5» / «يسبب خطأ» / «يستبدل القيمة 5 بالقيمة 7» / «ينشئ متغيرًا جديدًا»
  (4th cut by the fixed bottom sheet — only its top edge shows).
- The floating dock rides OVER the third option: the mortarboard FAB covers its left
  rim and the «بيتا» + feedback pills cover its right — the option's radio circle is
  hidden and the text partially covered (dock-clearance class; disclosed below).
- The card's check button («اختر إجابة للمتابعة», disabled per the rig log) sits
  beneath the fixed player chrome — not in frame at this scroll position.
- Player chrome: five segment pills with FOUR filled anchored RIGHT and the LEFTMOST
  pale (the s4-disclosed born-paused pattern mirrored RTL); bar ▶ born-paused, «5/5»,
  «1x».

## d20-s5-quiz-q1-en-390.png — EN q1 born (mirror)

- Header chip «Python», title «Variables»; deep-dive rows 2/3 whole and crisp: row 2
  "Typing import this reveals the Zen of Python, which recommends obvious names:
  \"explicit is better than implicit\" — and shuns vague ones like data2 and temp_x.";
  row 3 "Old values fading away isn't a flaw: Python's reference counting
  automatically frees objects with no names left on them — which is why you never
  free memory manually as in C."
- "Test your understanding" heading. The q1 card: prompt "What does the line x = 7 do
  after x = 5?" whole (wraps to two lines), counter «1/4» (right). Options in the
  DRAWN order: "Adds 7 to 5" / "Raises an error" / "Replaces 5 with 7" / "Creates a
  new variable" (4th cut to a sliver by the bottom sheet).
- The dock rides OVER the third option: the feedback + BETA pills cover its left (the
  text reads «places 5 with 7» — "Re" is under the pills) and the FAB covers its
  right rim. The disabled button "Pick an answer to continue" (rig log) sits beneath
  the player chrome — not in frame.
- Segments: FOUR leftmost pills filled, rightmost pale (left-anchored ✓); bar ▶
  born-paused, 5/5, 1x.

## d20-s5-quiz-wrong-ar-390.png — AR q1 after tapping «يجمع 7 إلى 5» then «تحقَّق من الإجابة»

- The q1 prompt and counter ride beneath the fixed header (not in frame). The selected
  wrong option «يجمع 7 إلى 5» draws in the danger tint with the red rim; the correct
  option «يستبدل القيمة 5 بالقيمة 7» is revealed with the green rim, green tint and a
  check circle; «يسبب خطأ» and «ينشئ متغيرًا جديدًا» stay plain. All four radios
  disabled (checked state, rig log).
- Wrong banner whole: «✕ ليست الإجابة الصحيحة — حاول مرة أخرى». Why box whole:
  «لماذا هذا الخيار خطأ» + «الإسناد عملية استبدال لا حساب: لا يُجمع شيء، فالقيمة
  القديمة 5 تُنسى ويشير الاسم x إلى 7.» Explanation box whole: «التوضيح» + «الإسناد
  يستبدل لا يعدِّل: القيمة القديمة 5 تُنسى، والاسم x يشير الآن إلى 7.» — the accent
  side-bars fall on the RIGHT (RTL mirror of the EN border-s).
- The q2 card rides in below: its prompt line «فِي بايثون، ماذا يحدث عند كتابة
  b = a؟» (the kasra under ف is drawn — ×2 zoom-verified) and first option «تُنسخ
  القيمة إلى صندوق جديد», cut by the bottom sheet; the q2 counter «2/4» rides at the
  card's top edge with its glyph tops clipped by the card boundary; the dock (FAB +
  «بيتا» + feedback pills) rides over the band between the q2 prompt and its first
  option.

## d20-s5-quiz-wrong-en-390.png — EN q1 wrong (mirror)

- "Adds 7 to 5" selected in the danger tint; "Replaces 5 with 7" revealed green-rimmed
  with the check circle; "Raises an error" / "Creates a new variable" plain; q1 prompt
  beneath the fixed header.
- Wrong banner whole: "✕ Not quite — try again". Why box whole: "Why this answer is
  wrong" + "Assignment is replacement, not arithmetic — nothing gets added; the old 5
  is simply forgotten and x now points to 7." Explanation box whole: "Explanation" +
  "Assignment replaces rather than modifies: the old 5 is forgotten and x now points
  to 7."
- The q2 card top is veiled by the dock: between the pills its prompt reads
  "…n, what happens when you" (the head under the feedback/BETA pills, the tail under
  the FAB), then cut by the bottom sheet.

## d20-s5-quiz-correct-ar-390.png — AR q2 after tapping «يرتبط الاسمان بالكائن نفسه في الذاكرة» then check

- The q2 prompt rides beneath the fixed header. Options: «تُنسخ القيمة إلى صندوق
  جديد» / «تتغير قيمة a» / the selected-correct «يرتبط الاسمان بالكائن نفسه في
  الذاكرة» green tint + rim + check circle / «يُحذف الاسم a».
- Green banner whole: «✓ إجابة صحيحة!». Explanation box whole: «التوضيح» +
  «متغيرات بايثون ملصقات لا صناديق: b = a يلصق اسمًا ثانٍ على الكائن نفسه — وهذا
  يفسر مشاركة التعديلات لاحقًا مع القوائم.»
- Below: the q3 card «طابقوا كل مثال بوصفه الصحيح:» with counter «3/4» and its first
  matching row «x = 5», cut by the bottom sheet; the dock rides over the q3 card.

## d20-s5-quiz-correct-en-390.png — EN q2 correct (mirror)

- "The value is copied into a new box" / "The value of a changes" / the
  selected-correct "Both names bind to the same object in memory" (green, wraps to
  two lines) with the check circle / "The name a is deleted".
- Green banner whole: "✓ Correct!". Explanation box whole: "Explanation" + "Python
  variables are tags, not boxes: b = a sticks a second name onto the same object —
  which explains shared mutations with lists later."
- The q2 prompt ghosts FAINTLY behind the translucent header — a «What do…» sliver of
  its first line under the header's bottom edge; the rest is veiled.
- Below: the q3 card "Match each example to its correct …n:" (the tail under the BETA
  pill) with counter «3/4», first row "x = 5" cut by the sheet; the dock over it.

## clips/d20-s5-take1-ar.webm — the AR scene-5 slice (34.92 s, 390×844, VP8, ~1.5 MB)

- One continuous session, paints from its first frame (the warm server): t≈1 the
  lesson article (headline «المتغيرات», chip «بايثون · 5 دقائق») → the overlay opens
  over it and the ~2 s «جارٍ تجهيز الدرس…» loader blip rides the open (sampled t≈5.2:
  the spinner + «جارٍ تجهيز الدرس…» under the title — the STANDING disclosed finding,
  reproduced on the shipped take) → the rig's 4 next-step taps (sampled t≈8 at 2/5
  «الإسناد بعملية =» with the stage's «x = 5 · name = \"DeepWire\"» line, t≈9 at 3/5
  «إعادة الإسناد تستبدل», 5/5 from t≈13) → scroll to «اختبر فهمك» → tap «يجمع 7 إلى
  5» + «تحقَّق من الإجابة» → the 4 s HOLD on the inline why (sampled t≈15: the full
  feedback frame — banner, why box, explanation, the correct option revealed green) →
  tap «يرتبط الاسمان بالكائن نفسه في الذاكرة» + check → green «إجابة صحيحة!» (t≈19) →
  the wheel scrolls home to the courses grid (scrollTop 1600) and the take CLOSES
  holding the grid (sampled t≈31.5: course cards «نظام أسماء النطاقات DNS» و
  «المنافذ» with their loop mini-stages and «مباشر» chips).
- Verified by opening sampled frames (ffmpeg ss at t≈1/3.2/5.2/8/12.5/15/19/26/31.5);
  quoted as drawn. No trim; straight VP8 re-encode (realtime deadline).
- DISCARDED takes (unledgered, disclosed): take 1's closing hold caught the app's own
  error screen — «حدث خطأ غير متوقع» / "Something broke on our side. Your progress is
  safe on your device." + the «إعادة المحاولة · Retry» pill + a «5 Issues» dev badge —
  which appeared AFTER the home grid painted; the dev server was then found DEAD
  (silently OOM-killed mid-hold; a clean /ar probe afterwards held 12 s+ with zero
  console errors), so the crash rides the server death, not the page — disclosed, not
  a product claim. Takes 2–3's closing holds rode the home hero (the grid scroll
  no-op'd / under-scrolled); take 4 wheel-scrolled to the grid.

### Scene-5 disclosures

- Shot-list S5 acceptance mapped to the pixels: "deliberately tap a wrong answer" ✓
  (the rig taps by label; the danger tint proves the selection); "wrong answer shows
  an inline explanation (why it is wrong)" ✓ (the why box whole, both locales);
  "tap the correct one" ✓ (q2's correct option accepted); "correct answer accepted" ✓
  (green banner + check circle, both locales); "final frame returns to the courses" ✓
  (the take's closing hold on the grid cards).
- DOCK OVER CONTENT (flagged for the owner — the dock-clearance class already flagged
  on the robotics quiz page, w7c's lane per ORDERS line 152; now evidenced on
  py-variables' quiz too): the mortarboard FAB + the «بيتا»/feedback pills ride OVER
  q1's third option in BOTH born stills (EN reads «places 5 with 7», "Re" hidden) and
  over the q2/q3 card tops in the feedback stills. Not fixed here — not my lane.
- FIXED-CHROME vs CONTENT at the frozen scroll positions (frozen-scroll facts, not
  scroll-state pins): the fixed header covers the q1/q2 prompt rows in all four
  feedback stills (EN's q2 prompt ghosts through the translucent header as a faint
  «What do…» sliver); the fixed player chrome covers each card's check button in the
  born stills (states logged by the rig instead). The states stay unambiguous — the
  options and feedback identify the question.
- The two STANDING scene-4 findings remain flagged for the product owner, untouched
  per orders: (a) the s5 instruction's second line is sliced by the code panel's top
  edge in both locales; (b) the ~2 s «جارٍ تجهيز الدرس…» loader blip rides the
  overlay open — reproduced on THIS take (sampled t≈5.2).
- Western digits in the AR surface (deep-dive chips 2/3, counters «1/4» «2/4» «3/4»
  «5/5», «1x») — the pre-existing digit class, not this lane.
- No consent banner on any frame or the clip (consent seeded pre-paint; guard 0 on
  every load).

## The walkthrough cut (ORDERS 18:58) — one AR file from the five accepted takes

File: `clips/d20-walkthrough-ar.webm` — 14,537,066 bytes, VP8, 390×844, CFR 30.00
(5004 frames, 166.80 s), no audio. Built ONLY from the five accepted take clips
(sha-checked in MD5SUMS): s1 home+search → s2 dns → s3 rb-see-think-act →
s4 py-variables → s5 the py-variables quiz. No new capture, no code change; the
order's only encode requirement (CFR -r 30) is met exactly. Codec note: the shot
list's rig line said "VP9 WebM"; the accepted takes are VP8 (ffprobe) and the cut is
VP8 @ 800 kbps, realtime deadline — the default deadline missed the order's time
budget in this sandbox. Name/layout note: the shot list pre-dated the accepted
evidence layout (it suggested docs/evidence/D/D20/walkthrough-390-ar.webm); the file
lives beside the takes in docs/evidence/D20/clips/, the layout the Director accepted
five scenes through.

### Cut points (the order's "log every cut point")

| # | Walkthrough timeline | Source take (duration) | Content at the join |
|---|----------------------|------------------------|---------------------|
| open | 0.000 | d20-s1-take1-ar.webm (20.32 s) | blank lead-in ≈0.0–0.9 s, then the home hero mid-fade |
| join 1 | ≈20.32 | s1 → d20-s2-take1-ar.webm (38.68 s) | s1 ends whole on the search overlay (20.0 probed painted) |
| join 2 | ≈59.00 | s2 → d20-s3-take1-ar.webm (50.68 s) | s2 ends whole on the paused 5/5 cache step (58.0 probed) |
| join 3 | ≈109.68 | s3 → d20-s4-take1-ar.webm (22.24 s) | s3 ends whole on the 4/5 hertz table (108.7 probed) |
| join 4 | ≈131.92 | s4 → d20-s5-take1-ar.webm (34.92 s) | s4 ends whole on the paused x+y=109 step (130.9 probed) |
| end | 166.84 (container 166.80) | s5 close | home hero then the course grid — the accepted take's own closing |

Joins sit at the cumulative source durations 20.32 / 59.00 / 109.68 / 131.92 s; the
30-fps grid puts the first changed frame within 1/30 s of each. No cross-fade, no
trim, no re-encode of picture content beyond the single CFR conform.

### The watch (end to end, literal)

- Tooling pass (intermediate h264 mp4, same filter graph): 18 frames at 10 s spacing
  (0.5, 10.5 … 160.5, 166.5) + 8 frames ±1 s around the four joins + source probes
  s1@1.0/2.0/3.0/5.0/20.0 and s2@0.1/19.9/20.2. Every frame opened at full size.
- Shipped-file pass: the committed webm re-walked at 0.5/10.5/20.8/30.5/60.0/110.5/
  150.5/166.5 — identical content at every probe (same graph, same sources).
- What the timeline shows: s1 home hero («تقنية تُرى، لا تُقرأُ فحسب», «ابدأ التعلمَ ↓»,
  terminal typing «نظام أسم النطاقات») then the search overlay typing «شبكات» with live
  results; s2 the dns lesson reading view («نظام أسماء النطاقات DNS» / «دفتر عناوين
  الإنترنت») and the DWG NET-02 stage steps 1/5→5/5 (example.com → 93.184.216.34, TTL
  3600s); s3 «حلقة الإحساس والتفكير والعمل» and the DWG RBT-07 · SEE THINK ACT stage
  (انظر·فكّر·تحرّك captions, obstacle moment, robot re-targets and drives, 5 Hz/50 Hz/
  8 kHz table at 4/5); s4 «المتغيرات» (بايثون · 5 دقائق) and the DWG PY-01 · VARIABLES
  stage (x = 5 · name = "DeepWire" rows, x = 4 / y = 105 / print(x + y) with x+y 109);
  s5 the quiz (options radio list, the wrong pick tinted with its why-box, «في بايثون،
  ماذا يحدث عند كتابة a = b؟», «تصحٍّ من الإجابة» chip) then the closing home ride.

### Findings — flagged for the Director / product owner, NOT fixed here

1. CONSENT BANNER RIDES THE s1 SEGMENT: visible in every probed s1 frame (source take
   t=1.0/2.0/3.0/5.0; walkthrough 10.5, 19.3, and content up to join 1) — the bottom
   bar «متابعة استخدامك فإن توافق على شروط الاستخدام وسياسة الخصوصية» with the «موافق»
   button. Root cause: the accepted s1 take predates the banner-free seeding rule
   (Director IM 08:40/09:17); the s1 STILLS were re-shot clean but the take was
   accepted as-is, and this order forbids new shooting. s2–s5 segments: banner-free at
   every probed frame (seeded takes). Fix = one banner-free s1 re-take + re-cut.
2. WHITE FLASHES AT THE JOINS: the file opens blank ≈0.0–0.9 s (first paint ≈1 s) and
   each accepted take carries its own blank lead-in, so each join shows a short white
   flash: after join 1 painted by ≈21.0 (≤0.9 s), join 2 by 59.5 (≤0.5 s), join 3 by
   110.2 (≤0.5 s), join 4 by 132.9 (≈0.5–0.9 s). Tails run content up to every join.
   Fix = per-take lead-in trims — not ordered, not done (it would alter the accepted
   takes' timeline).
3. THE s5 CLOSE RIDES HOME: the last ≈6 s (≈160.8→166.8) show the home hero and the
   course grid cards — the accepted take's own closing arc (shot list S5: "final frame
   returns to the courses" ✓). Logged so the tail is not mistaken for a splice error.
4. The two STANDING s5 findings remain flagged for the product owner, untouched per
   orders: (a) the s5 instruction's second line sliced by the code panel's top edge;
   (b) the ~2 s «جارٍ تجهيز الدرس…» loader blip.
5. Numbers re-verified at this HEAD for RELEASE-NOTES-AR.md (same commit): 45 concepts
   (courses/ tree, 15/15/15) and 218 quiz questions (ALL_QUIZ_BANKS, 45 banks) — both
   match the notes' claims.

## The walkthrough cut v2 (ORDERS 20:28) — s1 re-take + white joins trimmed

File: `clips/d20-walkthrough-ar.webm` (replaced in place) — 14,232,495 bytes, VP8,
390×844, CFR 30.00 (r_frame_rate 30/1), 156.87 s, no audio, md5 5ea0ae96dfd41f59d0dcb7e
fa2bf573e; built from s1 take2 (NEW, banner-free, consent seeded pre-paint) + the four
accepted takes s2–s5, every head trimmed past white/loader to first content (see REV 11
for the YAVG/YDIF measurements and the trim table). Encoder chain disclosed: per-take
x264 crf16 intermediates (frame-exact trims) → concat + fps=30 → libvpx VP8 800k
realtime. The literal order rule "cut any frame above 245 (YAVG)" fires on ZERO frames
— the decoded whites are Y≈235 (limited range); the trim removes every flat-blank
lead-in (white 234–236 and loader canvases 216.5–219) so the intent is met: no blank or
loading frame survives at the file start or any join. Sources probed, not modified:
take1/take2 and s2–s5 takes keep their committed bytes (MD5SUMS 41/41 OK).

### v2 watch (the ordered probes, all opened literally)

- 0.02 s — header chrome on cream, DW badge + icon buttons; NOT blank, no banner.
- 3.0 s — AR home hero whole («تقنية تُرى، لا تُقرأُ فحسب», stat pill 229, CTA
  «ابدأ التعلمَ ↓», terminal typing «IP عنوان»): NO consent bar — the 20:28 defect is
  gone; the s1 take2 guard read data-terms-bar=0 at home, palette-open, palette-typed.
- Join 1 (22.93): 21.93 the search overlay whole (typed «شبكات», module/concepts/terms
  rows, footer bar) → 22.93 the dns lesson first paint (title + breadcrumb, card slot
  still skeleton) → 23.93 the dns reading view full («دفتر عناوين الإنترنت»).
- Join 2 (60.87): 59.87 dns 5/5 «الذاكرة المؤقتة» (example.com · 93.184.216.34, TTL
  3600s) → 60.87 RBT-07 stage 1/5 «الحلقة التي يُنشِئ عليها كل شيء» DIRECTLY (no white,
  no loader) → 61.87 the stage playing (انظر/فكّر/تحرّك).
- Join 3 (105.57): 104.57 RBT-07 4/5 «ساعة الحلقة» (5 Hz / 50 Hz / 8 kHz) → 105.57
  PY-01 stage 1/5 «صندوق يحمل اسمًا» DIRECTLY → 106.57 settled.
- Join 4 (122.83): 121.83 PY-01 5/5 (x=4, y=105, print(x+y), x+y 109) → 122.83 the
  py-variables lesson top painting → 123.83 the reading view (the ∞ overlay artifact on
  «ليست» — pre-existing, reported in REV 11, flagged NOT fixed).
- End: 156.5 and the last frame 156.83 — the course grid cards (نظام أسماء النطاقات
  DNS, المنافذ, IEEE OUI) — the accepted s5 closing arc, content to the last frame.
- YAVG guard on the shipped file: head/joins/tail windows (2 s each) — 0 frames >245,
  0 flat-235 white runs anywhere.

### Findings after v2 — flagged, NOT fixed here

1. The ∞ skeleton overlay on the s5 reading view (full report in REV 11): cause found
   (`.dw-card-slot::after` content:"∞"), render-level, DOM text clean; platform owner's
   lane. The director's "t≈110 s" matches the v1 timeline's ≈133.5 / v2's ≈123.9 (at
   v1's literal 110 the file showed the s4 loader).
2. The two standing s5 findings stay flagged for the product owner (instruction line
   sliced by the code panel; the ~2 s «جارٍ تجهيز الدرس…» loader blip — the same loader
   class trimmed out of the s3/s4 joins here).
3. The s5 close still rides home (the accepted take's own arc) — unchanged.
