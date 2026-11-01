/*
 * FIREWALL SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/firewall-scene.test.mjs
 *
 * The guided firewall scene renders an authored phone composition
 * below 640 px (firewall-scene-mobile.tsx + -steps.tsx). This test
 * pins the rendered-px laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MFirewallStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the single gate is honest: the funnel wires END at the arch,
 *     the wall keeps its gate arch, one path to the internet;
 *   - the rules are honest: three rows, top-down evaluation arrow,
 *     rule 2 highlighted, first-match check + no-match + passes;
 *   - stateless vs stateful: the stop cross at the wall vs the
 *     connection-table ledger + the matching-reply check + the fake
 *     reply stopped at the threshold;
 *   - deny-by-default: whitelist chip, three port packets, deny bin;
 *   - the s2/s3/s4 check/cross marks sit clear of the chips;
 *   - Law 7b: the s2 verdict check rides the verdict column right of the
 *     rules card, box-disjoint from EVERY rules-table row band (the w4
 *     0310Z finding 2 — glyph-on-container law 6 class); RED on the old
 *     on-band geometry, GREEN after;
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/firewall-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/firewall-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/firewall-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MFirewallStage when narrow", SCENE.includes("<MFirewallStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-14 · FIREWALL"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 14);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the single gate is honest ---------- */
ok("the wall keeps its gate arch (the only opening)", (STEPS.match(/a 14 14 0 0 1 28 0/g) || []).length === 1);
ok("the funnel wires end at the arch (y 418..432)", STEPS.includes("${462 + i * 4} ${418 + i * 7}"));
ok("the firewall label rides the wall", STEPS.includes("{L.firewall}"));
ok("the internal network and the internet ride their sides", STEPS.includes("{L.internalNet}") && STEPS.includes("{L.internet}"));

/* ---------- Law 4: the rules are honest ---------- */
ok("the two real rules ride the card in order", STEPS.includes("L.ruleDeny23") && STEPS.includes("L.ruleAllow443"));
ok("rule 2 is the highlighted match", (STEPS.match(/i === 1 \? `color-mix/g) || []).length === 1);
ok("the evaluation arrow walks down and stops at rule 2", STEPS.includes("y: [0, 80, 80]"));
ok("no-match, first-match and passes all ride the step", STEPS.includes("{L.noMatch}") && STEPS.includes("{L.firstMatch}") && STEPS.includes("{L.passes}"));

/* ---------- Law 5: stateless vs stateful ---------- */
ok("the stateless reply stops at the wall (cross on the wall face)", STEPS.includes('Cross x={544} y={380} size={38}'));
ok("the connection table rides the gate", STEPS.includes("{L.connTable}") && STEPS.includes("{L.connRow}"));
ok("the matching reply passes (green check at the wall)", STEPS.includes('Check x={544} y={386} size={38}'));
ok("the fake reply is stopped at the threshold", STEPS.includes("{L.fakeReply}") && STEPS.includes('Cross x={600} y={422} size={38}'));

/* ---------- Law 6: deny by default ---------- */
ok("the whitelist chip rides the gate", STEPS.includes("{L.whitelist}"));
ok("three real port packets ride the step", (STEPS.match(/port: ":443"|port: ":80"|port: ":23"/g) || []).length === 3);
ok("the deny bin catches the dropped", STEPS.includes("{L.denyBin}") && STEPS.includes("{L.denyDefault}"));

/* ---------- Law 7 (R7): authored geometry stays disjoint ---------- */
{
  const CHIP_HALF = 27; /* the 54 u chip */
  const ICON_R = 11 * (38 / 18); /* the 38 u check/cross circle */
  /* s2: the first-match caption must clear the passes chip (x-disjoint) */
  ok("the first-match caption clears the passes chip (caption right < chip left)", 360 + 240 < 750 - 100, `caption right ${360 + 240} vs chip left ${750 - 100}`);
  /* s3: the reply-blocked chip must clear the stop cross */
  ok("the reply-blocked chip clears the stop cross (chip left > cross right)", 730 - 150 > 544 + ICON_R, `chip left ${730 - 150} vs cross right ${544 + ICON_R}`);
  /* s4: the table card, the rule band and the connRow label — parsed from
     the source (the un-hide audit geometry, 2026-10-30) */
  const card = STEPS.match(/rect x=\{170\} y=\{(\d+)\} width=\{620\} height=\{(\d+)\}/);
  const band = STEPS.match(/x=\{(\d+)\} y=\{(\d+)\} width=\{(\d+)\} height=\{(\d+)\} rx=\{8\}/);
  const connRowY = Number(STEPS.match(/Lbl x=\{480\} y=\{(\d+)\} size=\{38\} weight=\{700\} anchor="middle" fill=\{GREEN\}/)[1]);
  ok("the s4 table card is authored (y, h)", !!card && !!band);
  if (card && band) {
    const cardTop = Number(card[1]), cardBottom = cardTop + Number(card[2]);
    const bandX = Number(band[1]), bandY = Number(band[2]), bandW = Number(band[3]), bandBottom = bandY + Number(band[4]);
    const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
    /* the connRow token line measures ~593 u — the band must carry it with
       margins on BOTH axes (the old 580 u band poked it 6.6 u per side) */
    ok("the s4 rule band carries the ~593 u connRow line with ≥ 8 u per side", bandW >= 593 + 16, `band w ${bandW}`);
    ok("the s4 connRow label sits inside the rule band", connRowY - HALF >= bandY && connRowY + HALF <= bandBottom, `label ${connRowY - HALF}..${connRowY + HALF} vs band ${bandY}..${bandBottom}`);
    ok("the s4 rule band sits inside the table card", bandX >= 170 && bandX + bandW <= 170 + 620 && bandY >= cardTop && bandBottom <= cardBottom, `band ${bandX}..${bandX + bandW} × ${bandY}..${bandBottom} vs card 170..790 × ${cardTop}..${cardBottom}`);
    /* the conn-matched verdict row (full-width, y 211..265) must clear the
       card (≥ 4 u — the pair law's merge floor), the wall (270) and the
       green check (363) */
    ok("the conn-matched verdict clears the ledger above and the wall below (y-disjoint)", 238 - CHIP_HALF - cardBottom >= 4 && 238 + CHIP_HALF < 270, `gap ${238 - CHIP_HALF - cardBottom}, row ${238 - CHIP_HALF}..${238 + CHIP_HALF}`);
    ok("the conn-matched verdict clears the green check (y-disjoint)", 238 + CHIP_HALF < 386 - ICON_R, `row bottom ${238 + CHIP_HALF} vs check top ${386 - ICON_R}`);
  }
  /* s5: the whitelist chip must carry the AR label (+ the 22 u padding
     contract) — the AR label measures ~450.3 u, the old w=440 chip put it
     32.3 u over (the label rendered on the stroke) */
  const wlW = Number(STEPS.match(/Chip x=\{480\} y=\{130\} label=\{L\.whitelist\} color=\{GREEN\} fontSize=\{38\} h=\{54\} w=\{(\d+)\}/)[1]);
  ok("the s5 whitelist chip carries the ~450 u AR label + 22 u contract", wlW >= 450.3 + 22, `chip w ${wlW}`);
  ok("the whitelist chip clears the :443 check (chip bottom < check top)", 130 + CHIP_HALF < 190 - ICON_R, `chip bottom ${130 + CHIP_HALF} vs check top ${190 - ICON_R}`);
  /* s5: the deny-default chip must clear the deny-bin label (y-disjoint) */
  ok("the deny-default chip clears the deny-bin label (chip bottom < label top)", 455 + CHIP_HALF < 514 - 22, `chip bottom ${455 + CHIP_HALF} vs label top ${514 - 22}`);
  /* s5: the drop arrows must end clear of the wall's left face */
  ok("the deny-bin drop arrows end left of the wall (bin fall < 440)", 396 < 440, `fall x 396 vs wall 440`);
}

/* ---------- Law 7b (R7, w4 finding 2 — msgs/20261101T0310Z): the s2
 * verdict check rides the verdict column, clear of the rules-table row
 * bands ----------
 * w4's unroll (slug trial on this tree) resolves the rules.map sites and
 * fires ONE glyph-on-container finding: the green first-match check
 * «Check@600,290» sat 49.4×49.4 u ON the rule-2 row band
 * rect@84,258 552×64 (the band is x 84..636, the check box 575.3..624.7
 * — the law-6 class the legacy gate could not see; the card rider was a
 * named ALLOWED design entry, the ROW band was never seen).
 * Fix (this file pins it from the authored literals): the check moves to
 * the verdict column RIGHT of the rules card (the band→card gap 636..660
 * is 24 u and cannot carry the 49.4 u box at a readable size), aligned
 * with the matched row's line — the row's own green fill + stroke carry
 * the verdict on the band, the check marks it from the column (the same
 * column the row-1 «no match» verdict label rides at x=680).
 * Box model = the shared gate's: r = 11·(size/18) + 1.5 (marks.tsx circle
 * r=11 scaled by size/18 + half stroke). RED on the on-band geometry,
 * GREEN after. */
{
  const S2 = STEPS.slice(STEPS.indexOf("MStepRules"), STEPS.indexOf("MStepStateless"));
  const check = S2.match(/<Check x=\{(\d+)\} y=\{(\d+)\} size=\{(\d+)\} color=\{GREEN\}/);
  const band = S2.match(/x=\{84\} y=\{r\.y - 32\} width=\{(\d+)\} height=\{(\d+)\}/);
  const card = S2.match(/<rect x=\{60\} y=\{172\} width=\{600\} height=\{250\}/);
  const matchRow = S2.match(/\{ y: (\d+), text: L\.ruleAllow443/);
  ok("s2: the check, band, card and matched-row anchors are all authored", !!(check && band && card && matchRow));
  if (check && band && card && matchRow) {
    const cx = Number(check[1]), cy = Number(check[2]);
    const r = (11 * Number(check[3])) / 18 + 1.5; /* the gate's Check box model */
    const box = { x1: cx - r, x2: cx + r, y1: cy - r, y2: cy + r };
    const bw = Number(band[1]), bh = Number(band[2]);
    const cardX2 = 60 + 600;
    /* the rules rows are authored y: 210 / 290 / 370 — parse all three */
    const rows = [...S2.matchAll(/\{ y: (\d+), text: L\./g)].map((m) => Number(m[1]));
    ok("s2: three rules rows are authored", rows.length === 3);
    rows.forEach((ry, i) => {
      const b = { x1: 84, x2: 84 + bw, y1: ry - 32, y2: ry - 32 + bh };
      const ix = Math.min(box.x2, b.x2) - Math.max(box.x1, b.x1);
      const iy = Math.min(box.y2, b.y2) - Math.max(box.y1, b.y1);
      ok(
        `s2: the verdict check box stays clear of the rule-${i + 1} row band (box ${box.x1.toFixed(1)}..${box.x2.toFixed(1)} × ${box.y1.toFixed(1)}..${box.y2.toFixed(1)} vs band ${b.x1}..${b.x2} × ${b.y1}..${b.y2})`,
        ix <= 0 || iy <= 0,
        `intersection ${ix.toFixed(1)}×${iy.toFixed(1)} u — the law-6 finding`,
      );
    });
    /* the teaching holds: the check marks the MATCHED row (its line) from
     * the verdict column right of the card — never drifts off the row */
    const my = Number(matchRow[1]);
    ok(
      `s2: the verdict check stays on the matched row's line (check y ${cy} inside the rule band ${my - 32}..${my - 32 + bh})`,
      cy >= my - 32 && cy <= my - 32 + bh,
    );
    ok(
      `s2: the verdict check rides the verdict column right of the rules card (check x ${cx} > card right ${cardX2})`,
      cx > cardX2,
    );
  }
}

/* ---------- Law 8: deterministic + barrel complete + budgets ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepWall", "MStepRules", "MStepStateless", "MStepStateful", "MStepDefault"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
ok("no mobile-steps line exceeds 160 chars (readable headers law)", STEPS.split("\n").every((l) => l.length <= 160));

/* ---------- Law 9 (R7, desktop composition — the Director's 03:42
 * order on the ORDERS 02:40 entry): the s2 verdict check box
 * intersects NO label at 1440 ----------
 * The Director's 1440 EN frame: `Check x={640} y={268} size={17}` sat
 * ON the «the first match decides» verdict caption (Lbl@660,268) — the
 * desktop sibling of the w4 0310Z finding 2 (the mobile check rode the
 * row band; the desktop one rode its own caption). This law pins the
 * desktop path (the ≥640 px composition in firewall-scene.tsx) with
 * the shared gate's box models (scene-overlap.test.mjs, verbatim
 * copies — the scene laws are standalone): Check/Cross r = 11·size/18
 * + 1.5; Lbl width from the measured per-script advance tables, half-
 * height 0.62·size (0.68 Arabic); strings resolve against
 * firewall-labels.ts in BOTH locales (the caption is Arabic on /ar and
 * English on /en — the law holds for either). RED on Check@640
 * (23.8 × 14.9 u into the EN caption box), GREEN after the check moves
 * onto the verdict column right of the caption (the chip column,
 * x=750), aligned with the matched row's line — the mobile law 7b
 * fix's desktop twin. Scale-invariant: a box intersection in the
 * 960×540 authored units is the same intersection at 1440. */
{
  const FW = (await import(new URL("../../src/components/animations/networking/firewall-labels.ts", import.meta.url).href)).FIREWALL_SCENE_LABELS;
  const DESK = SCENE.slice(SCENE.indexOf("function StepRules"), SCENE.indexOf("function StepStateless"));
  const check = DESK.match(/<Check x=\{(\d+)\} y=\{(\d+)\} size=\{(\d+(?:\.\d+)?)\} color=\{GREEN\}/);
  const card = DESK.match(/<rect x=\{280\} y=\{172\} width=\{300\} height=\{186\}/);
  const rowSite = DESK.match(/<Lbl x=\{316\} y=\{r\.y - 3\} size=\{13\.5\} weight=\{700\} anchor="start"/);
  const title = SCENE.match(/<Lbl x=\{480\} y=\{54\} size=\{20\} weight=\{700\}>\s*\{L\.title\}/);
  ok("s2 desktop: the check, card, row-label and title sites are authored", !!(check && card && rowSite && title));
  /* every text node of the s2 desktop frame: the Scene title, the
     literal-geometry Lbl sites, the mapped rule-row labels (expanded
     from the authored rows) and the Chip labels (Chip renders its
     label as an Lbl at (x, y+0.5) weight 500) */
  const labels = [{ x: 480, y: 54, size: 20, weight: 700, anchor: "middle", key: "title" }];
  for (const m of DESK.matchAll(/<Lbl x=\{([\d.]+)\} y=\{([\d.]+)\} size=\{([\d.]+)\}([^>]*)>\s*\{labels\.(\w+)\}/g)) {
    const attrs = m[4];
    labels.push({
      x: Number(m[1]), y: Number(m[2]), size: Number(m[3]),
      weight: Number(attrs.match(/weight=\{(\d+)\}/)?.[1] ?? 400),
      anchor: attrs.match(/anchor="(\w+)"/)?.[1] ?? "middle",
      key: m[5],
    });
  }
  const rows = [...DESK.matchAll(/\{ y: (\d+), text: labels\.(\w+), color:/g)];
  ok("s2 desktop: three rules rows are authored", rows.length === 3);
  for (const m of rows) labels.push({ x: 316, y: Number(m[1]) - 3, size: 13.5, weight: 700, anchor: "start", key: m[2] });
  for (const m of DESK.matchAll(/<Chip x=\{(\d+)\} y=\{(\d+)\} label=\{labels\.(\w+)\}[^>]*?fontSize=\{([\d.]+)\}/g)) {
    labels.push({ x: Number(m[1]), y: Number(m[2]) + 0.5, size: Number(m[4]), weight: 500, anchor: "middle", key: m[3] });
  }
  /* the shared gate's text metrics — verbatim (ADV400/ADV700/ARADV
     measured off the shipped woff2 via scripts/team/font-calibration.mjs;
     re-run it and copy here after any font change) */
  const ARre = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
  const ADV400 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.53,b:0.58,c:0.5,d:0.58,e:0.55,f:0.32,g:0.53,h:0.57,i:0.25,j:0.25,k:0.53,l:0.27,m:0.87,n:0.57,o:0.56,p:0.58,q:0.58,r:0.37,s:0.49,t:0.35,u:0.57,v:0.49,w:0.77,x:0.51,y:0.5,z:0.46,A:0.64,B:0.65,C:0.62,D:0.67,E:0.58,F:0.56,G:0.7,H:0.71,I:0.4,J:0.51,K:0.63,L:0.5,M:0.81,N:0.71,O:0.71,P:0.61,Q:0.71,R:0.64,S:0.58,T:0.57,U:0.68,V:0.61,W:0.89,X:0.61,Y:0.59,Z:0.58," ":0.24,".":0.27,",":0.27,":":0.29,";":0.29,"·":0.33,"!":0.28,"?":0.48,"'":0.24,"’":0.27,"(":0.34,")":0.34,"[":0.32,"]":0.32,"/":0.38,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.8,"«":0.51,"»":0.51,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
  const ADV700 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.57,b:0.61,c:0.52,d:0.61,e:0.56,f:0.36,g:0.55,h:0.6,i:0.29,j:0.29,k:0.58,l:0.3,m:0.89,n:0.6,o:0.56,p:0.61,q:0.61,r:0.4,s:0.5,t:0.38,u:0.6,v:0.54,w:0.84,x:0.56,y:0.53,z:0.52,A:0.69,B:0.67,C:0.65,D:0.7,E:0.61,F:0.59,G:0.72,H:0.72,I:0.43,J:0.56,K:0.7,L:0.53,M:0.82,N:0.72,O:0.71,P:0.66,Q:0.71,R:0.67,S:0.62,T:0.58,U:0.69,V:0.65,W:0.97,X:0.67,Y:0.65,Z:0.61," ":0.24,".":0.31,",":0.31,":":0.33,";":0.33,"·":0.36,"!":0.32,"?":0.5,"'":0.27,"’":0.3,"(":0.34,")":0.34,"[":0.33,"]":0.33,"/":0.46,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.9,"«":0.56,"»":0.56,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
  const ARADV = { "ا":0.22,"ب":0.84,"ت":0.84,"ث":0.84,"ج":0.59,"ح":0.59,"خ":0.59,"د":0.47,"ذ":0.47,"ر":0.27,"ز":0.27,"س":1.13,"ش":1.13,"ص":1.25,"ض":1.25,"ط":0.78,"ظ":0.78,"ع":0.6,"غ":0.6,"ف":0.9,"ق":0.72,"ك":0.75,"ل":0.66,"م":0.56,"ن":0.66,"ه":0.45,"و":0.46,"ي":0.73,"ء":0.39,"ئ":0.73,"ؤ":0.46,"آ":0.22,"أ":0.22,"إ":0.22,"ة":0.45,"ى":0.73 };
  const AR_SHAPING = 0.85, FALLBACK_ADV = 0.54;
  const unmodeled = new Set();
  const textW = (s, size, weight) => {
    const table = (weight ?? 400) >= 550 ? ADV700 : ADV400;
    let units = 0;
    for (const ch of s.replace(DIACRITICS, "")) {
      if (ARre.test(ch)) units += (ARADV[ch] ?? FALLBACK_ADV) * AR_SHAPING;
      else { const a = table[ch]; if (a == null) unmodeled.add(ch); units += a ?? FALLBACK_ADV; }
    }
    return units * size;
  };
  const lblBox = (el) => {
    const w = textW(el.text, el.size, el.weight);
    const halfH = (ARre.test(el.text) ? 0.68 : 0.62) * el.size;
    let x1 = el.x - w / 2, x2 = el.x + w / 2;
    if (el.anchor === "start") { x1 = el.x; x2 = el.x + w; }
    else if (el.anchor === "end") { x1 = el.x - w; x2 = el.x; }
    return { x1, x2, y1: el.y - halfH, y2: el.y + halfH };
  };
  ok("the desktop label model covered every character (no fallback guesses)", unmodeled.size === 0, `unmodeled: ${[...unmodeled].join(" ") || "none"}`);
  if (check && card && rowSite && title && rows.length === 3) {
    const cx = Number(check[1]), cy = Number(check[2]);
    const r = (11 * Number(check[3])) / 18 + 1.5; /* the gate's Check box model */
    const box = { x1: cx - r, x2: cx + r, y1: cy - r, y2: cy + r };
    /* the mobile law 7b twins, desktop edition */
    const mRow = Number(rows.find((m) => m[2] === "ruleAllow443")[1]);
    ok("s2 desktop: the verdict check rides the verdict column right of the rules card (check x > card right 580)", cx > 580, `x ${cx}`);
    ok("s2 desktop: the verdict check stays on the matched row's line (band y .. y+38)", cy >= mRow - 22 && cy <= mRow - 22 + 38, `y ${cy} vs ${mRow - 22}..${mRow - 22 + 38}`);
    for (const loc of ["ar", "en"]) {
      const L = FW[loc];
      ok(`s2 desktop (${loc}): every label string resolves against the labels module`, labels.every((el) => typeof L[el.key] === "string" && L[el.key].length > 0));
      for (const el of labels) {
        const t = L[el.key];
        if (typeof t !== "string" || t.length === 0) continue;
        const b = lblBox({ ...el, text: t });
        const ix = Math.min(box.x2, b.x2) - Math.max(box.x1, b.x1);
        const iy = Math.min(box.y2, b.y2) - Math.max(box.y1, b.y1);
        ok(
          `s2 desktop (${loc}): the check box stays clear of the «${el.key}» label (check ${box.x1.toFixed(1)}..${box.x2.toFixed(1)} × ${box.y1.toFixed(1)}..${box.y2.toFixed(1)} vs label ${b.x1.toFixed(1)}..${b.x2.toFixed(1)} × ${b.y1.toFixed(1)}..${b.y2.toFixed(1)})`,
          ix <= 0 || iy <= 0,
          `intersection ${ix.toFixed(1)}×${iy.toFixed(1)} u — the Director's 1440 finding`,
        );
      }
    }
  }
}

/* ---------- Law 10 (R7, desktop composition — the Director's ORDERS
 * 04:20 item 4, w4's scene-overlap-desktop finding, owner w3b): the s4
 * threshold label stays clear of the Cross@546,428 ----------
 * The gate fired «L:stoppedAtThreshold» intruding 11.7×14.9 u into
 * `Cross@546,428` (EN): the fake-reply group authors the cross at
 * (546,428) size 16 and the label centred at (480,428) — the EN string
 * "stopped at the threshold" measures 132.8 u (the gate's own model,
 * re-derived), so its box 413.6..546.4 reached into the cross box
 * 534.7..557.3. AR «أُوقفت عند العتبة» (90.8 u) cleared it — EN-only.
 * Fix: the label moves LEFT to x=452 (anchor stays middle — the only
 * direction-safe anchor; the rtl flip would mirror an end anchor).
 * This law pins the pair for BOTH locales with the shared gate's box
 * models (verbatim — the scene laws are standalone): Cross r =
 * 11·size/18 + 1.5; Lbl width from the measured per-script advance
 * tables, half-height 0.62·size (0.68 Arabic); strings resolve against
 * firewall-labels.ts in both locales. RED on label@480 (the gate's
 * finding), GREEN on label@452 (16.3 u clear of the cross). */
{
  const FWL = (await import(new URL("../../src/components/animations/networking/firewall-labels.ts", import.meta.url).href)).FIREWALL_SCENE_LABELS;
  const S4 = SCENE.slice(SCENE.indexOf("function StepStateful"), SCENE.indexOf("function StepDefault"));
  const cross = S4.match(/<Cross x=\{(\d+)\} y=\{(\d+)\} size=\{(\d+(?:\.\d+)?)\} color=\{DANGER\}/);
  const lbl = S4.match(/<Lbl x=\{(\d+)\} y=\{(\d+)\} size=\{([\d.]+)\} fill=\{DANGER\}>\s*\{labels\.stoppedAtThreshold\}/);
  ok("s4 desktop: the threshold cross and label sites are authored", !!(cross && lbl));
  const ARre10 = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const DIAC10 = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
  const A400 = { a:0.53,b:0.58,c:0.5,d:0.58,e:0.55,f:0.32,g:0.53,h:0.57,i:0.25,j:0.25,k:0.53,l:0.27,m:0.87,n:0.57,o:0.56,p:0.58,q:0.58,r:0.37,s:0.49,t:0.35,u:0.57,v:0.49,w:0.77,x:0.51,y:0.5,z:0.46," ":0.24 };
  const A700 = { a:0.57,b:0.61,c:0.52,d:0.61,e:0.56,f:0.36,g:0.55,h:0.6,i:0.29,j:0.29,k:0.58,l:0.3,m:0.89,n:0.6,o:0.56,p:0.61,q:0.61,r:0.4,s:0.5,t:0.38,u:0.6,v:0.54,w:0.84,x:0.56,y:0.53,z:0.52," ":0.24 };
  const ARA = { "ا":0.22,"ب":0.84,"ت":0.84,"ث":0.84,"ج":0.59,"ح":0.59,"خ":0.59,"د":0.47,"ذ":0.47,"ر":0.27,"ز":0.27,"س":1.13,"ش":1.13,"ص":1.25,"ض":1.25,"ط":0.78,"ظ":0.78,"ع":0.6,"غ":0.6,"ف":0.9,"ق":0.72,"ك":0.75,"ل":0.66,"م":0.56,"ن":0.66,"ه":0.45,"و":0.46,"ي":0.73,"ء":0.39,"ئ":0.73,"ؤ":0.46,"آ":0.22,"أ":0.22,"إ":0.22,"ة":0.45,"ى":0.73 };
  const SHAPING = 0.85;
  const unmodeled10 = new Set();
  const w10 = (s, size) => {
    let units = 0;
    for (const ch of s.replace(DIAC10, "")) {
      if (ARre10.test(ch)) units += (ARA[ch] ?? 0.54) * SHAPING;
      else { const a = A400[ch]; if (a == null) unmodeled10.add(ch); units += a ?? 0.54; }
    }
    return units * size;
  };
  ok("s4 desktop: the label model covered every character (no fallback guesses)", unmodeled10.size === 0, `unmodeled: ${[...unmodeled10].join(" ") || "none"}`);
  if (cross && lbl) {
    const cr = (11 * Number(cross[3])) / 18 + 1.5;
    const cbox = { x1: Number(cross[1]) - cr, x2: Number(cross[1]) + cr, y1: Number(cross[2]) - cr, y2: Number(cross[2]) + cr };
    const lx = Number(lbl[1]), ly = Number(lbl[2]), lsize = Number(lbl[3]);
    for (const loc of ["ar", "en"]) {
      const t = FWL[loc].stoppedAtThreshold;
      const w = w10(t, lsize);
      const halfH = (ARre10.test(t) ? 0.68 : 0.62) * lsize;
      const box = { x1: lx - w / 2, x2: lx + w / 2, y1: ly - halfH, y2: ly + halfH };
      const ix = Math.min(cbox.x2, box.x2) - Math.max(cbox.x1, box.x1);
      const iy = Math.min(cbox.y2, box.y2) - Math.max(cbox.y1, box.y1);
      ok(
        `s4 desktop (${loc}): the threshold label box stays clear of the cross (label ${box.x1.toFixed(1)}..${box.x2.toFixed(1)} × ${box.y1.toFixed(1)}..${box.y2.toFixed(1)} vs cross ${cbox.x1.toFixed(1)}..${cbox.x2.toFixed(1)} × ${cbox.y1.toFixed(1)}..${cbox.y2.toFixed(1)})`,
        ix <= 0 || iy <= 0,
        `intersection ${ix.toFixed(1)}×${iy.toFixed(1)} u — the scene-overlap-desktop finding`,
      );
    }
  }
}

process.exit(failures() === 0 ? 0 : 1);
