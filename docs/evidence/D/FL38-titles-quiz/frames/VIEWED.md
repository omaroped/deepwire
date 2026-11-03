# VIEWED — fl38t frames (ORDERS 00:20 titles+quiz slice, rev 1)

Shooter: `scripts/w6d-fl38-titles-shots.mjs` on the production standalone
build of THIS tree (stale → rebuilt; served from `.next/standalone`).
AR only, 390×844 and 360×740, DPR 2, deep-linked `?step=N`, terms seeded
before paint, settle 2500 ms. 6/6 ok, every frame opened and read
literally. The DOM probe in frames-report.json quotes the SERVED h2 title
strings; the frames below confirm them on the pixels.

## The touched titles (the only data-changed titles in this slice)

| frame | served step title (h2, verbatim) | read |
|---|---|---|
| fl38t-dhcp-s2-ar-390.png | «الاكتشاف: نداء في البهو» | whole inside the narration card, RTL, no truncation; 2/5 pager; old «Discover:» Latin prefix GONE |
| fl38t-dhcp-s2-ar-360.png | «الاكتشاف: نداء في البهو» | whole; 2/5; same read at 360 |
| fl38t-dhcp-s3-ar-390.png | «العرض: غرفة متاحة» | whole; 3/5; the Director's named offender «Offer: عرض الغرفة» — the Latin «Offer:» is GONE, the title is Arabic-only |
| fl38t-dhcp-s3-ar-360.png | «العرض: غرفة متاحة» | whole; 3/5; same read at 360 |
| fl38t-dhcp-s4-ar-390.png | «الطلب ثم الإقرار» | whole; 4/5; old «Request ثم ACK» Latin word GONE |
| fl38t-dhcp-s4-ar-360.png | «الطلب ثم الإقرار» | whole; 4/5; same read at 360 |

## Literal reads, per frame

- **s2 @390**: narration card title «الاكتشاف: نداء في البهو» — pure
  Arabic. Stage: DISCOVER chip (protocol literal — whitelisted class),
  DHCP server label, broadcast card «بثّ إلى 255.255.255.255» with
  المصدر 0.0.0.0 / الوجهة 255.255.255.255 rows, Arabic labels + numeric
  literals. Narration Arabic prose with the isolated 0.0.0.0 /
  255.255.255.255 islands. No terms bar (consent seeded).
- **s2 @360**: same composition; the title card clean; the stage card's
  broadcast card folds at its bottom edge inside the stage card (the
  360 stage fold — the card's own scroll region, disclosed below).
- **s3 @390**: title «العرض: غرفة متاحة». Stage: OFFER chip +
  «بطاقة العرض» writing rows العنوان 192.168.1.50 / القناع
  255.255.255.0 / البوابة 192.168.1.1 / DNS: 8.8.8.8 · 1.1.1.1 /
  مدة الإيجار: 24 ساعة — every label Arabic, numerals literal.
- **s3 @360**: title whole; the offer card shows its first row above the
  stage card's fold (360 fold, below).
- **s4 @390**: title «الطلب ثم الإقرار». Stage chips «REQUEST · قبول
  العرض» and «ACK · الإيجار مُثبَّت» (protocol literal + Arabic note —
  the whitelisted class), verdict «الإيجار رسمي: 192.168.1.50 ✓».
- **s4 @360**: title whole; REQUEST chip whole with its Arabic note; the
  ACK chip rides just below the stage card's fold (360 fold, below).

## Disclosures (read literally, none of them this slice's lanes)

1. **Top-bar h1 truncation at 360**: the app bar's own h1
   «التهيئة الآلية للع…» truncates at 360 on all three 360 frames —
   the pre-existing top-bar chrome class, disclosed in the two previous
   slices (3ca50197, w2c5); not the step-title lane this slice touched.
2. **360 stage-card fold**: at 360 the stage card's inner content folds
   below its visible band (s2 broadcast card, s3 offer card's rows,
   s4 ACK chip). The step title and narration card — the surfaces this
   slice changed — are above the fold and whole in every frame. The
   dhcp stage composition is unchanged by this diff (data strings only;
   no layout edit).
3. **stageTexts probe reads 0**: the shooter's first-svg selector meets
   the overlay's icon svg (the same known quirk as the FL38 slice); the
   served strings this slice is about are the h2 titles, which the
   probe quotes verbatim in frames-report.json and the frames confirm
   on the pixels.
4. **On-stage Latin**: the DISCOVER/OFFER/REQUEST/ACK chips and the
   DHCP/protocol literals stay Latin on stage — the whitelisted class-1
   protocol-message names (the census's own vocabulary), unchanged by
   this slice.

## MD5

See `MD5SUMS.txt` (6 lines). `frames-report.json` carries the per-frame
probe (served h1/h2 + stage text inventory).
