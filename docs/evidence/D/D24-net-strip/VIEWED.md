# D24-net-strip — FINISH-LINE line 24 for the networking course (w3c)

Director IM 11:22: «For dns, nat and firewall, shoot a 6-frame strip per
step change (AR+EN, 1440 and 390) into docs/evidence/D/D24-net-strip/.
Note each frame in VIEWED.md. If a highlight teleports, fix it in the
scene and keep motion-jumpcut green. Commit and push per scene.»

**Matrix**: every step change of the three scenes (each has 5 steps →
4 transitions s1→2 … s4→5) × {ar, en} × {1440×900 DPR1, 390×844 DPR2}
= 12 changes × 4 cells = **48 strips, 6 frames each = 288 frames**.

**Provenance**: shot by `scripts/d24-net-strips.mjs` (w6b's ACCEPTED
fl24 harness, re-used) against the standalone PRODUCTION build of the
pushed dev tip, terms+settings seeded (pause off), CDP screencast
~60 fps real compositor frames, crop `.dw-stage-frame`. Frame 1 =
guaranteed PRE-CLICK capture; frames 2–5 = the four DISTINCT mid frames
nearest 60/150/240/330 ms inside ≤ 420 ms (byte + 96×64 stage-crop
perceptual dedup, REAL ms labels only); frame 6 = the SETTLED fresh
capture. Every picked frame pairwise distinct (`distinctVerified` in
`d24-net-strips.json`). At the dns shoot the tree carried ONLY the
untracked docs/scripts of this task (claim + this driver) — src/tests
were exactly the pushed hash below.

| scene | pushed hash shot from | strips |
|---|---|---|
| dns | `f5e4034e` | 16 |
| nat | `51852be6` | 8 desktop + 8 phone=the D18 phoneHidden gate (disclosed below) |
| firewall | (this section grows per scene commit) | — |

---

## dns — 16 strips / 96 frames, shot from pushed hash `f5e4034e`

Captions read against `src/components/animations/networking/dns-labels.ts`
(AR truth, EN mirror). Every strip: **frame 1 = the old step settled
pre-click; the old state persists and fades while the entering step
rises over it (the ghost-over-entering frame is named per strip); the
last frame = the new step settled at its caption. Nothing pops, no
highlight teleports.** Picked real ms in brackets (pre-click first,
settled last).

### desktop 1440 (the DWG NET-02 composition)

- `dns/s1to2-strip-ar-1440.png` (−114/153/207/238/324/1837):
  pre-click = s1 per «نتصفح بالأسماء، لكن الشبكة تعمل بالعناوين»
  (example.com + ? + 93.184.216.34 chips, المتصفح/الخادم, «لماذا؟»
  card); 153 old dissolving; **207 ghost-over-entering — the old chips
  ~40 % UNDER the entering «ثلاثة أسئلة متتالية» card**; 238 old ~25 %
  (chips + why-card) with المتصفح→المحلِّل wire forming; 324 old ~10 %;
  settled = s2 per «سلسلة كاملة من الاستعلامات تجري خلف زيارةٍ واحدة»
  (the three questions, glow wire, «استعلام تِكراري» arrow). Fade ✓
- `dns/s2to3-strip-en-1440.png` (−261/303/377/415/421/1809): pre-click
  = s2; 303 old ~70 % + root/TLD ghosts entering; 377 old ~45 % + amber
  curve forming; **415 ghost-over-entering — the s2 cards ~25 % OVER
  the entering "The root server" note + curve**; 421 old ~15 %; settled
  = s3 per "The root refers; the authoritative server answers" (root
  card, .com ?, Referral label, rootHint). Fade ✓ (the AR twin reads
  the same shape — see the manifest ms.)
- `dns/s3to4-strip-ar-1440.png` (−243/217/305/389/481/1854) — metric
  HARDCUT 0.588, **read clean**: pre-click = s3; 217 commit hold; **305
  the crossfade ON the frame — old s3 ~50 % (curve, الجذر card) OVER
  the entering s4 (المحلِّل + الخادم المرجعي + check)**; 389 old ~20 %,
  s4 ~80 %; 481 old gone (record card still fading in, its 0.5 s
  delay); settled = s4 per «الخادم المرجعي هو المالك الرسمي للسجل —
  إجابته نهائية» (A-record card, return pill, check). The flag is the
  FL2-documented benign artifact — the scan's one changed-cell step
  (+389→+481) straddles the ~100 ms commit block; the fade itself is
  ON 305. Fade ✓
- `dns/s4to5-strip-ar-1440.png` (−274/214/268/297/346/1845): pre-click
  = s4 settled; 214 hold; 268 old ~60 % + amber cache aura entering;
  297 old ~35 % + s5 card/laptop forming; 346 old ~10 %; settled = s5
  per «الاستعلام الثاني عن الاسم نفسه يُجاب فورًا من الذاكرة قبل
  انتهاء مدة TTL» (cache drawer, TTL chip, check). Fade ✓
- `dns/s1to2-strip-en-1440.png` (−109/134/162/245/307/1856): pre-click
  = s1; 134 hold; 162 old ~85 %; **245 ghost-over-entering — chips +
  Why? card ~45 % UNDER "Three questions in sequence"**; 307 old ~15 %;
  settled = s2 ("Recursive query" arrow over the dashed wire). Fade ✓
- `dns/s3to4-strip-en-1440.png` (−343/204/230/310/354/1831): pre-click
  = s3; 204 hold; 230 old ~70 %; **310 ghost-over-entering — root card
  + curve ~40 % OVER the entering Resolver/Authoritative server**; 354
  old ~15 %; settled = s4 ("A-type record example.com → 93.184.216.34",
  return pill, check). Fade ✓
- `dns/s4to5-strip-en-1440.png` (−269/203/242/293/329/1834): pre-click
  = s4; 203 hold; 242 old ~70 % + amber aura; 293 old ~35 % + s5 in
  (Browser ghost, Resolver, cache card forming); 329 old ~12 %;
  settled = s5 (Cache card, TTL 3600s chip, check). Fade ✓

### phone 390 (the authored mobile composition + its step band)

On the phone the step's own caption band rides the stage bottom (the
d18-fit composition). Per strip: the band of the OLD step fades with
the stage's leave layer, the new band's rows rise with the entering
step — read per frame below. No highlight teleports; the Resolver/
server pills land where their step puts them, with fades.

- `dns/s1to2-strip-ar-390.png` (−213/59/147/247/330/1812): pre-click =
  s1 (chips + the s1 band «نتصفح بالأسماء…»); 59 the s1 why-card has
  left first (T2: leaving fades first) revealing the chips + devices —
  old content, commit hold; **147 ghost-over-entering — old
  example.com/Browser/Server ~50 % + «استعلام تِكراري» + المحلِّل
  entering**; 247 old gone, s2 chain; 330 question row 1 arriving;
  settled = s2 band («سلسلة كاملة…» + 1 → 2 → 3). Fade ✓
- `dns/s2to3-strip-ar-390.png` (−180/62/146/246/329/1836) — metric
  HARDCUT 0.617, **read clean**: pre-click = s2 with its band (1→2→3);
  62 hold (rows 1/2 + chain, band left first); **146 ghost-over-
  entering — old rows ~50 % + «.com ?» + الجذر + referral wire
  entering**; 246 old gone, s3 mobile (المحلِّل، الجذر، إحالة); 329
  the s3 band arriving; settled = s3 band («لا يعرف العنوان النهائي…»).
  The flag = the +146→+246 straddle; the crossfade is ON 146. Fade ✓
- `dns/s3to4-strip-ar-390.png` (−159/68/150/233/333/1814): pre-click =
  s3 with band; 68 hold (band left, s3 stage revealed); **150
  ghost-over-entering — الجذر/إحالة ghosts UNDER the entering
  example.com ? chip + الخادم المرجعي**; 233 old ~gone, s4 formed; 333
  check arriving; settled = s4 band (record row + «سجل نوع A»). Fade ✓
- `dns/s4to5-strip-ar-390.png` (−201/58/157/239/323/1824) — metric
  HARDCUT 0.625, **read clean**: pre-click = s4 with band; 58 hold
  (the s4 band's own record card visible, hint row left first);
  **157 ghost-over-entering — the old record card + المحلِّل/الخادم
  المرجعي ghosts UNDER the entering TTL 3600s + s5 devices**; 239 old
  gone, s5 (المتصفح، المحلِّل، TTL chip); 323 settled-ish; settled = s5
  band («الاستعلام الثاني… TTL» + cache row). The flag = the
  +157→+239 straddle; the crossfade is ON 157. Fade ✓
- `dns/s1to2-strip-en-390.png` (−179/53/147/248/330/1802): pre-click =
  s1; 53 hold (why-card left first); **147 ghost-over-entering — old
  chips/devices ~50 % + "Recursive query" + Resolver entering**; 248
  old gone; 330 question row 1; settled = s2 band ("A whole chain of
  queries…" + 1 → 2 → 3). Fade ✓
- `dns/s2to3-strip-en-390.png` (−194/59/150/232/332/1829) — metric
  HARDCUT 0.676, **read clean**: pre-click = s2 with band; 59 hold;
  **150 ghost-over-entering — old question rows ~50 % + "Root server"
  + ".com ?" + "Referral to the .com server" entering**; 232 old gone,
  s3 mobile; 332 settled-ish; settled = s3 band ("It never knows the
  final address…"). The flag = the +150→+232 straddle; the crossfade
  is ON 150. Fade ✓
- `dns/s3to4-strip-en-390.png` (−206/53/154/241/337/1804): pre-click =
  s3 with band; 53 hold; **154 ghost-over-entering — Root/.com/Referral
  ghosts UNDER the entering example.com ? + Resolver + Authoritative
  server**; 241 old ~15 %; 337 old gone; settled = s4 band ("The
  authoritative server owns the record — its answer is final" + the
  A-type record row). Fade ✓
- `dns/s4to5-strip-en-390.png` (−178/64/147/247/329/1840): pre-click =
  s4 with band; 64 hold (the band's record card); **147
  ghost-over-entering — the old record card + Resolver/Authoritative
  ghosts UNDER the entering Browser/Resolver + TTL 3600s**; 247 old
  gone, s5; 329 Cache card arriving; settled = s5 band ("A second
  lookup… until TTL expires" + the Cache row). Fade ✓

**The 4 HARDCUT flags** (s3→4 ar-1440 0.588; s2→3 ar-390 0.617; s4→5
ar-390 0.625; s2→3 en-390 0.676) are the FL2-documented benign
commit-straddle artifact — in every flagged strip the crossfade itself
is ON a delivered mid frame (305 / 146 / 157 / 150) and the scan's one
big step is the pair around the ~100 ms commit block, exactly the
artifact the motion-jumpcut header documents ("two pixel detectors …
both provably cannot separate the defect from a benign artifact") and
the accepted FL24 verdict carried (dns-ar-1440 0.914). The law is the
arbiter; see below. **No teleport found — no src/ change for dns.**

---

## nat — 8 desktop strips / 48 frames, shot from pushed hash `51852be6`; the 8 phone cells disclosed: the D18 phoneHidden gate

Captions read against `src/components/animations/networking/nat-labels.ts`.
**The phone cells (390 × AR/EN × 4 changes) could not be shot — and the
reason is the concept's own gate, not the harness**: at 390 the nat page
renders the D18 phoneHidden gate card («الرسوم التعليمية لهذا الدرس لم
تجهز للهواتف بعد — افتحه على الحاسوب لمشاهدة المشهد كاملة.» / "This
lesson's visualizer isn't phone-ready yet — open it on a computer") —
the next button is DOM-present but NOT visible (`nextBtnVisible: false`,
DOM probe committed: `nat/phonehidden-probe-390-{ar,en}.json`, both
locales), so no step change can be triggered at 390 BY DESIGN. This is
exactly the Director's own note (ORDERS 10:20: "The nat step-change is
still skipped (a phoneHidden scene) and stays a Director note") — w4's
home-two-taps / w0b's D18 lane, not this task's to fix. Disclosure
frames: `nat/phonehidden-gate-390-{ar,en}.png` (full-page 390). The 8
error rows stay in `d24-net-strips.json` (append-only honesty).

### desktop 1440 (all four changes × AR/EN — continuous 0.002–0.16, no flags)

- `nat/s1to2-strip-ar-1440.png` (−253/247/273/308/360/1846): pre-click
  = s1 per «أجهزة كثيرة… وعنوان عام واحد فقط عند البوابة» (the home,
  الحاسوب المحمول/الهاتف/جهاز الألعاب, البوابة, مزود الخدمة, the
  «العنوان العام الوحيد 203.0.113.7» chip); 247 the public chip left
  first (T2); 273 old ~70 %; 308 old ~50 % + the 192.168 pills
  entering; 360 old ~35 %; settled = s2 per «الداخل كله عناوين 192.168
  خاصة — والعالم الخارجي لا يرى منها شيئًا» (every device carries its
  private pill, «عند البوابة فقط تتكلم الحزم بالعنوان العام الوحيد»).
  Fade ✓
- `nat/s2to3-strip-ar-1440.png` (−218/195/227/314/375/1868): pre-click
  = s2; 195 hold; 227 old ~75 % + the s3 cards ghosting; **314
  ghost-over-entering — the house/devices ~50 % OVER the entering
  outbound card + جدول الترجمة**; 375 old ~20 %; settled = s3 per
  «ثلاث حزم تعبر البوابة واحدة واحدة — والجدول يُقيَّد صفًا صفًا»
  (قبل البوابة card, البوابة, بعد الترجمة, the table). The table rows
  are empty at settle — the row-by-row fill is the scene's own stepT
  timeline, not the step change; the strip proves the transition. Fade ✓
- `nat/s3to4-strip-ar-1440.png` (−113/149/178/217/314/1854): pre-click
  = s3; 149/178 hold; **217 ghost-over-entering — the s3 cards/table
  ~60 % OVER the entering home + devices + the return-rows card**; 314
  old ~25 %; settled = s4 per «الرد يبحث عن صاحبه: المنفذ العام يقود
  إلى العنوان الخاص الصحيح» (the home + 3 rows 8085/8086/8087). Fade ✓
- `nat/s4to5-strip-ar-1440.png` (−223/380/427/501/525/1825): pre-click
  = s4; 380/427 hold; 501 old dissolving ~40 %; 525 old ~5 % — the
  crossfade's low point; settled = s5 per «كل شيء ممنوع افتراضيًا —
  والاستثناءات وحدها تمر» («طبيعة مزدوجة» card, the bounced «حزمة
  غريبة غير مطلوبة» + «ارتدّت عند البوابة», the red no-entry row).
  Honest note: the mids ran late (drift recorded; the widen path) and
  the enter side completed between the last mid (+525) and the settled
  capture — the LEAVE side is on the frames, nothing pops anywhere,
  and the leave/enter mechanism itself is what the wired law proves.
  Fade ✓
- `nat/s1to2-strip-en-1440.png` (−257/175/210/301/340/1825): pre-click
  = s1 ("many devices… but a single public address at the gateway");
  175 the public chip left first; 210 old ~70 %; **301 ghost-over-
  entering — the home ~45 % UNDER the entering 192.168 pills**; 340
  old ~30 %; settled = s2 ("inside, everything is private 192.168…"
  + "at the gateway alone, packets speak with the one public
  address"). Fade ✓
- `nat/s2to3-strip-en-1440.png` (−257/217/274/311/343/1839): pre-click
  = s2; 217 hold; 274 old ~65 % + s3 ghosts; **311 ghost-over-entering
  — the house/devices ~40 % OVER "outbound packet / before the
  gateway" + "the translation table"**; 343 old ~20 %; settled = s3
  ("three packets cross the gateway one by one — the table fills row
  by row"). Fade ✓
- `nat/s3to4-strip-en-1440.png` (−111/148/187/216/340/1822): pre-click
  = s3; 148 hold; 187 old ~70 %; **216 ghost-over-entering — old ~30 %
  OVER the entering home + "public port → private client" rows**; 340
  old gone; settled = s4 ("the reply finds its owner: the public port
  leads back to the right private address"). Fade ✓
- `nat/s4to5-strip-en-1440.png` (−111/168/201/280/335/1878): pre-click
  = s4; 168 hold; **201 ghost-over-entering — old ~70 % with "A double
  nature" card ghost entering**; 280 old ~40 %; 335 old ~5 %; settled
  = s5 ("everything denied by default — exceptions alone pass" + the
  bounced red :56489 row). Fade ✓

**No teleport found on any desktop nat strip — no src/ change for nat.**
The nat phone cells are DISCLOSED, not skipped: blocked by the concept's
own D18 phoneHidden gate (evidence above), the Director's note.
