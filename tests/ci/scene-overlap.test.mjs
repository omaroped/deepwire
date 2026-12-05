/*
 * SCENE OVERLAP GATE — the automatic overlap law (ORDERS 2026-10-26
 * 15:07 Berlin #2, w4 P0). Replaces eyeballing with a machine check:
 *
 *   For every networking phone scene (the *-scene-mobile-steps.tsx
 *   compositions that render below 640 px — i.e. the 390 phone path),
 *   at AR and EN, take the bounding box of every resolvable TEXT node
 *   (Lbl / Chip label) and the box of every icon, chip body and device
 *   glyph, and fail on any intersection that is not explicitly
 *   allow-listed in ALLOWED below.
 *
 *   Run: bun tests/ci/scene-overlap.test.mjs
 *
 * HOW (no browser): the scene laws in this repo are source-based —
 * there is no jsdom/resvg harness in the test stack (checked before
 * building: zero imports of either across tests/ and scripts/). This
 * gate follows the same zero-browser constraint with a static
 * geometry extractor:
 *   - parse the authored, LITERAL coordinates of each MStep component
 *     (the phone compositions author explicit x/y/size/w/h — the same
 *     literals the per-scene laws already pin);
 *   - resolve `{L.key}` children against the scene's own labels module
 *     (imported directly, both locales — bun runs TS natively);
 *   - box models mirror the shared primitives exactly: Lbl (anchor +
 *     per-script advance model), Chip (explicit w/h or measured+22),
 *     Check/Cross (r=11 · size/18 + stroke), Device (per-kind extents
 *     × scale, from devices.tsx), plus the scene-local glyphs
 *     (MSnoop/MWrapped/MBrowser/MPadlock/MSwatch) in LOCAL_GLYPHS.
 *   - a pair only fails when the boxes intrude > TOL units into each
 *     other on BOTH axes; the metric model is an estimate, so noise
 *     is handled by the explicit allow-list — every entry carries a
 *     why + owner, and a stale entry is debt you can see (L21).
 *
 * RED-BEFORE / GREEN-AFTER (R7): the Director saw the vpn EN s4 check
 * icon covering the "w" of «wrapper removed» in the PNG (ORDERS 14:07).
 * The gate main-run green on today's tip (the open defect sits in
 * ALLOWED, owned by w2, removed when the icon moves), and --selftest
 * machine-checks the detector by re-running vpn with the allow-list
 * bypassed: it MUST fire on exactly that pair, for both locales. That
 * is the red-before proof; the green-after is w2's fix landing and the
 * ALLOWED entry being deleted (the entry text says so).
 *
 * SCOPE: the networking phone scenes (the w2 lane where both
 * 12:07/14:07 misses happened). The py phone compositions author
 * geometry through computed helpers (wrapLines/lerp/flyerAt), so a
 * static extractor cannot model them honestly yet — extending the
 * gate to them is the declared follow-up, not silent scope. New
 * networking scenes are picked up automatically: the file list comes
 * from the filesystem, and a scene with too few resolvable sites
 * trips the coverage floor below.
 *
 * ============================================================
 * P0b — THE CONTAINMENT LAW (ORDERS 2026-10-26 16:49 Berlin, the
 * follow-up the Director pinned on the accepted overlap gate):
 *
 *   a text box must FIT INSIDE its parent card or pill box, at AR
 *   and EN. Both vpn EN s4 defects the Director saw in
 *   w2-vpn-m-en-s4-390.png were containment misses the overlap pair
 *   check cannot see: the MRow value «10.0.1.20» clipped at the
 *   panel card's right edge, and «the reply returns wrapped»
 *   running past BOTH ends of its pill. Both are FIXED (measured-
 *   width pill + shorter EN label); the selftest pins the rejected
 *   geometry as the red-before fixture.
 *
 * THREE checks, all AR+EN, all no-browser (same source-based
 * method the accepted overlap pass uses):
 *
 *   1. BOX containment — for every resolvable text site whose
 *      center falls inside a CARD/PILL box (authored <rect> with
 *      rx and real size; Chip bodies; raw <text> sites count as
 *      text too), the text box must sit inside the box with poke
 *      ≤ CONTAIN_TOL units per axis. CONTAIN_TOL = 4 u ≈ 1.5 px
 *      at the 390 review width (ORDERS 2026-10-29 16:44 (b):
 *      "CONTAIN_TOL=16 is too loose … drop it to ≤4 and handle
 *      exceptions as named allow-list entries") — anything wider
 *      than a flush-pixel graze is a finding; a by-eye-passed
 *      rider lives in ALLOWED as a NAMED entry (debt you can
 *      see), never in the tolerance (debt you cannot). The smallest
 *      containing box wins (a label in a pill inside a card answers
 *      to the pill).
 *
 *   2. PILL fit — a Chip label must fit the chip's own body: the
 *      component's contract is width = measured + 22 u of padding
 *      (text-prims.tsx), so an explicitly authored w that leaves
 *      less than that is the defect the PNG shows.
 *
 *   3. PANEL ROW fit — the MRow flex row (HTML panel card under
 *      the stage): label (shrink-0, 12 px) + gap-3 (12 px) + mono
 *      value (14 px) must fit the card's content width. The card
 *      chain at the 390 review width: overlay px-4 (−32), terminal
 *      frame border (−2), scene section border (−2), MPanel px-3
 *      (−24), card p-4 (−32) + border (−2) ⇒ MROW_BUDGET = 296 CSS
 *      px, measured off concept-overlay.tsx / terminal-frame.tsx /
 *      rb-mobile-stage.tsx. Wider viewports only widen the card,
 *      so pinning 390 pins the review standard exactly.
 *
 *   4. SSR-FLOOR (ORDERS 2026-10-29 16:44, the nat s1/s2 reject) —
 *      an auto-width Chip (no authored w) PAINTS the component's
 *      46u minimum pill until the client measure corrects it
 *      (text-prims.tsx). nat s1/s2 proved the transient is
 *      screenshot-real: nat-s1-ar-zoom.png shows «203.0.113.7»
 *      (~76u rendered) inside the 46u first-paint pill. The law:
 *      a chip with no authored w whose label needs more than
 *      SSR_FLOOR + CONTAIN_TOL must carry an authored w (the
 *      fix order: "size the pill to the measured text (or use
 *      the Chip measure hook)").
 *
 *   5. CONTAINER PAIRS (the packets s5 reject class) — two
 *      card/pill boxes in the same step must NEST (one properly
 *      inside the other) or keep ≥ CONTAIN_TOL clearance;
 *      partial overlap (boundaries crossing) or sub-tolerance
 *      gap = finding. This is the law that sees a pill sitting
 *      on a neighbouring pill/card — invisible to the text
 *      passes above.
 *
 *   6. GLYPH ON CONTAINER (the packets s5 "dot glyph sits on the
 *      card" reject) — icon-class glyphs (Check/Cross/timer dots)
 *      must not sit on or cross a card/pill box. Device/zone
 *      placements are semantic and stay out of this law.
 *
 * SKIPPED-SITES RATCHET (ORDERS 2026-10-29 16:44 (c)): the count
 * of dynamic sites the extractor honestly skips may only go DOWN
 * (SKIPPED_RATCHET below); it grew 111 → 198 when P0b landed —
 * that direction stops here.
 *
 * RED-BEFORE (R7), per ORDERS 2026-10-29 16:44: the gate HOLDS RED on
 * every Director-flagged rejection — the vpn EN s4 pill + panel row
 * (their allow-list entries were REMOVED per (a): an allow-list must
 * never absorb rejection debt), nat s1/s2 «203.0.113.7» (the SSR-floor
 * law), packets s5 (the pair + glyph laws) and the rejected
 * router-switch s4 (route rows + the «الخطة التالية» pill 100×37u into
 * the routing-table card). The selftests pin each firing (and the AR
 * precision strings stay SILENT) so the red cannot rot into silence;
 * the green-after is w2's/w3's fixes landing and these findings
 * disappearing from the live set. The vpn EN s4 pair red-before is
 * FIXTURE-BASED from w2's re-land (the rejected pill/label geometry is
 * patched back and the detector asserts the firings there), because the
 * live defects die with this commit.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NET = path.join(__dirname, "../../src/components/animations/networking");
const TOL = 4; /* units of required intrusion on BOTH axes (overlap pass) */
/* P0b poke tolerance — ORDERS 2026-10-29 16:44 (b): "CONTAIN_TOL=16 is
 * too loose, and 'the Director passed it twice' is not a reason. Drop it
 * to ≤4 and handle exceptions as named allow-list entries." So 4 u ≈ 1.5 px
 * at the 390 review width: anything wider than a flush-pixel graze is a
 * finding; a by-eye-passed rider (the tcp-udp s3 banner's measured 13u)
 * lives in ALLOWED as a NAMED entry with why + owner + deleteWhen — an
 * allow-list entry is debt you can see, a loose tolerance is debt you
 * cannot. */
const CONTAIN_TOL = 4;
const MROW_BUDGET = 296; /* CSS px of MRow content width at the 390 review width (see header) */
const CHIP_PAD = 22; /* the Chip component's own padding contract (text-prims.tsx: width = measured + 22) */
const SSR_FLOOR = 46; /* the Chip component's SSR first-paint minimum (text-prims.tsx: max(46, measured+22)) */
/* The skipped-dynamic-sites ratchet (ORDERS 2026-10-29 16:44 (c)): the
 * count may only go DOWN. Pinned at the post-(c) run of this round;
 * lower it as sites get resolved (map unrolls, helper evals), never
 * raise it — a number that can go up is not a ratchet. */
const SKIPPED_RATCHET = 57; /* 142 → 120: P0b-unroll scene 1 (tcp-udp) resolved all 23 of its skips (ORDERS 2026-10-30 02:50); strict-mode attr-name lookbehind reclassified 1 mac-address site from a wrong suffix-match resolution to an honest skip — net −22. 120 → 108: P0b-unroll scene 2 (ports) resolved 12 — 2 circle + 2 rect + 2 text + 2 chip positions via map-unroll/helper-inline/strict-parseAttrs, 3 lbl-label via the static Dispatch unroll, 1 glyph-pos by removing the dead MSwatch model (the panel HTML swatches have no SVG coords — the panel is the MRow laws' domain). 4 sites stay honest skips: the s2 bit-grid rect + digit text and the climbing counter are runtime-animated (stepT), and the s5 incoming-port text is sel-driven — nothing static can model them without guessing. 120 → 95: P0b-unroll scene 3 (mac-address) resolved all 13 — module-level data tables now ride into every step's map expansion (PAIRS/SSIDS/NET_STOPS live OUTSIDE the step bodies; the per-step scan never saw them), object-literal values bind L.* refs verbatim, step-const decls evaluate through known-const substitution (startX/cx chains), the MRow strip no longer eats a template's closing brace, literal comparisons (i < 3) + numeric-truthy ternary folds join evalArith, and PAIR_BITS[i] expands over the now-authored literal bit rows (indexed-receiver form). Scene fixes (w3's file, disclosed): the 3 network-row bullets removed and the radar's outer ring 130→92 shrunk per law 6 (glyph on card). 95 → 85: P0b-unroll scene 4 (ip-address) resolved 10 of 12 gate-side — ZERO scene edits (the render is untouched): the round-3.5 const-expression evaluator (ternary decls on bound indices, modulo, numeric-array indexing rowY[row], Math.pow weight labels) + bare numeric text children ({192}) resolve the octet/binary/split rows; the 2 honest skips are the s5 sandbox's live React-state texts ({join(octets)} — the displayed IP changes as the learner taps). 85 → 74: P0b-unroll scene 5 (http-https) resolved all 11 gate-side — ZERO scene edits: the round-4 bare-L.*-element binding ([L.hostRow, L.agentRow, L.langRow].map — the header rows) rides the same verbatim rule the object values got in round 3; the strict positions + helper forms resolve the rest (texts 17 → 44, pairs 6 → 62). 74 → 63: P0b-unroll scene 6 (tls) resolved all 9 gate-side — ZERO scene edits, plus 2 nat sites the same resolveChild fixes resolved at the legacy level (19 → 17). The round-5 machinery: literal TAILS after ${…} interpolations append verbatim (with L.* resolution), leading-${ templates (no prefix) walk correctly (the "$" of "${" is the opener, not content — the "$Finished·$server" artifact class), backtick template CHILDREN stay ONE expr for the segs path (depth-0-only ${ detection — the tcp-udp contract), JSX whitespace law (same-line " " is one space, newline buffers vanish), parseAttrs' label strip keeps template braces (the third strip copy), type-annotated array decls collect (BYTES: Array<[number,number,number]>), destructured callback params parse balanced (([bx, by, bw], i) ⇒), and EMPTY parsed arrays refuse expansion (a degenerate 0-element model must not vanish sites — the ports bits rect keeps its honest skip). 63 → 57: P0b-unroll scene 8 (packets) resolved all 6 gate-side — ZERO scene edits (the render is untouched): packets joined UNROLLED_SLUGS and rounds 1-6 resolved the Anatomy header rows (fields.map over L.*-label objects — the round-3 verbatim rule carries label: L.srcLabel raw), the Reorder arrivals/slots maps and the SCATTER tiles immediately; the round-7 INDEXED-ARRAY-ELEMENT binding resolved the last 2 — routers.map((r, i) => <circle cx={r[0]} cy={r[1]} … />) over Array<[number,number]> binds each LITERAL in-bounds index to its cell (a direct scoped rewrite — replaceParamWord's \b-word regex cannot carry name[k] tokens); a bare r usage, an out-of-bounds index or an opaque cell still refuses. The 6 router dots join the glyph class (filled dots, not rings — no new targets). Never add an ALLOWED entry, never raise this number. */

/* ---------- scene discovery: every *-scene-mobile-steps.tsx ---------- */
const stepFiles = fs.readdirSync(NET).filter((f) => f.endsWith("-scene-mobile-steps.tsx")).sort();

/* ---------- scene-local glyph box models (local units, half-extents around the anchor) ----------
 * Read from each component definition; {dx,dy} shifts the box center off the anchor. */
const LOCAL_GLYPHS = {
  vpn: {
    MSnoop: { hw: 22 * 1.9 + 1.5, hh: 14 * 1.9 + 1.5 }, /* ellipse rx22 ry14, scale 1.9 */
    MWrapped: { hw: 34 * 1.7 + 1.5, hh: 17 * 1.7 + 1.5 }, /* 68×34 rect, scale 1.7 */
  },
  "http-https": {
    /* MBrowser is a CARD (a browser window: URL bar + body live inside it
     * by design — the same class as the rect cards, which are not
     * targets). Its icon-part MPadlock IS a target. */
    MPadlock: { hw: 9.2 * 2 + 1.5, hh: 13 * 2 + 1.5 }, /* 16×26 body+shackle, scale 2 */
  },
  /* ports: no local glyphs. The MSwatch entry modeled the panel's HTML
   * color swatches as SVG-positioned glyphs — they are flex-row items in
   * MPanel with NO x/y (unresolvable by design → a permanent glyph-pos
   * skip). Removed in the ports unroll (scene 2): the panel is governed
   * by the MRow/panel laws, the stage by the six laws. */
};

/* ---------- Device extents per kind (local units, from devices.tsx, + stroke pad) ---------- */
const DEVICE_EXTENTS = {
  pc: { hw: 23.5, hhTop: 21.5, hhBot: 27.5 },
  laptop: { hw: 31.5, hhTop: 21.5, hhBot: 21.5 },
  phone: { hw: 12.5, hhTop: 21.5, hhBot: 21.5 },
  server: { hw: 21.5, hhTop: 25.5, hhBot: 25.5 },
  router: { hw: 27.5, hhTop: 33.5, hhBot: 15.5 }, /* antenna tips reach -30·scale */
  switch: { hw: 27.5, hhTop: 13.5, hhBot: 13.5 },
  cloud: { hw: 29.5, hhTop: 24.5, hhBot: 23.5 },
  db: { hw: 19.5, hhTop: 23.5, hhBot: 21.5 },
  globe: { hw: 23.5, hhTop: 23.5, hhBot: 23.5 },
  robot: { hw: 23.5, hhTop: 30.5, hhBot: 13.5 },
};

/* ---------- the explicit allow-list (why + owner, or it does not belong here) ---------- */
/* OVERLAP entries: text: the resolved string, or "L:<key>" when resolved
 * through the labels module. target: "<Kind>@<x>,<y>" for primitives.
 * CONTAINMENT entries (P0b): kind:"box"|"mrow", target = the container
 * description. Every entry carries why + owner; a stale entry is debt
 * you can see (L21). */
/* The vpn EN s4 OVERLAP entry (Check@604,172 ∩ «wrapper removed», ORDERS
 * 14:07) was DELETED per its own text: w2's fix landed (1b69c90 — Law 7c,
 * icon 590 / label 782, re-shot AR+EN). The red-before proof lives on in
 * the selftest below, which re-runs the detector on the documented
 * rejected geometry. */
/* The TWO vpn EN s4 CONTAINMENT entries (the pill contract + the panel
 * row — the ORDERS 16:49 L11 rejection debt) were DELETED per ORDERS
 * 2026-10-29 16:44 (a): "An allow-list must never absorb rejection debt.
 * Remove those entries so the gate goes red until w2's fix lands." The
 * gate now HOLDS RED on those two firings (and on nat s1/s2 + packets s5
 * — the other L10 rejects — via the ssrfloor/rects/glyph laws) until the
 * fixes land; the selftests pin the exact firings so the red cannot
 * rot into silence. The TWO packets EN pill entries (L:retransmitAsk /
 * L:replacement) died with w2's re-land (fcb40d4): the chips take
 * explicit calibration-table widths (w=396 / w=364) and the replacement
 * label drops its «fresh route» tail — the amber dashed route IS the
 * fresh route. The three
 * router-switch MStepFlood pill entries died with w2's L21 batch (this
 * commit): broadcastMsg w=386 re-seated y=236; fenceLabel w=444 — the
 * gate's own metric (EN 417.2 + 22 = 439.2) sized them. */
const ALLOWED = [
  /* the nat s1/s2 SSR-floor transfer entries were DELETED: w3's 16:44 redo
   * landed (9f76fd7 — the pills author w from the CHIP_W_* literals) and
   * their deleteWhen is satisfied; the red-before story stands in P0b round
   * 2's review and w3's green-after pin below. */
  {
    scene: "tcp-udp", step: "MStepReliability", locale: "en", kind: "box",
    text: "L:timeoutSilence", target: "rect@60,348 840×68",
    why: "ORDERS 2026-10-29 16:44 (b): the s3 silence banner string measures 22.79em (canvas) in the 840u hairline banner — pokes ~13u per end, invisible at the review width and passed by eye twice (16:49 + 16:44 kept the scene ACCEPTED); under CONTAIN_TOL=4 it is a NAMED rider, not a loose tolerance — re-measure on any banner edit",
    owner: "w2", deleteWhen: "any geometry or copy change to the s3 banner (re-shoot then)",
  },
  /* ---- riders surfaced by CONTAIN_TOL 16 → 4 (ORDERS 2026-10-29 16:44 (b)):
   * by-eye-passed flush pokes, now NAMED entries instead of tolerance ---- */
  {
    scene: "http-https", step: "MStepHttps", locale: "en", kind: "box",
    text: "L:scrambled", target: "rect@360,150 300×180",
    why: "first firing under CONTAIN_TOL=4: the EN scrambled-line label pokes 7.6u (≈2.9px) past the card — flush-pixel territory, scene ACCEPTED at review; named per (b)",
    owner: "w2", deleteWhen: "any geometry or copy change to the https card (re-measure then)",
  },
  {
    scene: "http-https", step: "MStepHttps", locale: "ar", kind: "box",
    text: "L:scrambled", target: "rect@360,150 300×180",
    why: "same rider as the EN entry — AR measures 9.8u under the shaping model",
    owner: "w2", deleteWhen: "same as the EN entry",
  },
  {
    scene: "mac-address", step: "MStepLocal", locale: "en", kind: "box",
    text: "L:tableRowLaptop", target: "rect@250,124 670×126",
    why: "first firing under CONTAIN_TOL=4: the EN laptop row pokes 7.6u (≈2.9px) past its table card — flush-pixel territory, scene ACCEPTED at review; named per (b)",
    owner: "w2", deleteWhen: "any geometry or copy change to the local table (re-measure then)",
  },
  {
    scene: "mac-address", step: "MStepLocal", locale: "ar", kind: "box",
    text: "L:tableRowLaptop", target: "rect@250,124 670×126",
    why: "same rider as the EN entry — AR measures 9.8u under the shaping model",
    owner: "w2", deleteWhen: "same as the EN entry",
  },
  /* ---- by-design container/glyph geometry the new pair laws see (all in
   * Director-ACCEPTED frames): documented here so the laws stay general ---- */
  {
    scene: "dhcp", step: "MStepOffer", locale: "en", kind: "glyph",
    text: "Dot@160,306", target: "rect@110,232 740×294",
    why: "the bundle row's own bullet dot (r=4.5, fill=b.color) inside the offer card — part of the row composition, not an overlay",
    owner: "w2", deleteWhen: "the bundle rows change shape (re-check then)",
  },
  {
    scene: "dhcp", step: "MStepOffer", locale: "en", kind: "glyph",
    text: "Dot@160,306", target: "rect@140,286 680×40",
    why: "the bundle row's own bullet dot inside its OWN row rect (the extractor's leading-term eval sees the i=0 row) — by construction",
    owner: "w2", deleteWhen: "the bundle rows change shape (re-check then)",
  },
  {
    scene: "dhcp", step: "MStepRequest", locale: "en", kind: "glyph",
    text: "Check@196,507", target: "rect@150,478 660×58",
    why: "the green ✓ badge INSIDE the official-lease card — the card's own design (rect+check+label composed as one)",
    owner: "w2", deleteWhen: "the official-lease card changes shape (re-check then)",
  },
  {
    scene: "firewall", step: "MStepRules", locale: "en", kind: "glyph",
    text: "Check@600,290", target: "rect@60,172 600×250",
    why: "the rule-matched ✓ inside the rules card — the card's own design, not an overlay",
    owner: "w2", deleteWhen: "the rules card changes shape (re-check then)",
  },
  {
    scene: "http-https", step: "MStepHttps", locale: "en", kind: "rects",
    text: "Chip@510,150", target: "rect@360,150 300×180",
    why: "the violet «tunnel» badge pinned ON the card's top edge (chip y 121..179 vs card y1=150 — half above, half below), centered — badge design, scene ACCEPTED",
    owner: "w2", deleteWhen: "the badge or the card moves (re-check then)",
  },
  {
    scene: "mac-address", step: "MStepTwoCards", locale: "en", kind: "glyph",
    text: "Check@874,308", target: "rect@440,288 480×168",
    why: "the gold ✓ at the MAC card's top-right corner, crossing the edge by ~5u — corner-badge design, scene ACCEPTED",
    owner: "w2", deleteWhen: "the MAC card or the check moves (re-check then)",
  },
  {
    scene: "mac-address", step: "MStepLocal", locale: "en", kind: "glyph",
    text: "Dot@470,326", target: "rect@36,64 888×284",
    why: "the blue legend dot (r=7) inside the local-table card — part of the legend composition",
    owner: "w2", deleteWhen: "the legend changes (re-check then)",
  },
  {
    scene: "mac-address", step: "MStepLocal", locale: "en", kind: "glyph",
    text: "Dot@770,326", target: "rect@36,64 888×284",
    why: "the green legend dot (r=7) inside the local-table card — same legend composition",
    owner: "w2", deleteWhen: "the legend changes (re-check then)",
  },
  {
    scene: "subnetting", step: "MStepOne", locale: "en", kind: "glyph",
    text: "Dot@480,296", target: "rect@60,125 880×335",
    why: "the red borrowed-bits marker dot (r=10) inside the subnet map card — part of the map composition; re-measured 2026-10-30 (w2 un-hide: the card widened 840→880 to contain the /24 · 256 chip rider, deleted then — the dot box 470..490 × 286..306 stays ≥ 40 u inside every card edge)",
    owner: "w2", deleteWhen: "the map changes (re-check then)",
  },
  {
    scene: "tcp-udp", step: "MStepReliability", locale: "en", kind: "glyph",
    text: "Cross@452,322", target: "Chip@330,282",
    why: "the body-level sibling of the two allow-listed graze entries below (the seq pill's box grazes the Cross circle 11×8.3u) — same listed graze at container scale, review PNGs show glyph clearance",
    owner: "w2", deleteWhen: "any geometry change to the pill or the Cross (re-measure then)",
  },
  {
    scene: "vpn", step: "MStepTunnel", locale: "en", kind: "rects",
    text: "Chip@480,204", target: "rect@230,236 500×110",
    why: "the violet «tunnel» chip hangs 3u above its tunnel card (y2=233 vs card y1=236) — reads as attached by design, scene ACCEPTED; named so the pair law stays general",
    owner: "w2", deleteWhen: "the chip or the tunnel card moves (re-measure then)",
  },
  {
    scene: "ports", step: "MStepWhy", locale: "ar", kind: "overlap",
    text: "L:device", target: "Device:pc@600,170",
    why: "found when the Device quote-strip fix let literal-kind devices resolve (P0b round 2): the AR device label's box grazes the pc glyph's bounding box 91.7×4.3u — 4.3u on y is the box model's stroke-pad territory and the frame is Director-ACCEPTED; AR-only (the AR half-height model is 0.68 vs EN 0.62) — re-measure if the label or the device moves",
    owner: "w2", deleteWhen: "any geometry change to the why-step device row (re-measure then)",
  },
  {
    scene: "vpn", step: "MStepOpen", locale: "en", kind: "overlap",
    text: "L:cafe", target: "Device:router@330,128",
    why: "found when the Device quote-strip fix let literal-kind devices resolve (P0b round 2): the café label's box meets the router glyph's bounding box 7.6×29.8u — the router extents reach 33.5u up for the antenna tips while the visible body is clear; Director-ACCEPTED frame — re-measure if either moves",
    owner: "w2", deleteWhen: "any geometry change to the open-step café or router (re-measure then)",
  },
  {
    scene: "vpn", step: "MStepUnwrap", locale: "en", kind: "glyph",
    text: "Check@590,172", target: "rect@554,136 398×72",
    why: "Law 7c's re-positioned check (ORDERS 14:07 fix, icon 590 / label 782) lives INSIDE the unwrap card by design — the card composes icon + label; the glyph law flags any icon-on-card, so the reviewed design is named here",
    owner: "w2", deleteWhen: "the unwrap card or the check changes geometry (re-check then)",
  },
  {
    scene: "mac-address", step: "MStepOui", locale: "ar", kind: "pill",
    text: "L:serialChip", target: "Chip@720,300",
    why: "found by this law (P0b, first run): the AR serial label + 22u exceeds the chip's authored w=430 by 30.3u — label renders on the stroke; the 14:07 re-shoot review passed it by eye, the contract law is stricter",
    owner: "w2", deleteWhen: "the chip w fits the AR label + 22u (or the label shrinks)",
  },
];

/* ---------- text metrics v2 — measured, not eyeballed ---------- */
const AR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
/* Per-character advances (em at 100px) measured OFFLINE from the exact
 * woff2 files the app ships, via playwright canvas measureText —
 * scripts/team/font-calibration.mjs (run it after any font change).
 * One Latin table serves SVG labels and the HTML panel: IBM ships the
 * same Latin glyphs in Plex Sans and Plex Sans Arabic (measured equal).
 * Weight mapping: faces shipped are 400/600/700 — the Chip's weight 500
 * renders as 400 (CSS matching descends), so <550 → ADV400, ≥550 → ADV700
 * (600 renders its own face; 700 is the close, slightly-wide stand-in —
 * the safe direction for containment). Arabic: isolated-form advances ×
 * AR_SHAPING — connected script is narrower; canvas-shaped/isolated
 * ratios measured 0.79–1.00 across the scene strings, 0.85 is the
 * conservative middle. The selftest pins the calibration trio. */
const ADV400 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.53,b:0.58,c:0.5,d:0.58,e:0.55,f:0.32,g:0.53,h:0.57,i:0.25,j:0.25,k:0.53,l:0.27,m:0.87,n:0.57,o:0.56,p:0.58,q:0.58,r:0.37,s:0.49,t:0.35,u:0.57,v:0.49,w:0.77,x:0.51,y:0.5,z:0.46,A:0.64,B:0.65,C:0.62,D:0.67,E:0.58,F:0.56,G:0.7,H:0.71,I:0.4,J:0.51,K:0.63,L:0.5,M:0.81,N:0.71,O:0.71,P:0.61,Q:0.71,R:0.64,S:0.58,T:0.57,U:0.68,V:0.61,W:0.89,X:0.61,Y:0.59,Z:0.58," ":0.24,".":0.27,",":0.27,":":0.29,";":0.29,"·":0.33,"!":0.28,"?":0.48,"'":0.24,"’":0.27,"(":0.34,")":0.34,"[":0.32,"]":0.32,"/":0.38,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.8,"«":0.51,"»":0.51,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
const ADV700 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.57,b:0.61,c:0.52,d:0.61,e:0.56,f:0.36,g:0.55,h:0.6,i:0.29,j:0.29,k:0.58,l:0.3,m:0.89,n:0.6,o:0.56,p:0.61,q:0.61,r:0.4,s:0.5,t:0.38,u:0.6,v:0.54,w:0.84,x:0.56,y:0.53,z:0.52,A:0.69,B:0.67,C:0.65,D:0.7,E:0.61,F:0.59,G:0.72,H:0.72,I:0.43,J:0.56,K:0.7,L:0.53,M:0.82,N:0.72,O:0.71,P:0.66,Q:0.71,R:0.67,S:0.62,T:0.58,U:0.69,V:0.65,W:0.97,X:0.67,Y:0.65,Z:0.61," ":0.24,".":0.31,",":0.31,":":0.33,";":0.33,"·":0.36,"!":0.32,"?":0.5,"'":0.27,"’":0.3,"(":0.34,")":0.34,"[":0.33,"]":0.33,"/":0.46,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.9,"«":0.56,"»":0.56,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
const ARADV = { "ا":0.22,"ب":0.84,"ت":0.84,"ث":0.84,"ج":0.59,"ح":0.59,"خ":0.59,"د":0.47,"ذ":0.47,"ر":0.27,"ز":0.27,"س":1.13,"ش":1.13,"ص":1.25,"ض":1.25,"ط":0.78,"ظ":0.78,"ع":0.6,"غ":0.6,"ف":0.9,"ق":0.72,"ك":0.75,"ل":0.66,"م":0.56,"ن":0.66,"ه":0.45,"و":0.46,"ي":0.73,"ء":0.39,"ئ":0.73,"ؤ":0.46,"آ":0.22,"أ":0.22,"إ":0.22,"ة":0.45,"ى":0.73 };
const AR_SHAPING = 0.85;
const FALLBACK_ADV = 0.54;
let unmodeled = new Set(); /* honesty counter: chars outside the measured tables */
function textWidthUnits(s, size, weight) {
  const table = (weight ?? 400) >= 550 ? ADV700 : ADV400;
  let units = 0;
  for (const ch of s.replace(DIACRITICS, "")) {
    if (AR.test(ch)) units += (ARADV[ch] ?? FALLBACK_ADV) * AR_SHAPING;
    else { const a = table[ch]; if (a == null) unmodeled.add(ch); units += a ?? FALLBACK_ADV; }
  }
  return units * size;
}
function textBox(el) {
  const w = textWidthUnits(el.text, el.size, el.weight ?? 400);
  const halfH = (AR.test(el.text) ? 0.68 : 0.62) * el.size;
  let x1 = el.x - w / 2, x2 = el.x + w / 2;
  if (el.anchor === "start") { x1 = el.x; x2 = el.x + w; }
  else if (el.anchor === "end") { x1 = el.x - w; x2 = el.x; }
  return { x1, x2, y1: el.y - halfH, y2: el.y + halfH };
}

/* ---------- source parsing ---------- */
function stripBlockComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, "");
}

/* ---------- constant tables: scenes author geometry through named consts ----------
 * nat (and friends) place elements at M_PACKET_X-style constants imported from
 * sibling modules. One level of resolution: same-file `const NAME = 123|"str";`
 * plus simple `export const NAME = 123|"str";` in locally imported ./modules.
 * Computed values (objects, arrow fns, template strings) stay unresolved —
 * their sites are skipped and counted, never guessed. */
function collectConsts(slug, stepsSrc) {
  const num = new Map(), str = new Map();
  const scan = (src, re) => {
    for (const m of src.matchAll(re)) {
      if (m[2] != null) str.set(m[1], m[2]);
      else if (m[3] != null) num.set(m[1], Number(m[3]));
    }
  };
  scan(stepsSrc, /^const (\w+) = (?:"([^"]*)"|(-?\d+(?:\.\d+)?));/gm);
  for (const m of stepsSrc.matchAll(/import \{([^}]+)\} from "(\.\/[^".][^"]*)";/g)) {
    const names = m[1].split(",").map((s) => s.trim().split(" as ")[0].trim()).filter(Boolean);
    const modPath = path.join(NET, m[2] + ".ts");
    if (!fs.existsSync(modPath)) continue;
    const modSrc = stripBlockComments(fs.readFileSync(modPath, "utf8"));
    for (const n of names) {
      const def = modSrc.match(new RegExp(`^export const ${n} = (?:"([^"]*)"|(-?\\d+(?:\\.\\d+)?));`, "m"));
      if (!def) continue;
      if (def[1] != null) str.set(n, def[1]);
      else num.set(n, Number(def[2]));
    }
  }
  return { num, str };
}
/* attr-name lookbehind: `y=` must never match inside `key=` / `cx=` —
 * the unroll's map expansion turns key={i} into key={0} and a suffix
 * match would read the KEY as the geometry (the rect@560,0 class) */
const ATTR_LB = "(?<![A-Za-z0-9_$])";

function makeAttrNum(consts, strict = false) {
  return (attrs, name) => {
    if (strict) {
      /* P0b-unroll strict mode: a brace attr is an EXPRESSION — bind known
       * numeric consts, then literal-arithmetic only. The legacy path
       * partial-matched `x={560 + i * 84}` as 560 (a silent mis-model);
       * strict returns null (honest skip) for anything not fully literal. */
      const expr = attrs.match(new RegExp(`${ATTR_LB}${name}=\\{([^{}]+)\\}`));
      if (expr) {
        /* round-6 (router-switch): a MEMBER of a collected step-local object
         * const (`x={SW.x}`) resolves only when that member is a literal
         * number; anything else falls through to literal arithmetic (null →
         * honest skip) — never guessed. */
        const member = expr[1].trim().match(/^(\w+)\.(\w+)$/);
        if (member) {
          const cell = consts.obj?.get(member[1])?.[member[2]];
          if (cell?.num != null) return cell.num;
        }
        const e = expr[1].replace(/([A-Za-z_$][\w$]*)/g, (id) => (consts.num.has(id) ? `(${consts.num.get(id)})` : id));
        return evalArith(e);
      }
      const bare = attrs.match(new RegExp(`${ATTR_LB}${name}=(-?\\d+(?:\\.\\d+)?)`));
      return bare ? Number(bare[1]) : null;
    }
    const m = attrs.match(new RegExp(`${ATTR_LB}${name}=\\{?(-?\\d+(?:\\.\\d+)?)\\}?`));
    if (m) return Number(m[1]);
    const c = attrs.match(new RegExp(`${ATTR_LB}${name}=\\{(\\w+)\\}`));
    if (c && consts.num.has(c[1])) return consts.num.get(c[1]);
    return null;
  };
}
function attrRaw(attrs, name) {
  const m = attrs.match(new RegExp(ATTR_LB + name + '=\\{?("[^"]*"|`[^`]*`|[^\\s/>]+)\\}?'));
  return m ? m[1] : null;
}

/* resolve a JSX child / label expression to a string for one locale,
 * or null when any part is a non-label expression (dynamic site) */
function resolveChild(raw, labels, locale, consts, ctx) {
  if (raw == null) return null;
  let s = raw;
  if (s.startsWith("{") && s.endsWith("}")) s = s.slice(1, -1);
  /* round-5 (tls): a template CHILD arrives backtick-quoted ({`…`}) — the
   * delimiters are not content; strip them before the ${ walk (the old
   * tail-rejection hid this by failing the whole site). */
  if (s.startsWith("`") && s.endsWith("`") && s.length >= 2) s = s.slice(1, -1);
  if (!s.includes("{")) {
    /* P0b fix (round 2, ORDERS 2026-10-29): attr-path expressions arrive
     * brace-stripped (parseAttrs label=, MRow label/value=) — a bare L.key
     * there used to fall through to PLAIN TEXT (fixed in round 1); the same
     * fall-through hit BARE STRING CONSTS: nat's Chip label={PUB_IP} was
     * modeled as the literal «PUB_IP» (6 chars ≈ 50u) instead of the real
     * «203.0.113.7» (~96u) — exactly how the nat s1/s2 SSR-floor defect
     * stayed invisible to the pill passes. Resolve bare const identifiers
     * here; anything else that is not plain text stays an honest skip. */
    const bareKey = s.trim().match(/^L\.(\w+)$/);
    if (bareKey) return resolveKey(bareKey[1], labels, locale, consts);
    const bareConst = s.trim().match(/^(\w+)$/);
    if (bareConst && consts.str.has(bareConst[1])) {
      if (ctx) ctx.constKey = bareConst[1];
      return consts.str.get(bareConst[1]);
    }
    const quoted = s.trim().match(/^"([^"]*)"$/);
    if (quoted) return quoted[1].length ? quoted[1] : null; /* a fully-quoted literal IS its content (helper-arg substitution, P0b-unroll) */
    return s.trim().length ? s.trim() : null; /* plain text */
  }
  /* template / JSX expression: walk chunks */
  let out = "";
  /* split into literal and {expr} parts. Round-5 (tls): "${" is ONE
   * interpolation opener — the old char walk pushed the "$" as literal
   * text, so a template STARTING with ${ resolved as "$Finished · $server"
   * (the prefix-less form the tail fix let through). */
  const parts = [];
  let buf = "";
  let depth = 0;
  /* JSX whitespace law: a whitespace-only buffer containing a NEWLINE is
   * removed; same-line whitespace runs collapse to ONE space (the octet
   * template's " " between exprs is real width — "Octet 1", not "Octet1") */
  const pushLit = () => {
    if (!buf.length) return;
    if (buf.includes("\n")) { buf = ""; return; }
    const lit = buf.replace(/[ \t]+/g, " ");
    if (lit.trim().length || lit === " ") parts.push({ lit });
    buf = "";
  };
  for (let si = 0; si < s.length; si++) {
    const ch = s[si];
    /* "${" opens a top-level interpolation ONLY at depth 0 — inside an
     * expression container (depth ≥ 1) a backtick template body is ONE
     * expr and its ${…} seams ride to the segs path (the contract the
     * tcp-udp unroll was built on); the depth-0 form is the prefix-less
     * template the round-5 tail fix let through. */
    if (ch === "$" && s[si + 1] === "{" && depth === 0) {
      pushLit();
      depth++;
      si++;
      continue;
    }
    if (ch === "{") { depth++; if (depth === 1) { pushLit(); continue; } }
    if (ch === "}") { depth--; if (depth === 0) { parts.push({ expr: buf }); buf = ""; continue; } }
    buf += ch;
  }
  pushLit();
  if (depth !== 0) return null;
  for (const p of parts) {
    if (p.lit != null) { out += p.lit.trim(); continue; }
    const e = p.expr.trim().replace(/^`|`$/g, "");
    /* literal ARITHMETIC is its own content — ${0 + 1} → "1" (the round-5
     * parts-walk hands exprs without the ${ seam the segs path needs; the
     * tcp-udp datagram labels and the ip octet counters ride this) */
    const partAv = evalArith(e);
    if (partAv != null) { out += String(partAv); continue; }
    /* a bare string-const identifier: label={PUB_IP} */
    const bareConst = e.match(/^(\w+)$/);
    if (bareConst && consts.str.has(bareConst[1])) {
      if (ctx) ctx.constKey = bareConst[1];
      out += consts.str.get(bareConst[1]);
      continue;
    }
    /* split the expression on template seams: `txt ${L.k} txt` */
    const segs = e.split(/\$\{/);
    let segOut = "";
    for (let i = 0; i < segs.length; i++) {
      let seg = segs[i];
      if (i > 0) {
        const close = seg.indexOf("}");
        if (close === -1) return null;
        const inner = seg.slice(0, close).trim();
        seg = seg.slice(close + 1);
        const av = evalArith(inner);
        if (/^L\.\w+$/.test(inner)) segOut += resolveKey(inner.slice(2), labels, locale, consts);
        else if (av != null) segOut += String(av); /* literal arithmetic on bound map indices (P0b-unroll): `datagram ${0 + 1}` */
        else if (/^(\w+)$/.test(inner) && consts.str.has(inner)) segOut += consts.str.get(inner);
        else return null; /* unknown expression */
        /* round-5 (tls): the LITERAL TAIL after this interpolation's closing
         * brace rides in the same seg (`${L.sendsLabel}: A = g^a`) — it is
         * authored literal text; append it verbatim instead of failing the
         * whole template. The split on ${ consumed every interpolation, so
         * the tail holds no more expressions. */
        segOut += seg.replace(/[`"]/g, "").replace(/L\.(\w+)/g, (mm2, k2) => resolveKey(k2, labels, locale, consts) ?? mm2);
        continue;
      } else if (segs.length > 1) {
        /* i=0 of a multi-seg template: the literal text before the first
         * interpolation ("datagram " in `datagram ${i + 1}`) — the old
         * walk returned null here, which made every template label an
         * honest skip even after the unroll bound its index */
        segOut += seg.replace(/[`"]/g, "");
        continue;
      }
      /* a bare L.key segment, or literal text around it */
      const bare = seg.match(/^(?:\s*)L\.(\w+)(?:\s*)$/);
      if (bare) { segOut += resolveKey(bare[1], labels, locale, consts); continue; }
      /* a LITERAL-indexed string-tuple label (L.portTags[3]) — the unroll has
       * already bound the map index; an out-of-range or non-string cell refuses */
      const idxd = seg.match(/^(?:\s*)L\.(\w+)\[(\d+)\](?:\s*)$/);
      if (idxd) {
        const arr = labels?.[locale]?.[idxd[1]];
        const cell = Array.isArray(arr) ? arr[Number(idxd[2])] : undefined;
        if (typeof cell !== "string") throw new SkipSite(`unresolved label cell L.${idxd[1]}[${idxd[2]}]`);
        segOut += cell; continue;
      }
      const withKey = seg.split(/L\.(\w+)/);
      if (withKey.length > 1) {
        segOut += withKey[0].replace(/[`"]/g, "");
        for (let j = 1; j < withKey.length; j += 2) {
          segOut += resolveKey(withKey[j], labels, locale, consts);
          segOut += (withKey[j + 1] ?? "").replace(/[`"]/g, "");
        }
        continue;
      }
      const innerConst = seg.match(/^(\w+)$/);
      if (innerConst && consts.str.has(innerConst[1])) { segOut += consts.str.get(innerConst[1]); continue; }
      const qseg = seg.match(/^"([^"]*)"$/);
      if (qseg) { segOut += qseg[1]; continue; } /* a fully-quoted segment IS its content (helper-arg substitution) */
      if (seg.replace(/[`"\s]/g, "").length) return null; /* unknown expression */
    }
    out += segOut;
  }
  return out.length ? out : null;
}
function resolveKey(key, labels, locale, consts) {
  const v = labels?.[locale]?.[key];
  if (typeof v !== "string") {
    if (consts?.str.has(key)) return consts.str.get(key);
    throw new SkipSite(`unresolved label key L.${key}`);
  }
  return v;
}
class SkipSite extends Error {}

/* HTML-side widths for the MRow law (CSS px at the row's authored font
 * sizes) — same measured tables (the panel body font's Latin IS this
 * Latin; AR labels get the shaping factor). The trio pins both sides:
 * the EN vpn s4 label overflows the 296px card, the AR one fits. */
function htmlTextWidthPx(s, size) {
  let units = 0;
  for (const ch of s.replace(DIACRITICS, "")) {
    if (AR.test(ch)) units += (ARADV[ch] ?? FALLBACK_ADV) * AR_SHAPING;
    else { const a = ADV400[ch]; if (a == null) unmodeled.add(ch); units += a ?? FALLBACK_ADV; }
  }
  return units * size;
}
function monoWidthPx(s, size) {
  return [...s.replace(DIACRITICS, "")].length * 0.6 * size; /* JBM 700 digit advance, measured */
}

/* physical anchor per locale — NO flip: the Lbl primitive flips start/end
 * for rtl strings precisely so the rendered BOX stays where the forced-LTR
 * era put it (text-prims.tsx Q3.2: "Flipping start/end for rtl keeps the
 * box exactly where the forced-LTR era put it"). An authored anchor="start"
 * therefore means box [x, x+w] in BOTH locales; the model maps authored
 * anchors straight through. (An earlier draft flipped AR start/end here
 * and produced three false AR findings — the selftest's AR precision
 * pins now guard this.) */
function physAnchor(anchor, _text) {
  return anchor;
}

function parseAttrs(attrSrc, labels, locale, consts, strict = false) {
  /* P0b-unroll round 2 (ports): the callers ALWAYS passed strict — the
   * signature dropped it, so every Lbl/Chip/Device/glyph position still
   * went through the legacy partial-match (`y={84 + 92}` read as 84, the
   * exact "silent mis-model" the strict branch documents). Forwarding it
   * here makes the strict contract real for every element kind. */
  const num = makeAttrNum(consts, strict);
  const el = { locale };
  el.x = num(attrSrc, "x");
  el.y = num(attrSrc, "y");
  el.size = num(attrSrc, "size") ?? num(attrSrc, "fontSize");
  el.weight = num(attrSrc, "weight");
  el.scale = num(attrSrc, "scale");
  const anchor = attrRaw(attrSrc, "anchor");
  el.anchor = anchor ? anchor.replace(/["{}]/g, "") : "middle";
  /* the kind attr feeds DEVICE_EXTENTS[kind] — strip the quotes/braces
   * attrRaw keeps (a literal kind="laptop" used to stay "laptop"-with-quotes
   * and miss the table, skipping EVERY literal Device — the biggest skip
   * bucket in the pre-ratchet counter). Object/map kinds (kind={d.kind})
   * stay unresolved and skip honestly. */
  el.kind = (attrRaw(attrSrc, "kind") ?? null)?.replace(/["{}]/g, "") ?? null;
  el.w = num(attrSrc, "w");
  el.h = num(attrSrc, "h");
  const labelRaw = attrRaw(attrSrc, "label");
  if (labelRaw != null) {
    /* round-5 (tls): the OLD blanket trailing strip ate a TEMPLATE's own
     * closing brace (label={`${a} · ${b}`} → "${a} · ${b" → unterminated →
     * honest skip forever). attrRaw's \`\{?\` consumed the attr's OPENING
     * brace, so strip ONE trailing brace then the quotes/backticks — a
     * template's ${…} brace sits before the backtick, never last. */
    let inner = labelRaw;
    if (inner.endsWith("}")) inner = inner.slice(0, -1);
    inner = inner.replace(/^["{`]*/, "").replace(/["`]+$/, "");
    try {
      const ctx = {};
      el.label = resolveChild(inner, labels, locale, consts, ctx);
      const keyMatch = inner.match(/L\.(\w+)/);
      el.labelKey = keyMatch ? keyMatch[1] : (ctx.constKey ?? null);
    } catch (e) {
      if (e instanceof SkipSite) el.label = null;
      else throw e;
    }
  }
  return el;
}

/* ---------- P0b-unroll static evaluation (ORDERS 2026-10-30 02:50) ----------
 * The scenes author geometry through forms the pre-unroll extractor could
 * not see: INDENTED step consts (`  const cx = 120;` — the file-level scan
 * only matched column 0), local helper fns called with literal args
 * (`card(70, "TCP", GREEN, …)`), .map() over authored const arrays
 * (rows/cases), literal ternaries on the bound index, and literal
 * arithmetic on all of the above. Everything below evaluates ONLY what the
 * scene itself authors as literals — any form that is not fully literal
 * keeps the honest skip. Scoped per scene (UNROLLED_SLUGS) so each unroll
 * commit's ratchet drop is exactly that scene's resolved sites. */
const UNROLLED_SLUGS = new Set(["tcp-udp", "ports", "mac-address", "ip-address", "http-https", "tls", "packets"]);

function evalArith(s) {
  const t = s.replace(/\s+/g, "");
  /* P0b-unroll round 3 (mac-address): literal COMPARISONS join the model —
   * `const isOui = i < 3;` binds i → `0 < 3` → 1 (numeric truth, the same
   * literal-only contract; identifiers still refuse). */
  if (!t || !/^[-+*/%().<>=\d]+$/.test(t) || !/\d/.test(t)) return null;
  if (/[<>]/.test(t) && !/^[-+*/().\d]+([<>]=?)[-+*/().\d]+$/.test(t)) return null; /* one comparison, both sides literal arith */
  let i = 0;
  const primary = () => {
    if (t[i] === "(") { i++; const v = expr(); if (t[i] !== ")") throw new Error("paren"); i++; return v; }
    if (t[i] === "-") { i++; return -primary(); }
    const m = /^\d+(\.\d+)?/.exec(t.slice(i));
    if (!m) throw new Error("num");
    i += m[0].length;
    return parseFloat(m[0]);
  };
  const term = () => {
    let v = primary();
    while (t[i] === "*" || t[i] === "/" || t[i] === "%") { const op = t[i++]; const r = primary(); if ((op === "/" || op === "%") && r === 0) throw new Error("div0"); v = op === "*" ? v * r : op === "/" ? v / r : v % r; }
    return v;
  };
  const expr = () => {
    let v = term();
    while (t[i] === "+" || t[i] === "-") { const op = t[i++]; const r = term(); v = op === "+" ? v + r : v - r; }
    return v;
  };
  try {
    const cm = /^(.+?)(<=|>=|<|>)(.+)$/.exec(t);
    if (cm && /[<>]/.test(t)) {
      /* evaluate both comparison operands by recursively calling on the pieces */
      const lhs = evalArith(cm[1]); const rhs = evalArith(cm[3]);
      if (lhs == null || rhs == null) return null;
      const op = cm[2];
      return (op === "<" ? lhs < rhs : op === ">" ? lhs > rhs : op === "<=" ? lhs <= rhs : lhs >= rhs) ? 1 : 0;
    }
    const v = expr();
    return i === t.length && Number.isFinite(v) ? v : null;
  } catch { return null; }
}

function matchDelim(src, start, open, close) {
  if (src[start] !== open) return -1;
  let d = 0;
  for (let i = start; i < src.length; i++) {
    if (src[i] === open) d++;
    else if (src[i] === close) { d--; if (d === 0) return i; }
  }
  return -1;
}
function matchDelimBack(src, start, open, close) {
  if (src[start] !== close) return -1;
  let d = 0;
  for (let i = start; i >= 0; i--) {
    if (src[i] === close) d++;
    else if (src[i] === open) { d--; if (d === 0) return i; }
  }
  return -1;
}
function splitTop(s) {
  const out = [];
  let d = 0, cur = "";
  for (const ch of s) {
    if ("([{".includes(ch)) d++;
    else if (")]}".includes(ch)) d--;
    if (ch === "," && d === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

/* replace a param word with its bound literal, protecting: string literals
 * (EXCEPT ${…} interpolation interiors — those must bind), `const NAME =`
 * declaration names, and attribute-name positions (`y=` in `y={y}` — the
 * 226={226} corruption class). Everything else binds: attr values, ternary
 * conditions, const-decl arithmetic, template expressions. */
function paramMask(text) {
  const mask = new Array(text.length).fill(false);
  for (const mm of text.matchAll(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g)) for (let i = mm.index; i < mm.index + mm[0].length; i++) mask[i] = true;
  for (const mm of text.matchAll(/`(?:[^`\\]|\\.)*`/g)) {
    let i = mm.index;
    const end = mm.index + mm[0].length;
    while (i < end) {
      if (text[i] === "$" && text[i + 1] === "{") {
        const close = matchDelim(text, i + 1, "{", "}");
        i = close === -1 ? end : close + 1;
      } else { mask[i] = true; i++; }
    }
  }
  return mask;
}
function replaceParamWord(text, name, lit) {
  const mask = paramMask(text);
  const re = new RegExp(`\\b${name}\\b`, "g");
  let out = "", last = 0, m;
  while ((m = re.exec(text)) !== null) {
    const at = m.index;
    if (mask[at]) continue;
    if (/const\s+$/.test(text.slice(Math.max(0, at - 12), at))) continue; /* declaration LHS keeps its name */
    if (text[at + m[0].length] === "=" && text[at + m[0].length + 1] !== "=") continue; /* attribute-name position */
    out += text.slice(last, at) + lit;
    last = at + m[0].length;
  }
  return out + text.slice(last);
}

/* inline local helper fns: const NAME = (p: T, …) => ( JSX ) — called with
 * literal/const/JSX-fragment args. The def is replaced by the concatenation
 * of its expanded call sites (the def itself must not be re-extracted). */
function inlineHelpers(src) {
  for (let pass = 0; pass < 8; pass++) {
    const defRe = /(^|\n)[ \t]*const (\w+) = \(([^)]*)\)\s*(?::\s*[^=>\n]+)?=>\s*\(/g;
    let acted = false, m;
    while ((m = defRe.exec(src)) !== null) {
      const bodyOpen = defRe.lastIndex - 1;
      const bodyClose = matchDelim(src, bodyOpen, "(", ")");
      if (bodyClose === -1) continue;
      const params = m[3].split(",").map((p) => p.trim().split(/[:\s]/)[0].trim()).filter(Boolean);
      if (!params.length) continue;
      const name = m[2];
      const callRe = new RegExp(`(?<![\\w.$])${name}\\s*\\(`, "g");
      const calls = [];
      let cm;
      while ((cm = callRe.exec(src)) !== null) {
        if (cm.index >= bodyOpen && cm.index <= bodyClose) continue; /* recursion guard */
        const aOpen = cm.index + cm[0].length - 1;
        const aClose = matchDelim(src, aOpen, "(", ")");
        if (aClose === -1) continue;
        const args = splitTop(src.slice(aOpen + 1, aClose));
        if (args.length === params.length) calls.push({ start: cm.index, aClose, args });
      }
      if (!calls.length) continue;
      const defStart = m.index + m[1].length;
      const semi = src.slice(bodyClose + 1, bodyClose + 2) === ";" ? bodyClose + 1 : bodyClose;
      let expanded = "";
      for (const c of calls) {
        let b = src.slice(bodyOpen + 1, bodyClose);
        for (let p = 0; p < params.length; p++) b = replaceParamWord(b, params[p], c.args[p].trim());
        expanded += "\n" + b + "\n";
      }
      const spans = [...calls.map((c) => ({ a: c.start, b: c.aClose + 1, text: "" })), { a: defStart, b: semi + 1, text: expanded }];
      spans.sort((x, y) => y.a - x.a);
      for (const s of spans) src = src.slice(0, s.a) + s.text + src.slice(s.b);
      acted = true;
      break;
    }
    if (!acted) break;
  }
  return src;
}

/* parse an authored array literal (numbers, strings, nested arrays, object
 * literals whose values are literals or known consts) — null if any element
 * escapes the model */
function parseArrayLit(text, consts) {
  /* round-6 (router-switch): a trailing ` as const` is a TYPE assertion with
   * zero runtime effect — it made every object member unparseable and refused
   * the whole map (the LAN star, the Learn devices, the Team row). Strip the
   * SUFFIX only; a quoted value still ends with its own quote, so a string
   * that merely contains " as const" never matches. A `const X = [ … ] as const;`
   * DECL still refuses (collectArrayDecls needs `;` right after `]`) — honest. */
  const stripAsConst = (s) => s.replace(/\s+as\s+const$/, "");
  const t = stripAsConst(text.trim());
  if (!t.startsWith("[") || !t.endsWith("]")) return null;
  const inner = t.slice(1, -1);
  if (!inner.trim()) return [];
  return splitTop(inner).map((e) => {
    const v = stripAsConst(e.trim());
    if (/^-?\d+(\.\d+)?$/.test(v)) return { num: Number(v) };
    const sq = v.match(/^"([^"]*)"$/);
    if (sq) return { str: sq[1] };
    if (/^L\.\w+$/.test(v)) return { raw: v }; /* round-4: a bare L.* ELEMENT ([L.hostRow, …]) binds verbatim — resolveChild resolves it per-locale */
    if (v.startsWith("[")) {
      const close = matchDelim(v, 0, "[", "]");
      if (close !== v.length - 1) return null;
      const sub = parseArrayLit(v.slice(0, close + 1), consts);
      return sub ? { arr: sub } : null;
    }
    if (v.startsWith("{")) {
      const close = matchDelim(v, 0, "{", "}");
      if (close !== v.length - 1) return null;
      const obj = {};
      for (const pair of splitTop(v.slice(1, close))) {
        const ci = pair.indexOf(":");
        if (ci === -1) return null;
        const key = pair.slice(0, ci).trim();
        const val = stripAsConst(pair.slice(ci + 1).trim());
        if (/^-?\d+(\.\d+)?$/.test(val)) obj[key] = { num: Number(val) };
        else {
          const sv = val.match(/^"([^"]*)"$/);
          if (sv) obj[key] = { str: sv[1] };
          else if (/^L\.\w+$/.test(val)) obj[key] = { raw: val }; /* P0b-unroll round 3 (mac-address): label refs bind VERBATIM — resolveChild resolves them per-locale after the expansion */
          else if (consts.str.has(val)) obj[key] = { str: consts.str.get(val) };
          else if (consts.num.has(val)) obj[key] = { num: consts.num.get(val) };
          else return null;
        }
      }
      return { obj };
    }
    if (consts.num.has(v)) return { num: consts.num.get(v) };
    if (consts.str.has(v)) return { str: consts.str.get(v) };
    return null;
  });
}

function collectArrayDecls(src) {
  const out = new Map();
  /* round-5 (tls): a TYPE ANNOTATION joins the decl form
   * (const BYTES: Array<[number, number, number]> = [ … ]) — [^=;]+ spans
   * it and stops at the equals sign. */
  const re = /(?:^|\n)[ \t]*const (\w+)(?::\s*[^=;\n]+)? = \[/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const open = re.lastIndex - 1;
    const close = matchDelim(src, open, "[", "]");
    if (close === -1 || src[close + 1] !== ";") continue;
    out.set(m[1], src.slice(open, close + 1));
  }
  return out;
}

/* P0b-unroll round 3 (mac-address): the L13 scenes declare their data tables
 * at MODULE level (const PAIRS/SSIDS/NET_STOPS above the steps) — the
 * per-step expandMaps only saw the step body, so every module-table map
 * refused. The file-level decls ride in as a base map; step-level decls
 * shadow them. */
function mergeArrayDecls(stepDecls, fileDecls) {
  const out = new Map(fileDecls);
  for (const [k, v] of stepDecls) out.set(k, v);
  return out;
}

/* bind one element: numbers/strings/objects bind via replaceParamWord (the
 * context-aware replacer — attr names, decl names and string literals stay);
 * arrays feed destructured params AND indexed access (round-7); `i` gets the
 * index. A bare object/array param (whole-element usage) refuses — honest. */
function bindElement(body, params, elem, idx) {
  const reps = [];
  let pre = null; /* round-7: an indexed-array binding rewrites the body directly (replaceParamWord's \b word regex cannot carry name[k] tokens) */
  for (let p = 0; p < params.length; p++) {
    const name = params[p];
    const destructure = name.match(/^\[([^\]]+)\]$/);
    if (destructure) {
      const fields = destructure[1].split(",").map((s) => s.trim());
      const arr = elem?.arr;
      if (!arr || arr.length < fields.length) return null;
      for (let f = 0; f < fields.length; f++) {
        const cell = arr[f];
        const lit = cell?.num != null ? String(cell.num) : cell?.str != null ? JSON.stringify(cell.str) : null;
        if (lit == null) return null;
        reps.push([fields[f], lit]);
      }
      continue;
    }
    if (name === "i" || name === "idx") { reps.push([name, String(idx)]); continue; }
    if (elem?.arr != null) {
      /* round-7 (packets): INDEXED ACCESS on a bound array element —
       * routers.map((r, i) => <circle cx={r[0]} cy={r[1]} … />) over
       * `const routers: Array<[number, number]>`. Each LITERAL in-bounds
       * index binds to its cell (number or string — replaceParamWord's
       * \b-word regex cannot carry name[k] tokens, so the rewrite is direct
       * and scoped to exactly name[k]). A bare `r` usage, an out-of-bounds
       * index, or an opaque cell still refuses — honest. */
      if (!new RegExp(`\\b${name}\\[\\d+\\]`).test(body)) return null; /* whole-element usage — refuse */
      let bound = body.replace(new RegExp(`\\b${name}\\[(\\d+)\\]`, "g"), (mm, k) => {
        const cell = elem.arr[Number(k)];
        if (!cell) return mm; /* out of bounds — left as written; the site refuses downstream */
        if (cell.num != null) return String(cell.num);
        if (cell.str != null) return JSON.stringify(cell.str);
        return mm; /* opaque cell — left as written; honest */
      });
      const stripped = bound.replace(new RegExp(`\\b${name}\\[\\d+\\]`, "g"), "").replace(new RegExp(`\\b${name}\\.\\w+`, "g"), "");
      const bareRe = new RegExp(`\\b${name}\\b(?!\\.)`, "g");
      let bm2, bare2 = false;
      while ((bm2 = bareRe.exec(stripped)) !== null) {
        const at2 = bm2.index + bm2[0].length;
        if (stripped[at2] === "=" && stripped[at2 + 1] !== "=") continue; /* attr-name position — not a value usage */
        bare2 = true; break;
      }
      if (bare2) return null; /* bare element usage — refuse */
      pre = bound;
      continue;
    }
    if (elem?.num != null) { reps.push([name, String(elem.num)]); continue; }
    if (elem?.str != null) { reps.push([name, JSON.stringify(elem.str)]); continue; }
    if (elem?.raw != null) { reps.push([name, elem.raw]); continue; } /* a bare L.* element binds VERBATIM */
    if (elem?.obj != null) {
      for (const [k, v] of Object.entries(elem.obj)) {
        const lit = v.num != null ? String(v.num) : v.str != null ? JSON.stringify(v.str) : v.raw != null ? v.raw : null; /* raw = an L.xxx ref bound VERBATIM (resolveChild resolves it per-locale) */
        if (lit == null) return null;
        reps.push([`${name}.${k}`, lit]);
      }
      const stripped = body.replace(new RegExp(`\\b${name}\\.\\w+`, "g"), "");
      /* round-6 (router-switch): an ATTR-NAME position (`<Wire d={…}`,
       * `<path d={…}`) is not a bare VALUE usage of the bound element — the
       * same guard replaceParamWord applies (next char `=`, and not `==`).
       * A real bare usage (`x={d}`, `color={d}`) still refuses — honest. */
      const bareRe = new RegExp(`\\b${name}\\b(?!\\.)`, "g");
      let bm, bare = false;
      while ((bm = bareRe.exec(stripped)) !== null) {
        const at = bm.index + bm[0].length;
        if (stripped[at] === "=" && stripped[at + 1] !== "=") continue;
        bare = true; break;
      }
      if (bare) return null; /* bare object usage — refuse */
      continue;
    }
    return null;
  }
  let out = pre ?? body;
  for (const [name2, lit] of reps) out = replaceParamWord(out, name2, lit);
  return out;
}

/* ---------- P0b-unroll round 3.5: const-EXPRESSION evaluation ----------
 * ip-address authors step geometry through const decls that need more than
 * plain arithmetic: ternaries on bound indices (`const row = i < 4 ? 0 : 1`),
 * modulo (`i % 4`), numeric-array indexing (`rowY[row]`), and Math.pow (the
 * binary weight labels). All literal-only after map binding: every form
 * below refuses unless its pieces are fully literal. */
function substituteConstExpr(expr, consts) {
  let s = expr;
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    s = s.replace(/([A-Za-z_$][\w$]*)/g, (id) => {
      if (consts.num.has(id)) { changed = true; return `(${consts.num.get(id)})`; }
      return id;
    });
    s = s.replace(/Math\.pow\(([^()]*)\)/g, (m, args) => {
      const parts = splitTop(args);
      if (parts.length !== 2) return m;
      const a = evalArith(parts[0].trim()), b = evalArith(parts[1].trim());
      if (a == null || b == null) return m;
      changed = true;
      return `(${Math.pow(a, b)})`;
    });
    s = s.replace(/\b([A-Za-z_$][\w$]*)\[([^\[\]]*)\]/g, (m, name, idx) => {
      const arr = consts.arr?.get(name);
      if (!arr) return m;
      const iv = evalArith(idx.trim());
      if (iv == null || !Number.isInteger(iv) || iv < 0 || iv >= arr.length) return m;
      changed = true;
      return `(${arr[iv]})`;
    });
    if (!changed) break;
  }
  return s;
}
/* evaluate a decl expr that may be a ternary: split the TOP-LEVEL ? and its
 * matching :, evaluate the condition literally, recurse into the live branch */
function evalDeclExpr(expr, consts) {
  let s = substituteConstExpr(expr, consts).trim();
  let depth = 0, qAt = -1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if ("([{".includes(ch)) depth++;
    else if (")]}".includes(ch)) depth--;
    else if (ch === "?" && depth === 0) { qAt = i; break; }
  }
  if (qAt === -1) return evalArith(s);
  depth = 0;
  let colonA = -1;
  for (let i = qAt + 1; i < s.length; i++) {
    const ch = s[i];
    if ("([{".includes(ch)) depth++;
    else if (")]}".includes(ch)) { if (depth === 0) { colonA = -1; break; } depth--; }
    else if (ch === ":" && depth === 0) { colonA = i; break; }
  }
  if (colonA === -1) return null;
  const cond = evalArith(s.slice(0, qAt).trim());
  if (cond == null) return null;
  const picked = cond !== 0 ? s.slice(qAt + 1, colonA).trim() : s.slice(colonA + 1).trim();
  return evalDeclExpr(picked, consts);
}

/* bake a map element's OWN const decls into its text (each expanded element
 * re-declares `const y = 76 + i * 76;` with a DIFFERENT value — a step-level
 * consts map would mis-model 5 of the 6 rows). replaceParamWord's guards
 * keep the decl LHS, attr names and strings intact; the uses become the
 * baked number and makeAttrNum evaluates the remaining arithmetic. */
function resolveLocalConsts(src, consts) {
  for (let pass = 0; pass < 6; pass++) {
    let changed = false;
    for (const m of [...src.matchAll(/(?:^|\n)([ \t]*)const (\w+) = ([^;\n]+);/g)]) {
      /* P0b-unroll round 3 (mac-address): substitute known consts into the
       * decl BEFORE evaluating — `startX = (960 - (6 * cardW + 5 * gap)) / 2`
       * evaluates once cardW/gap are known (the strict makeAttrNum already
       * does this for attr expressions; decls needed the same pass). */
      const v = consts ? evalDeclExpr(m[3].trim(), consts) : evalArith(m[3].trim());
      if (v == null) continue;
      const next = replaceParamWord(src, m[2], String(v));
      if (next !== src) { src = next; changed = true; }
    }
    if (!changed) break;
  }
  return src;
}

/* expand .map() over authored const arrays or inline array literals —
 * each element binds the callback params textually; the joined expansions
 * replace the call. Receivers that are not fully literal keep their skips. */
function expandMaps(src, consts, fileArrays) {
  const decls = fileArrays ? mergeArrayDecls(collectArrayDecls(src), fileArrays) : collectArrayDecls(src);
  for (let pass = 0; pass < 8; pass++) {
    let acted = false;
    const mapRe = /\.\s*map\s*\(/g;
    let m;
    while ((m = mapRe.exec(src)) !== null) {
      const aOpen = mapRe.lastIndex - 1;
      const aClose = matchDelim(src, aOpen, "(", ")");
      if (aClose === -1) continue;
      const sig = src.slice(aOpen + 1, aClose);
      /* round-5 (tls): balanced-paren param parsing — the old [^)]* stopped
       * at the first `)`, so destructured callbacks ([bx, by, bw], i) => …
       * never matched and their sites skipped forever. */
      const sigTrim = sig.trim();
      if (!sigTrim.startsWith("(")) continue;
      const pClose = matchDelim(sigTrim, 0, "(", ")");
      if (pClose === -1) continue;
      const paramText = sigTrim.slice(1, pClose);
      const typeM = sigTrim.slice(pClose + 1).match(/^\s*(?::\s*[^=>]+)?=>\s*([\s\S]*)$/);
      if (!typeM) continue;
      const params = splitTop(paramText).map((p) => p.trim()).filter(Boolean);
      if (!params.length) continue;
      const cb = typeM[1].trim();
      let bodyText = null;
      if (cb.startsWith("(")) { const c2 = matchDelim(cb, 0, "(", ")"); if (c2 === -1) continue; bodyText = cb.slice(1, c2); }
      else if (cb.startsWith("{")) { const c2 = matchDelim(cb, 0, "{", "}"); if (c2 === -1) continue; bodyText = cb.slice(1, c2); }
      else continue;
      let j = m.index - 1;
      while (j >= 0 && /\s/.test(src[j])) j--;
      let elems = null, spliceStart = -1;
      if (src[j] === "]") {
        const open = matchDelimBack(src, j, "[", "]");
        if (open === -1) continue;
        let pre = open - 1;
        while (pre >= 0 && /\s/.test(src[pre])) pre--;
        if (pre >= 0 && /[\w$)\]]/.test(src[pre])) {
          /* round-3 INDEXED receiver: NAME[k] where NAME is a collected
           * array-of-arrays decl and k a literal — the map runs over row k
           * (the mac-address PAIR_BITS[i] bit rows after the outer PAIRS
           * expansion binds i). Anything else (unknown base, non-literal
           * index, non-array cell) refuses — honest. */
          let e = pre;
          while (e >= 0 && /[\w$]/.test(src[e])) e--;
          const baseName = src.slice(e + 1, pre + 1);
          const decl = decls.get(baseName);
          if (!decl) continue;
          const base = parseArrayLit(decl, consts);
          if (!base) continue;
          const idxText = src.slice(open + 1, j).trim();
          const k = /^-?\d+$/.test(idxText) ? Number(idxText) : consts.num.has(idxText) ? consts.num.get(idxText) : null;
          if (k == null || k < 0 || k >= base.length) continue;
          const cell = base[k];
          if (cell?.arr == null) continue;
          elems = cell.arr;
          spliceStart = e + 1;
        } else {
          elems = parseArrayLit(src.slice(open, j + 1), consts);
          spliceStart = open;
        }
      } else {
        let k = j;
        while (k >= 0 && /[\w$]/.test(src[k])) k--;
        const name = src.slice(k + 1, j + 1);
        if (!/^[A-Za-z_$][\w$]*$/.test(name)) continue;
        const decl = decls.get(name);
        if (!decl) continue;
        elems = parseArrayLit(decl, consts);
        spliceStart = k + 1;
      }
      /* round-5 integrity: an EMPTY parsed array (e.g. `const bits: boolean[] = []`
       * — runtime-filled) would expand to NOTHING and the site would vanish
       * from the skip counter — a degenerate model, not a resolution. Refuse:
       * the site keeps its honest skip. */
      if (elems == null || elems.length === 0) continue;
      let expanded = "";
      for (let idx = 0; idx < elems.length; idx++) {
        const b = bindElement(bodyText, params, elems[idx], idx);
        if (b == null) { expanded = null; break; }
        expanded += "\n" + resolveLocalConsts(b, consts) + "\n";
      }
      if (expanded == null) continue;
      src = src.slice(0, spliceStart) + "\n" + expanded.trim() + "\n" + src.slice(aClose + 1);
      acted = true;
      break;
    }
    if (!acted) break;
  }
  return src;
}

function evalOperand(s) {
  const t = s.trim();
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  const q = t.match(/^"([^"]*)"$/);
  return q ? q[1] : null;
}

/* fold literal ternaries: after map binding, `0 === 2 ? A : B` — evaluate
 * and splice the live branch. Unresolvable conditions stay as written (the
 * pre-unroll status quo, never an invented branch). Round 3 (mac-address):
 * a BOUND NUMERIC condition folds by truthiness — `const isOui = 0 < 3;`
 * bakes isOui → 1, and `1 ? "OUI" : "NIC"` picks OUI (numeric truth, the
 * same literal-only contract). */
function foldTernaries(src) {
  for (let pass = 0; pass < 8; pass++) {
    let acted = false;
    const re = /([\w.$]+|\d+)\s*===\s*("[^"]*"|[\w.$]+|\d+)\s*\?/g;
    const truthyRe = /(?<![\w.$(])(\d+)\s*\?/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      const a = evalOperand(m[1]), b = evalOperand(m[2]);
      if (a == null || b == null) continue;
      const qAt = re.lastIndex - 1;
      let d = 0, j = qAt + 1, colonA = -1;
      for (; j < src.length; j++) {
        const ch = src[j];
        if (ch === '"' || ch === "'" || ch === "`") { const e = src.indexOf(ch, j + 1); if (e === -1) break; j = e; continue; }
        if ("([{".includes(ch)) d++;
        else if (")]}".includes(ch)) { if (d === 0) continue; d--; } /* a branch-A paren closes back to 0 — the colon follows it */
        else if (ch === "?" && d === 0) break; /* nested ternary — leave unfolded */
        else if (ch === ":" && d === 0) { colonA = j; break; }
      }
      if (colonA === -1) continue;
      let d2 = 0, endB = -1;
      for (let k = colonA + 1; k < src.length; k++) {
        const ch = src[k];
        if (ch === '"' || ch === "'" || ch === "`") { const e = src.indexOf(ch, k + 1); if (e === -1) break; k = e; continue; }
        if ("([{".includes(ch)) d2++;
        else if (")]}".includes(ch)) { if (d2 === 0) { endB = k; break; } d2--; }
      }
      if (endB === -1) continue;
      const pick = (a === b ? src.slice(qAt + 1, colonA) : src.slice(colonA + 1, endB)).trim();
      src = src.slice(0, m.index) + pick + src.slice(endB);
      acted = true;
      break;
    }
    if (acted) continue;
    /* round-3 numeric-truthy arm: `1 ? "OUI" : "NIC"` — the condition is a
     * bare bound number (the === arm above already ran). GUARD: a digit that
     * is the OPERAND of a wider expression (`sel === 0 ? 1 : 0.3`) must NOT
     * fold — walk back over spaces; an operator/paren/comma before it means
     * it is not a standalone condition. */
    while ((m = truthyRe.exec(src)) !== null) {
      /* round-6 (router-switch): the condition may be literal ARITHMETIC —
       * `kind={i % 2 ? "pc" : "laptop"}` binds to `0 % 2 ? …`, which the
       * bare-digit arm refused (its operator guard saw `%`). Walk back over
       * digits/arithmetic (parens balanced); a fully-literal expression
       * evaluates through evalArith and folds by numeric truth. A stop at
       * `=`/identifier/comma/anything else (the `sel === 0 ?` corruption
       * class) falls through to the ORIGINAL guard — byte-identical for
       * every input the old code handled. */
      let condStart = -1, truth = null;
      let c = m.index - 1, wDepth = 0;
      while (c >= 0 && /[\d\s.+\-*/%()]/.test(src[c])) {
        if (src[c] === ")") wDepth++;
        else if (src[c] === "(") { if (wDepth === 0) break; wDepth--; }
        c--;
      }
      if (wDepth === 0 && c + 1 < m.index && (c < 0 || "{([".includes(src[c]))) {
        const v = evalArith(src.slice(c + 1, m.index + m[1].length));
        if (v != null) { condStart = c + 1; truth = v; }
      }
      if (truth == null) {
        let b = m.index - 1;
        while (b >= 0 && /\s/.test(src[b])) b--;
        if (b >= 0 && "=<>!+-*/%&,|:?".includes(src[b])) continue; /* operand of a wider expression — not a condition */
        condStart = m.index;
        truth = Number(m[1]);
      }
      const qAt = truthyRe.lastIndex - 1;
      let d = 0, j = qAt + 1, colonA = -1;
      for (; j < src.length; j++) {
        const ch = src[j];
        if (ch === '"' || ch === "'" || ch === "`") { const e = src.indexOf(ch, j + 1); if (e === -1) break; j = e; continue; }
        if ("([{".includes(ch)) d++;
        else if (")]}".includes(ch)) { if (d === 0) continue; d--; }
        else if (ch === "?" && d === 0) break;
        else if (ch === ":" && d === 0) { colonA = j; break; }
      }
      if (colonA === -1) continue;
      let d2 = 0, endB = -1;
      for (let k = colonA + 1; k < src.length; k++) {
        const ch = src[k];
        if (ch === '"' || ch === "'" || ch === "`") { const e = src.indexOf(ch, k + 1); if (e === -1) break; k = e; continue; }
        if ("([{".includes(ch)) d2++;
        else if (")]}".includes(ch)) { if (d2 === 0) { endB = k; break; } d2--; }
      }
      if (endB === -1) continue;
      const pick = (truth !== 0 ? src.slice(qAt + 1, colonA) : src.slice(colonA + 1, endB)).trim();
      src = src.slice(0, condStart) + pick + src.slice(endB);
      acted = true;
      break;
    }
    if (!acted) break;
  }
  return src;
}

/* per-step consts: indented `const NAME = "str" | number | literal-arith;`
 * — the L13 scenes author geometry consts INSIDE the step components
 * (indented), which the column-0 file scan never saw (the unroll's root
 * cause). File-level consts stay the base; step decls shadow them. */
function collectStepConsts(src, base) {
  const num = new Map(base.num), str = new Map(base.str);
  const arr = new Map(base.arr ?? []);
  const obj = new Map(base.obj ?? []); /* round-6: step-local OBJECT consts (SW = { x: 250, y: 300 }) */
  for (let pass = 0; pass < 6; pass++) {
    let changed = false;
    for (const m of src.matchAll(/(?:^|\n)[ \t]*const (\w+) = ([^;\n]+);/g)) {
      const name = m[1];
      const v = m[2].trim();
      if (str.has(name) || num.has(name) || arr.has(name) || obj.has(name)) continue;
      const sq = v.match(/^"([^"]*)"$/);
      if (sq) { str.set(name, sq[1]); continue; }
      /* round-6 (router-switch): a literal OBJECT const joins the model —
       * parsed through parseArrayLit (the SAME literal-only rules: num /
       * quoted / L.* / known consts; any computed member refuses the whole
       * decl — honest skip, never guessed). Members resolve via
       * makeAttrNum's strict member path (x={SW.x}). */
      if (v.startsWith("{") && v.endsWith("}")) {
        const parsed = parseArrayLit(`[${v}]`, { num, str });
        if (parsed && parsed.length === 1 && parsed[0]?.obj) { obj.set(name, parsed[0].obj); changed = true; }
        continue;
      }
      if (v.startsWith("[") && v.endsWith("]")) {
        const parsed = parseArrayLit(v, { num, str });
        if (parsed && parsed.length && parsed.every((e) => e?.num != null)) { arr.set(name, parsed.map((e) => e.num)); changed = true; }
        continue;
      }
      const n = evalDeclExpr(v, { num, str, arr });
      if (n != null) { num.set(name, n); changed = true; }
    }
    if (!changed) break;
  }
  return { num, str, arr, obj };
}

function prepareStepSrc(body, sceneConsts, fileArrays) {
  let src = inlineHelpers(body);
  /* round-3.5: the step's OWN consts (incl. numeric arrays like rowY) are
   * collected FIRST so the map expansion's per-element baking sees them —
   * a decl outside the map (rowY) must be visible inside it */
  const stepBase = collectStepConsts(src, sceneConsts);
  src = expandMaps(src, stepBase, fileArrays);
  src = foldTernaries(src);
  return { src, consts: collectStepConsts(src, sceneConsts) };
}

/* ---------- the extractor ---------- */
function extractScene(slug, stepsSrc, labels, opts = {}) {
  const src = stripBlockComments(stepsSrc);
  const sceneConsts = collectConsts(slug, stepsSrc);
  /* round-3: the module-level data tables ride into every step's map expansion */
  const fileArrays = collectArrayDecls(src);
  /* opts.strict: fixture override — a scene NOT yet in UNROLLED_SLUGS can be
   * proven through the strict pipeline (the round-6 selftests) without
   * changing the live gate's scope. Default stays the slug set. */
  const strict = opts.strict ?? UNROLLED_SLUGS.has(slug);
  /* opts.stepRe: composition-shape override — the DESKTOP compositions keep
   * their steps file-local ("function StepWall(", not "export function"), and
   * the shell component ("export function FirewallScene(") carries the
   * persistent title. Default stays the mobile-steps export shape. */
  const stepRe = opts.stepRe ?? /^export function (\w+)\(/gm;
  const marks = [];
  let m;
  while ((m = stepRe.exec(src)) !== null) marks.push({ name: m[1], at: m.index });
  const stepsAll = marks.map((mk, i) => ({
    name: mk.name,
    body: src.slice(mk.at, i + 1 < marks.length ? marks[i + 1].at : src.length),
  }));
  /* opts.stepFilter: the DESKTOP pass matches EVERY column-0 function so
   * scene-local components (Wall, Pair, Tower…) still BOUND the slices —
   * a step's body must never absorb the next component's definition (the
   * nat mis-attribution class: House's label scanned into StepWalls).
   * Non-step defs are then dropped from scanning; the mobile default
   * (no filter) scans every mark, unchanged. */
  const steps = opts.stepFilter ? stepsAll.filter((s) => opts.stepFilter(s.name)) : stepsAll;

  const report = { slug, steps: [], texts: 0, targets: 0, skipped: 0, skips: {}, findings: [], contain: [], contained: 0, pillsChecked: 0, mrowsChecked: 0, rectsChecked: 0, glyphsChecked: 0 };
  /* per-site skip visibility (SCENE_OVERLAP_SITES=<slug>): where a skip lives
   * (step + element snippet), so the next resolution round is aimed — the
   * scene-level verbose map only carries why-tag counts. */
  let curStepName = "?";
  const skipIt = (why, hint) => {
    report.skipped++; report.skips[why] = (report.skips[why] ?? 0) + 1;
    if (process.env.SCENE_OVERLAP_SITES === slug) {
      console.log(`  [site] ${curStepName} ${why} :: ${(hint ?? "").replace(/\s+/g, " ").slice(0, 140)}`);
    }
  };
  /* opts.locals: composition-shape override — the desktop scenes declare
   * their own scene-local glyph models (the phone compositions have their
   * own table above). Default stays the phone table. */
  const locals = opts.locals ?? LOCAL_GLYPHS[slug] ?? {};

  for (const step of steps) {
    curStepName = step.name;
    const texts = [];
    const targets = [];
    const rectBoxes = []; /* authored card/pill rects — containment parents (P0b) */
    const mrows = []; /* MRow flex rows — panel-row containment (P0b) */
    let consts = sceneConsts;
    let body = step.body;
    if (strict) {
      const prep = prepareStepSrc(step.body, sceneConsts, fileArrays);
      body = prep.src;
      consts = prep.consts;
    }
    /* opts.unmodeledComps (desktop): scene-local components the extractor
     * does not model (computed interiors, parametric shapes, compound
     * glyphs) — EVERY call site is an honest skip so the unmodeled geometry
     * stays VISIBLE and ratcheted, never silently absent. The phone
     * compositions pass none (behavior unchanged). */
    for (const comp of opts.unmodeledComps ?? []) {
      for (const mm of body.matchAll(new RegExp(`<${comp}\\b`, "g"))) skipIt("local-comp", mm[0]);
    }

    /* Lbl text sites (with children) */
    for (const mm of body.matchAll(/<Lbl\b([^>]*?)>([\s\S]*?)<\/Lbl>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts, strict);
      try {
        const ctxEn = {}, ctxAr = {};
        const en = resolveChild(mm[2], labels, "en", consts, ctxEn);
        const ar = resolveChild(mm[2], labels, "ar", consts, ctxAr);
        if (en == null || ar == null) { skipIt("lbl-label", mm[0]); continue; }
        if (el.x == null || el.y == null || el.size == null) { skipIt("lbl-pos"); continue; }
        const key = (mm[2].match(/L\.(\w+)/) || [])[1] ?? ctxEn.constKey ?? null;
        texts.push({ x: el.x, y: el.y, size: el.size, weight: el.weight, anchor: el.anchor, textEn: en, textAr: ar, key, where: `Lbl@${el.x},${el.y}` });
      } catch { skipIt("lbl-throw"); }
    }
    /* Chip: body box + its own label text (self-pair exempt) */
    for (const mm of body.matchAll(/<Chip\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts, strict);
      if (el.x == null || el.y == null) { skipIt("chip-pos"); continue; }
      const boxes = {};
      const labelsByLoc = {};
      let sizeRef = null;
      for (const loc of ["en", "ar"]) {
        const e2 = parseAttrs(mm[1], labels, loc, consts, strict);
        if (e2.label == null || e2.size == null) { boxes[loc] = null; continue; }
        const w = e2.w ?? Math.max(46, textWidthUnits(e2.label, e2.size, 500) + 22);
        const h = e2.h ?? 30;
        boxes[loc] = { x1: el.x - w / 2, x2: el.x + w / 2, y1: el.y - h / 2, y2: el.y + h / 2 };
        labelsByLoc[loc] = e2.label;
        sizeRef = e2.size;
        /* the SSR-FLOOR law (P0b round 2, ORDERS 2026-10-29): an auto-width
         * chip paints the 46u minimum pill until the client measure lands;
         * a label needing more than floor+TOL flashes out of the pill —
         * screenshot-real (nat s1/s2). The fix is an authored w. */
        if (e2.w == null) {
          const need = textWidthUnits(e2.label, e2.size, 500) + CHIP_PAD;
          if (need - SSR_FLOOR > CONTAIN_TOL) {
            report.contain.push({
              scene: slug, step: step.name, locale: loc, kind: "ssrfloor",
              text: e2.labelKey ? `L:${e2.labelKey}` : e2.label,
              container: `Chip@${el.x},${el.y}`, over: Math.round((need - SSR_FLOOR) * 10) / 10,
            });
          }
        }
      }
      if (!boxes.en && !boxes.ar) { skipIt("chip-label"); continue; }
      targets.push({ kind: "Chip", box: boxes.en ?? boxes.ar, boxAr: boxes.ar ?? boxes.en, desc: `Chip@${el.x},${el.y}` });
      if (boxes.en && boxes.ar) {
        texts.push({
          x: el.x, y: el.y, size: sizeRef, weight: el.weight, anchor: "middle",
          textEn: labelsByLoc.en, textAr: labelsByLoc.ar, key: el.labelKey,
          where: `Chip.label@${el.x},${el.y}`, selfTarget: `Chip@${el.x},${el.y}`,
        });
      }
      /* the chip body is a containment parent for its own label (P0b pill fit) */
      if (boxes.en) rectBoxes.push({ box: boxes.en, desc: `Chip@${el.x},${el.y}`, chipAr: boxes.ar });
    }
    /* Check / Cross icons — icon-class glyphs also feed the
     * GLYPH-ON-CONTAINER law below (P0b round 2) */
    const glyphBoxes = []; /* icon-class glyph boxes: Check/Cross/timer dots */
    for (const mm of body.matchAll(/<(Check|Cross)\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[2], labels, "en", consts, strict);
      if (el.x == null || el.y == null) { skipIt("icon-pos"); continue; }
      const r = 11 * ((el.size ?? 18) / 18) + 1.5;
      const box = { x1: el.x - r, x2: el.x + r, y1: el.y - r, y2: el.y + r };
      targets.push({ kind: mm[1], box, desc: `${mm[1]}@${el.x},${el.y}` });
      glyphBoxes.push({ box, desc: `${mm[1]}@${el.x},${el.y}` });
    }
    /* timer/progress dots (motion.circle et al) — the packets s5 class.
     * P0b-unroll classification: a STROKED ring (fill="none", not the
     * animated timer-arc class) is authored CONTENT (the tcp-udp datagram
     * puffs), not chrome — it joins the OVERLAP TARGETS (text must clear
     * it) and stays out of the glyph law, exactly like Device/zone
     * placements. The packets timer arc (motion.circle) and every filled
     * dot keep the glyph classification (the packets selftest pins it). */
    for (const mm of body.matchAll(/<(?:motion\.)?circle\b([^>]*?)\/>/g)) {
      const numA = makeAttrNum(consts, strict);
      const cx = numA(mm[1], "cx"), cy = numA(mm[1], "cy"), rRaw = numA(mm[1], "r");
      if (cx == null || cy == null || rRaw == null) { skipIt("circle-pos", mm[0]); continue; }
      const rr = rRaw + 1.5;
      const box = { x1: cx - rr, x2: cx + rr, y1: cy - rr, y2: cy + rr };
      if (!mm[0].startsWith("<motion.") && /\bfill=\{?["']?none["']?\}?/.test(mm[1])) {
        targets.push({ kind: "Ring", box, desc: `Ring@${cx},${cy}` });
      } else {
        glyphBoxes.push({ box, desc: `Dot@${cx},${cy}` });
      }
    }
    /* Device glyphs */
    for (const mm of body.matchAll(/<Device\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts, strict);
      if (el.x == null || el.y == null || !el.kind || !DEVICE_EXTENTS[el.kind]) { skipIt("device", mm[0]); continue; }
      const ext = DEVICE_EXTENTS[el.kind];
      const sc = el.scale ?? 1;
      targets.push({
        kind: "Device",
        box: { x1: el.x - ext.hw * sc, x2: el.x + ext.hw * sc, y1: el.y - ext.hhTop * sc, y2: el.y + ext.hhBot * sc },
        desc: `Device:${el.kind}@${el.x},${el.y}`,
      });
    }
    /* scene-local glyphs */
    for (const [name, model] of Object.entries(locals)) {
      const re = model.corner ? new RegExp(`<${name}\\b([^>]*?)/>`, "g") : new RegExp(`<${name}\\b([^>]*?)\\/>`, "g");
      for (const mm of body.matchAll(re)) {
        const el = parseAttrs(mm[1], labels, "en", consts, strict);
        if (el.x == null || el.y == null) { skipIt("glyph-pos"); continue; }
        let box;
        if (model.corner) {
          /* defW/defH: the desktop scene-local cards author their own size
           * defaults in the component signature (BrowserGlyph w=190 h=130,
           * Wall w=84 h=170) — a call site without w/h uses THOSE, not the
           * phone corner defaults. No phone model sets them (behavior
           * unchanged for the phone compositions). */
          const w = el.w ?? model.defW ?? 300, h = el.h ?? model.defH ?? 170;
          box = { x1: el.x, x2: el.x + w, y1: el.y, y2: el.y + h };
        } else {
          /* dx/dy: a desktop glyph whose ink is not centered on the anchor
           * (the padlock body hangs below the shackle). No phone model sets
           * them (behavior unchanged). */
          const dx = model.dx ?? 0, dy = model.dy ?? 0;
          box = { x1: el.x - model.hw + dx, x2: el.x + model.hw + dx, y1: el.y - model.hh + dy, y2: el.y + model.hh + dy };
        }
        /* model.container: the CARD class of scene-local glyphs — content
         * lives INSIDE it by design (the desktop BrowserGlyph, the same
         * classification the phone MBrowser got: "a CARD — URL bar + body
         * live inside it by design"). It joins the containment PARENTS,
         * never the overlap targets — a label inside the card is not a
         * pair finding. No phone model sets it (behavior unchanged). */
        if (model.container) {
          rectBoxes.push({ box, desc: `${name}@${el.x},${el.y}` });
        } else {
          targets.push({ kind: name, box, desc: `${name}@${el.x},${el.y}` });
        }
        /* labelAt: a desktop scene-local glyph that renders its OWN caption
         * (SnoopEye draws its label 32 u below the eye; the BrowserGlyph
         * caption rides below the card) — the caption joins the text
         * surface so pairs/containment see it, per LOCALE (the same
         * two-parse pattern the Chip body loop uses). corner+belowPad
         * positions it relative to the card's BOTTOM edge; a plain dy is
         * relative to the anchor. No phone model sets it (behavior
         * unchanged). */
        const lAt = model.labelAt;
        if (lAt && attrRaw(mm[1], "label") != null) {
          const eEn = parseAttrs(mm[1], labels, "en", consts, strict);
          const eAr = parseAttrs(mm[1], labels, "ar", consts, strict);
          if (eEn.label == null || eAr.label == null) { skipIt("glyph-label", mm[0]); }
          else {
            const ly = model.corner && lAt.belowPad != null
              ? el.y + (el.h ?? model.defH ?? 0) + lAt.belowPad
              : el.y + (lAt.dy ?? 0);
            const lx = model.corner && lAt.belowPad != null
              ? el.x + (el.w ?? model.defW ?? 0) / 2
              : el.x + (lAt.dx ?? 0);
            texts.push({
              x: lx, y: ly,
              size: lAt.size, weight: 400, anchor: "middle",
              textEn: eEn.label, textAr: eAr.label,
              key: eEn.labelKey ?? null,
              where: `${name}.label@${el.x},${el.y}`,
            });
          }
        }
      }
    }
    /* ---------- P0b extraction: card/pill rects, raw <text> sites, MRows ---------- */
    /* authored rounded rects = the card/pill boxes a label answers to.
    * Size floor keeps out packet squares and band slats; the full-stage
    * sheet (if any scene inlines one) is not a parent. */
    for (const mm of body.matchAll(/<rect\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts, strict);
      const wEl = makeAttrNum(consts, strict)(mm[1], "width");
      const hEl = makeAttrNum(consts, strict)(mm[1], "height");
      const rxEl = makeAttrNum(consts, strict)(mm[1], "rx");
      if (el.x == null || el.y == null || wEl == null || hEl == null) { skipIt("rect-pos"); continue; }
      if (rxEl == null) continue; /* square-corner rects are fills, not card/pill chrome */
      if (wEl < 60 || hEl < 24) continue; /* packets, slats, swatches */
      if (wEl >= 940 && hEl >= 500) continue; /* the stage sheet itself */
      rectBoxes.push({
        box: { x1: el.x, x2: el.x + wEl, y1: el.y, y2: el.y + hEl },
        desc: `rect@${el.x},${el.y} ${wEl}×${hEl}`,
      });
    }
    /* raw <text> sites (the banner style) — same text model as Lbl */
    for (const mm of body.matchAll(/<text\b([^>]*?)>([\s\S]*?)<\/text>/g)) {
      if (mm[2].includes("<")) { skipIt("text-tspan"); continue; } /* tspan trees: not modelable source-honestly */
      const el = parseAttrs(mm[1], labels, "en", consts, strict);
      el.size = makeAttrNum(consts, strict)(mm[1], "fontSize");
      el.weight = makeAttrNum(consts, strict)(mm[1], "fontWeight");
      const anchor = attrRaw(mm[1], "textAnchor");
      if (anchor) el.anchor = anchor.replace(/["{}]/g, "");
      else el.anchor = "start"; /* raw SVG <text> defaults to start, unlike Lbl's middle */
      try {
        const ctxEn = {}, ctxAr = {};
        const en = resolveChild(mm[2], labels, "en", consts, ctxEn);
        const ar = resolveChild(mm[2], labels, "ar", consts, ctxAr);
        if (en == null || ar == null || el.x == null || el.y == null || el.size == null) { skipIt("text"); continue; }
        const key = (mm[2].match(/L\.(\w+)/) || [])[1] ?? ctxEn.constKey ?? null;
        texts.push({ x: el.x, y: el.y, size: el.size, weight: el.weight, anchor: el.anchor, textEn: en, textAr: ar, key, where: `text@${el.x},${el.y}` });
      } catch { skipIt("text-throw"); }
    }
    /* MRow flex rows — the HTML panel card under the stage */
    for (const mm of body.matchAll(/<MRow\b([^>]*?)\/>/g)) {
      const labelRaw = attrRaw(mm[1], "label");
      const valueRaw = attrRaw(mm[1], "value");
      if (labelRaw == null || valueRaw == null) { skipIt("mrow-attrs"); continue; }
      try {
        const strip = (r) => {
          /* P0b-unroll round 3 (mac-address): attrRaw's \`\{?\` consumes the
           * brace attr's OPENING brace, so wrapped attrs arrive as
           * L.browser} / MAC} / backtick-template — the old blanket strip
           * handled the trailing } but ATE a template's own closing brace
           * (value={\`6 × 8 = ${L.totalBits}\`} → "…${L.totalBits" → an
           * unterminated expression → honest skip forever). Strip ONE
           * trailing brace (the attr wrapper's), then the quotes/backticks:
           * a template's ${…} brace sits BEFORE the backtick, never last. */
          let s = r;
          if (s.endsWith("}")) s = s.slice(0, -1);
          return s.replace(/^["`]+/, "").replace(/["`]+$/, "");
        };
        const ctxEn = {}, ctxAr = {};
        const labelEn = resolveChild(strip(labelRaw), labels, "en", consts, ctxEn);
        const labelAr = resolveChild(strip(labelRaw), labels, "ar", consts, ctxAr);
        const value = resolveChild(strip(valueRaw), labels, "en", consts, {});
        if (labelEn == null || labelAr == null || value == null) { skipIt("mrow-label"); continue; }
        const key = (labelRaw.match(/L\.(\w+)/) || [])[1] ?? null;
        mrows.push({ labelEn, labelAr, value, key });
      } catch { skipIt("mrow-throw"); }
    }

    report.texts += texts.length;
    report.targets += targets.length;

    /* pair check per locale */
    for (const loc of ["en", "ar"]) {
      for (const t of texts) {
        const text = loc === "en" ? t.textEn : t.textAr;
        const tb = textBox({ ...t, text, anchor: physAnchor(t.anchor, text) });
        for (const b of targets) {
          const gb = b.kind === "Chip" ? (loc === "en" ? b.box : b.boxAr ?? b.box) : b.box;
          if (t.selfTarget && t.selfTarget === b.desc) continue; /* a chip's own label sits on its body by design */
          const ox = Math.min(tb.x2, gb.x2) - Math.max(tb.x1, gb.x1);
          const oy = Math.min(tb.y2, gb.y2) - Math.max(tb.y1, gb.y1);
          if (ox > TOL && oy > TOL) {
            report.findings.push({
              scene: slug, step: step.name, locale: loc,
              text: t.key ? `L:${t.key}` : (loc === "en" ? t.textEn : t.textAr),
              target: b.desc, overlapX: Math.round(ox * 10) / 10, overlapY: Math.round(oy * 10) / 10,
            });
          }
        }
      }
    }

    /* ---------- P0b containment: the text must fit the box that holds it ---------- */
    const round1 = (v) => Math.round(v * 10) / 10;
    for (const loc of ["en", "ar"]) {
      /* containers for this locale: authored rects (locale-neutral) + chip bodies (per-locale) */
      const containers = rectBoxes.map((c) => ({ box: c.chipAr && loc === "ar" ? c.chipAr : c.box, desc: c.desc }));
      for (const t of texts) {
        const text = loc === "en" ? t.textEn : t.textAr;
        const tb = textBox({ ...t, text, anchor: physAnchor(t.anchor, text) });
        const cx = (tb.x1 + tb.x2) / 2, cy = (tb.y1 + tb.y2) / 2;
        /* chip self-containment is the PILL law below (the component's own
         * padding contract), not the generic poke check — skip the own body */
        let best = null;
        for (const c of containers) {
          if (t.selfTarget && c.desc === t.selfTarget) continue;
          if (cx > c.box.x1 && cx < c.box.x2 && cy > c.box.y1 && cy < c.box.y2) {
            const area = (c.box.x2 - c.box.x1) * (c.box.y2 - c.box.y1);
            if (best == null || area < best.area) best = { ...c, area };
          }
        }
        /* the PILL law (check 2): a chip label must leave the component's own
         * 22u padding — an explicitly authored w below measured+22 puts the
         * label on the stroke / past the rounded ends (the vpn s4 defect).
         * Measured-width chips satisfy it by construction; only explicit w
         * can violate. */
        if (t.selfTarget) {
          const body = containers.find((c) => c.desc === t.selfTarget);
          if (body) {
            const tw = textWidthUnits(text, t.size, t.weight);
            report.pillsChecked++;
            const shortfall = round1(tw + CHIP_PAD - (body.box.x2 - body.box.x1));
            if (shortfall > 0) {
              report.contain.push({
                scene: slug, step: step.name, locale: loc, kind: "pill",
                text: t.key ? `L:${t.key}` : text,
                container: t.selfTarget, over: shortfall,
              });
            }
          }
        }
        if (best == null) continue; /* free-standing stage label — no parent card/pill, no containment duty */
        report.contained++;
        const pokeX = Math.max(best.box.x1 - tb.x1, tb.x2 - best.box.x2, 0); /* left poke | right poke */
        const pokeY = Math.max(best.box.y1 - tb.y1, tb.y2 - best.box.y2, 0); /* top poke | bottom poke */
        if (pokeX > CONTAIN_TOL || pokeY > CONTAIN_TOL) {
          report.contain.push({
            scene: slug, step: step.name, locale: loc, kind: "box",
            text: t.key ? `L:${t.key}` : text,
            container: best.desc, pokeX: round1(pokeX), pokeY: round1(pokeY),
          });
        }
      }
      /* panel rows: the label span is shrink-0 (max-content — it never
       * wraps or shrinks), the value span wraps (no shrink-0), so the row
       * clips the card only when label(max-content) + gap-3 + the value's
       * LONGEST UNBREAKABLE TOKEN exceed the card content width. */
      for (const mr of mrows) {
        const label = loc === "en" ? mr.labelEn : mr.labelAr;
        if (label == null) continue;
        const tokens = mr.value.split(/\s+/).filter(Boolean);
        const valueMin = tokens.length ? Math.max(...tokens.map((tk) => monoWidthPx(tk, 14))) : 0;
        const rowW = htmlTextWidthPx(label, 12) + 12 + valueMin;
        if (rowW > MROW_BUDGET) {
          report.contain.push({
            scene: slug, step: step.name, locale: loc, kind: "mrow",
            text: mr.key ? `L:${mr.key}` : label,
            container: `MRow(${mr.value})`, over: Math.round(rowW - MROW_BUDGET),
          });
        } else {
          report.mrowsChecked++;
        }
      }

      /* ---------- P0b round 2: CONTAINER PAIRS (ORDERS 2026-10-29 16:44, the packets s5 reject) ---------- */
      /* Two card/pill boxes in one step must NEST (one fully inside the
       * other) or keep ≥ CONTAIN_TOL clearance. Partial overlap (boundaries
       * crossing, both axes > TOL) or a sub-tolerance gap = the finding —
       * this is the law that sees a pill sitting on its neighbour
       * («حزمة بديلة» over the timeout card) or merged with it (2u stroke
       * merge reads as overlap at the review width). Sub-TOL single-axis
       * grazes stay silent (the same both-axes>TOL rule the overlap pass
       * uses). LOCALE-NEUTRAL GEOMETRY, run once at EN: authored rects are
       * locale-free and every chip body the pair law has ever seen carries
       * an authored w (identical at AR) — the auto-width chips (nat) have
       * no pairs today, and their LABELS stay checked per-locale by the
       * containment pass above. Findings key on the ordered pair
       * (a.desc < b.desc) so the allow-list stays stable. */
      if (loc === "en") {
        for (let i = 0; i < containers.length; i++) {
          for (let j = i + 1; j < containers.length; j++) {
            const A = containers[i], B = containers[j];
            if (A.desc === B.desc) continue;
            report.rectsChecked++;
            const ix = Math.min(A.box.x2, B.box.x2) - Math.max(A.box.x1, B.box.x1);
            const iy = Math.min(A.box.y2, B.box.y2) - Math.max(A.box.y1, B.box.y1);
            const nested = (A.box.x1 <= B.box.x1 && A.box.x2 >= B.box.x2 && A.box.y1 <= B.box.y1 && A.box.y2 >= B.box.y2)
              || (B.box.x1 <= A.box.x1 && B.box.x2 >= A.box.x2 && B.box.y1 <= A.box.y1 && B.box.y2 >= A.box.y2);
            if (nested) continue;
            const [text, container] = A.desc < B.desc ? [A.desc, B.desc] : [B.desc, A.desc];
            if (ix > CONTAIN_TOL && iy > CONTAIN_TOL) {
              report.contain.push({ scene: slug, step: step.name, locale: loc, kind: "rects", text, container, ix: Math.round(ix * 10) / 10, iy: Math.round(iy * 10) / 10 });
            } else if (ix <= 0 || iy <= 0) {
              const dx = Math.max(A.box.x1 - B.box.x2, B.box.x1 - A.box.x2, 0);
              const dy = Math.max(A.box.y1 - B.box.y2, B.box.y1 - A.box.y2, 0);
              const gap = (dx > 0 && dy > 0) ? Math.hypot(dx, dy) : Math.max(dx, dy);
              if (gap < CONTAIN_TOL) {
                report.contain.push({ scene: slug, step: step.name, locale: loc, kind: "rects", text, container, gap: Math.round(gap * 10) / 10 });
              }
            }
          }
        }
        /* ---------- P0b round 2: GLYPH ON CONTAINER (the packets s5 dot) ---------- */
        /* An icon-class glyph (Check/Cross/timer dot) must not sit on or
         * cross a card/pill box: fire on any intersection wider than TOL on
         * both axes. Device/zone placements are semantic and are NOT in
         * glyphBoxes (see the header, law 6). Locale-neutral — same EN-once
         * rule as the pairs law. */
        for (const g of glyphBoxes) {
          for (const c of containers) {
            const ix = Math.min(g.box.x2, c.box.x2) - Math.max(g.box.x1, c.box.x1);
            const iy = Math.min(g.box.y2, c.box.y2) - Math.max(g.box.y1, c.box.y1);
            if (ix > CONTAIN_TOL && iy > CONTAIN_TOL) {
              report.glyphsChecked++;
              report.contain.push({ scene: slug, step: step.name, locale: loc, kind: "glyph", text: g.desc, container: c.desc, ix: Math.round(ix * 10) / 10, iy: Math.round(iy * 10) / 10 });
            }
          }
        }
      }
    }
  }
  return report;
}

/* ---------- exported machinery (the desktop gate reuses the SAME
 * extractor — one parsing core, no divergence) ---------- */
export {
  extractScene, parseAttrs, resolveChild, attrRaw, makeAttrNum,
  textBox, physAnchor, textWidthUnits, htmlTextWidthPx, monoWidthPx,
  stripBlockComments, collectConsts, inlineHelpers, expandMaps, foldTernaries,
  collectStepConsts, collectArrayDecls, parseArrayLit, evalArith,
  replaceParamWord, bindElement,
  TOL, CONTAIN_TOL, MROW_BUDGET, CHIP_PAD, SSR_FLOOR,
  DEVICE_EXTENTS, LOCAL_GLYPHS, unmodeled, NET,
};

/* ---------- run all scenes (the MAIN RUN — executes only when this file is
 * invoked directly, `bun tests/ci/scene-overlap.test.mjs`; the desktop gate
 * imports the machinery above and does NOT re-run the phone pass) ---------- */
if (import.meta.main) {
const reports = [];
for (const f of stepFiles) {
  const slug = f.replace("-scene-mobile-steps.tsx", "");
  const src = fs.readFileSync(path.join(NET, f), "utf8");
  const labelsMatch = src.match(/from "\.\/([a-z-]+)-labels"/);
  ok(`${slug}: the steps file imports its labels module`, labelsMatch != null);
  if (!labelsMatch) continue;
  const exportName = slug.toUpperCase().replace(/-/g, "_") + "_SCENE_LABELS";
  const labelsMod = await import(path.join(NET, `${labelsMatch[1]}-labels.ts`));
  const labels = labelsMod[exportName];
  ok(`${slug}: labels export ${exportName} carries ar + en`, labels != null && typeof labels.ar === "object" && typeof labels.en === "object");
  if (!labels) continue;
  reports.push(extractScene(slug, src, labels));
}

/* ---------- apply the allow-list ---------- */
const allowedKeys = new Set(ALLOWED.map((a) => `${a.kind ?? "overlap"}|${a.scene}|${a.step}|${a.locale}|${a.text}|${a.target}`));
const live = [];
for (const r of reports) for (const f of r.findings) {
  const key = `overlap|${f.scene}|${f.step}|${f.locale}|${f.text}|${f.target}`;
  if (!allowedKeys.has(key)) live.push(f);
}
const liveContain = [];
for (const r of reports) for (const f of r.contain) {
  const key = `${f.kind}|${f.scene}|${f.step}|${f.locale}|${f.text}|${f.container}`;
  if (!allowedKeys.has(key)) liveContain.push(f);
}

/* ---------- the verdicts ---------- */
const totalTexts = reports.reduce((a, r) => a + r.texts, 0);
const totalTargets = reports.reduce((a, r) => a + r.targets, 0);
const totalSkipped = reports.reduce((a, r) => a + r.skipped, 0);
/* SKIPPED-SITES RATCHET (ORDERS 2026-10-29 16:44 (c)): the skipped count
 * grew 111 → 198 when P0b landed — this ratchet makes that direction a
 * FAILURE. Lower SKIPPED_RATCHET as sites get resolved; never raise it. */
ok(`skipped-sites ratchet: ${totalSkipped} ≤ ${SKIPPED_RATCHET} (the count may only go down — ORDERS 2026-10-29 (c))`, totalSkipped <= SKIPPED_RATCHET);
/* per-scene visibility for the ratchet workers (SCENE_OVERLAP_VERBOSE=1):
 * where the skips live and why, so the next resolution round is aimed. */
if (process.env.SCENE_OVERLAP_VERBOSE) {
  for (const r of reports) {
    const whys = Object.entries(r.skips).map(([k, v]) => `${k}=${v}`).join(" ") || "none";
    console.log(`  ${r.slug}: ${r.texts}t/${r.targets}b skipped=${r.skipped} (${whys}) contain=${r.contained} pills=${r.pillsChecked} rows=${r.mrowsChecked} pairs=${r.rectsChecked} glyph-checks=${r.glyphsChecked}`);
  }
}
ok(`every networking phone scene parsed (${reports.length} files)`, reports.length >= 10);
ok(`the gate resolves real geometry: ${totalTexts} text sites × ${totalTargets} boxes (${totalSkipped} dynamic sites skipped)`, totalTexts >= 140 && totalTargets >= 50);
/* per-scene floors: a no-weakening ratchet pinned at the first green run
 * (nat resolves fewer sites — its table geometry rides computed helpers;
 * the skipped-site counter keeps that honest and visible). */
const FLOORS = {
  dhcp: { t: 10, b: 3 }, dns: { t: 15, b: 5 }, "http-https": { t: 12, b: 4 },
  "ip-address": { t: 10, b: 2 }, "mac-address": { t: 20, b: 7 }, nat: { t: 10, b: 2 },
  osi: { t: 7, b: 3 },
  ports: { t: 10, b: 3 }, "tcp-udp": { t: 7, b: 5 }, tls: { t: 18, b: 9 }, vpn: { t: 22, b: 10 },
};
/* osi floor (t:7): the tower's 14 rendered text sites ride ONE authored map
 * over labels.floors (the static extractor sees 1 dynamic site), and the
 * onion's ring tags are omitted on the phone — 26 u ring spacing cannot
 * carry the 38 u text floor; the tower's color match carries the mapping
 * (documented in osi VIEWED.md). Owner: w2, first green run 2026-10-26. */
for (const r of reports) {
  const f = FLOORS[r.slug] ?? { t: 8, b: 3 };
  ok(`${r.slug}: coverage floor (≥${f.t} texts, ≥${f.b} boxes) — got ${r.texts}/${r.targets}`, r.texts >= f.t && r.targets >= f.b);
}
for (const f of live) {
  ok(`OVERLAP ${f.scene} ${f.step} [${f.locale}]: «${f.text}» intrudes ${f.overlapX}×${f.overlapY}u into ${f.target} — not allow-listed`, false);
}
ok(`no un-allow-listed text×icon/chip/glyph intersection in any networking phone scene (AR+EN)`, live.length === 0);

/* ---------- P0b containment verdicts ---------- */
const totalContained = reports.reduce((a, r) => a + r.contained, 0);
const totalPills = reports.reduce((a, r) => a + r.pillsChecked, 0);
const totalMrows = reports.reduce((a, r) => a + r.mrowsChecked, 0);
ok(`the containment law resolves real parents: ${totalContained} text-in-box checks + ${totalPills} pill contracts + ${totalMrows} panel rows (AR+EN)`, totalContained >= 60 && totalPills >= 20 && totalMrows >= 20);
ok(`the metric tables cover the actual strings: ${unmodeled.size} unmodeled char(s) [${[...unmodeled].join(" ")}]`, unmodeled.size === 0);
/* containment coverage floors — the same no-weakening ratchet, pinned at
 * the first green run of the P0b pass (2026-10-26). */
const CONTAIN_FLOORS = {
  dhcp: { c: 20, r: 0 }, dns: { c: 2, r: 10 }, firewall: { c: 6, r: 0 }, "http-https": { c: 8, r: 16 },
  "ip-address": { c: 4, r: 16 }, "mac-address": { c: 24, r: 14 }, nat: { c: 0, r: 0 },
  osi: { c: 4, r: 0 }, packets: { c: 4, r: 0 }, ports: { c: 2, r: 8 }, "router-switch": { c: 14, r: 0 }, subnetting: { c: 16, r: 4 },
  "tcp-udp": { c: 2, r: 4 }, tls: { c: 12, r: 8 }, vpn: { c: 30, r: 11 },
};
/* nat/dhcp/osi/firewall author no MRow (0 rows is honest — the import-less
 * files are scanned and the skipped counter keeps unresolvable sites
 * visible); pinned at the first green P0b run, 2026-10-26. */
for (const r of reports) {
  const f = CONTAIN_FLOORS[r.slug] ?? { c: 1, r: 1 };
  ok(`${r.slug}: containment floor (≥${f.c} text-in-box checks, ≥${f.r} panel rows) — got ${r.contained}/${r.mrowsChecked}`, r.contained >= f.c && r.mrowsChecked >= f.r);
}
for (const f of liveContain) {
  const detail = f.kind === "mrow" ? `overflows ${f.container} by ${f.over}px`
    : f.kind === "pill" ? `breaks the pill contract in ${f.container} by ${f.over}u (label + ${CHIP_PAD}u padding > w)`
    : f.kind === "ssrfloor" ? `first-paint pill (${SSR_FLOOR}u floor) is ${f.over}u too small in ${f.container} — author w from the measured text`
    : f.kind === "rects" && f.ix != null ? `partially overlaps ${f.container} (${f.ix}×${f.iy}u — containers must nest or keep ≥${CONTAIN_TOL}u clearance)`
    : f.kind === "rects" ? `clears ${f.container} by only ${f.gap}u (< ${CONTAIN_TOL}u — they read as merged at the review width)`
    : f.kind === "glyph" ? `sits on ${f.container} (${f.ix}×${f.iy}u)`
    : `pokes ${Math.max(f.pokeX, f.pokeY)}u out of ${f.container}`;
  ok(`CONTAIN ${f.scene} ${f.step} [${f.locale}]: «${f.text}» ${detail} — not allow-listed`, false);
}
ok(`no un-allow-listed containment violation in any networking phone scene (AR+EN) — text fits its card/pill, panel rows fit the card`, liveContain.length === 0);

/* ---------- selftest: the red-before proof (R7) ---------- */
/* The defect this gate was born from (vpn EN s4 Check ∩ «wrapper removed»,
 * ORDERS 14:07) is FIXED — Law 7c moved the icon to x=590 and the label to
 * x=782. The proof must not die with the defect: the selftest patches the
 * two constants back to the DOCUMENTED rejected geometry (icon 604 / label
 * 740 — the exact PNG the Director opened) and re-runs the detector on that
 * fixture. It MUST fire on the EN pair there, and MUST stay silent for the
 * AR string — «نُزع الغلاف» is shorter and clears the icon, so an AR firing
 * would be a model false positive. If the EN hit stops firing, the gate is
 * blind. A live EN firing would mean the fix regressed (the allow-list entry
 * is gone, so the main run would fail red too). */
{
  const vpnSrc = fs.readFileSync(path.join(NET, "vpn-scene-mobile-steps.tsx"), "utf8");
  const stale = vpnSrc
    .replace("<Check x={590} y={172}", "<Check x={604} y={172}")
    .replace("<Lbl x={782} y={172} size={38} weight={700} anchor=\"middle\" fill={GREEN}>", "<Lbl x={740} y={172} size={38} weight={700} anchor=\"middle\" fill={GREEN}>");
  ok(`selftest (fixture): the stale-geometry patch applied (icon 604 / label 740 — the ORDERS 14:07 PNG)`, stale !== vpnSrc && stale.includes("<Check x={604} y={172}") && stale.includes("<Lbl x={740} y={172}"));
  const labelsMod = await import(path.join(NET, "vpn-labels.ts"));
  const raw = extractScene("vpn", stale, labelsMod.VPN_SCENE_LABELS);
  const hit = (loc) => raw.findings.find((f) => f.step === "MStepUnwrap" && f.locale === loc && f.text === "L:wrapperRemoved" && f.target === "Check@604,172");
  ok(`selftest (red-before): the detector fires on the rejected vpn EN s4 geometry (Check 604 ∩ «wrapper removed», ORDERS 14:07 PNG)`, hit("en") != null);
  ok(`selftest (precision): the shorter AR string «نُزع الغلاف» clears the icon — no false positive`, hit("ar") == null);
  ok(`selftest (green-after): the live vpn scene has no Check ∩ «wrapper removed» finding in either locale (w2's Law-7c fix holds)`, ("en ar".split(" ")).every((loc) => reports.find((r) => r.slug === "vpn").findings.find((f) => f.step === "MStepUnwrap" && f.locale === loc && f.text === "L:wrapperRemoved" && f.target.startsWith("Check@")) == null));
}

/* ---------- selftest: the P0b red-before proof (R7) ---------- */
/* The two vpn EN s4 containment defects (the authored w=440 reply pill
 * vs the 443.8 u label; the long EN MRow label vs the 296 px card — the
 * clipped «10.0.1.2(») are FIXED: the pill takes its MEASURED width (the
 * Chip contract, no authored w) and the EN label is "forwarded with its
 * first address" (vpn-labels.ts). The two ALLOWED entries died with the
 * fix. The proof must not die with them: the selftest patches the
 * DOCUMENTED rejected geometry back (pill x=440 + w=440 — the exact
 * ORDERS 16:49 PNG) and the rejected EN label string, re-runs the
 * containment detector on that fixture, and asserts BOTH EN firings; and
 * asserts the AR strings stay SILENT (precision — «الرد يعود مغلفًا» is
 * shorter than the pill, and the AR MRow fits the budget). The green-
 * after is the LIVE vpn scene holding ZERO containment findings (the
 * entries are gone, so any live firing fails the main run red).
 *
 * The CALIBRATION TRIO is pinned here too: the three canvas-measured,
 * Director-reviewed strings the metric and CONTAIN_TOL were fitted on.
 * If a font change or table edit moves any of these numbers, the gate
 * says so loudly instead of drifting silently. */
{
  /* metric calibration pins (canvas-measured em, scripts/team/font-calibration.mjs) */
  const pin = (s, size, weight, em, label) => {
    const got = textWidthUnits(s, size, weight) / size;
    ok(`calibration: «${s.slice(0, 24)}…» measures ${got.toFixed(2)}em (canvas ${em}em ±0.15) — ${label}`, Math.abs(got - em) <= 0.15);
  };
  pin("the reply returns wrapped", 1, 400, 11.68, "the vpn s4 pill string — the pill contract must fire on it");
  pin("… silence … no retransmit until the timeout expires", 1, 400, 22.79, "the tcp-udp s3 banner string — must stay within CONTAIN_TOL of its banner");
  pin("exactly as it was written", 1, 400, 10.75, "the osi s5 line — must fire (visible poke in the PNG)");
  /* red-before fixture: the rejected vpn s4 geometry (ORDERS 16:49 PNG) —
   * authored w=440 at x=440, and the long EN MRow label */
  const vpnSrc = fs.readFileSync(path.join(NET, "vpn-scene-mobile-steps.tsx"), "utf8");
  const fixedPill = "<Chip x={415} y={508} label={L.replyReturns} color={VIOLET} fontSize={38} h={52} w={470} />";
  const rejectedPill = "<Chip x={440} y={508} label={L.replyReturns} color={VIOLET} fontSize={38} h={52} w={440} />";
  const stale = vpnSrc.replace(fixedPill, rejectedPill);
  ok(`selftest (fixture): the stale-geometry patch applied (reply pill x=440 w=440 — the ORDERS 16:49 PNG)`, stale !== vpnSrc && stale.includes(rejectedPill));
  const labelsMod = await import(path.join(NET, "vpn-labels.ts"));
  const staleLabels = {
    ...labelsMod.VPN_SCENE_LABELS,
    en: { ...labelsMod.VPN_SCENE_LABELS.en, originalForwarded: "the original forwarded with its first address" },
  };
  const vpnStale = extractScene("vpn", stale, staleLabels);
  const pillHit = (loc) => vpnStale.contain.find((f) => f.kind === "pill" && f.step === "MStepUnwrap" && f.locale === loc && f.text === "L:replyReturns" && f.container === "Chip@440,508");
  const mrowHit = (loc) => vpnStale.contain.find((f) => f.kind === "mrow" && f.step === "MStepUnwrap" && f.locale === loc && f.text === "L:originalForwarded");
  ok(`selftest (red-before): the pill contract fires on the rejected vpn EN s4 fixture (label + ${CHIP_PAD}u exceeds the w=440 pill by ${pillHit("en")?.over ?? "?"}u — the ORDERS 16:49 PNG)`, pillHit("en") != null && pillHit("en").over > 0);
  ok(`selftest (red-before): the panel-row law fires on the rejected EN label fixture (label+value overflow the ${MROW_BUDGET}px card by ${mrowHit("en")?.over ?? "?"}px — the clipped «10.0.1.2(»)`, mrowHit("en") != null && mrowHit("en").over > 0);
  ok(`selftest (precision): the AR pill string «الرد يعود مغلفًا» satisfies the pill contract — no false positive`, pillHit("ar") == null);
  ok(`selftest (precision): the AR panel row fits the card — no false positive`, mrowHit("ar") == null);
  ok(`selftest (precision): the tcp-udp s3 banner is the NAMED CONTAIN_TOL=4 rider (the ORDERS 16:44 (b) protocol — 13u over, canvas-measured, passed by eye twice)`, reports.find((r) => r.slug === "tcp-udp").contain.some((f) => f.kind === "box" && f.text === "L:timeoutSilence" && f.locale === "en") && ALLOWED.some((a) => a.kind === "box" && a.scene === "tcp-udp" && a.text === "L:timeoutSilence"));
  { /* red-before fixture: the rejected osi s5 bare-message card (the OLD
       100..440 340u geometry — visible in w2-osi-m-en-s5-390.png). The selftest
       patches the live source back to the documented rejected card + label
       anchor, re-runs the containment detector on that fixture, and asserts
       the EN firing (the 408.5u line in the 340u card) with the AR string
       silent («كما كُتبت تمامًا» is shorter — a firing would be a model false
       positive). Green-after: the LIVE scene holds no firing (the 452u card,
       the ALLOWED entry deleted — any live firing fails the main run red). */
    const osiSrc = fs.readFileSync(path.join(NET, "osi-scene-mobile-steps.tsx"), "utf8");
    const fixedCard = "x={74} y={240} width={452} height={112}";
    const rejectedCard = "x={100} y={240} width={340} height={112}";
    const stale = osiSrc
      .replace(fixedCard, rejectedCard)
      .replaceAll("<Lbl x={300} y={272} size={38} weight={700} fill={FLOOR_COLORS[0]} anchor=\"middle\">", "<Lbl x={270} y={272} size={38} weight={700} fill={FLOOR_COLORS[0]} anchor=\"middle\">")
      .replaceAll("<Lbl x={300} y={326} size={38} fill=\"var(--ink-2)\" anchor=\"middle\">", "<Lbl x={270} y={326} size={38} fill=\"var(--ink-2)\" anchor=\"middle\">");
    ok(`selftest (fixture): the stale-geometry patch applied (card x=100 w=340, labels at 270 — the old PNG)`, stale !== osiSrc && stale.includes(rejectedCard));
    const labelsMod = await import(path.join(NET, "osi-labels.ts"));
    const osiStale = extractScene("osi", stale, labelsMod.OSI_SCENE_LABELS);
    const hit = (loc) => osiStale.contain.find((f) => f.kind === "box" && f.step === "MStepUp" && f.locale === loc && f.text === "L:asWritten");
    ok(`selftest (red-before): the detector fires on the rejected osi EN s5 card (340u card vs the 408.5u line — the old PNG)`, hit("en") != null);
    ok(`selftest (precision): the shorter AR «كما كُتبت تمامًا» clears the old card — no false positive`, hit("ar") == null);
    ok(`selftest (green-after): the live osi s5 holds NO containment firing for the bare-message card (the 452u card carries the 408.5u line — the un-hide audit fix)`, !reports.find((r) => r.slug === "osi").contain.some((f) => f.kind === "box" && f.text === "L:asWritten"));
  }
  { /* red-before fixtures: the rejected firewall s4/s5 geometry (the two
       P0b riders — connRow EN+AR 6.6u poke off the old 580u band, and the
       AR whitelist pill 32.3u over the old w=440 chip). The selftest patches
       the live source back to the DOCUMENTED rejected geometry, re-runs the
       detector on those fixtures, and asserts ALL THREE firings. Green-after:
       the LIVE scene holds none of them (the entries are deleted — any live
       firing fails the main run red). */
    const fwSrc = fs.readFileSync(path.join(NET, "firewall-scene-mobile-steps.tsx"), "utf8");
    const stale = fwSrc
      .replace("x={170} y={96} width={620} height={110}", "x={170} y={105} width={620} height={100}")
      .replace("<Lbl x={480} y={174} size={38} weight={700} anchor=\"middle\" fill={GREEN}>", "<Lbl x={480} y={188} size={38} weight={700} anchor=\"middle\" fill={GREEN}>")
      .replace("x={175} y={150} width={610} height={50}", "x={190} y={161} width={580} height={38}")
      .replace("{L.connRowShort}", "{L.connRow}") /* the rejected band carried the full ~593u token line; the live scene shows the short «conn 1 · :52113 → :443» line */
      .replace("<Chip x={480} y={130} label={L.whitelist} color={GREEN} fontSize={38} h={54} w={478} />", "<Chip x={480} y={130} label={L.whitelist} color={GREEN} fontSize={38} h={54} w={440} />");
    ok(`selftest (fixture): the stale-geometry patches applied (band 580 @ y=188, whitelist w=440 — the P0b PNGs)`, stale !== fwSrc && stale.includes("width={580}") && stale.includes("w={440}"));
    const labelsMod = await import(path.join(NET, "firewall-labels.ts"));
    const fwStale = extractScene("firewall", stale, labelsMod.FIREWALL_SCENE_LABELS);
    const connHit = (loc) => fwStale.contain.find((f) => f.kind === "box" && f.step === "MStepStateful" && f.locale === loc && f.text === "L:connRow");
    const wlHit = (loc) => fwStale.contain.find((f) => f.kind === "pill" && f.step === "MStepDefault" && f.locale === loc && f.text === "L:whitelist");
    ok(`selftest (red-before): the detector fires on the rejected firewall EN connRow band (580u band vs the ~593u line)`, connHit("en") != null);
    ok(`selftest (red-before): the AR connRow rider fires on the same fixture`, connHit("ar") != null);
    ok(`selftest (red-before): the AR whitelist pill contract fires on the rejected w=440 chip (label+22 > 440 by 32.3u)`, wlHit("ar") != null);
    const fwLive = reports.find((r) => r.slug === "firewall");
    ok(`selftest (green-after): the live firewall holds NONE of the three rejected firings (the 610u band + the w=478 chip — the un-hide audit fix)`, !fwLive.contain.some((f) => (f.step === "MStepStateful" && f.text === "L:connRow") || (f.step === "MStepDefault" && f.text === "L:whitelist" && f.kind === "pill")));
  }
  { /* the live vpn containment findings must ALL be allow-listed: the rejection debt (the pill contract + the panel row) died with this re-land; what remains are w4's NAMED by-design riders (the tunnel chip's 3u gap, the unwrap-card check icon's in-card placement — both carried why+owner+deleteWhen) */
    const vpnLiveNow = reports.find((r) => r.slug === "vpn");
    const exemptNow = (f) => ALLOWED.some((a) => (a.kind ?? "overlap") === f.kind && a.scene === f.scene && a.step === f.step && a.locale === f.locale && a.text === f.text && a.target === (f.container ?? f.target));
    ok(`selftest (green-after): the live vpn s4 holds NONE of the rejected firings (the pill contract + the panel row died with the re-land)`, !vpnLiveNow.contain.some((f) => f.step === "MStepUnwrap" && ((f.kind === "pill" && f.text === "L:replyReturns") || (f.kind === "mrow" && f.text === "L:originalForwarded"))));
    ok(`selftest (list tightness): every live vpn containment firing is a named ALLOWED entry — nothing un-listed`, vpnLiveNow.contain.every(exemptNow));
  }
}

/* ---------- selftest: the ORDERS 2026-10-29 red-before proof ---------- */
/* (a)+(the nat/packets rejects): the gate must FAIL on nat s1 «203.0.113.7»
 * and packets s5 as they stand right now. The ssrfloor law fires on the
 * nat PUB_IP chips (the 46u first-paint pill vs a ~96u label — visible in
 * nat-s1-ar-zoom.png); the pair/glyph laws fire on the packets s5 timeout
 * card (the «حزمة بديلة» pill 80×15u into the card, the retransmit pill
 * merged at 2u, the timer dot sitting on the card). The AR ssrfloor pins
 * precision (the label is locale-free; a missing AR firing means the
 * per-locale loop broke). */
{
  const nat = reports.find((r) => r.slug === "nat");
  const natHit = (step, loc) => nat.contain.find((f) => f.kind === "ssrfloor" && f.step === step && f.locale === loc && f.text === "L:PUB_IP" && f.container === "Chip@195,352");
  /* green-after (w3's ORDERS 16:44 redo): the nat mobile chips now author
   * w from the CHIP_W_* literals (nat-table.ts), so the SSR-floor law must
   * be SILENT on nat in every locale/step. The red-before firing (46u
   * first-paint pill vs a ~96u label — the nat-s1-ar-zoom.png defect, the
   * 16:44 L10) was proven in P0b round 2 and stands in that review. */
  ok(`selftest (green-after): the SSR-floor law is silent on nat s1/s2 AR+EN — the chips author w (was: the 46u first-paint pill vs a ~96u label, the nat-s1-ar-zoom.png defect)`,
    natHit("MStepOne", "en") == null && natHit("MStepInside", "en") == null
    && natHit("MStepOne", "ar") == null && natHit("MStepInside", "ar") == null);
  /* the packets s5 red-before is FIXTURE-BASED since w2's re-land
   * (fcb40d4): the live defects (the «حزمة بديلة» pill 80×15u into the
   * timeout card, the 2u merged pills, the timer dot on the card) died
   * with the fix — the rejected geometry is patched back here and the
   * pair/glyph laws must fire on the fixture; the live scene must hold
   * none of them (green-after). */
  const pkSrc = fs.readFileSync(path.join(NET, "packets-scene-mobile-steps.tsx"), "utf8");
  const pkStale = pkSrc
    .replace('<Chip x={250} y={438} label={L.retransmitAsk} color={VIOLET} fontSize={38} h={54} w={396} />', '<Chip x={250} y={452} label={L.retransmitAsk} color={VIOLET} fontSize={38} h={54} w={380} />')
    .replace('<Chip x={270} y={508} label={L.replacement} color={AMBER} fontSize={38} h={54} w={364} />', '<Chip x={340} y={508} label={L.replacement} color={AMBER} fontSize={38} h={54} w={440} />')
    .replace(
      `<Lbl x={715} y={452} size={38} fill="var(--ink-2)" anchor="middle">
            {L.timeoutWait}
          </Lbl>`,
      `<Lbl x={730} y={452} size={38} fill="var(--ink-2)" anchor="middle">
            {L.timeoutWait}
          </Lbl>
          <motion.circle cx={515} cy={472} r={12} fill="none" stroke={AMBER} strokeWidth={3} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.15, duration: 1.0, ease: "linear" }} transform="rotate(-90 515 472)" />`
    );
  ok(`selftest (fixture): the packets stale-geometry patch applied (chips 452/340 + the timer arc restored — the ORDERS 16:44 PNG)`, pkStale !== pkSrc && pkStale.includes("w={440} />") && pkStale.includes("motion.circle cx={515} cy={472}"));
  const pkLabelsMod = await import(path.join(NET, "packets-labels.ts"));
  const pkStaleRep = extractScene("packets", pkStale, pkLabelsMod.PACKETS_SCENE_LABELS);
  const pRect = (text, container) => pkStaleRep.contain.find((f) => f.kind === "rects" && f.step === "MStepLoss" && f.locale === "en" && f.text === text && f.container === container);
  ok(`selftest (red-before): the pair law sees the packets s5 «حزمة بديلة» pill 80×15u INTO the timeout card (on the rejected fixture)`, pRect("Chip@340,508", "rect@480,420 470×76") != null && pRect("Chip@340,508", "rect@480,420 470×76").ix > 0);
  ok(`selftest (red-before): the pair law sees the retransmit↔replacement pills merged (2u gap < ${CONTAIN_TOL}u — they read as overlap at the review width; on the fixture)`, pRect("Chip@250,452", "Chip@340,508") != null && pRect("Chip@250,452", "Chip@340,508").gap < CONTAIN_TOL);
  const pGlyph = (container) => pkStaleRep.contain.find((f) => f.kind === "glyph" && f.step === "MStepLoss" && f.locale === "en" && f.text === "Dot@515,472" && f.container === container);
  ok(`selftest (red-before): the glyph law sees the timer dot sitting ON the «مهلة… لا حزمة #3» card (on the fixture)`, pGlyph("rect@480,420 470×76") != null);
  ok(`selftest (green-after): the LIVE packets s5 holds none of the three rejected firings — w2's fix holds`, !reports.find((r) => r.slug === "packets").contain.some((f) => f.step === "MStepLoss" && ((f.kind === "rects" && (f.container === "rect@480,420 470×76" || f.container === "Chip@340,508")) || (f.kind === "glyph" && f.text === "Dot@515,472"))));
}

/* ---------- selftest: the P0b-unroll proof (ORDERS 2026-10-30 02:50) ---------- */
/* The unroll teaches the extractor the tcp-udp scene's OWN authored forms:
 * indented step consts (cx/sx/rows/cases), the card() helper called with
 * literal args, the rows/cases const-array maps, literal ternaries and
 * literal arithmetic. Red-before: a fixture pushes the s4 lost-row label
 * ONTO the Cross (x 530→470) — a firing the pre-unroll gate could not
 * produce (y={y} skipped the whole site, and the old partial-match model
 * never read helper-expanded positions at all). Green-after: the LIVE
 * scene holds ZERO un-allow-listed firings and every previously-skipped
 * site resolved (skipped 23 → 0 — the ratchet pin drops by exactly 23). */
{
  const tcp = reports.find((r) => r.slug === "tcp-udp");
  ok(`selftest (unroll): every tcp-udp dynamic site resolved — skipped 23 → ${tcp.skipped}`, tcp.skipped === 0);
  ok(`selftest (unroll): the extractor now sees the helper-expanded card titles, the mapped datagram labels and the use-case rows (texts ${tcp.texts}, targets ${tcp.targets})`, tcp.texts >= 18 && tcp.targets >= 16);
  const tcpSrc = fs.readFileSync(path.join(NET, "tcp-udp-scene-mobile-steps.tsx"), "utf8");
  const stale = tcpSrc.replace('<Lbl x={530} y={y + 34} size={40} fill={DANGER} anchor="start">', '<Lbl x={470} y={y + 34} size={40} fill={DANGER} anchor="start">');
  ok(`selftest (fixture): the stale-geometry patch applied (lost-row label 530 → 470, onto the Cross)`, stale !== tcpSrc && stale.includes('<Lbl x={470} y={y + 34} size={40} fill={DANGER} anchor="start">'));
  const tcpLabelsMod = await import(path.join(NET, "tcp-udp-labels.ts"));
  const staleRep = extractScene("tcp-udp", stale, tcpLabelsMod.TCP_UDP_SCENE_LABELS);
  const hit = staleRep.findings.find((f) => f.step === "MStepSpeed" && f.locale === "en" && f.text === "L:lostNoRetry" && f.target === "Cross@492,354");
  ok(`selftest (red-before): the unrolled gate fires on the fixture (the lost label pushed onto the Cross — a class invisible before the unroll)`, hit != null);
  ok(`selftest (green-after): the live tcp-udp holds ZERO un-allow-listed firings — the authored geometry is clean under the six laws`, live.find((f) => f.scene === "tcp-udp") == null && liveContain.find((f) => f.scene === "tcp-udp") == null);
}

/* ---------- selftest: parseAttrs forwards strict (the ports round-2 fix) ---------- */
/* The unroll's callers ALWAYS passed strict into parseAttrs — the signature
 * dropped it, so every Lbl/Chip/Device/glyph position went through the legacy
 * partial-match: `y={84 + 92}` read as the leading 84 (the exact "silent
 * mis-model" the strict makeAttrNum branch documents). The mis-model put the
 * ports socket-card chips at y=84 (their card's top) instead of 176 and
 * invented 40+ phantom findings; forwarding strict makes the contract real
 * for every element kind. Red-before: the fixture restores the stale 100u
 * use-case pill the stricter parse exposed («TCP» pokes 6.8u past each
 * rounded end); green-after: the live content-sized badge carries the label. */
{
  const attrs = " x={300} y={84 + 92} label={\":443\"} fontSize={40} h={56} w={190}";
  const empty = { num: new Map(), str: new Map() };
  ok(`selftest (strict parseAttrs): y={84 + 92} parses as 176 (the ports socket card chip position) — not the legacy 84 prefix`, parseAttrs(attrs, {}, "en", empty, true).y === 176);
  ok(`selftest (legacy parseAttrs): non-strict keeps the legacy prefix read (84) — no behavior change outside UNROLLED_SLUGS`, parseAttrs(attrs, {}, "en", empty).y === 84);
  const tcpSrc2 = fs.readFileSync(path.join(NET, "tcp-udp-scene-mobile-steps.tsx"), "utf8");
  const stalePill = tcpSrc2.replace("x={640} y={y + 2} width={255} height={56}", "x={718} y={y + 10} width={100} height={40}");
  ok(`selftest (fixture): the stale-pill patch applied (use-case badge 640/255×56 → 718/100×40 (re-centred on the live label x=768) — the pre-strict-parse geometry)`, stalePill !== tcpSrc2 && stalePill.includes("height={40}"));
  const stalePillRep = extractScene("tcp-udp", stalePill, (await import(path.join(NET, "tcp-udp-labels.ts"))).TCP_UDP_SCENE_LABELS);
  const poke = stalePillRep.contain.find((f) => f.kind === "box" && f.step === "MStepUseCases" && f.locale === "en" && f.text === "L:portTags" && f.container === "rect@718,86 100×40");
  ok(`selftest (red-before): the stricter parse fires on the stale 40-tall badge (the 40u label pokes ${poke ? poke.pokeY : "?"}u past its bottom — invisible while parseAttrs dropped strict)`, poke != null && poke.pokeY > 0);
  ok(`selftest (green-after): the live content-sized badge carries the «TCP 443»/«UDP 5004» port tags — no MStepUseCases containment firing at AR or EN`, !reports.find((r) => r.slug === "tcp-udp").contain.some((f) => f.step === "MStepUseCases" && f.kind === "box"));
}

/* ---------- selftest: the ports unroll proof (P0b-unroll scene 2, ORDERS 02:50) ---------- */
/* The strict extractor (parseAttrs now forwarding) + the scene's own authored
 * forms resolve 12 of ports' 16 skips: map-unrolled inline arrays (the s1
 * colour anchors, the s3 famous rows), the s4 card() helper, the s5 Dispatch
 * lane map STATICALLY UNROLLED to the same geometry at literal coords (the
 * nameOf(L[k]) lookups were 3 honest lbl-label skips), and the dead MSwatch
 * glyph model removed. 4 sites stay honest skips — runtime-animated content
 * (the s2 bit grid + counter ride stepT; the s5 incoming port is sel-driven).
 * Red-before fixtures: the pre-unroll socket name at x=100 hung past its
 * card's left edge, and the s3 row carried a glyph dot ON its card (law 6).
 * Green-after: the live scene holds ZERO un-allow-listed firings. */
{
  const ports = reports.find((r) => r.slug === "ports");
  ok(`selftest (unroll): ports skips 16 → ${ports.skipped} — only the 4 runtime-animated sites remain (s2 bit rect+digit, s2 counter, s5 incoming port)`, ports.skipped === 4);
  ok(`selftest (unroll): the extractor sees the static Dispatch lanes (texts ${ports.texts} ≥ 33 — was 30 pre-unroll)`, ports.texts >= 33);
  const portsLabelsMod = await import(path.join(NET, "ports-labels.ts"));
  const portsSrc = fs.readFileSync(path.join(NET, "ports-scene-mobile-steps.tsx"), "utf8");
  const staleName = portsSrc.replace('<Lbl x={140} y={y + 40} size={38} weight={700} fill="var(--ink)">', '<Lbl x={100} y={y + 40} size={38} weight={700} fill="var(--ink)">');
  ok(`selftest (fixture): the stale-name patch applied (socket card name 140 → 100 — the pre-unroll position)`, staleName !== portsSrc && staleName.includes('<Lbl x={100} y={y + 40} size={38} weight={700}'));
  const staleNameRep = extractScene("ports", staleName, portsLabelsMod.PORTS_SCENE_LABELS);
  const namePoke = staleNameRep.contain.find((f) => f.kind === "box" && f.step === "MStepSocket" && f.locale === "en" && f.text === "L:server" && f.container === "rect@60,84 840×128");
  ok(`selftest (red-before): the gate fires on the stale socket name (L:server pokes ${namePoke ? namePoke.pokeX : "?"}u past the card's left edge)`, namePoke != null && namePoke.pokeX > 0);
  const staleDot = portsSrc.replace(
    `<text x={220} y={y + 44} className="svg-lbl" fontSize={40} fontWeight={600} textAnchor="start" dominantBaseline="middle" fill="var(--ink)">\n                {f.svc}\n              </text>`,
    `<text x={220} y={y + 44} className="svg-lbl" fontSize={40} fontWeight={600} textAnchor="start" dominantBaseline="middle" fill="var(--ink)">\n                {f.svc}\n              </text>\n              <circle cx={856} cy={y + 42} r={9} fill={f.color} />`,
  );
  ok(`selftest (fixture): the stale-dot patch applied (the s3 row dot restored — the pre-unroll geometry)`, staleDot !== portsSrc && staleDot.includes("cy={y + 42}"));
  const staleDotRep = extractScene("ports", staleDot, portsLabelsMod.PORTS_SCENE_LABELS);
  const dotHit = staleDotRep.contain.find((f) => f.kind === "glyph" && f.step === "MStepWellKnown" && f.locale === "en" && f.text === "Dot@856,166" && f.container === "rect@60,124 840×84");
  ok(`selftest (red-before): the glyph law fires on the stale s3 row dot (Dot@856,166 sits INSIDE rect@60,124 840×84 — the unroll removed the dots instead of allow-listing them)`, dotHit != null);
  ok(`selftest (green-after): the live ports holds ZERO un-allow-listed firings at AR and EN`, live.find((f) => f.scene === "ports") == null && liveContain.find((f) => f.scene === "ports") == null);
}

/* ---------- selftest: the mac-address unroll proof (P0b-unroll scene 3) ---------- */
/* The round-3 machinery resolves all 13: module-level tables (PAIRS/SSIDS)
 * ride into the step map expansions, L.* object values bind verbatim, the
 * startX/cx const chains evaluate, the MRow strip keeps template braces,
 * `i < 3` folds, and PAIR_BITS[i] expands over the authored literal rows.
 * Scene fixes the unrolled checks exposed (w3's file, disclosed in msgs):
 * the 3 network-row bullets and the radar's outer ring sat ON cards (law 6).
 * Red-before fixtures pin both; green-after: the live scene holds zero. */
{
  const mac = reports.find((r) => r.slug === "mac-address");
  ok(`selftest (unroll): mac-address skips 13 → ${mac.skipped} — every dynamic site resolved`, mac.skipped === 0);
  /* 53 (was 54): the s2 equation is one text now (the "6 × 8" chip label merged into "6 × 8 = 48 bits", phone sweep 2026-12-05) */
  ok(`selftest (unroll): the extractor sees the expanded rows (texts ${mac.texts} ≥ 53 — was 27 pre-unroll)`, mac.texts >= 53);
  const macLabelsMod = await import(path.join(NET, "mac-address-labels.ts"));
  const macSrc = fs.readFileSync(path.join(NET, "mac-address-scene-mobile-steps.tsx"), "utf8");
  const staleDot = macSrc.replace(
    `<Lbl x={122} y={n.y} size={38} anchor="start" fill="var(--ink-2)">`,
    `<circle cx={92} cy={n.y} r={8} fill={BLUE} />\n            <Lbl x={122} y={n.y} size={38} anchor="start" fill="var(--ink-2)">`,
  );
  ok(`selftest (fixture): the row-dot patch applied (the TwoCards network bullet restored — the pre-unroll geometry)`, staleDot !== macSrc && staleDot.includes("cx={92} cy={n.y}"));
  const staleDotRep = extractScene("mac-address", staleDot, macLabelsMod.MAC_ADDRESS_SCENE_LABELS);
  const dotHit = staleDotRep.contain.find((f) => f.kind === "glyph" && f.step === "MStepTwoCards" && f.locale === "en" && f.text === "Dot@92,300" && f.container === "rect@60,270 320×60");
  ok(`selftest (red-before): the glyph law fires on the restored row bullet (Dot@92,300 sits INSIDE rect@60,270 320×60)`, dotHit != null);
  const staleRadar = macSrc.replace("[48, 70, 92]", "[54, 92, 130]");
  ok(`selftest (fixture): the radar patch applied (the outer ring back to r=130 — the pre-unroll sweep)`, staleRadar !== macSrc && staleRadar.includes("[54, 92, 130]"));
  const staleRadarRep = extractScene("mac-address", staleRadar, macLabelsMod.MAC_ADDRESS_SCENE_LABELS);
  const radarHit = staleRadarRep.contain.find((f) => f.kind === "glyph" && f.step === "MStepPrivacy" && f.locale === "en" && f.text === "Dot@170,124" && f.container === "rect@60,218 840×76");
  ok(`selftest (red-before): the glyph law fires on the restored r=130 ring (it swept 37.5u INTO the first SSIDS row)`, radarHit != null);
  const staleBits = macSrc.replace(
    /const PAIR_BITS = \[[\s\S]*?\];/,
    "const PAIR_BITS = [0x3c, 0x5a, 0xb4, 0x9f, 0x1e, 0x02].map((v) =>\n  Array.from({ length: 8 }, (_, i) => ((v >> (7 - i)) & 1) === 1)\n);",
  );
  ok(`selftest (fixture): the hex-compute patch applied (PAIR_BITS back to the computed form — the honest-skip shape)`, staleBits !== macSrc && staleBits.includes("Array.from({ length: 8 }"));
  const staleBitsRep = extractScene("mac-address", staleBits, macLabelsMod.MAC_ADDRESS_SCENE_LABELS);
  ok(`selftest (red-before): the computed PAIR_BITS refuses the indexed expansion (skipped ${staleBitsRep.skipped} = the 6 bit-row sites — why the table is authored literally)`, staleBitsRep.skipped === 6);
  ok(`selftest (green-after): the live mac-address holds ZERO un-allow-listed firings at AR and EN`, live.find((f) => f.scene === "mac-address") == null && liveContain.find((f) => f.scene === "mac-address") == null);
}

/* ---------- selftest: the ip-address unroll proof (P0b-unroll scene 4) ---------- */
/* The round-3.5 const-expression evaluator resolves 10 of 12 gate-side with
 * ZERO scene edits: ternary decls (row = i < 4 ? 0 : 1), modulo (i % 4),
 * numeric-array indexing (rowY[row]), Math.pow weight labels, and bare
 * numeric text children ({192}). The 2 honest skips are the s5 sandbox's
 * live React-state texts (join(octets) — the learner's taps move them).
 * Red-before: the fixture restores a pre-round-3.5 shape (the weight decl
 * unreadable) and the weight text sites skip; green-after: live ZERO. */
{
  const ip = reports.find((r) => r.slug === "ip-address");
  ok(`selftest (unroll): ip-address skips 12 → ${ip.skipped} — only the 2 sandbox live-state texts remain`, ip.skipped === 2);
  ok(`selftest (unroll): the extractor sees the octet/binary/split rows (texts ${ip.texts} ≥ 49 — was 13 pre-unroll)`, ip.texts >= 49);
  ok(`selftest (unroll): the containment pairs jumped with the resolved rows (pairs ${ip.rectsChecked} ≥ 50 — was 2)`, ip.rectsChecked >= 50);
  const ipLabelsMod = await import(path.join(NET, "ip-address-labels.ts"));
  const ipSrc = fs.readFileSync(path.join(NET, "ip-address-scene-mobile-steps.tsx"), "utf8");
  const staleW = ipSrc.replace("const weight = Math.pow(2, 7 - i);", "const weight = weightOf(i);");
  ok(`selftest (fixture): the opaque-weight patch applied (Math.pow → an unreadable helper call — the pre-round-3.5 shape)`, staleW !== ipSrc && staleW.includes("weightOf(i)"));
  const staleWRep = extractScene("ip-address", staleW, ipLabelsMod.IP_ADDRESS_SCENE_LABELS);
  ok(`selftest (red-before): the opaque weight refuses the binary rows (skipped ${staleWRep.skipped} > 2 — the honest-skip shape)`, staleWRep.skipped > 2);
  ok(`selftest (green-after): the live ip-address holds ZERO un-allow-listed firings at AR and EN`, live.find((f) => f.scene === "ip-address") == null && liveContain.find((f) => f.scene === "ip-address") == null);
}

/* ---------- selftest: the http-https unroll proof (P0b-unroll scene 5) ---------- */
/* All 11 resolved gate-side with ZERO scene edits. The key form: the request
 * card's header rows map over a bare L.* array ([L.hostRow, L.agentRow,
 * L.langRow]) — round-4 binds those elements VERBATIM so resolveChild
 * resolves them per-locale. Red-before: a fixture swaps the array for a
 * computed form the extractor must refuse; green-after: live ZERO. */
{
  const http = reports.find((r) => r.slug === "http-https");
  ok(`selftest (unroll): http-https skips 11 → ${http.skipped} — every dynamic site resolved`, http.skipped === 0);
  ok(`selftest (unroll): the extractor sees the request/response/methods/codes/https rows (texts ${http.texts} ≥ 44 — was 17 pre-unroll)`, http.texts >= 44);
  const httpLabelsMod = await import(path.join(NET, "http-https-labels.ts"));
  const httpSrc = fs.readFileSync(path.join(NET, "http-https-scene-mobile-steps.tsx"), "utf8");
  const staleRows = httpSrc.replace("[L.hostRow, L.agentRow, L.langRow]", "[rowLabel(0), rowLabel(1), rowLabel(2)]");
  ok(`selftest (fixture): the opaque-rows patch applied (the L.* array → helper calls — the honest-skip shape)`, staleRows !== httpSrc && staleRows.includes("rowLabel(0)"));
  const staleRowsRep = extractScene("http-https", staleRows, httpLabelsMod.HTTP_HTTPS_SCENE_LABELS);
  ok(`selftest (red-before): the opaque rows refuse (skipped ${staleRowsRep.skipped} > 0)`, staleRowsRep.skipped > 0);
  ok(`selftest (green-after): the live http-https holds ZERO un-allow-listed firings at AR and EN`, live.find((f) => f.scene === "http-https") == null && liveContain.find((f) => f.scene === "http-https") == null);
}

/* ---------- selftest: the tls unroll proof (P0b-unroll scene 6) ---------- */
/* All 9 resolved gate-side with ZERO scene edits. The forms: literal tails
 * after interpolations (`${L.sendsLabel}: A = g^a`), leading-${ chip labels
 * (`${L.finishedMsg} · ${L.server}`), and the BYTES destructure rows
 * (type-annotated array + ([bx, by, bw], i) callback). Red-before: the
 * fixture restores the tail-rejecting shape (an opaque helper call in the
 * tail) and the sites skip; green-after: live ZERO. */
{
  const tls = reports.find((r) => r.slug === "tls");
  ok(`selftest (unroll): tls skips 9 → ${tls.skipped} — every dynamic site resolved`, tls.skipped === 0);
  ok(`selftest (unroll): the extractor sees the handshake/cert/keys/session/finished rows (texts ${tls.texts} ≥ 28 — was 20 pre-unroll)`, tls.texts >= 28);
  const tlsLabelsMod = await import(path.join(NET, "tls-labels.ts"));
  const tlsSrc = fs.readFileSync(path.join(NET, "tls-scene-mobile-steps.tsx"), "utf8");
  const staleTail = tlsSrc.replace("${L.sendsLabel}: ${L.aWire}", "${L.sendsLabel}: ${opaqueOf(0)}");
  ok(`selftest (fixture): the opaque-tail patch applied (the L.aWire tail → an opaque interpolation — the honest-skip shape)`, staleTail !== tlsSrc && staleTail.includes("opaqueOf(0)"));
  const staleTailRep = extractScene("tls", staleTail, tlsLabelsMod.TLS_SCENE_LABELS);
  ok(`selftest (red-before): the opaque interpolation refuses (skipped ${staleTailRep.skipped} > 0 \u2014 the round-5 tail fix renders literal tails, never unknown expressions)`.replace("\\u2014", "\u2014"), staleTailRep.skipped > 0);
  ok(`selftest (green-after): the live tls holds ZERO un-allow-listed firings at AR and EN`, live.find((f) => f.scene === "tls") == null && liveContain.find((f) => f.scene === "tls") == null);
}

/* ---------- selftest: P0b-unroll round 6 (router-switch) ----------
 * The machinery (trailing ` as const` strip; the bindElement attr-name guard;
 * step-local OBJECT consts + member attrs; the literal-arithmetic ternary
 * fold) is proven on the router-switch source through the strict pipeline via
 * opts.strict. The scene itself stays LEGACY in the live gate (pin 63 holds):
 * resolving it EXPOSES a real pre-existing containment debt — the 10 MAC-row
 * labels poke 15.6 u above their 42 u rows (authored y = 260 + 50i vs the row
 * center 273 + 50i) — and that file is w2b's active lane (ORDERS 00:40). The
 * slug + pin 63 → 55 land right after w2b centers the labels (msgs note
 * 20261101T0130Z). Red-before per mechanism below. */
{
  const rs = reports.find((r) => r.slug === "router-switch");
  ok(`selftest (live): router-switch stays legacy at 8 honest skips (device=5 lbl-label=2 circle-pos=1) — strict blocked on w2b's MAC-row label centering`, rs.skipped === 8 && rs.skips.device === 5 && rs.skips["lbl-label"] === 2 && rs.skips["circle-pos"] === 1);
  ok(`selftest (green-after): the live router-switch holds ZERO un-allow-listed firings at AR and EN`, live.find((f) => f.scene === "router-switch") == null && liveContain.find((f) => f.scene === "router-switch") == null);

  const rsLabelsMod = await import(path.join(NET, "router-switch-labels.ts"));
  const rsSrc = fs.readFileSync(path.join(NET, "router-switch-scene-mobile-steps.tsx"), "utf8");
  const strictRs = { strict: true };

  /* the machinery resolves every site when strict is ON (the post-unroll shape) */
  const strictRep = extractScene("router-switch", rsSrc, rsLabelsMod.ROUTER_SWITCH_SCENE_LABELS, strictRs);
  ok(`selftest (unroll): router-switch strict skips 8 → ${strictRep.skipped} — the round-6 machinery resolves every dynamic site`, strictRep.skipped === 0);
  ok(`selftest (unroll): the 5 MAC rows + 5 port labels resolved (texts ${strictRep.texts} ≥ 26 — was 16 pre-unroll)`, strictRep.texts >= 26);
  ok(`selftest (unroll): the mapped devices joined the overlap surface (targets ${strictRep.targets} ≥ 34 — was 17)`, strictRep.targets >= 34);

  /* red-before 1 (as-const strip): an opaque member value refuses the parse */
  const staleKind = rsSrc.replace('kind: "laptop" as const, color: CYAN },', 'kind: laptopKind(), color: CYAN },');
  ok(`selftest (fixture): the opaque-kind patch applied (the Lan devs member → laptopKind() — the pre-round-6 refusal shape)`, staleKind !== rsSrc && staleKind.includes("laptopKind()"));
  const staleKindRep = extractScene("router-switch", staleKind, rsLabelsMod.ROUTER_SWITCH_SCENE_LABELS, strictRs);
  ok(`selftest (red-before): the opaque member refuses the as-const strip (skipped ${staleKindRep.skipped} = the unexpanded Lan map's device site)`, staleKindRep.skipped === 1 && staleKindRep.skips.device === 1);

  /* red-before 2 (object-const mechanism): an opaque SW refuses the member attr */
  const staleSw = rsSrc.replace("const SW = { x: 250, y: 300 };", "const SW = swPos();");
  ok(`selftest (fixture): the opaque-SW patch applied (swPos() — the pre-round-6 shape)`, staleSw !== rsSrc && staleSw.includes("const SW = swPos();"));
  const staleSwRep = extractScene("router-switch", staleSw, rsLabelsMod.ROUTER_SWITCH_SCENE_LABELS, strictRs);
  ok(`selftest (red-before): the opaque SW refuses the member attr x={SW.x} (skipped ${staleSwRep.skipped} = the Flood switch alone)`, staleSwRep.skipped === 1 && staleSwRep.skips.device === 1);

  /* red-before 3 (arithmetic ternary fold): an opaque condition refuses the fold */
  const staleTern = rsSrc.replace('kind={i % 2 ? "pc" : "laptop"}', 'kind={altKind(i)}');
  ok(`selftest (fixture): the opaque-ternary patch applied (altKind(i) — the honest-skip shape)`, staleTern !== rsSrc && staleTern.includes("altKind(i)"));
  const staleTernRep = extractScene("router-switch", staleTern, rsLabelsMod.ROUTER_SWITCH_SCENE_LABELS, strictRs);
  ok(`selftest (red-before): the opaque condition refuses the arithmetic fold (skipped ${staleTernRep.skipped} = the 5 Flood map devices)`, staleTernRep.skipped === 5 && staleTernRep.skips.device === 5);

  /* red-before 4 (attr-name guard is load-bearing, not a loosening): a real
   * bare-value usage still refuses — x={d} keeps its honest skip */
  const staleBare = rsSrc.replace('<Device x={75} y={d.y} kind={d.kind} color="var(--ink-2)" scale={0.95} />', "<Device x={75} y={d.y} kind={d.kind} color={d} scale={0.95} />");
  ok(`selftest (fixture): the bare-value patch applied (Team color={d} — a real bare usage of the bound element)`, staleBare !== rsSrc && staleBare.includes("color={d}"));
  const staleBareRep = extractScene("router-switch", staleBare, rsLabelsMod.ROUTER_SWITCH_SCENE_LABELS, strictRs);
  ok(`selftest (red-before): the bare usage still refuses (skipped ${staleBareRep.skipped} = the unexpanded Team map's device site)`, staleBareRep.skipped === 1 && staleBareRep.skips.device === 1);
}

/* ---------- selftest: P0b-unroll scene 8 (packets) — round-7 indexed-array elements ----------
 * Zero scene edits: the slug flip + rounds 1-6 resolved the Anatomy header rows
 * (fields.map over L.*-label objects), the Reorder arrivals/slots and the
 * SCATTER tiles; the round-7 indexed-array-element binding resolved the last 2
 * (the routers.map((r, i) => <circle cx={r[0]} cy={r[1]} … />) waypoints over
 * Array<[number,number]>). The 6 router dots join the glyph class — no new
 * targets, no new findings (verified live below). */
{
  const pk = reports.find((r) => r.slug === "packets");
  ok(`selftest (unroll): packets skips 6 → ${pk.skipped} — every dynamic site resolved gate-side, ZERO scene edits`, pk.skipped === 0);
  ok(`selftest (unroll): the extractor sees the header rows + arrivals + slots (texts ${pk.texts} ≥ 23 — was 12 pre-unroll)`, pk.texts >= 23);
  const pkLabelsMod = await import(path.join(NET, "packets-labels.ts"));
  const pkSrc = fs.readFileSync(path.join(NET, "packets-scene-mobile-steps.tsx"), "utf8");
  /* red-before (round-7 mechanism): an opaque CELL refuses the indexed binding */
  const staleWp = pkSrc.replace("const routers: Array<[number, number]> = [\n    [390, 168],", "const routers: Array<[number, number]> = [\n    [wp0(), 168],");
  ok(`selftest (fixture): the opaque-waypoint patch applied (routers[0][0] → wp0() — the pre-round-7 shape)`, staleWp !== pkSrc && staleWp.includes("wp0()"));
  const staleWpRep = extractScene("packets", staleWp, pkLabelsMod.PACKETS_SCENE_LABELS);
  ok(`selftest (red-before): the opaque cell refuses the indexed binding (skipped ${staleWpRep.skipped} = the 2 unexpanded waypoint circle sites)`, staleWpRep.skipped === 2 && staleWpRep.skips["circle-pos"] === 2);
  ok(`selftest (green-after): the live packets holds ZERO un-allow-listed firings at AR and EN (the 6 router dots joined the glyph class cleanly)`, live.find((f) => f.scene === "packets") == null && liveContain.find((f) => f.scene === "packets") == null);
}

console.log(`scene-overlap: ${reports.length} scenes · ${totalTexts} texts × ${totalTargets} boxes checked (AR+EN) · ${live.length} un-allow-listed overlap(s) · ${totalContained} containment + ${totalPills} pill contracts + ${totalMrows} panel rows · ${reports.reduce((a, r) => a + r.rectsChecked, 0)} container pairs + ${reports.reduce((a, r) => a + r.glyphsChecked, 0)} glyph checks (${liveContain.length} un-allow-listed) · ${totalSkipped} dynamic sites skipped (ratchet ${SKIPPED_RATCHET})`);
const failed = failures();
if (failed > 0) {
  console.error(`scene-overlap: ✗ ${failed} failure(s)`);
  process.exit(1);
}
console.log("scene-overlap: ✓ all pairs clear or explicitly allow-listed (entries carry why+owner); containment: text fits its card/pill");
process.exit(0);
} /* end import.meta.main — the machinery above is importable */
