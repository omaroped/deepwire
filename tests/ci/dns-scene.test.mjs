/*
 * DNS SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w3).
 *
 *   Run: bun tests/ci/dns-scene.test.mjs
 *
 * The guided dns scene renders an authored phone composition
 * below 640 px (dns-scene-mobile.tsx + -steps.tsx). The P1
 * learner-path row failed in the shrunk-desktop class (the
 * 960×540 stage at ~340 px puts 13 px labels at ≈ 4.6 px).
 * This test pins the laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MDnsStage)
 *     while the desktop scene keeps its own DWG NET-02 stage;
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - mixed Arabic+Latin strings (".com", "example.com") ride
 *     MixedLbl — per-string direction + isolate, never a bare text;
 *   - the causal truth survives the re-layout: the three resolver
 *     questions render from the label keys q1/q2/q3, the referral
 *     root→TLD keeps its dashed hand-off, the A record reads
 *     "example.com → 93.184.216.34", the cache keeps the TTL chip;
 *   - the flowing query wires survive (flow on s1/s2/s3/s4/s5);
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/dns-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/dns-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/dns-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MDnsStage when narrow", SCENE.includes("<MDnsStage"));
ok("the desktop scene keeps its own DWG stage", SCENE.includes('dwg="DWG NET-02 · DNS RESOLUTION"'));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-02 · DNS RESOLUTION"));
ok("the barrel header title renders at 16 px", BARREL.includes("text-[16px]"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 20);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: mixed strings ride MixedLbl (bidi contract) ---------- */
ok("the mixed-string rows use MixedLbl (isolate, per-string dir)", (STEPS.match(/<MixedLbl/g) || []).length >= 6);
ok("q1 (contains .com) is a MixedLbl", /MStepChain[\s\S]*?MixedLbl[\s\S]*?text=\{q\}/.test(STEPS));
ok("the referral is a MixedLbl", /text=\{L\.referral\}/.test(STEPS));
ok("the TLD label (خادم .com) is a MixedLbl", /text=\{L\.tld\}/.test(STEPS));
ok("the record type (سجل نوع A) is a MixedLbl", /text=\{L\.recordType\}/.test(STEPS));

/* ---------- Law 4: the causal truth survives the re-layout ---------- */
ok("the three questions render from the q1/q2/q3 keys", STEPS.includes("[L.q1, L.q2, L.q3]"));
/* FL63 (w6d): the mapping strings moved into the labels tree (the
   no-inline-bilingual law) with the AR side reading RTL-forward; the
   labels block below pins both locales' values. */
ok("the A record row renders the labels-tree mapping", STEPS.includes("value={L.recordValue}") && STEPS.includes("text={L.recordValue}"));
ok("the cache card keeps the real mapping", STEPS.includes("example.com · 93.184.216.34"));
ok("the TTL chip keeps the real lease", STEPS.includes("TTL 3600s"));
ok("the root's answer chip keeps .com ?", STEPS.includes('label=".com ?"'));
ok("the answer rides back to the resolver (dashed return)", STEPS.includes('strokeDasharray="7 7"'));
ok("the query wires still flow (the live-traffic teaching)", (STEPS.match(/flow\b/g) || []).length >= 4);
ok("the resolver keeps its questions-panel hint", STEPS.includes("L.chainHint"));
ok("the cache step keeps the TTL hint", STEPS.includes("L.cacheHint"));
ok("the root step keeps both root notes", STEPS.includes("L.rootNoteText") && STEPS.includes("L.rootHint"));
ok("the name step keeps the why prose", STEPS.includes("L.whyText") && STEPS.includes("L.nameHint"));

/* ---------- Law 9: the un-hide (ORDERS 00:30, g1 dhcp Law-9 pattern) ---------- */
{
  const META = readFileSync(new URL("../../courses/networking/concepts/dns/meta.yaml", import.meta.url), "utf8");
  const MANIFEST = readFileSync(new URL("../../src/generated/manifest.ts", import.meta.url), "utf8");
  ok("dns meta.yaml sets phoneHidden: false", /^phoneHidden:\s*false$/m.test(META));
  ok("dns is not phoneHidden in the generated manifest", /"id":\s*"dns"[\s\S]*?"phoneHidden":\s*false/.test(MANIFEST));
  ok("the scene file stays within its 218-line ratchet baseline (split-count 219)", SCENE.split("\n").length <= 219);
  ok("no mobile-steps line exceeds 160 chars", STEPS.split("\n").every((l) => l.length <= 160));
}

/* ---------- Law 4b (R7, ORDERS 04:45): the s4 return stroke breaks
 * behind the pill — the label∩polyline disjointness assertion ----------
 * The Director's L10 pixel reject on d5dab09b: the dashed return link ran
 * straight through its own label pill "93.184.216.34" (§1 "No label
 * crosses a line" — the zoom PNG shows a strikethrough). The fix breaks
 * the stroke into two segments that stop 16 u short of the pill box on
 * each side and paint BEFORE the pill. These assertions re-derive the
 * pill box and both segments from the authored literals: RED on the
 * rejected geometry (the old `M 660 470 L 300 470` strike), GREEN after. */
{
  const S4 = STEPS.slice(STEPS.indexOf("MStepAuth")); /* s1 rides the same IP chip — anchor to s4 */
  const pill = S4.match(
    /Chip x=\{(\d+)\} y=\{(\d+)\} label="93\.184\.216\.34"[^\n]*?h=\{(\d+)\} w=\{(\d+)\}/,
  );
  ok("s4: the answer pill keeps its authored box", !!pill);
  if (pill) {
    const cx = Number(pill[1]), cy = Number(pill[2]), ch = Number(pill[3]), cw = Number(pill[4]);
    const x0 = cx - cw / 2, x1 = cx + cw / 2; /* pill box x-range (center + w/2 model) */
    const y0 = cy - ch / 2, y1 = cy + ch / 2;
    /* FL1 s4fit (ORDERS 08:18): the return row lifts 470 → 404 with the
       record card so the phone fit shows it — pin moved WITH the fix,
       the assertion structure unchanged (disclosed in REPORTS).
       w6d F4 follow-up (dns-phone-fit): the row lifts again 404 → 392,
       and the pin stops hard-coding the row y: both segments and the
       arrow are matched at ANY authored row and must sit on the pill's
       OWN center (cy from the authored Chip literal above) — the row
       literal can never drift from the pill again (stronger than the
       404 pin; the disjointness contract itself is unchanged). */
    const segs = [...S4.matchAll(/<path d="M (\d+) (\d+) L (\d+) \2" stroke=\{CYAN\}/g)].map((m) => {
      const y = Number(m[2]);
      const a = Number(m[1]), b = Number(m[3]);
      return { y, seg: [Math.min(a, b), Math.max(a, b)] };
    });
    ok("s4: the return stroke is broken into two horizontal segments", segs.length === 2);
    const MARGIN = 8; /* ≈ 2.8 px rendered at 390 — a visible break, not a graze */
    segs.forEach(({ y, seg: [a, b] }, i) => {
      ok(
        `s4: return segment ${i + 1} stops ${MARGIN} u clear of the pill (seg [${a},${b}] vs pill x [${x0},${x1}])`,
        b < x0 - MARGIN || a > x1 + MARGIN,
      );
      ok(`s4: return segment ${i + 1} is a real stroke (≥ 20 u, len ${b - a})`, b - a >= 20);
      ok(`s4: return segment ${i + 1} rides the pill's center row (y ${y} vs cy ${cy})`, y === cy);
    });
    if (segs.length === 2) {
      const leftmost = Math.min(...segs.map((s) => s.seg[0]));
      const rightmost = Math.max(...segs.map((s) => s.seg[1]));
      ok(
        `s4: the broken stroke still spans past the pill on both sides (span [${leftmost},${rightmost}] vs [${x0},${x1}])`,
        leftmost < x0 && rightmost > x1,
      );
    }
    /* the stroke's row must not clip the pill box top/bottom either */
    ok("s4: the stroke sits on the pill's center row, so the x-clearance is the disjointness", y0 < cy && cy < y1);
    const arrow = S4.match(/<path d="M (\d+) (\d+) L (\d+) (\d+) L (\d+) (\d+)"/);
    const arrowCentered = !!arrow && Number(arrow[2]) + Number(arrow[6]) === 2 * cy && Number(arrow[4]) === cy;
    ok(
      `s4: the arrowhead rides the pill's center row (pts ${arrow ? arrow.slice(1).join("/") : "?"} vs cy ${cy})`,
      arrowCentered,
    );
    ok(
      `s4: the arrowhead tip stays outside the pill (tip ${arrow ? arrow[3] : "?"} vs pill left ${x0})`,
      !!arrow && Number(arrow[3]) < x0,
    );
    /* paint order: the segments render before the pill (the stroke runs BEHIND it) */
    const chipAt = S4.indexOf('label="93.184.216.34" color={CYAN}');
    const firstStrokeAt = S4.indexOf('strokeDasharray="7 7"');
    ok(
      `s4: the stroke paints behind the pill (stroke ${firstStrokeAt} < chip ${chipAt})`,
      chipAt > -1 && firstStrokeAt > -1 && firstStrokeAt < chipAt,
    );
  }
}

/* ---------- Law 4c (R7, w4 finding 3 — msgs/20261101T0310Z): the s2
 * chain rows carry NO badge glyphs — the mac-address s1 row-bullet class
 * ----------
 * w4's unroll (slug trial on this tree) resolves the qs.map sites in
 * MStepChain and fires THREE glyph-on-container findings: the numbered
 * badge circles «Dot@115,{335,415,495}» (r=26 → 55×55 u boxes with the
 * gate's r+1.5 stroke pad) sit ON the chain row rects
 * `rect@60,{300,380,460} 840×70`. The exact mac-address s1 row-bullet
 * class — those bullets were REMOVED there (18c769e8 era): "the row's
 * stroke + label carry the identity". Fix (this file pins it): the badge
 * circles come off; the cyan numbers stay as bare 40 u text inside their
 * rows (the row band + number + question carry the chain-node identity,
 * and the s2 panel's 1 → 2 → 3 row still reads the order).
 * RED on the badge geometry (3 circles in the slice), GREEN after. */
{
  const S2 = STEPS.slice(STEPS.indexOf("MStepChain"), STEPS.indexOf("MStepRoot"));
  const circles = [...S2.matchAll(/<circle\b/g)];
  ok(
    `s2: the chain rows carry no badge glyph circles (the mac s1 row-bullet class — found ${circles.length})`,
    circles.length === 0,
  );
  /* the order teaching survives: the bare numbers ride inside their rows */
  const rows = S2.match(/<rect x=\{60\} y=\{y\} width=\{(\d+)\} height=\{(\d+)\} rx=\{14\}/);
  const nums = S2.match(/<text x=\{(\d+)\} y=\{y \+ 35\} className="svg-lbl" fontSize=\{(\d+)\}/);
  ok("s2: the chain row bands are authored (w, h)", !!rows);
  ok("s2: the bare cyan numbers still ride each row (x, size)", !!nums);
  if (rows && nums) {
    const rw = Number(rows[1]), rh = Number(rows[2]);
    const nx = Number(nums[1]);
    /* D20 phone fit (w6d, ORDERS IM 10:32): the band moves 70→56 — the
       ordered fit (all three rows + the stage readout inside the 390
       stage band) re-pitches the rows; the 840 u span and the number
       column pins are UNCHANGED. Not a weakening: the band is an
       authored value, the span/number/label asserts all hold. */
    ok(`s2: the row bands keep their 840 u span (the questions' seat)`, rw === 840 && rh === 56);
    ok(`s2: the number column sits inside the row band (x ${nx} in 60..${60 + rw})`, nx > 60 && nx < 60 + rw);
  }
  ok("s2: the sequence row renders the labels-tree readout", S2.includes("value={L.questionsValue}"));
  /* FL63 r3 (w6d): the row numerals ride the R6 display boundary — the
     badge is lang-aware (Arabic-Indic in AR), never a bare {i + 1}. */
  ok("s2: the row numerals go through the lang-aware qNum boundary", S2.includes("qNum(i + 1, L.lang)"));
}

/* ---------- L14 hygiene: no scratch scripts on dev ---------- */
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

/* ---------- the shared gate's text metrics (used by Law 9) — verbatim
   from scene-overlap.test.mjs (ADV400/ADV700/ARADV measured off the
   shipped woff2 via scripts/team/font-calibration.mjs; re-run it and
   copy here after any font change) ---------- */
{
  var ARre = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
  var ADV400 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.53,b:0.58,c:0.5,d:0.58,e:0.55,f:0.32,g:0.53,h:0.57,i:0.25,j:0.25,k:0.53,l:0.27,m:0.87,n:0.57,o:0.56,p:0.58,q:0.58,r:0.37,s:0.49,t:0.35,u:0.57,v:0.49,w:0.77,x:0.51,y:0.5,z:0.46,A:0.64,B:0.65,C:0.62,D:0.67,E:0.58,F:0.56,G:0.7,H:0.71,I:0.4,J:0.51,K:0.63,L:0.5,M:0.81,N:0.71,O:0.71,P:0.61,Q:0.71,R:0.64,S:0.58,T:0.57,U:0.68,V:0.61,W:0.89,X:0.61,Y:0.59,Z:0.58," ":0.24,".":0.27,",":0.27,":":0.29,";":0.29,"·":0.33,"!":0.28,"?":0.48,"'":0.24,"’":0.27,"(":0.34,")":0.34,"[":0.32,"]":0.32,"/":0.38,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.8,"«":0.51,"»":0.51,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
  var ADV700 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.57,b:0.61,c:0.52,d:0.61,e:0.56,f:0.36,g:0.55,h:0.6,i:0.29,j:0.29,k:0.58,l:0.3,m:0.89,n:0.6,o:0.56,p:0.61,q:0.61,r:0.4,s:0.5,t:0.38,u:0.6,v:0.54,w:0.84,x:0.56,y:0.53,z:0.52,A:0.69,B:0.67,C:0.65,D:0.7,E:0.61,F:0.59,G:0.72,H:0.72,I:0.43,J:0.56,K:0.7,L:0.53,M:0.82,N:0.72,O:0.71,P:0.66,Q:0.71,R:0.67,S:0.62,T:0.58,U:0.69,V:0.65,W:0.97,X:0.67,Y:0.65,Z:0.61," ":0.24,".":0.31,",":0.31,":":0.33,";":0.33,"·":0.36,"!":0.32,"?":0.5,"'":0.27,"’":0.3,"(":0.34,")":0.34,"[":0.33,"]":0.33,"/":0.46,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.9,"«":0.56,"»":0.56,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
  var ARADV = { "ا":0.22,"ب":0.84,"ت":0.84,"ث":0.84,"ج":0.59,"ح":0.59,"خ":0.59,"د":0.47,"ذ":0.47,"ر":0.27,"ز":0.27,"س":1.13,"ش":1.13,"ص":1.25,"ض":1.25,"ط":0.78,"ظ":0.78,"ع":0.6,"غ":0.6,"ف":0.9,"ق":0.72,"ك":0.75,"ل":0.66,"م":0.56,"ن":0.66,"ه":0.45,"و":0.46,"ي":0.73,"ء":0.39,"ئ":0.73,"ؤ":0.46,"آ":0.22,"أ":0.22,"إ":0.22,"ة":0.45,"ى":0.73 };
  var AR_SHAPING = 0.85, FALLBACK_ADV = 0.54;
  var unmodeled = new Set();
  var textW = (s, size, weight) => {
    const table = (weight ?? 400) >= 550 ? ADV700 : ADV400;
    let units = 0;
    for (const ch of s.replace(DIACRITICS, "")) {
      if (ARre.test(ch)) units += (ARADV[ch] ?? FALLBACK_ADV) * AR_SHAPING;
      else { const a = table[ch]; if (a == null) unmodeled.add(ch); units += a ?? FALLBACK_ADV; }
    }
    return units * size;
  };
}

/* ---------- Law 9 (R7, desktop composition — the Director's 03:42
 * order, "then the dns desktop, same check"): the desktop Check boxes
 * intersect NO label at 1440 ----------
 * The firewall desktop law's twin (firewall-scene.test.mjs Law 9): the
 * two desktop verdict Checks — s4 «Check@870,300» (StepAuth) and s5
 * «Check@760,180» (StepCache) — must not intersect ANY label of their
 * own step frame, in BOTH locales. Box models = the shared gate's
 * (scene-overlap.test.mjs, verbatim copies): Check r = 11·size/18 +
 * 1.5; Lbl width from the measured per-script advance tables,
 * half-height 0.62·size (0.68 Arabic); strings resolve against
 * dns-labels.ts (imported directly — bun runs TS natively). The label
 * set per frame: the Scene title, the literal-geometry Lbl sites, the
 * raw <text> record lines, the Chip labels (literal or {labels.X} —
 * Chip renders its label as an Lbl at (x, y+0.5) weight 500) and the
 * Device labels (devices.tsx contract: MixedLbl at local (0,44) size
 * 14 weight 500 → global (x, y+44·scale), size 14·scale, anchor
 * middle). Born GREEN (2026-11-01, both Checks clear of every label in
 * both locales — the s2 chain rows never had the badge dots on
 * desktop; the finding-3 class was mobile-only): this law PINS the
 * clean composition so the firewall-class defect cannot land here
 * unseen. Scale-invariant in authored units — holds at 1440. */
{
  const DNSL = (await import(new URL("../../src/components/animations/networking/dns-labels.ts", import.meta.url).href)).DNS_SCENE_LABELS;
  /* FL63 (w6d): the mapping strings' truth moved here with the labels
     tree — EN keeps the source→result order, AR reads RTL-forward.
     FL63 r3 (w6d, ORDERS 00:40): the AR prose numerals are Arabic-Indic
     (the R6 idiom, w8b GAP-3 acceptance) — and the chain is authored
     READ-FIRST («١ ← ٢ ← ٣»): the AN bidi class renders logical-first
     RIGHTMOST in the panel's dir:ltr span, so this logical order draws
     ٣ ← ٢ ← ١ — ١ rightmost = the RTL reading start, the accepted r2
     geometry. Same truth, one digit system, no threshold moved. */
  ok("labels: the s2 questions readout keeps 1 → 2 → 3 (EN) and the Arabic-Indic read-first chain ١ ← ٢ ← ٣ (AR)",
    DNSL.en.questionsValue === "1 → 2 → 3" && DNSL.ar.questionsValue === "١ ← ٢ ← ٣");
  ok("labels: the A record keeps the real mapping both ways (EN source→address, AR address←source)",
    DNSL.en.recordValue === "example.com → 93.184.216.34" && DNSL.ar.recordValue === "93.184.216.34 ← example.com");
  const s4 = SCENE.slice(SCENE.indexOf("function StepAuth"), SCENE.indexOf("function StepCache"));
  const s5 = SCENE.slice(SCENE.indexOf("function StepCache"));
  const checks = [
    { step: "s4", src: s4, re: /<Check x=\{(\d+)\} y=\{(\d+)\} size=\{(\d+(?:\.\d+)?)\} color="var\(--net-green\)"/ },
    { step: "s5", src: s5, re: /<Check x=\{(\d+)\} y=\{(\d+)\} size=\{(\d+(?:\.\d+)?)\} color="var\(--net-green\)"/ },
  ];
  for (const c of checks) {
    const m = c.src.match(c.re);
    ok(`${c.step} desktop: the verdict Check is authored with literal geometry`, !!m);
    if (!m) continue;
    /* every text node of the frame */
    const labels = [{ x: 480, y: 54, size: 20, weight: 700, anchor: "middle", key: "title" }];
    for (const l of c.src.matchAll(/<Lbl x=\{([\d.]+)\} y=\{([\d.]+)\} size=\{([\d.]+)\}([^>]*)>\s*\{labels\.(\w+)\}/g)) {
      const attrs = l[4];
      labels.push({
        x: Number(l[1]), y: Number(l[2]), size: Number(l[3]),
        weight: Number(attrs.match(/weight=\{(\d+)\}/)?.[1] ?? 400),
        anchor: attrs.match(/anchor="(\w+)"/)?.[1] ?? "middle",
        key: l[5],
      });
    }
    for (const l of c.src.matchAll(/<text x=\{(\d+)\} y=\{(\d+)\}[^>]*fontSize=\{([\d.]+)\} fontWeight=\{(\d+)\}[^>]*>\s*([^<]+?)\s*<\/text>/g)) {
      labels.push({ x: Number(l[1]), y: Number(l[2]), size: Number(l[3]), weight: Number(l[4]), anchor: "middle", text: l[5] });
    }
    for (const l of c.src.matchAll(/<Chip x=\{(\d+)\} y=\{(\d+)\} label=(?:\{labels\.(\w+)\}|"([^"]+)")[^>]*?fontSize=\{([\d.]+)\}/g)) {
      labels.push({ x: Number(l[1]), y: Number(l[2]) + 0.5, size: Number(l[5]), weight: 500, anchor: "middle", key: l[3], text: l[4] });
    }
    for (const l of c.src.matchAll(/<Device x=\{(\d+)\} y=\{(\d+)\} kind="\w+" label=\{labels\.(\w+)\}[^>]*?(?:scale=\{([\d.]+)\})?[^>]*\/>/g)) {
      const scale = Number(l[4] ?? 1);
      labels.push({ x: Number(l[1]), y: Number(l[2]) + 44 * scale, size: 14 * scale, weight: 500, anchor: "middle", key: l[3] });
    }
    const cx = Number(m[1]), cy = Number(m[2]);
    const r = (11 * Number(m[3])) / 18 + 1.5; /* the gate's Check box model */
    const box = { x1: cx - r, x2: cx + r, y1: cy - r, y2: cy + r };
    for (const loc of ["ar", "en"]) {
      const L = DNSL[loc];
      ok(`${c.step} desktop (${loc}): every label string resolves against the labels module`, labels.every((el) => el.text != null || (typeof L[el.key] === "string" && L[el.key].length > 0)));
      for (const el of labels) {
        const t = el.text ?? L[el.key];
        if (typeof t !== "string" || t.length === 0) continue;
        const w = textW(t, el.size, el.weight);
        const halfH = (ARre.test(t) ? 0.68 : 0.62) * el.size;
        let x1 = el.x - w / 2, x2 = el.x + w / 2;
        if (el.anchor === "start") { x1 = el.x; x2 = el.x + w; }
        else if (el.anchor === "end") { x1 = el.x - w; x2 = el.x; }
        const ix = Math.min(box.x2, x2) - Math.max(box.x1, x1);
        const iy = Math.min(box.y2, el.y + halfH) - Math.max(box.y1, el.y - halfH);
        ok(
          `${c.step} desktop (${loc}): the check box stays clear of the «${el.key ?? t.slice(0, 14)}» label (check ${box.x1.toFixed(1)}..${box.x2.toFixed(1)} × ${box.y1.toFixed(1)}..${box.y2.toFixed(1)} vs label ${x1.toFixed(1)}..${x2.toFixed(1)} × ${(el.y - halfH).toFixed(1)}..${(el.y + halfH).toFixed(1)})`,
          ix <= 0 || iy <= 0,
          `intersection ${ix.toFixed(1)}×${iy.toFixed(1)} u — the firewall-law-9 class on dns desktop`,
        );
      }
    }
  }
  ok("the dns desktop label model covered every character (no fallback guesses)", unmodeled.size === 0, `unmodeled: ${[...unmodeled].join(" ") || "none"}`);
}

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "dns-scene: PASS" : `dns-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
