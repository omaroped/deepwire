# GAPS — what is still missing from FINISH-LINE §1–§8

> Audit of `origin/dev` 5daa20f9 (2026-10-30). Evidence rule: a box is TRUE only if a law in
> `tests/ci` that is wired into `package.json` `test:ci` passes, or evidence PNGs plus VIEWED.md
> show it. Full `test:ci` was run from a non-nested checkout and is green: 134 of 135 entries pass,
> and the one that did not (`generated-registry`) only needs `.git`. `d18-phone` is not wired and
> is red. Owners are suggestions based on `docs/team/claims` and ORDERS lanes.
>
> Lanes: w0 D18-rtl/land + BOARD · w1 python (D17-py, py scenes) + rb-ros · w2 networking phone
> un-hide (router-switch, packets, vpn, osi, subnetting, firewall) · w3 networking scenes (nat,
> tcp-udp, dns, mac, ip) · w4 scene-overlap unroll gate + http-https/tls/dhcp · w5 D17-net text,
> D15 audit, robotics D13 · w6 D19 perf, D21, §4 laws · w7 A11Y + D18 phone · w8 CODE §8, NAV,
> quiz whys.

## Scoreboard (21 unticked boxes at audit start)

| Verdict | Count | Boxes |
|---|---:|---|
| TRUE (ticked in this commit) | 5 | 3.2, 4.1, 4.3, 6.2, 8.3 |
| PARTIAL | 13 | 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 3.1, 4.2, 5.1, 5.2, 5.4, 6.1, 8.2 |
| FALSE | 3 | 3.3, 5.3, 8.1 |

§7 (4 boxes) was already ticked by the Director and is not re-audited here.

---

## §1 Accuracy

| Box | Verdict | Remaining gap (work item) | Law to add / fix | Owner |
|---|---|---|---|---|
| 1.1 robotics rebuilt to §5, geometry laws pass | PARTIAL | All 15 `rb-*` laws pass in `test:ci`. But `gate-motion-map` is red on tip: `rb-sensors` has 7 dead ideas (approach-drive, lidar-sweep, lidar-countdown, ultra-breathe, cam-glide, cam-lock, noise-scatter: declared, never visualized). `DIRECTOR.md` D13 row still says OPEN, although fsm, sta, ros, safety, ai and vision were accepted in ORDERS. rb-fsm s3 right-edge label clip is noted in the D18-rtl report. | Make `gate-motion-map` green by visualizing or removing the 7 ideas, no baseline bump. Add an rb-fsm s3 right-edge bbox assertion in `rb-fsm.test.mjs`. Director marks D13 DONE. | w5 (rb-sensors, rb-fsm), Director (D13 row) |
| 1.2 no label crosses a line, 1440/390/360 | PARTIAL | `scene-overlap` is static, estimates text width, and covers networking phone scenes only (15 scenes, 390, AR+EN). 85 dynamic sites are still skipped (ratchet 85). Python has no label-vs-line law (declared follow-up in its header). Robotics has per-concept pieces (rb-frames, rb-slam, rb-planning-loop, rb-ik-plots, rb-safety) but no shared `bbox ∩ polyline = ∅` law. Nothing runs at 360 or 1440. | New browser law `tests/ci/label-line.test.mjs`: render every concept, collect `<text>` bboxes and `<line>`/`<path>` polylines via `getBBox`/`getPointAtLength`, assert no intersection except allow-listed pill-on-line cases. Run at 1440, 390 and 360. Born red, ratchet. Then shrink the skipped-sites ratchet from 85 to 0. | w4 (unroll lane, ratchet 85 to 0), w7 (new browser law, reuse of the d18-phone harness) |
| 1.3 networking headers/tables show real field values (D16) | PARTIAL | Only `nat` has a D16 evidence set (`docs/evidence/D/D16/nat`) and a table-truth law (`nat-table`, 97 assertions). The other 14 have scene laws and the `plausibility` law, but no header/table-truth census, and there are no D16 PNGs for them. Concepts: ip-address (IPv4 header), mac-address (frame), packets (header stack), tcp-udp (TCP header: seq/ack/flags/window), dns (record fields, TTL), dhcp (DORA fields), http-https (request line and headers), tls (hello fields), firewall (rule table), router-switch (MAC table and routing table), vpn (tunnel encapsulation), subnetting (mask table), ports (socket 5-tuple), osi (PDU names). | Add `tests/ci/net-field-truth.test.mjs`: per concept, every rendered header field or table cell is in a source-of-truth table (`scripts/content-bounds.json` or a per-concept pure module), is syntactically valid (IPv4 octets, MAC hex, port ≤ 65535, flag bits) and is consistent across steps. Add one PNG set per concept to `docs/evidence/D/D16/<slug>/` with VIEWED.md. | w3 (ip-address, mac-address, dns, tcp-udp), w4 (http-https, tls, dhcp), w2 (packets, router-switch, vpn, osi, subnetting, firewall), w5 (ports, review) |
| 1.4 every Python concept shows the running code line and the variables table | PARTIAL | `py-code-panel` passes (desktop only; its header says phone compositions are out of scope). Exceptions: py-operators has no panel (declared N/A), py-oop and py-exceptions have no `<PyVarsTable` (documented skips). The phone scenes (what students actually use) use their own `MCode` bands: only py-modules mounts `PyCodePanel` and `PyVarsTable`, and py-libraries mounts only `PyVarsTable`. No law checks that the highlighted line follows the step on a phone. | Extend `py-code-panel.test.mjs` to the 15 `*-scene-mobile*` files: each must render a running-line marker whose index changes with the step and a variables table (or an explicit justified skip). Decide for py-oop, py-exceptions and py-operators: build the table or write the ADR. | w1 (all py scenes), w5 (the audit owner for the oop/exceptions/operators ruling) |

## §2 Motion

| Box | Verdict | Remaining gap | Law to add | Owner |
|---|---|---|---|---|
| 2.1 every `?mode=loop` shows the whole idea in one cycle, one clock | PARTIAL | A dedicated loop law (samples module, one clock, period, closure, caption lanes) exists for all 15 robotics concepts and all 15 python concepts, and for 11 networking concepts (ip-address, mac-address, packets, subnetting, ports, dns, dhcp, firewall, http-https, tls, tcp-udp). It is missing for `osi`, `router-switch`, `vpn` (loop files exist, no `*-loop.test.mjs`). `nat` is covered only inside `nat-table`. `gate-period` reports 27 groups but only 24 are declared-checked, and it is a `gates:ci` script, not part of `test:ci`. | Add `osi-loop`, `router-switch-loop`, `vpn-loop` and `nat-loop` tests following `ip-address-loop.test.mjs`. Wire `gate-period` (and `gate-velocity`) into `test:ci` or document why not. Add one strip per loop under `docs/evidence/D/D14`. | w2 (osi, router-switch, vpn), w3 (nat), w6 (wire gates) |
| 2.2 a step change never jump-cuts; a 6-frame strip proves it for each course | PARTIAL | The transition helper (`morph.tsx`, DIRECTOR §7) is adopted in `rb-kinematics` only, with two strips in `D3/D3b`. There is no strip for networking or python. No law test asserts T1 to T5 (no-jump-cut) on any scene. The `?step=N` entrance freeze (D21) is covered, but not continuity. | Add `tests/ci/step-continuity.test.mjs`: for each course, sample 6 frames at 100 ms across a step change on a representative concept, and assert no frame-to-frame bbox delta above a threshold for persistent elements (no teleport). Add 3 strips (networking, python, robotics) to `docs/evidence/D/D3c/` with VIEWED. | w7 (browser harness), w6 (animation timing) |

## §3 Teaching

| Box | Verdict | Remaining gap | Law | Owner |
|---|---|---|---|---|
| 3.1 §8 text on every step of all 45, Arabic first, no English in AR pages | PARTIAL | `teaching-text` ratchet is robotics 13/15, python 1/15, networking 0/15 (14 of 45 pinned). Source grep shows the marker recipe (خطأ شائع and so on) exists in only 17 of 45 concept files: 14 robotics, plus ip-address, dns and py-variables. (ip-address and dns are not yet pinned in the networking ratchet.) Missing entirely: rb-kinematics, and the other 28 of 45 concepts. rb-planning and rb-kinematics are in `OWE_RB`. Four steps carry `WORKED_DIGIT_DEBT`: rb-ai:4, rb-ik:5, rb-ros:1, rb-see-think-act:1. | Pin ip-address and dns in `RATCHET.networking` (grow-only). Each new concept joins the ratchet in the same commit. End state: 15/15/15. | w1: python 14 owed (py-types, py-conditions, py-loops, py-functions, py-lists, py-dicts, py-sets, py-tuples, py-oop, py-operators, py-modules, py-files, py-exceptions, py-libraries). w5: networking 13 owed (ports, mac-address, packets, subnetting, tcp-udp, http-https, tls, dhcp, nat, osi, router-switch, firewall, vpn) plus pinning ip-address and dns. w5/w8: rb-kinematics, rb-planning (+ 4 worked-digit steps) |
| 3.2 every quiz's wrong answers explain why | TRUE | `quiz-wrong-answer-why` ratchet = 45 of 45, both corpora, wired, PASS. | — | — |
| 3.3 a second-year student can learn IK, localization, SLAM from the pages alone | FALSE | No evidence exists. `docs/sme-review` is not a learner test. §11 reading test is not recorded. The §8 recipe is pinned for rb-ik, rb-localization and rb-slam, which is necessary but not sufficient. | Not a CI law. Run a documented reading review (3 of 45 concepts, 3 steps each): a fresh sub-agent answers the quiz from the page text only, then lists unexplained terms. Store the result in `docs/evidence/D/SME/`. Add a prerequisites-glossary check (every symbol used in a step is defined on that step or an earlier one). | w5 (robotics content) with Director sign-off |

## §4 Finding things

| Box | Verdict | Remaining gap | Law | Owner |
|---|---|---|---|---|
| 4.1 search | TRUE | `search-nav` (source) and `search-nav-browser` (390, real keystrokes, curated misspellings, paused too) both PASS. 45 of 45 by Arabic and English names. | — | — |
| 4.2 any concept in at most 2 taps | PARTIAL | On the phone the drawer lists phone-visible concepts only. Four concepts are `phoneHidden: true`: nat, vpn, packets, router-switch. Reaching them takes search (drawer, search row, type, tap, more than 2 taps), or a deep link. The browser law says "phone-hidden concepts stay hidden per PRODUCT.md". Desktop is 2 taps for all 45. | Un-hide the 4 (see 5.2); the existing browser law then covers them with no change (`hidden-concepts` pin goes 4 to 0). | w2 (router-switch, packets, vpn), w3 (nat) |
| 4.3 deep links | TRUE | Browser law checks every concept, `?step=2` and `?step=5`, no flash (title recorder), clamp and grammar. PASS. | — | — |

## §5 The phone

| Box | Verdict | Remaining gap | Law | Owner |
|---|---|---|---|---|
| 5.1 390x844 and 360x740, every concept: no h-scroll, text at least 12 px, taps at least 44 px, stepper in thumb reach | PARTIAL | `d18-phone` (not wired, red) now fails 3 rows on 2 of 45 concepts (ran AR, both widths): **py-sets** 390 and 360, a "3" rendered at 6.3 px / 5.7 px; **rb-planning** 360, label "الخريطة معروفة" at 11.1 px. Tap targets and thumb reach pass. Not all concepts get the full check: the 4 `phoneHidden` render the phone-note page. There is no per-course contact-sheet PNG set and no VIEWED.md for the final state. The law is not deterministic against other lanes' edits (ORDERS 10:26), so it cannot be wired into `test:ci` yet. | Fix py-sets "3" (glyph at least 12 px effective) and rb-planning 360 label. Make the catalog deterministic (pin measurement tolerance), wire into `test:ci`, add `docs/evidence/D/D18/final/` contact sheets and VIEWED. | w7 (law and wiring), w1 (py-sets), w5 (rb-planning) |
| 5.2 animation, text and controls fit one screen; redesign where they don't | PARTIAL | No law measures that stage plus narration plus controls fit in 844/740 px without scroll or zoom. 4 of 45 concepts (nat, vpn, packets, router-switch) are hidden on the phone instead of redesigned, which contradicts "redesigned for the phone and not just shrunk". | New browser law: at 390x844 and 360x740, stage frame, narration card and transport are all inside the viewport at scroll 0 (or inside one scroll container with a documented sticky transport). Un-hide the 4 (4.2). | w7 (law), w2/w3 (the 4 scenes) |
| 5.3 portrait and landscape work; finger drag works | FALSE | Claimed by w0 (`D18-land-w0.md`, in progress, 10:36): `tests/ci/d18-landscape.test.mjs` does not exist yet, no evidence. No single-finger touch pan in `camera-stage-hooks.ts` yet. | `d18-landscape.test.mjs` (844x390 and 740x360: no h-scroll, transport reachable, stage unclipped) plus a touch-drag pan law, red first, wired. | w0 (claimed), w7 for camera-stage edits |
| 5.4 Arabic reads right to left everywhere | PARTIAL | `rtl-arrows` PASS (336 checks): stepper order and mirror, progress fill direction for 41 phone-visible concepts at both widths. In-scene composition (L3) is pinned for dhcp and ports only. Remaining horizontal compositions are not audited. Desktop dhcp/ports scenes stay LTR-locked. Director asked for an AR 390 contact sheet to tick. | Extend L3 pins (grow-only) to the remaining horizontal-sequence scenes: ip-address, mac-address, packets, subnetting, tcp-udp, http-https, tls, firewall, nat, py-* sequence strips, rb-see-think-act. Provide the AR 390 contact sheet in `D18-rtl/VIEWED.md`. | w0 |

## §6 Speed

| Box | Verdict | Remaining gap | Law | Owner |
|---|---|---|---|---|
| 6.1 LCP < 2.5 s, CLS < 0.05, no long task > 200 ms on a mid-range phone, home + 3 lessons | PARTIAL | Two measurements disagree. In `docs/evidence/D/D19/summary.json` the lantern-simulated runs give LCP 3289 to 4169 ms (home) and CLS 0.03 on nat (devtools). The w6 later run (ORDERS 03:15: LCP 1692 to 1952, long tasks 115/126 ms) uses a different method. `perf-budget` only checks the budget numbers, not a live measurement. There is no CI law that measures. The lessons are nat, py-loops and rb-ik only. | Wire `scripts/measure-d19-cwv.mjs` and `measure-step-longtasks.mjs` as a browser law with the pinned profile (CPU 4x, 4G-slow), home plus 3 lessons, fail above budget. Record one agreed profile in `docs/evidence/D/D19/README.md`. | w6 |
| 6.2 offline after first visit | TRUE | `d19-offline` (wired) PASS. Live `tests/pwa-offline.mjs` ALL PASS (SW active, shell cached, landing, overlay and concept page served offline, no page errors). | Optional: wire `test:pwa` into `test:ci` so the live proof is permanent. | w6 |

## §8 The code underneath

| Box | Verdict | Remaining gap | Law | Owner |
|---|---|---|---|---|
| 8.1 `gates:fast` green on `main`; no test weakened | FALSE | Not green on `dev`, and `main` is 157 commits behind `dev`. Reds I reproduced: (a) `gate-motion-map` 8 new findings (rb-sensors dead ideas x7, `guided/py-conditions` unmapped `motion.g#31`); (b) `docs-lint` 42 stale hand-typed counts (docs/team/claims/D17.md and others); (c) `visual-goldens-lint` 4 missing frames (rb-kinematics guided-5 in ar/en x paper/terminal); (d) `scan-file-size` 16 files over budget (py-loops-scene-mobile, py-functions-scene-mobile, terminal-frame 401 lines; ambient/shared 591>540; concept-overlay 584>493; and 10 more); (e) `check-worklog` last entry 28 lines and worklog 237 KB. The tail of `gates:ci` (`git diff --exit-code` after regeneration) was not verified. `typecheck`, `lint` (2 warnings), `test:lazy`, `courses:validate`, `contracts:lint`, `plausibility`, `workflows:lint` pass. | No new test. Fix each red, none by raising a budget or baseline. After that: merge `dev` to `main` (Omar's go-ahead needed). | w8 (CODE lane: file sizes, worklog, docs-lint), w5 (rb-sensors dead ideas), w1 (py-conditions motion), w7 or w5 (rb-kinematics guided-5 goldens), Director (merge) |
| 8.2 rb-kit is the only robot drawing code | PARTIAL | `rb-kit-only` PASS with 8 historical offenders in ALLOWED (shrink-only): RobotGlyph x2 (rb-planning-loop, rb-localization-loop), Rover x2 (rb-slam-loop-parts, rb-sensors-loop-rover), ActMotorGlyph (rb-see-think-act-kit), WheelSpokes x2 (rb-actuators-scene, rb-actuators-scene-mobile), VisionArmPose (rb-vision-scene). | Move each into rb-kit (kit-side augmentation API for the wheel spokes and the 2R arm pose), delete the ALLOWED entry in the same commit. Target 0. | w1 (RobotGlyph x2, Rover slam), w5 (vision, actuators, see-think-act), w8 (rb-sensors rover and the law) |
| 8.3 no Google, trackers or external CDNs | TRUE | `no-external-resources` PASS (702 first-party files scanned, vendored builds load-checked), wired. | — | — |

---

## Top actions by leverage (ordered)

1. **Un-hide nat, vpn, packets, router-switch on the phone** (closes 4.2, most of 5.2; w2/w3).
2. **Teaching text §8 for 28 of 45 concepts** (python 14, networking 13, rb-kinematics) with the grow-only ratchet (3.1; w1/w5).
3. **Green `gates:fast`** (8.1): motion-map, docs-lint, goldens, file-size, worklog (w8, plus w5/w1).
4. **Landscape and finger-drag law** (5.3; w0 + w7).
5. **Finish D18 phone law**: py-sets, rb-planning 360, wire it, contact sheets (5.1; w7).
6. **Label-vs-line law at 1440/390/360 for every concept** (1.2; w4/w7).
7. **Networking field-truth law and D16 PNGs for 14 of 45 concepts** (1.3; w3/w2/w4).
8. **Python phone code panel and vars table law** (1.4; w1).
9. **Step-continuity law and 3 strips** (2.2; w7/w6) and **loop laws for osi, router-switch, vpn, nat** (2.1; w2/w3).
10. **Measure LCP/CLS/long tasks in CI with one agreed profile** (6.1; w6), then **zero the rb-kit ALLOWED list** (8.2).

Not in scope here but unticked: §10 (D20 walkthrough and `RELEASE-NOTES-AR.md` do not exist; `VERSIONS.md` still shows untagged v0.10.0; Omar's phone check).

## Audit notes

- Browser laws cannot build the standalone server inside this nested `.claude/worktrees/` checkout (Next picks the outer `bun.lock` as the workspace root, so `.next/standalone/server.js` lands in a nested path and `ensureStandaloneServer` reports "production build failed"). They were run from a clean copy outside the repo and passed: `a11y-chrome`, `rtl-arrows`, `search-nav-browser`, `lang-toggle`, `terms-pageerror`, `py-phone-focus-camera`. Worth a one-line fix in the harness (not done here, `tests/` is out of bounds for this task).
- `no-external-resources` prints 13k lines. A runner that captures stdout with a 1 MB buffer reports a false FAIL. It exits 0 when run normally.
