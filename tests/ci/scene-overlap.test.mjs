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
 *      ≤ CONTAIN_TOL units per axis. CONTAIN_TOL = 12 u ≈ 4.4 px
 *      at the 390 review width: below that a poke is flush-pixel
 *      territory — vpn s1 «your device» ends flush with the café
 *      zone edge (~8–11 u) and was NOT flagged at review; the s4
 *      pill overflow pokes ~17.5 u per side and was. The smallest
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
 * RED-BEFORE (R7): checks 1–3 fired on vpn EN s4 as it stood at the
 * 16:49 review. The defects are FIXED and the ALLOWED entries are
 * gone; the selftest re-runs the containment detector on the
 * documented rejected geometry (the fixture) and asserts the two EN
 * firings, and asserts the AR strings stay SILENT (precision
 * — «الرد يعود مغلفًا» is shorter than the pill, and the AR MRow
 * fits the budget). The AR packet-on-pill case was an OVERLAP defect
 * and was w2's fix item, not a containment entry.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NET = path.join(__dirname, "../../src/components/animations/networking");
const TOL = 4; /* units of required intrusion on BOTH axes (overlap pass) */
/* P0b poke tolerance, calibrated on the shipped fonts (see the metric block
 * below): the tcp-udp s3 banner rides 13u over its hairline banner
 * (canvas-measured — invisible at the review width, passed by review
 * twice), while the osi s5 bare-message line rides 34.2u out of its card
 * (clearly visible in w2-osi-m-en-s5-390.png). 16u ≈ 6.0 px at 390 /
 * 5.1 px at 360 separates the two with honest margin on both sides. */
const CONTAIN_TOL = 16;
const MROW_BUDGET = 296; /* CSS px of MRow content width at the 390 review width (see header) */
const CHIP_PAD = 22; /* the Chip component's own padding contract (text-prims.tsx: width = measured + 22) */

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
  ports: {
    MSwatch: { hw: 20, hh: 20 }, /* color swatch square (ports steps) */
  },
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
 * rejected geometry. The two vpn EN s4 CONTAINMENT entries (the w=440
 * reply pill; the long MRow label) were deleted the same way when w2's
 * ORDERS-16:49 fix landed — measured-width pill + shorter EN label; the
 * P0b selftest below pins the rejected geometry as a fixture. The two
 * packets EN pill entries died with the 16:44 s5 fix (measured widths;
 * the replacement label drops its «fresh route» tail — the amber dashed
 * route IS the fresh route). */
const ALLOWED = [
  {
    scene: "osi", step: "MStepUp", locale: "en", kind: "box",
    text: "L:asWritten", target: "rect@100,240 340×100",
    why: "found by this law (P0b, first run): «exactly as it was written» measures 408.5u (canvas) in a 340u card — pokes 35u per side, visible in w2-osi-m-en-s5-390.png (the line starts left of the violet card edge)",
    owner: "w2", deleteWhen: "the s5 line fits its card (wrap, shrink, or widen)",
  },
  {
    scene: "tcp-udp", step: "MStepReliability", locale: "en", kind: "overlap",
    text: "seq=2000 ✗", target: "Cross@452,322",
    why: "found by this law (P0b, first run): the pill label's trailing ✗ box grazes the separate Cross icon's bounding circle 11×8.3u — box-corner graze; the review PNGs show glyph clearance, so this is a listed graze, not approved overlap — tighten if a re-shoot touches either element",
    owner: "w2", deleteWhen: "any geometry change to the pill or the Cross (re-measure then)",
  },
  {
    scene: "tcp-udp", step: "MStepReliability", locale: "ar", kind: "overlap",
    text: "seq=2000 ✗", target: "Cross@452,322",
    why: "same graze as the EN entry — the string is a direction-neutral mono token, identical box in AR",
    owner: "w2", deleteWhen: "same as the EN entry",
  },
  {
    scene: "firewall", step: "MStepDefault", locale: "ar", kind: "pill",
    text: "L:whitelist", target: "Chip@480,130",
    why: "found by this law (P0b, first run): the AR whitelist label + the 22u padding contract exceeds the chip's authored w by 32.3u — the label renders on the stroke (the exact defect class the Director rejected on vpn EN s4); scene landed 1a521ddd, not yet reviewed",
    owner: "w2", deleteWhen: "the chip w fits the AR label + 22u (or the label shrinks)",
  },
  {
    scene: "mac-address", step: "MStepOui", locale: "ar", kind: "pill",
    text: "L:serialChip", target: "Chip@720,300",
    why: "found by this law (P0b, first run): the AR serial label + 22u exceeds the chip's authored w=430 by 30.3u — label renders on the stroke; the 14:07 re-shoot review passed it by eye, the contract law is stricter",
    owner: "w2", deleteWhen: "the chip w fits the AR label + 22u (or the label shrinks)",
  },
  {
    scene: "router-switch", step: "MStepFlood", locale: "en", kind: "pill",
    text: "L:broadcastMsg", target: "Chip@250,195",
    why: "found by this law (P0b, first run, on the just-landed router-switch comp): EN label + 22u exceeds authored w=330 by 53.4u — the label runs well past both pill ends (scene unreviewed)",
    owner: "w2", deleteWhen: "the chip w fits the EN label + 22u (or the label shrinks)",
  },
  {
    scene: "router-switch", step: "MStepFlood", locale: "en", kind: "pill",
    text: "L:fenceLabel", target: "Chip@680,395",
    why: "found by this law (P0b, first run): EN fence label + 22u exceeds authored w=280 by 159.2u — the label blows far past the pill; worst case this pass (scene unreviewed)",
    owner: "w2", deleteWhen: "the chip w fits the EN label + 22u (or the label shrinks)",
  },
  {
    scene: "router-switch", step: "MStepFlood", locale: "ar", kind: "pill",
    text: "L:fenceLabel", target: "Chip@680,395",
    why: "same chip as the EN entry: the AR «سياج نطاق البث» + 22u exceeds w=280 by 6u — marginal, listed with its EN sibling so one fix clears both",
    owner: "w2", deleteWhen: "same fix as the EN entry",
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
function makeAttrNum(consts) {
  return (attrs, name) => {
    const m = attrs.match(new RegExp(`${name}=\\{?(-?\\d+(?:\\.\\d+)?)\\}?`));
    if (m) return Number(m[1]);
    const c = attrs.match(new RegExp(`${name}=\\{(\\w+)\\}`));
    if (c && consts.num.has(c[1])) return consts.num.get(c[1]);
    return null;
  };
}
function attrRaw(attrs, name) {
  const m = attrs.match(new RegExp(name + '=\\{?("[^"]*"|`[^`]*`|[^\\s/>]+)\\}?'));
  return m ? m[1] : null;
}

/* resolve a JSX child / label expression to a string for one locale,
 * or null when any part is a non-label expression (dynamic site) */
function resolveChild(raw, labels, locale, consts, ctx) {
  if (raw == null) return null;
  let s = raw;
  if (s.startsWith("{") && s.endsWith("}")) s = s.slice(1, -1);
  if (!s.includes("{")) {
    /* P0b fix: attr-path expressions arrive brace-stripped (parseAttrs
     * label=, MRow label/value=) — a bare L.key there used to fall through
     * to PLAIN TEXT, so every chip label's modeled width was the literal
     * «L.key» string, not the real label. That is exactly how the vpn s4
     * pill overflow (real string ~475u vs the literal's ~282u) slipped
     * past the overlap pass. Resolve the bare key here; anything else
     * that is not plain text stays an honest skip. */
    const bareKey = s.trim().match(/^L\.(\w+)$/);
    if (bareKey) return resolveKey(bareKey[1], labels, locale, consts);
    return s.trim().length ? s.trim() : null; /* plain text */
  }
  /* template / JSX expression: walk chunks */
  let out = "";
  /* split into literal and {expr} parts */
  const parts = [];
  let buf = "";
  let depth = 0;
  for (const ch of s) {
    if (ch === "{") { depth++; if (depth === 1) { if (buf.trim()) parts.push({ lit: buf }); buf = ""; continue; } }
    if (ch === "}") { depth--; if (depth === 0) { parts.push({ expr: buf }); buf = ""; continue; } }
    buf += ch;
  }
  if (buf.trim()) parts.push({ lit: buf });
  if (depth !== 0) return null;
  for (const p of parts) {
    if (p.lit != null) { out += p.lit.trim(); continue; }
    const e = p.expr.trim().replace(/^`|`$/g, "");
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
        segOut += resolveKey(seg.slice(0, close), labels, locale, consts);
        seg = seg.slice(close + 1);
      }
      /* a bare L.key segment, or literal text around it */
      const bare = seg.match(/^(?:\s*)L\.(\w+)(?:\s*)$/);
      if (bare) { segOut += resolveKey(bare[1], labels, locale, consts); continue; }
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

function parseAttrs(attrSrc, labels, locale, consts) {
  const num = makeAttrNum(consts);
  const el = { locale };
  el.x = num(attrSrc, "x");
  el.y = num(attrSrc, "y");
  el.size = num(attrSrc, "size") ?? num(attrSrc, "fontSize");
  el.weight = num(attrSrc, "weight");
  el.scale = num(attrSrc, "scale");
  const anchor = attrRaw(attrSrc, "anchor");
  el.anchor = anchor ? anchor.replace(/["{}]/g, "") : "middle";
  el.kind = attrRaw(attrSrc, "kind");
  el.w = num(attrSrc, "w");
  el.h = num(attrSrc, "h");
  const labelRaw = attrRaw(attrSrc, "label");
  if (labelRaw != null) {
    const inner = labelRaw.replace(/^["{`]*/, "").replace(/["}`]*$/, "");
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

/* ---------- the extractor ---------- */
function extractScene(slug, stepsSrc, labels) {
  const src = stripBlockComments(stepsSrc);
  const consts = collectConsts(slug, stepsSrc);
  const stepRe = /^export function (\w+)\(/gm;
  const marks = [];
  let m;
  while ((m = stepRe.exec(src)) !== null) marks.push({ name: m[1], at: m.index });
  const steps = marks.map((mk, i) => ({
    name: mk.name,
    body: src.slice(mk.at, i + 1 < marks.length ? marks[i + 1].at : src.length),
  }));

  const report = { slug, steps: [], texts: 0, targets: 0, skipped: 0, findings: [], contain: [], contained: 0, pillsChecked: 0, mrowsChecked: 0 };
  const locals = LOCAL_GLYPHS[slug] ?? {};

  for (const step of steps) {
    const texts = [];
    const targets = [];
    const rectBoxes = []; /* authored card/pill rects — containment parents (P0b) */
    const mrows = []; /* MRow flex rows — panel-row containment (P0b) */
    const body = step.body;

    /* Lbl text sites (with children) */
    for (const mm of body.matchAll(/<Lbl\b([^>]*?)>([\s\S]*?)<\/Lbl>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      try {
        const ctxEn = {}, ctxAr = {};
        const en = resolveChild(mm[2], labels, "en", consts, ctxEn);
        const ar = resolveChild(mm[2], labels, "ar", consts, ctxAr);
        if (en == null || ar == null) { report.skipped++; continue; }
        if (el.x == null || el.y == null || el.size == null) { report.skipped++; continue; }
        const key = (mm[2].match(/L\.(\w+)/) || [])[1] ?? ctxEn.constKey ?? null;
        texts.push({ x: el.x, y: el.y, size: el.size, weight: el.weight, anchor: el.anchor, textEn: en, textAr: ar, key, where: `Lbl@${el.x},${el.y}` });
      } catch { report.skipped++; }
    }
    /* Chip: body box + its own label text (self-pair exempt) */
    for (const mm of body.matchAll(/<Chip\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      if (el.x == null || el.y == null) { report.skipped++; continue; }
      const boxes = {};
      const labelsByLoc = {};
      let sizeRef = null;
      for (const loc of ["en", "ar"]) {
        const e2 = parseAttrs(mm[1], labels, loc, consts);
        if (e2.label == null || e2.size == null) { boxes[loc] = null; continue; }
        const w = e2.w ?? Math.max(46, textWidthUnits(e2.label, e2.size, 500) + 22);
        const h = e2.h ?? 30;
        boxes[loc] = { x1: el.x - w / 2, x2: el.x + w / 2, y1: el.y - h / 2, y2: el.y + h / 2 };
        labelsByLoc[loc] = e2.label;
        sizeRef = e2.size;
      }
      if (!boxes.en && !boxes.ar) { report.skipped++; continue; }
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
    /* Check / Cross icons */
    for (const mm of body.matchAll(/<(Check|Cross)\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[2], labels, "en", consts);
      if (el.x == null || el.y == null) { report.skipped++; continue; }
      const r = 11 * ((el.size ?? 18) / 18) + 1.5;
      targets.push({ kind: mm[1], box: { x1: el.x - r, x2: el.x + r, y1: el.y - r, y2: el.y + r }, desc: `${mm[1]}@${el.x},${el.y}` });
    }
    /* Device glyphs */
    for (const mm of body.matchAll(/<Device\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      if (el.x == null || el.y == null || !el.kind || !DEVICE_EXTENTS[el.kind]) { report.skipped++; continue; }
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
        const el = parseAttrs(mm[1], labels, "en", consts);
        if (el.x == null || el.y == null) { report.skipped++; continue; }
        let box;
        if (model.corner) {
          const w = el.w ?? 300, h = el.h ?? 170;
          box = { x1: el.x, x2: el.x + w, y1: el.y, y2: el.y + h };
        } else {
          box = { x1: el.x - model.hw, x2: el.x + model.hw, y1: el.y - model.hh, y2: el.y + model.hh };
        }
        targets.push({ kind: name, box, desc: `${name}@${el.x},${el.y}` });
      }
    }
    /* ---------- P0b extraction: card/pill rects, raw <text> sites, MRows ---------- */
    /* authored rounded rects = the card/pill boxes a label answers to.
    * Size floor keeps out packet squares and band slats; the full-stage
    * sheet (if any scene inlines one) is not a parent. */
    for (const mm of body.matchAll(/<rect\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      const wEl = makeAttrNum(consts)(mm[1], "width");
      const hEl = makeAttrNum(consts)(mm[1], "height");
      const rxEl = makeAttrNum(consts)(mm[1], "rx");
      if (el.x == null || el.y == null || wEl == null || hEl == null) { report.skipped++; continue; }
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
      if (mm[2].includes("<")) { report.skipped++; continue; } /* tspan trees: not modelable source-honestly */
      const el = parseAttrs(mm[1], labels, "en", consts);
      el.size = makeAttrNum(consts)(mm[1], "fontSize");
      el.weight = makeAttrNum(consts)(mm[1], "fontWeight");
      const anchor = attrRaw(mm[1], "textAnchor");
      if (anchor) el.anchor = anchor.replace(/["{}]/g, "");
      else el.anchor = "start"; /* raw SVG <text> defaults to start, unlike Lbl's middle */
      try {
        const ctxEn = {}, ctxAr = {};
        const en = resolveChild(mm[2], labels, "en", consts, ctxEn);
        const ar = resolveChild(mm[2], labels, "ar", consts, ctxAr);
        if (en == null || ar == null || el.x == null || el.y == null || el.size == null) { report.skipped++; continue; }
        const key = (mm[2].match(/L\.(\w+)/) || [])[1] ?? ctxEn.constKey ?? null;
        texts.push({ x: el.x, y: el.y, size: el.size, weight: el.weight, anchor: el.anchor, textEn: en, textAr: ar, key, where: `text@${el.x},${el.y}` });
      } catch { report.skipped++; }
    }
    /* MRow flex rows — the HTML panel card under the stage */
    for (const mm of body.matchAll(/<MRow\b([^>]*?)\/>/g)) {
      const labelRaw = attrRaw(mm[1], "label");
      const valueRaw = attrRaw(mm[1], "value");
      if (labelRaw == null || valueRaw == null) { report.skipped++; continue; }
      try {
        const strip = (r) => r.replace(/^["{`]+/, "").replace(/["}`]+$/, "");
        const ctxEn = {}, ctxAr = {};
        const labelEn = resolveChild(strip(labelRaw), labels, "en", consts, ctxEn);
        const labelAr = resolveChild(strip(labelRaw), labels, "ar", consts, ctxAr);
        const value = resolveChild(strip(valueRaw), labels, "en", consts, {});
        if (labelEn == null || labelAr == null || value == null) { report.skipped++; continue; }
        const key = (labelRaw.match(/L\.(\w+)/) || [])[1] ?? null;
        mrows.push({ labelEn, labelAr, value, key });
      } catch { report.skipped++; }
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
    }
  }
  return report;
}

/* ---------- run all scenes ---------- */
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
  ok(`selftest (green-after): the LIVE vpn scene holds ZERO containment findings — the fix + the deleted entries hold`, reports.find((r) => r.slug === "vpn").contain.length === 0);
  ok(`selftest (precision): the tcp-udp s3 banner (13u over, canvas-measured) stays within CONTAIN_TOL=${CONTAIN_TOL} — the Director passed it twice`, !reports.find((r) => r.slug === "tcp-udp").contain.some((f) => f.kind === "box" && f.text === "L:timeoutSilence"));
  ok(`selftest (red-before): the osi s5 bare-message line pokes past CONTAIN_TOL (visible in w2-osi-m-en-s5-390.png) — the law sees it`, reports.find((r) => r.slug === "osi").contain.some((f) => f.kind === "box" && f.text === "L:asWritten" && f.locale === "en"));
}

console.log(`scene-overlap: ${reports.length} scenes · ${totalTexts} texts × ${totalTargets} boxes checked (AR+EN) · ${live.length} un-allow-listed overlap(s) · ${totalContained} containment + ${totalPills} pill contracts + ${totalMrows} panel rows (${liveContain.length} un-allow-listed) · ${totalSkipped} dynamic sites skipped`);
const failed = failures();
if (failed > 0) {
  console.error(`scene-overlap: ✗ ${failed} failure(s)`);
  process.exit(1);
}
console.log("scene-overlap: ✓ all pairs clear or explicitly allow-listed (entries carry why+owner); containment: text fits its card/pill");
process.exit(0);
