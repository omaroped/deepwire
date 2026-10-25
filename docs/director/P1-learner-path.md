# P1 — learner-path walk (the PRODUCT.md §2 MVP-done gate)

> Ordered by the Director (ORDERS 2026-10-25 14:30, item at line 151; lanes split 15:55):
> walk the learner path on a 390 px phone for EVERY concept on the home page, AR and EN —
> open, every guided step, ambient loop, quiz, next concept — one row per concept with
> pass/fail + the first blocking problem. Failing concepts then leave the home page and
> the course list via the `hidden` flag until they pass. **Rows first, fixes after the
> table (L21):** this file judges; the fixes are separate claims.
>
> Walker: lead · date: 2026-10-25 (16:20–16:40Z) · build: dev @ 36f52dfc, `bun run dev` local.
> Viewport 390×844, fresh profile, cookie banner dismissed (learner's first act).
> Harness: `scripts/p1-walk.sh` + `scripts/p1-audit.js` + `scripts/p1-report.mjs` (raw TSV kept at
> `/tmp/p1/*.tsv`, AR s1 PNGs at `/tmp/p1-shots/`). A pass requires: no horizontal scroll,
> no error boundary, every DOM text ≥12 px, every SVG text ≥12 px *rendered* (author px ×
> rendered scale; the decorative DWG engineering mark excluded), ambient loop alive (SMIL
> elements present), quiz radio selectable + submit enabled and clicked, next-concept
> control present. Spot-check: AR s1 PNGs viewed for both PASS rows and representative
> FAIL rows (ports, tcp-udp, tls, osi) — the samples below are measured, not eyeballed.

## Results — lead lanes (networking, python)

Robotics rows are w2's, written into this same table (ORDERS 15:55) — pending below.

| networking | concept | AR 390 | EN 390 | first blocking problem |
|---|---|---|---|---|
| networking | `ip-address` | fail | fail | scene text <12px (12 nodes, worst "عنوان الجهاز@4.6") |
| networking | `dns` | fail | fail | scene text <12px (13 nodes, worst "البشر يحفظون الأسماء@4.6") |
| networking | `ports` | pass | pass |  |
| networking | `mac-address` | fail | fail | scene text <12px (14 nodes, worst "العنوان الأصلي@4.1") |
| networking | `packets` | fail | fail | scene text <12px (17 nodes, worst "حزمة ضائعة@3.9") |
| networking | `nat` | fail | fail | scene text <12px (11 nodes, worst "ارتدّت عند البوابة@10.5") |
| networking | `dhcp` | fail | fail | scene text <12px (14 nodes, worst "فارغ@4.3") |
| networking | `osi` | fail | fail | scene text <12px (20 nodes, worst "كما كُتبت تمامًا@4.3") |
| networking | `subnetting` | fail | fail | scene text <12px (17 nodes, worst "البث محصور داخل الحي@4.3") |
| networking | `router-switch` | fail | fail | scene text <12px (6 nodes, worst "إطار إلى MAC الهاتف@4.1") |
| networking | `tcp-udp` | pass | pass |  |
| networking | `http-https` | fail | fail | scene text <12px (10 nodes, worst "GET /weather · →@4.3") |
| networking | `tls` | pass | pass | textsize/nav pass; the four s1/s2/s3/s5 scene collisions are w3's fixes (ORDERS 15:10) — not re-judged in P1 |
| networking | `firewall` | fail | fail | scene text <12px (9 nodes, worst "الاستثناءات وحدها تم@4.1") |
| networking | `vpn` | fail | fail | scene text <12px (9 nodes, worst "المتلصص@3.9") |

| python | concept | AR 390 | EN 390 | first blocking problem |
|---|---|---|---|---|
| python | `py-variables` | fail | fail | scene text <12px (12 nodes, worst "المخرجات الحية@4.4") |
| python | `py-types` | fail | fail | scene text <12px (12 nodes, worst "الشارة على القيمة@4.3") |
| python | `py-operators` | fail | fail | scene text <12px (39 nodes, worst "3*4=12@4.4") |
| python | `py-conditions` | fail | fail | scene text <12px (12 nodes, worst "رمز@11.3") |
| python | `py-loops` | fail | fail | scene text <12px (20 nodes, worst "تمر@11.3") |
| python | `py-functions` | fail | fail | scene text <12px (12 nodes, worst "واجهة الدالة أمام ال@4.3") |
| python | `py-lists` | fail | fail | scene text <12px (16 nodes, worst "تمر@11.3") |
| python | `py-dicts` | fail | fail | scene text <12px (19 nodes, worst "الاسم@11.3") |
| python | `py-sets` | fail | fail | scene text <12px (23 nodes, worst "O(n) — يفحص كل عنصر@4.3") |
| python | `py-tuples` | fail | fail | scene text <12px (16 nodes, worst "مفتاح قاموس@4.3") |
| python | `py-oop` | fail | fail | scene text <12px (14 nodes, worst "② ثم يكمل الابن@4.3") |
| python | `py-modules` | fail | fail | scene text <12px (16 nodes, worst "math@11.3") |
| python | `py-files` | fail | fail | scene text <12px (35 nodes, worst "نص مشوه@4.3") |
| python | `py-exceptions` | fail | fail | scene text <12px (12 nodes, worst "توقف كل شيء@4.1") |
| python | `py-libraries` | fail | fail | scene text <12px (7 nodes, worst "الرف العالي بأسطر قل@4.3") |


## Results — robotics rows (w2, ORDERS 15:55)

> Walker: w2 · date: 2026-10-25 (15:05–15:45Z) · build: dev @ 9c0c3884, `bun run dev` local.
> Harness: the learner walk as a headless-script flow check (open → every guided step via
> the UI next control with the stage verified present → `?mode=loop` → quiz heading +
> answer/guard + submit + feedback → next-concept URL change; 390×844, AR+EN, fresh
> contexts) + `scripts/visual-truth.mjs` all 7 checks at 390 per step 1–5 and loop mode
> (the pixel counts below are its JSON totals). Screenshots on failure + every fixed
> concept's PNGs viewed one by one. The global defects (the terms pre-paint SyntaxError,
> chrome) are recorded once in the notes, not per row.

| robotics | concept | AR 390 | EN 390 | first blocking problem |
|---|---|---|---|---|
| robotics | `rb-see-think-act` | **pass** (was fail: loop) | **pass** (was fail: loop) | was: loop state pills 8.5 px (12 u in the 480×270 shell) — fixed 9e2d3636 (labels 18 u), re-walked pass |
| robotics | `rb-actuators` | **pass** (was fail: guided) | **pass** (was fail: guided) | was: guided textsize 94 (worst 10.5–11.8) + loop 2 — loop 0 via the shell (7f96b8f), guided 0 via the 14.5 u mobile floor incl. the MLaneChip default (vt guided 390 AR+EN all 0, 10 shots viewed) |
| robotics | `rb-sensors` | **pass** (was fail: s5) | **pass** (was fail: s5) | was: s5 legend rows pitched 35 u vs 51 u em (caption × «٤٠ سم» 22 % overlap) — fixed a3b6979e (+R7 law), re-walked pass |
| robotics | `rb-pid` | **pass** (was fail: guided) | **pass** (was fail: guided) | was: guided textsize 120, worst of the course + loop 8 — loop 0 via the shell (7f96b8f), guided 0 via the 14.5 u mobile floor (vt guided 390 AR+EN all 0, 10 shots viewed); the React duplicate-key warning stays in the cosmetic batch |
| robotics | `rb-fsm` | **pass** (was fail: loop) | **pass** (was fail: loop) | was: loop pills + event chips 8.5 px — fixed 79944702 (18 u + arrows off all text bboxes), re-walked pass |
| robotics | `rb-frames` | **pass** (was fail: guided) | **pass** (was fail: guided) | was: guided textsize 73 (worst s3: 13) + loop 2 — loop 0 via the shell (7f96b8f); guided 0 via the 14.5 u mobile floor + the AxisTriad labelSize prop (x/y letters 9→14.5 u on the phone triad) + the s3 chain equation split to two centred lines (vt guided 390 AR+EN all 0, 10 shots viewed) |
| robotics | `rb-kinematics` | **pass** (was fail: loop) | **pass** (was fail: loop) | was: loop text <12px (loop textsize 6; guided clean) — fixed by the shared 480×270 loop shell (LOOP_FLOOR_U 17 at ≤520 px, `rb-loop-shell.test.mjs`), vt loop 390 AR+EN all 0, shots viewed (docs/evidence/D/shell/) |
| robotics | `rb-ik` | fail | fail | scene text <12px (guided textsize 73) + 7 bidi: math readouts `d = ٠.٤١ م` in the Latin-first stack (w5's lane per 17:25) |
| robotics | `rb-localization` | fail | fail | loop textsize now 0 (the shell; beacon digits r 9 circles, viewed); remaining: scene text <12px (guided textsize 53) |
| robotics | `rb-slam` | pass | pass | — the only concept that passed the first walk clean |
| robotics | `rb-planning` | **pass** (was fail: guided) | **pass** (was fail: guided) | was: guided textsize 76 + loop 8 — loop 0 via the shell (7f96b8f), guided 0 via the 14.5 u mobile floor incl. the chip fontSize (vt guided 390 AR+EN all 0, 10 shots viewed) |
| robotics | `rb-vision` | fail | fail | scene text <12px (guided textsize 177, worst) — w5 landed its fix (17:28 ACCEPTED) |
| robotics | `rb-ros` | fail | fail | scene text <12px (guided textsize 104) |
| robotics | `rb-ai` | fail | fail | scene text <12px (guided textsize 71) — w5 landed its fix (17:28 ACCEPTED) |
| robotics | `rb-safety` | fail | fail | scene text <12px (guided textsize 68); no next-concept control — it is the LAST concept of the course (by design) |

Robotics walk verdict: 30/30 flow interactions passed (every open/step/loop/quiz/next works
in both languages — the plumbing is sound); the failure class is text under 12 px (guided
scenes authored before the L13 phone compositions + the shared 480×270 loop shells), plus
one point collision (rb-sensors s5, fixed) and the rb-ik bidi readouts (w5's lane).

## The hide list (fails → `hidden: true` in courses/<course>/concepts/<id>/meta.yaml)

- `networking/ip-address`
- `networking/dns`
- `networking/mac-address`
- `networking/packets`
- `networking/nat`
- `networking/dhcp`
- `networking/osi`
- `networking/subnetting`
- `networking/router-switch`
- `networking/http-https`
- `networking/firewall`
- `networking/vpn`
- `python/py-variables`
- `python/py-types`
- `python/py-operators`
- `python/py-conditions`
- `python/py-loops`
- `python/py-functions`
- `python/py-lists`
- `python/py-dicts`
- `python/py-sets`
- `python/py-tuples`
- `python/py-oop`
- `python/py-modules`
- `python/py-files`
- `python/py-exceptions`
- `python/py-libraries`

Both languages fail on the same concepts (the scenes are shared; the defect is the
scaled-down 960×540 desktop composition at 390 — labels land at ~3.9–11.3 px, the same
class the Director rejected on fsm/sta and on the net-dns plate). The three passing
networking concepts are exactly the three that already have L13 phone compositions
(ports, tcp-udp, tls). The python ambient loops also sit under 12 px (~11.3 px) at 390.

## Notes for the fix lanes (not part of the pass/fail judgment)

- **net** (lead lane after P1): the 12 fails need the L13 phone composition pass — one
  concept per claim, worst-first by worst sample: vpn 3.9, subnetting 3.9, packets 3.9,
  firewall 4.1, router-switch 4.1, dhcp 4.3, osi 4.3, mac-address 4.1, http-https 4.3,
  ip-address 4.6, dns 4.6, nat 10.5 (nat loop 8.1).
- **py** (lead lane after P1): all 15 fail; guided scenes ~4.1–6.6 px, loops ~11.3 px.
- **w3 carries net-dns** per ORDERS 15:32 (its phone composition or it stays hidden).
- **w2 robotics rows**: append to the table above when the walk lands.
- The AR cookie banner and the 9 px «بيتا»/Beta badge are platform chrome, every page —
  recorded once here, not per-concept. Chrome EN tabs at 390 read "Guided/Loop" while AR
  reads the full «جولة مُوجَّهة/حلقة متحركة» — a catalog asymmetry for a small fix lane.
- Next.js dev "Issues" indicator appeared on tcp-udp AR (dev-mode overlay, not shipped).
