# VIEWED — the stage-label slice frames (ORDERS 23:40)

Every frame below was opened and read as an image before this file was
written (literal reads, the 22:30-slice VIEWED protocol). 38 frames =
19 touched scenes × AR × 390×844 + 360×740, DPR 2, served from the
standalone build of THIS tree (`bun run build`, BUILD_ID fresh; shooter
`scripts/w6d-fl38-ar-latin-labels-shots.mjs`, one hydrated load per
scene per width, terms seeded, settle 2.5 s, deep-linked ?step=1-based
at the step whose stage carries the changed strings — step indexes
verified against each scene's own dispatch). MD5SUMS.txt: the six
accepted `fl38-*` lines from the 22:30 slice kept byte-for-byte on top,
then 38 fresh `fl38lbl-*` lines. labels-frames-report.json carries the
stage <text> inventory per frame; it also retains the one failed first
attempt (router-switch @360 h2 timeout) that the immediate retry
flipped — the landed frame is the retry's.

DISCLOSED-RESOLVED: the 22:30 slice's VIEWED disclosed that the vpn
on-stage tunnel chips still rendered the English literals from
vpn-labels.ts. This slice is that fix — the chips now read Arabic.

## vpn s5 (StepMap — the Director's named first fix)
- fl38lbl-vpn-s5-ar-390 / -360: the map's two tunnel chips read «نفق
  الوصول البعيد» (violet) and «نفق الموقعين» (amber), and the MRow rows
  pair them with «موظف متنقل» / «فرع كامل». Both chips fit their
  existing pills with clear air at BOTH widths (w untouched — data
  strings only). The narration card below names the same terms, so
  stage and §8 agree. VPN acronym remains only where whitelisted
  (title/بوابة VPN). No Latin prose anywhere on the map.

## translations + gloss strips (visible changes)
- rb-actuators s2 390/360: the cutaway motor's poles render N/S on the
  magnet ends (whitelisted pole letters); the scope/sync note lane
  carries «واجب أوسع، دوران أسرع» wording; no `duty`/`rad/s` Latin
  remains in the AR lane (the readout string is now «الواجب {d}٪ ← ω
  {w} راد/ث», placeholders filled at the display boundary).
- rb-kinematics s4 390/360: the chain hint reads «الحركة الأمامية
  سلسلة دوران: كل مفصل يدير الوصلات التي بعده — نجمع الحدود واحدًا
  واحدًا حتى موضع الطرف» — the FK gloss-duplicate is GONE, three/four
  clean centered lines, no clipping at either width.
- py-functions s5 390/360: the chip under the glowing docstring line
  now reads «نص التوثيق» and the hint «سطر يوثق الآلة: نص التوثيق أول
  ما يقرأه الإنسان والمحرر» — docstring Latin gone from the AR lane.
- py-files s5 390/360: the encoding hint reads «الترميز يحفظ العربية:
  من دونه يظهر النص مشوهًا» — fully Arabic; UTF-8 gate chip remains
  (whitelisted).
- dhcp s3 390/360: the bundle card header is «باقة العرض» — the
  (Offer) parenthetical is gone; the option rows (العنوان/القناع/
  البوابة/⁦DNS: 8.8.8.8 · 1.1.1.1⁩/مدة الإيجار) render clean.
- dns s2 390/360: the questions note reads «من يعرف نطاق ⁦.com⁩ ؟» /
  «من يعرف example.com ؟» / «ما عنوانه؟» — .com sits as an LTR island
  inside the Arabic, no bidi scramble; the «المحلِّل» device chip
  carries no (Resolver) gloss; StepCache's «الذاكرة المؤقتة» likewise.
- osi s4 390/360: the encapsulation chip reads «التغليف» — no
  (Encapsulation) gloss; tower + الرسالة core render clean (التعرية
  chip is the s5 twin, same treatment in data).
- packets s2 390/360: both chips read «الرأس» / «الحمولة» — (Header)/
  (Payload) glosses gone; the anatomy card keeps its IPs/الترتيب #7.
- ports s4 390/360: the socket panel caption «زوج IP + منفذ لكل طرف من
  المحادثة» and the «المقبس» chip lane render clean — no (Socket)
  gloss; the fixed/ephemeral port cards keep :443/:51234 islands.
- tcp-udp s3 390/360: the reliability stage's seq islands are clean;
  the timeout hint reads «المهلة هي ثمن الموثوقية: انتظار قبل
  التكرار» — (Timeout) gloss gone.

## isolates (zero-pixel discipline — the frames PROVE it)
Every isolate-only change renders IDENTICALLY to the accepted tree,
because U+2066/U+2069 are zero-width: range(5) chip+hints (py-loops
s2), read()/readline()/readlines() chips (py-files s3 lane strings),
__main__ guard chip+hints (py-modules s4 — «حارس __main__» renders the
dunder un-mangled), super()/class Drone(Robot): (py-oop s5), O(1)/O(n)
chips (py-sets s5 race stage — set vs list cards, hash chip), 9F:1E:02
serial chip (mac-address s3 — the MAC renders as a clean LTR island
followed by «← رقم تسلسلي», actually IMPROVED bidi stability),
LAN ← 192.168.1.0/24 route row (router-switch s4 — renders exactly
like its whitelisted whole token, WAN row untouched), 1 · DENY port 23
/ 2 · ALLOW port 443 rules (firewall s2 — both rows coherent LTR inside
the RTL panel, third row «3 · رفض كل الباقي» unchanged), GET /weather +
header rows (http-https s1 — request card rows all clean LTR), GET
/report packet (vpn s2 lane string). At BOTH widths, no pill grew, no
line wrapped, no glyph moved.

## stage-label census verdict on the served tree
226 AR narrations + 1249 AR on-stage label strings across every
concept, 0 Latin words outside the 660-token whitelist (code ∪ units ∪
glossary acronyms) — PASS (labels-green-fix.txt). Content gates re-run
GREEN on this tree: course-content-parity, generated-registry, narration-
no-repeat, and every touched scene's own CI laws (vpn/dns/dhcp/firewall/
mac/packets/ports/router-switch/tcp-udp scenes + loops, all six py
loops, rb-actuators-signals, rb-kinematics).

Out-of-scope observation (not touched, disclosed for the record): the
dhcp step TITLE in the content lane («Offer: عرض الغرفة») and other
content-step titles are neither narrations nor stage labels — outside
both census scopes of line 38 as ordered so far.
