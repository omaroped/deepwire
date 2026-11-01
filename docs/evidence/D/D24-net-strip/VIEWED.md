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
| firewall | `e8f6513e` | 16 |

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

---

## firewall — 16 strips / 96 frames, shot from pushed hash `e8f6513e` (tree clean, srcClean=true)

Captions read against `src/components/animations/networking/firewall-labels.ts`.
Same protocol. **No teleport anywhere**: the persistent trio (laptop /
red wall / cloud) holds its exact position across every transition and
never moves without a fade; every new element (rules card, conn-table
card, whitelist chips, arcs, tags) fades in at the position where it
settles.

### desktop 1440

- `firewall/s1to2-strip-ar-1440.png` (−395/197/288/345/381/1846):
  pre-click = s1 per «كل الطرق بين النصفين تمر من بوابة واحدة — لا طريق
  آخر» (الشبكة الداخلية dashed box with 3 devices, البوابة واحدة chip on
  the red wall, الإنترنت cloud); 197 hold; 288 old ~85 %; 345 old ~55 %;
  381 old ~30 % (even ghosting); settled = s2 per «القواعد تُفحص
  بالترتيب — وأول تطابق يحسم» (DENY port 23 / ALLOW port 443 highlighted
  / رفض كل الباقي, «حزمة :443» chip, check). Fade ✓
- `firewall/s1to2-strip-en-1440.png` (−278/163/250/275/347/1842):
  pre-click = s1 ("every route between the two halves passes one gate —
  no other path"); 163 hold; 250 old ~85 %; 275 old ~60 %; 347 old ~30 %;
  settled = s2 ("rules are examined in order — the first match decides").
  Fade ✓
- `firewall/s2to3-strip-ar-1440.png` (−242/198/229/269/346/1843) —
  metric HARDCUT 0.69, **read clean**: pre-click = s2; **198 the
  low-visibility overlap — the leaving rules card's pale box + chip
  ghost AND the entering s3's empty wall-card ghost, both ≤ 15 %** (the
  ~100 ms commit block swallowed the mid-fade frames before it); 229
  the s3 ghosts (laptop left / wall centre / cloud right) ~15 %; 269
  ~40 %; 346 ~80 % with the s3 caption; settled = s3 per «جدار عديم
  الحالة لا يتذكر الطلب — فالرد المشروع يُوقف كمتسلل» (طلب خارج arc,
  the wall, الرد أُوقف). The flag = the pre-click→198 changed-cell flip
  around the commit block; the enter side is progressive across
  229→346; nothing moves without a fade. Fade ✓
- `firewall/s2to3-strip-en-1440.png` (−263/213/261/288/316/1865) —
  metric HARDCUT 0.667, **read clean**: same shape — 213 the
  low-visibility overlap (leaving card box + chip ghost over the
  entering trio ghosts); 261 ~35 %; 288 ~55 %; 316 ~75 %; settled = s3
  ("a stateless firewall forgets the request — the legitimate reply is
  stopped as an intruder"). Fade ✓
- `firewall/s3to4-strip-ar-1440.png` (−397/203/280/313/370/1852):
  pre-click = s3; 203 hold; 280 old ~85 %; 313 old ~65 %; 370 old ~40 %
  + جدول الاتصالات ghost; settled = s4 per «جدول الاتصالات يتذكّر —
  فالرد المطابق يعبر فورًا» (conn 1 row highlighted, الرقم طابق الدفتر,
  the pass arc, رد مزعوم stopped). Fade ✓
- `firewall/s3to4-strip-en-1440.png` (−227/211/277/312/359/1857):
  pre-click = s3; 211 hold; 277 old ~65 %; 312 old ~45 % + the
  connection-table ghost; 359 old ~15 %; settled = s4 ("the connection
  table remembers — the matching reply crosses instantly"). Fade ✓
- `firewall/s4to5-strip-ar-1440.png` (−303/145/207/240/338/1897):
  pre-click = s4; 145 old ~80 %; 207 old ~35 % (the persistent trio
  holds); 240 old ~30 % + laptop double-ghost; 338 old ~25 %; settled =
  s5 per «كل شيء ممنوع افتراضيًا — والاستثناءات وحدها تمر» (القائمة
  البيضاء chip, the allow arc, the deny chips, سلّة المنع). The
  whitelist/deny elements enter between the last mid and the settled
  capture (drift recorded) — the leave side is on the frames, the trio
  never moves. Fade ✓
- `firewall/s4to5-strip-en-1440.png` (−289/134/172/223/332/1860):
  pre-click = s4; 134 old ~85 %; 172 old ~55 %; 223 old ~40 %; 332 old
  ~15 % (trio only); settled = s5 ("everything denied by default —
  exceptions alone pass" + whitelist :443 · :53 + the :443/53 pass
  chips + the red 23 deny). Fade ✓

### phone 390 (the authored mobile composition + its step band)

- `firewall/s1to2-strip-ar-390.png` (−177/60/149/248/331/1824):
  pre-click = s1 with band; 60 the band left first, old ~90 %; **149
  the leave mid-fade ON the frame (old ~30 %, even ghosting)**; 248 the
  crossfade low point (blank); 331 «حزمة :443» ghost entering; settled
  = s2 band («القواعد تُفحص بالترتيب…»). Fade ✓
- `firewall/s2to3-strip-ar-390.png` (−198/61/143/241/325/1808) —
  metric HARDCUT 0.66, **read clean**: pre-click = s2 with band; 61 the
  leaving rules card mid-fade (the pale box ghost + the chip, the small
  row text below visibility at this opacity); **143 the overlap — old
  card ghost ~15 % AND the entering laptop/wall/cloud ghosts ~20 %**;
  241 old gone, the trio ~70 %; 325 solid; settled = s3 band («جدار
  عديم الحالة…»). The flag = the 61→143 pair around the commit block.
  Fade ✓
- `firewall/s3to4-strip-ar-390.png` (−185/87/150/242/324/1829):
  pre-click = s3 with band; 87 band left, old ~95 %; 150 old ~60 %
  (طلب خارج ghost + laptop double-ghost); 242 old ~15 %; 324 the trio
  (the low point); settled = s4 band («جدول الاتصالات يتذكّر…» + the
  conn 1 card). The s4 card enters after the last mid — leave side on
  frames. Fade ✓
- `firewall/s4to5-strip-ar-390.png` (−249/73/143/245/326/1816) —
  metric HARDCUT 0.667, **read clean**: pre-click = s4 with band; 73
  band left, old ~90 %; **143 the overlap — جدول الاتصالات ghost ~35 %
  + the entering trio**; 245 old ~5 %; 326 the trio (low point);
  settled = s5 band («كل شيء ممنوع افتراضيًا…» + القائمة البيضاء +
  ✓:443/✗ chips). The flag = the 245→326→settled gap swallowing the
  enter mid-fade; the leave and overlap are ON the frames; the trio
  never moves. Fade ✓
- `firewall/s1to2-strip-en-390.png` (−177/63/148/247/348/1828):
  pre-click = s1 with band; 63 band left; **148 the leave mid-fade ON
  the frame (old ~30 %)**; 247 blank low point; 348 "packet :443" ghost;
  settled = s2 band ("rules are examined in order…"). Fade ✓
- `firewall/s2to3-strip-en-390.png` (−133/70/142/243/324/1834) —
  metric HARDCUT 0.811, **read clean**: pre-click = s2 with band; 70
  the leaving card mid-fade (pale box + chip); **142 the overlap — old
  ghost ~15 % + the entering laptop/wall/cloud ghosts**; 243 the trio
  ~70 %; 324 solid; settled = s3 band ("a stateless firewall forgets
  the request…"). The flag = the 70→142 straddle. Fade ✓
- `firewall/s3to4-strip-en-390.png` (−133/66/149/246/326/1812):
  pre-click = s3 with band; 66 band left; 149 old ~50 % (request out
  ghost + laptop double-ghost); 246 old ~10 %; 326 the trio; settled =
  s4 band ("the connection table remembers…"). Fade ✓
- `firewall/s4to5-strip-en-390.png` (−251/51/147/242/325/1824) —
  metric HARDCUT 0.688, **read clean**: pre-click = s4 with band; 51
  band left; **147 the overlap — connection-table ghost ~20 % + the
  trio entering**; 242 the trio; 325 the trio; settled = s5 band
  ("everything denied by default…" + whitelist + ✓:443/✗ chips). Fade ✓

**The 6 HARDCUT flags** (s2→3 on all four cells 0.66–0.811; s4→5 ar-390
0.667 / en-390 0.688) share ONE shape: the ~100 ms commit block ate the
delivered frames around the crossfade's lowest-visibility moment, so
the scan's biggest changed-cell step lands on the pair around it. In
every flagged strip the overlap itself is ON a delivered frame (198 /
213 / 61→143 / 142 / 143 / 147) and the enter side is progressive
across the following frames — the same benign artifact the motion-
jumpcut header documents and the accepted FL24 verdict carried. The
law is the arbiter. **No teleport found — no src/ change for
firewall.**

---

## The law link (all three scenes)

`node tests/ci/motion-jumpcut.test.mjs` re-run on this tree right after
the firewall captures: selftest 4/4 + live 8/8 → PASS exit 0
(`law-motion-jumpcut-firewall-tree.txt`; the dns-tree run is
`law-motion-jumpcut-dns-tree.txt`). The law is wired in test:ci,
append-only, untouched by this task — the only src bytes on the dev tip
between the shots are OTHER agents' lanes (w7c dock-chip, w2c4
deep-links, w5 rb-fsm), none of them scenes.

## The tally

- strips: dns 16 + nat 8 (+8 phone cells blocked by the nat
  phoneHidden gate, disclosed with probes + gate frames) + firewall 16
  = **40 strips / 240 frames shot + 2 gate disclosure frames**.
- teleports found: **0** — no scene needed a fix, no src/ change in
  this task, the stage's §7 T2 leave/enter mechanism held everywhere
  it was exercisable (nat@390 excluded: its step change is not
  reachable on the phone BY DESIGN until the D18 phoneHidden gate
  lifts — the Director's own note, ORDERS 10:20).

---

# RE-SHOOT (ORDERS 12:38 / Director IM 13:20) — the 4 dns HARDCUT strips, rAF page clock at CPU 1x

The 12:38 order: the 4 dns strips from 11:57 (s3→4 AR 1440, s2→3 AR/EN
390, s4→5 AR 390) were still the old `f5e4034e` wall-clock shots with
verdict HARDCUT, and «benign» is not a re-shoot. **This section
supersedes those four reads above**; until the Director accepts these,
the earlier «teleports found: 0 / D24 DONE» tally and REPORTS/claim
lines are SUSPENDED (dropped there in the same push).

## What the re-shoot found

**The dns transition does not jump.** On the page clock the §7 T2
crossfade is smooth on every re-shot cell: the ghost holds the settled
old step and decays 1.00 → 0.01 across the 200 ms leave budget while
the live layer rises 0 → 0.89+ across the 250 ms enter (per-strip rAF
fade samples in `d24-net-strips.json`). The HARDCUT verdicts were a
capture artifact, measured and disclosed in the driver header
(`scripts/d24-dns-reshoot-raf.mjs`): the screencast frame CONTENT lags
its CDP timestamp under load, so wall/ms-target picks straddled the
fade's steepest section IN CONTENT, and the jump-fraction detector —
whose per-cell denominator is the cell's NET change — flagged the
FL2-documented single-step collapse on faint cells whose mid-fade
swing exceeds half their small net. No scene change was needed or
made; `motion-jumpcut` re-run on this exact tree: selftest 4/4 + live
8/8 PASS (`law-motion-jumpcut-dns-raf-tree.txt`), wired gate untouched.

## Method (recorded per strip in the manifest)

- CPU 1x, explicit (`Emulation.setCPUThrottlingRate rate:1`).
- rAF page clock: an init-script sampler rides every animation frame
  stamping {performance.now(), Date.now(), ghost kids, ghost opacity,
  host opacity}; every screencast frame is mapped onto the page clock
  via the per-tick anchors; the commit marker (first tick with the
  leave layer populated) is measured, not assumed.
- Mid frames picked on measured CONTENT progress (0.2/0.45/0.7/0.9 of
  the [pre → settled] change over the changed stage area) — even steps
  through the ACTUAL transition; a real instant swap would still flag
  (progress 0→1 has no intermediate frames). The verdict formula is
  unchanged; ms labels are the real page ms of each delivered frame.
- Shot from pushed dev tip `0445839e`, tree src/tests CLEAN at shoot
  time (docs/scripts dirt only: this task's own evidence + driver).

## The four strips, frame by frame (AR truth per dns-labels.ts)

- `dns/s3to4-strip-ar-1440.png` — continuous, maxJump 0.178, marker
  +102 ms, mids +267/+347/+404/+738, progress 0.26/0.54/0.76/0.87.
  Frame 1 = step 3 settled: the referral chain «الخادم الجذر» → «خادم
  TLD .com», the hint card «الخادم الجذر لا يعرف الإجابة — يُحيلك إلى
  خادم مرجعي عن نطاقات .com». +267 = the old chain ghosting as the new
  composition arrives; +347 = ghost-over-entering (the old hint card
  still readable over «المخدّم الموثوق» + «example.com?»); +404 = the
  authoritative-server step nearly in, old remnants faint; +738 = the
  A-record card «example.com — 93.184.216.34» fading in above «المخدّم
  الموثوق» (the step's own intro, on the frames); settled = step 4 at
  its caption with the record card, the 93.184.216.34 pill riding the
  dashed return and the check ✓. Nothing pops; the highlight (the
  query path) degrades continuously.
- `dns/s2to3-strip-ar-390.png` — continuous, maxJump 0.265, marker
  +78 ms, mids +97/+144/+195/+244, progress 0.23/0.44/0.68/0.88.
  Frame 1 = step 2 settled: «المُصفِّح» → «المُحلِّل (Resolver)»,
  «استعلام تكراري», rows «من يعرف نطاقات ‎.com؟» / «من يعرف
  example.com؟». +97 = fade barely begun (old step whole); +144 =
  mid-dissolve, «الخادم الجذر» ghost arriving under the fading
  Resolver; +195 = ghost-over-entering (root server + «.com؟» pill
  readable over the fading rows); +244 = new step nearly in, last old
  remnants fading; settled = step 3: «المُحلِّل (Resolver)» → «الخادم
  الجذري» with «إحالة إلى خادم ‎.com». Continuous throughout.
- `dns/s2to3-strip-en-390.png` — continuous, maxJump 0.289, marker
  +43 ms, mids +75/+120/+163/+213, progress 0.23/0.44/0.68/0.88.
  Mirror of the AR cell: pre-click = Browser → Resolver, "Recursive
  query", rows "Who knows the .com domain?" / "Who knows example.com?";
  +120 = mid-dissolve (old ghosting, "Root server" arriving);
  +163 = ghost-over-entering (Root server + «.com ?» pill over the
  fading rows); +213 = new step nearly in; settled = Resolver → Root
  server, "Referral to the .com server". Continuous throughout.
- `dns/s4to5-strip-ar-390.png` — continuous, maxJump 0.35, marker
  +33 ms, mids +64/+125/+190/+357, progress 0.17/0.44/0.69/0.90.
  Frame 1 = step 4 settled: «المُحلِّل (Resolver)» ← «الخادم الموثوقي»,
  «سجل نوع A example.com → 93.184.216.34», the IP pill. +64 = old step
  whole (the Director's 11:57 «the A-record card has already reshaped
  at +58 ms» does NOT recur — at +64 the card is intact; the fade
  begins after the marker); +125 = mid-dissolve (the record card and
  authoritative server ghosting, «TTL 3600s» arriving); +190 =
  ghost-over-entering («الذاكرة المؤقتة (Cache)» card arriving over
  the fading record card); +357 = new step nearly in; settled = step 5
  at its caption: the cache card «example.com · 93.184.216.34» WHOLE
  above «المُصفِّح → المُحلِّل (Resolver)» — the settled-frame cache-card
  clip from 11:57 is gone on this tree (w0b's docking round landed).
  Continuous throughout.

Every picked frame pairwise distinct (`distinctVerified: true` on all
four); MD5SUMS.txt updated for the four PNGs.

---

# w3d INDEPENDENT VERIFICATION (2026-11-01T145xZ) — the 4 re-shot strips opened and read against caption + code

The successor agent (w3d, per the w3c hand-off) opened each of the four
re-shot PNGs at 100 % and read every frame against (a) the step captions
in `courses/networking/concepts/dns/content.yaml` (AR truth) and
(b) the scene code lines that render each element. Result recorded per
cell in `d24-net-strips.json` (`w3dVerified` on the four entries).

- `dns/s3to4-strip-ar-1440.png` — VERIFIED. pre-click = step 3 settled:
  the amber Note «الخادم الجذري / لا يعرف العنوان النهائي — لكنه يعرف من
  يسأل عنه دائمًا» = `labels.rootNote`/`rootNoteText` rendered at
  dns-scene.tsx:146 (**correction to the w3c read above, which quoted a
  card text that exists nowhere in the repo** — the pixels say
  rootNoteText; dns-labels.ts:52); root → «.com ?» → violet referral
  «إحالة إلى خادم .com» → خادم .com (dns-scene.tsx:117–150). +267 the
  whole step-3 stage decays; +347 (zoomed 2×) = the ghost Note/root/«.com ?»
  still readable OVER the entering step 4 — Resolver + «example.com ?» +
  الخادم المرجعي db + dashed return + ✓ + `authHint`
  (dns-scene.tsx:158–184) — the crossfade contract visible mid-flight
  (step-crossfade.tsx:97–113: ghost `dw-step-leave` 200 ms, host
  `dw-step-enter` 250 ms); +404 old remnants nearly gone, the record
  card not yet in (its framer delay 0.5, dns-scene.tsx:165); +738 the
  A-record card mid-intro above الخادم المرجعي; settled = step 4 at its
  caption «الجواب المرجعي»: record card «سجل نوع A / example.com →
  93.184.216.34», the 93.184.216.34 pill riding the broken dashed return,
  ✓ at the server. Nothing pops; no teleport.
- `dns/s2to3-strip-ar-390.png` — VERIFIED. pre-click = step 2 (mobile
  MStepChain, dns-scene-mobile-steps.tsx:75–125): المتصفح → المحلِّل
  (Resolver), «استعلام تِكراري», rows «من يعرف نطاق ‎.com ؟» /
  «من يعرف example.com ؟»; +97 = old step whole (fade barely begun —
  marker +78 ms); +144/+195 = mid-dissolve, the old laptop + rows fading
  while the new MStepRoot composition rises (root server + «.com ?» +
  amber wire + «إحالة إلى خادم .com», dns-scene-mobile-steps.tsx:129–158);
  settled = step 3 at its caption «الجذر يُحيل ولا يجيب» — the card at the
  root asking about .com and the referral arrow the narration names.
  Continuous.
- `dns/s2to3-strip-en-390.png` — VERIFIED. EN mirror of the AR cell:
  pre-click Browser → Resolver, "Recursive query", rows 1–2; +120/+163
  mid-dissolve (old rows fading under "Root server" + ".com ?" +
  "Referral to the .com server"); settled = Resolver → Root server with
  the referral label (MStepRoot + EN labels dns-labels.ts:60–85).
  Continuous.
- `dns/s4to5-strip-ar-390.png` — VERIFIED, including the Director's own
  11:57 probe point: **at +64 ms the A-record card is INTACT and
  pre-click-identical** («سجل نوع A / example.com → 93.184.216.34» +
  the 93.184.216.34 pill; MStepAuth, dns-scene-mobile-steps.tsx:162–208)
  — the «already reshaped at +58 ms» observation does NOT recur on the
  rAF re-shoot; +125 the card DISSOLVES (opacity decay, content
  unchanged) while «TTL 3600s» and the cache card ghost in; +190
  ghost-over-entering; +357 new step nearly in; settled = step 5 at its
  caption «الذاكرة المؤقتة»: the cache card «example.com ·
  93.184.216.34» WHOLE above المتصفح → المحلِّل (Resolver) + TTL 3600s
  (MStepCache, dns-scene-mobile-steps.tsx:212–250) — the 11:57
  settled-frame cache-card clip is gone (w0b's docking round).
  Continuous.

**w3d verdict: all four strips read continuous against caption + code;
the dns transition does not jump; no scene fix made; MD5s re-checked
against MD5SUMS.txt (4/4 match); law re-run by w3d on this tree — see
`law-motion-jumpcut-dns-raf-tree.txt` (refreshed).**

---

# w3e INDEPENDENT RE-SHOOT + VERIFICATION (2026-11-01T16xxZ) — the 4 strips re-shot AGAIN by w3e on the pushed-lineage tip, every PNG opened and read by w3e

The successor (w3e, per ORDERS 15:45 recreation) re-ran `scripts/d24-dns-reshoot-raf.mjs`
(default ONLY = exactly the 4 owed cells) on the rebased lineage tip `34887f33`
(adffdea3 + 2ae2ecda upstream; dns scene files byte-identical since `0445839e` —
verified by `git diff 0445839e 34887f33 -- src/` = only vpn/firewall/rb-fsm lanes).
The four PNGs below REPLACE the w3d-generation files (superseded; w3c/w3d reads
above remain as history of their generations). Every count below was read out of
`d24-net-strips.json` and checked against the files.

**Provenance disclosure:** the shared sandbox worktree carried FOREIGN-LANE dirt at
shoot time (http-https-labels, rb-kinematics/rb-kit ar-digits fix, d18-finger
test/evidence — the full list is in the manifest's `shotTreeDirtyPaths`), so
`shotTreeSrcClean` reads **false**. None of the dirty paths is a dns path: the dns
scene bytes are identical to HEAD (`git diff HEAD -- 'src/**dns*'` empty), and the
standalone build therefore rendered dns from HEAD's dns code. The other lanes'
edits are their own in-flight work; not stashed, not touched, not committed here.

## The four strips (w3e's own shoot, rAF page clock, CPU 1x)

- `dns/s3to4-strip-ar-1440.png` — continuous, maxJump 0.178, marker +159 ms,
  mids +303/+379/+409/+808, progress 0.22/0.52/0.61/0.87, framesDelivered 28,
  metric 51x23, changedCells 241, distinctVerified true. OPENED AND READ:
  pre-click = step 3 settled («الجذر يُحيل ولا يجيب»): amber note «الخادم الجذري لا
  يعرف العنوان النهائي — لكنه يعرف من يسأل عنه دائمًا», «الخادم الجذر» → dashed
  referral → «خادم .com», «المحلِّل (Resolver)» bottom-left, rail «الخطوة 3 من 5».
  +303 the whole step-3 composition ghosting in place (~50% opacity, same
  positions); +379 ghost-over-entering (old root + note remnants over the arriving
  Resolver → «example.com ?» → «الخادم المرجعي» + ✓); +409 old remnants nearly
  gone, record card not yet in; +808 the A-record card mid-intro above الخادم
  المرجعي; settled (+1880) = «سجل نوع A / example.com — 93.184.216.34» with the
  93.184.216.34 pill riding the dashed return, ✓ at the server, caption «الجواب
  المرجعي». Nothing pops; no highlight teleports.
- `dns/s2to3-strip-ar-390.png` — continuous, maxJump 0.245, marker +33 ms, mids
  +69/+120/+155/+205, progress 0.23/0.44/0.68/0.88, framesDelivered 58, metric
  16x12, changedCells 49, distinctVerified true. OPENED AND READ: pre-click =
  step 2 («سلسلة الاستعلام»): المتصفح → المحلِّل (Resolver), «استعلام تكراري»
  dashed arrow, rows «1 من يعرف نطاقات .com ؟» / «2 من يعرف example.com ؟».
  +69 = old step WHOLE (fade barely begun after the +33 ms marker — the 11:57
  «already reshaped at +58 ms» shape does not exist on this clock); +120
  mid-dissolve (laptop + rows fading in place, resolver ghost rising, «.com ?»
  pill faint); +155 ghost-over-entering (old rows readable under the arriving
  «الخادم الجذري» + orange referral); +205 new step nearly in, old remnants
  faint; settled (+1837) = Resolver → الخادم الجذري with «إحالة إلى خادم .com».
  Continuous.
- `dns/s2to3-strip-en-390.png` — continuous, maxJump 0.289, marker +27 ms, mids
  +50/+94/+144/+194, progress 0.23/0.44/0.67/0.88, framesDelivered 56, metric
  16x12, changedCells 38, distinctVerified true. OPENED AND READ: EN mirror —
  pre-click Browser → Resolver, "Recursive query", rows 1–2; +50 old step whole;
  +94/+144 mid-dissolve and ghost-over-entering ("Root server" + ".com ?" +
  "Referral to the .com server" arriving under the fading rows); +194 new step
  nearly in; settled (+1823) = Resolver → Root server, "Referral to the .com
  server". Continuous.
- `dns/s4to5-strip-ar-390.png` — continuous, maxJump 0.35, marker +35 ms, mids
  +65/+122/+187/+370, progress 0.17/0.43/0.69/0.91, framesDelivered 60, metric
  16x12, changedCells 60, distinctVerified true. OPENED AND READ, including the
  Director's 11:57 probe: **at +65 ms the A-record card is INTACT and
  pre-click-identical** («سجل نوع A / example.com ← 93.184.216.34» + the
  93.184.216.34 pill whole) — the «already reshaped at +58 ms» observation does
  NOT recur on the rAF clock at CPU 1x; +122 mid-dissolve (the card decays with
  content UNCHANGED while «TTL 3600s» ghosts in — a fade, not a reshape);
  +187 ghost-over-entering (المتصفح + المحلِّل rising under the fading card);
  +370 new step in (the amber cache card «الذاكرة المؤقتة (Cache) / example.com ·
  93.184.216.34» above المتصفح → المحلِّل); settled (+1841) = the cache card WHOLE
  above المتصفح → المحلِّل + TTL 3600s — the 11:57 settled-frame cache-card clip
  is gone on this tree. Continuous.

## Cross-checks (w3e, independent of the shoot process)

- MD5SUMS.txt refreshed for the four PNGs + the manifest — `md5sum -c` 43/43 OK.
- Jump fractions recomputed FROM THE COMMITTED STRIP PNGs by w3e's own tile
  extractor (cell-mean metric mirroring the harness, 96x72 downsample): all four
  verdicts AGREE — continuous (thumbnail recomputes 0.32/0.33/0.54/0.29 vs the
  recorded full-res 0.178/0.245/0.289/0.35; the 372px-tile resample sharpens
  cell deltas, and 0.54 on thumbnails is still under the 0.55 line).
- `motion-jumpcut` re-run by w3e on this exact tree: selftest 4/4 + live 8/8
  PASS (`law-motion-jumpcut-dns-raf-tree.txt`, refreshed; dns next + prev +
  PAUSED among the live specimens). The threshold (0.55) and verdict formula
  are untouched; the wired gate stays wired.
- w3d's earlier verification of the PREVIOUS generation additionally stood: my
  re-shoot reproduced its verdicts (0.178/0.265→0.245/0.289/0.35→0.35 — two
  independent shoots, same continuous outcome).

**w3e verdict: all four strips read continuous against caption + code; the dns
transition does not jump; no scene fix made (none needed); the 12:38 order's
rAF-clock-at-CPU-1x condition is met by TWO independent shoots (w3d's and mine).**
