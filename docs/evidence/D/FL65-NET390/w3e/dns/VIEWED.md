# VIEWED — dns-band-fit frames (FL65 NET-390, w3e) — every PNG opened literal

Build: ONE standalone of the w3e working tree at this commit (consent seeded pre-paint,
barVisible false, reducedMotion deterministic). prefix = the tree before THIS concept's fix
(dhcp's fix already landed); post = this fix's tree. Geometry quoted from
frames-report-{prefix,post}.json (served DOM probes).

- net390-prefix-dns-390-s1/s3-en.png — THE WORST ROWS: the 194 px «DWG NET-02 · DNS
  RESOLUTION» tag squeezed the row to ~106 px — the EN title wrapped to THREE lines,
  svg top 271 (svgOver +37.1, clip 38): on s1 the Browser/Server row is half cut; on s3
  the referral chain's خادم .com row rides below the band's edge.
- net390-prefix-dns-390-s1/s3-ar.png — AR 2 lines (svg top 256.2, over +22.3, clip 23).
- net390-post-dns-390-s1-en.png — THE CURE: «The Domain Name System (DNS)» ONE line,
  tag gone from the phone header; the whole s1 stage inside the band (the example.com ?
  93.184.216.34 card pair, the Browser→Server dashed link, both labels whole); svg top 229,
  over −4.9; the narration «From name to address 1/5» whole below.
- net390-post-dns-390-s3-ar.png — «نظام أسماء النطاقات DNS» one line; the full referral
  chain inside the band: المحلّل → الخادم الجذري (com ?) → إحالة إلى خادم .com → خادم .com,
  three server nodes + the violet referral arrows whole; narration «الجذر يُحيل ولا يجيب
  3/5» whole below.
- net390-post-dns-390-s1-ar.png / s3-en.png — the same cure in the sibling languages
  (s3-en: the chain rows + «.com referral» whole; top 229 both).
- net390-{prefix,post}-dns-360-s1-{ar,en}.png — md5-IDENTICAL pairs (de1869508a, 3063ffd2e8):
  w5b's 45886fa5 band state untouched (svg top 185, over −9.8).
- net390-{prefix,post}-dns-1440-s1-{ar,en}.png — md5-IDENTICAL pairs (4d92ca3db0, 71a7b0e6d8):
  the desktop composition untouched (clip 0, svg top 188).

Reading: all four 390 pairs differ (the cure, uniform signature svg top 229 / over −4.9 /
parity Δ 0), all four 360/1440 controls byte-identical — nothing moves outside the class.
