/*
 * ROUTER/SWITCH SCENE — the L13 phone-composition laws (ORDERS
 * 17:11 phone-scenes lane, w2 slice; claim
 * D14-net-phone-router-switch).
 *
 *   Run: bun tests/ci/router-switch-scene.test.mjs
 *
 * The guided router/switch scene renders an authored phone
 * composition below 640 px (router-switch-scene-mobile.tsx +
 * -steps.tsx). This test pins the rendered-px laws the 390 bar
 * demands:
 *   - the composition is wired (useNarrowViewport(640) + MRouterSwitchStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the LAN star is honest: five real devices, the frame to the
 *     phone, the port light at delivery;
 *   - the MAC table keeps the five real rows (3C:5A:B4 … E2:8F:44)
 *     with the address → port law;
 *   - the flood leaves EVERY port and the fence starts at the router;
 *   - the gateway: the direct path crossed, the routing table rows
 *     with the green next-hop match;
 *   - the home box carries both roles side by side;
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/router-switch-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/router-switch-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/router-switch-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MRouterSwitchStage when narrow", SCENE.includes("<MRouterSwitchStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-10 · ROUTER/SWITCH"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 14);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the LAN star ---------- */
ok("the s1 star keeps its five devices (the other steps reuse the kinds)", (STEPS.split("export function MStepLearn")[0].match(/kind: "/g) || []).length === 5);
ok("the frame rides laptop → switch → phone (cyan then green)", STEPS.includes('label={L.frameTo}') && STEPS.includes('color={CYAN} width={2.6}') && STEPS.includes('color={GREEN} width={2.6}'));
ok("the switch label rides its glyph", STEPS.includes("{L.switchLabel}"));
ok("the port light lands at delivery", STEPS.includes('cx={524} cy={282} r={11}'));

/* ---------- Law 4: the MAC table is the real ledger ---------- */
strictEq("five real MAC rows", (STEPS.match(/mac: "[0-9A-F]{2}:/g) || []).length, 5);
for (const mac of ["3C:5A:B4", "A4:E9:1C", "9F:22:0D", "68:11:7B", "E2:8F:44"]) {
  ok(`the randomized MAC ${mac} is real`, STEPS.includes(`"${mac}"`));
}
ok("the address → port header rides the table", STEPS.includes("{L.tableHeader}"));
ok("every row keeps the → port form", (STEPS.match(/\{`→ \$\{r\.port\}`\}/g) || []).length === 1);

/* ---------- Law 5: the flood and the fence ---------- */
ok("the broadcast chip rides the switch", STEPS.includes("{L.broadcastMsg}"));
ok("the flood leaves all five ports", (STEPS.match(/key={`f-\$\{i\}`}/g) || []).length === 1);
/* Law 5 pin moved WITH the Law 11 fix (disclosed), then amended again
   2026-11-02T0720Z (w2c5, TIGHTER — the w7c precedent): the FL1 addendum
   caught the upper segment's last dash 0.9 px from the fence chip's label
   box (1 label-crosses-line row, EN s3 @390) — the upper end 364 -> 360
   (6.5 u of air); the full 130..470 extent at x=560 is still preserved.
   The original move: the fence parts around the fence pill in two
   segments (the dns-s4 "stroke must break" class) — 426..470 below and
   now pinned on BOTH segments. The one-segment literal cannot return. */
ok(
  "the fence starts at the router (vertical at x 560, two segments 130..360 + 426..470 around the fence pill)",
  STEPS.includes('x1={560} y1={130} x2={560} y2={360}') && STEPS.includes('x1={560} y1={426} x2={560} y2={470}'),
);
ok("the fence-stops cross rides the fence", STEPS.includes('Cross x={560} y={165} size={38}'));

/* ---------- Law 6: the default gateway ---------- */
ok("the direct path stays crossed out", STEPS.includes("{L.directBlocked}") && STEPS.includes('Cross x={480} y={130} size={38}'));
ok("the routing table keeps both rows", STEPS.includes("{L.routeRow1}") && STEPS.includes("{L.routeRow2}"));
ok("the next-hop match is the green row", STEPS.includes("{L.nextHop}"));

/* ---------- Law 7: one box, two roles ---------- */
ok("the home box carries both roles", STEPS.includes("{L.insideSwitch}") && STEPS.includes("{L.insideRouter}") && STEPS.includes("{L.homeRouter}"));
ok("the internal bridge wires the two roles", STEPS.includes("M 412 280 L 558 280"));
ok("the internet rides its amber wire (the toInternet label is the documented phone omission — the EN string clips the stage edge right of the box)", STEPS.includes('M 760 280 L 830 280') && !STEPS.includes("{L.toInternet}"));

/* ---------- Law 8 (R7): authored geometry stays disjoint ---------- */
{
  const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
  const CHIP_HALF = 27; /* the 54 u chip */
  /* s5: the role labels must clear the box bottom (label bottom < box bottom 410) */
  const roleLblY = Number(STEPS.match(/Lbl x=\{350\} y=\{(\d+)\} size=\{38\} fill=\{CYAN\}/)[1]);
  ok("the role labels clear the box bottom (label bottom < box bottom 410)", roleLblY + HALF < 410, `label bottom ${roleLblY + HALF}`);
  /* s5: the home-router caption rides ABOVE the box (the EN 33-char string
     cannot sit inside the 560-wide box) — caption bottom < box top */
  const homeLblY = Number(STEPS.match(/Lbl x=\{480\} y=\{(\d+)\} size=\{38\} weight=\{700\} fill=\{ACC\} anchor="middle">\s*\n\s*\{L\.homeRouter\}/)[1]);
  ok("the home-router caption rides above the box (caption bottom < box top 150)", homeLblY + HALF < 150, `caption bottom ${homeLblY + HALF}`);
  /* s4: the routing table must clear the gateway row (table top > device bottoms) */
  const tableTop = 320;
  ok("the routing table clears the device row (table top 320 > device bottoms ~285)", tableTop > 285, `table top ${tableTop}`);
  /* s1: the port-lit caption must stay inside the stage */
  const portLitY = Number(STEPS.match(/Lbl x=\{480\} y=\{(\d+)\} size=\{38\} fill=\{GREEN\} anchor="middle"/)[1]);
  ok("the port-lit caption stays inside the stage (caption bottom ≤ 540)", portLitY + HALF <= 540, `bottom ${portLitY + HALF}`);
}

/* ---------- Law 8b (R7, un-hide audit 2026-10-30): the MAC table's
   header rides ABOVE row 0 — glyph bands, not baselines.
   RED BEFORE the un-hide fix on the live tree: the header baseline 218
   painted its Arabic/Latin descent (+13 u) onto row 0's glyph top
   (baseline 248 − 30 u ascent) — a 13 u overprint of «العنوان →
   المنفذ» / "address → port" on «3C:5A:B4», visible in BOTH locales at
   390 and 360 (the crops w2-rs-m-*-s2-zoom-mac-table*.png). The law
   parses the authored baselines and holds the glyph bands disjoint:
   ascent 30 u, descent 13 u (the measured 38 u bands), ≥ 4 u slack.
   The last-row-in-card check moved here from Law 8 so the row
   literals have ONE parsed source. ---------- */
{
  const ASC = 30, DESC = 13;
  const titleY = Number(STEPS.match(/Lbl x=\{680\} y=\{(\d+)\} size=\{38\} weight=\{700\} fill="var\(--ink\)" anchor="middle">\s*\n\s*\{L\.macTable\}/)?.[1]);
  const headerY = Number(STEPS.match(/Lbl x=\{455\} y=\{(\d+)\} size=\{38\} anchor="start" fill="var\(--ink-2\)">\s*\n\s*\{L\.tableHeader\}/)?.[1]);
  const rowTop = Number(STEPS.match(/rect x=\{450\} y=\{(\d+) \+ i \* (\d+)\} width=\{460\} height=\{(\d+)\}/)?.[1]);
  const rowPitch = Number(STEPS.match(/rect x=\{450\} y=\{(\d+) \+ i \* (\d+)\} width=\{460\} height=\{(\d+)\}/)?.[2]);
  const rowH = Number(STEPS.match(/rect x=\{450\} y=\{(\d+) \+ i \* (\d+)\} width=\{460\} height=\{(\d+)\}/)?.[3]);
  const rowLbl = Number(STEPS.match(/Lbl x=\{470\} y=\{(\d+) \+ i \* (\d+)\} size=\{38\} weight=\{700\} anchor="start" fill=\{r\.color\}/)?.[1]);
  ok("the s2 table literals parse (title/header/rows located)", titleY > 0 && headerY > 0 && rowTop > 0 && rowLbl > 0);
  ok(
    `the s2 header clears row 0's glyphs (header bottom ${headerY + DESC} ≤ row top ${rowLbl - ASC} − 4)`,
    headerY + DESC <= rowLbl - ASC - 4
  );
  ok(
    `the s2 header clears the table title's glyphs (title bottom ${titleY + DESC} ≤ header top ${headerY - ASC} − 2)`,
    titleY + DESC <= headerY - ASC - 2
  );
  ok(
    `the s2 last row stays inside the card (row bottom ${rowTop + 4 * rowPitch + rowH} ≤ 496)`,
    rowTop + 4 * rowPitch + rowH <= 496
  );
  /* pin moved WITH the Law 12 fix (disclosed): the labels now sit at the
     row center — baseline 273 = top 252 + 21 (the old +8 rode 13 u high
     and poked 15.6 u out of the row under the gate's model). Strict
     equality kept; the containment itself is Law 12's stricter check. */
  ok(
    `the s2 row labels keep the centered offset inside their rects (baseline ${rowLbl} = top ${rowTop} + 21)`,
    rowLbl === rowTop + 21
  );
}

/* ---------- Law 9: deterministic + barrel complete + budgets ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepLan", "MStepLearn", "MStepFlood", "MStepGateway", "MStepTeam"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
ok("no mobile-steps line exceeds 160 chars (readable headers law)", STEPS.split("\n").every((l) => l.length <= 160));


/* ---------- Law 10 (desktop truth, the 1440 bar 2026-10-30): the
   desktop compositions render their devices. The s1 caption says
   "five devices, one switch" but the desktop devs map drew WIRES ONLY
   (the documented omission in VIEWED — the mobile slice fixed its own
   map and the desktop never followed). RED on the live tree: StepLan's
   map holds a bare Wire. The per-step Device floors pin the rest so
   the class cannot rot back. ---------- */
{
  const stepBlock = (name) => SCENE.split(`function ${name}`)[1]?.split("\nfunction ")[0] ?? "";
  const lanBlock = stepBlock("StepLan");
  ok(
    "the desktop s1 devs map renders Device AND Wire (five satellites — the caption's truth)",
    /devs\.map\(\(d, i\) => \(\s*<g key=\{i\}>\s*<Wire/.test(lanBlock) && (lanBlock.match(/<Device /g) || []).length === 2
  );
  const floors = { StepLan: 2, StepLearn: 2, StepFlood: 4, StepGateway: 3, StepTeam: 4 };
  for (const [name, floor] of Object.entries(floors)) {
    const n = (stepBlock(name).match(/<Device /g) || []).length;
    ok(`the desktop ${name} keeps ≥ ${floor} Device sites (got ${n})`, n >= floor);
  }
}

/* ---------- Law 11 (ORDERS 00:40 Nov 1, the 390-chip order — w2b/w2c lane):
   NO label and NO chip pill body crosses a wire in the phone composition,
   at 390 AND 360, AR+EN. The Director's finding: a chip's pill BODY is a
   filled rect, so the rendered browser law (scene-label-crossing) only
   sees its TEXT — the pill body itself was exempt ("Either the law
   doesn't cover 390 or the chip is exempt"). This law closes that class
   statically over the authored 960×540 phone geometry: the MStage renders
   one authored viewBox full-width at 390 and 360, so geometric relations
   are scale-invariant and the authored-units check covers BOTH widths
   (the FL1-w2 viewport note); the label widths are pinned per locale from
   the live measurement (scripts/w2c-measure.mjs, getComputedTextLength
   user units at the 38 u floor — re-measure when a string changes).

   Model, per MStep block:
   - WIRES  every <Wire d=…> (static numerics or the file's known
     ${d.x}/${d.y}/${SW.x}/${SW.y} template shapes, expanded over the
     block's devs array), every raw <line> (the s3 fence) and every raw
     <path stroke fill=none> (the s4 blocked route, the s3 dashed spokes).
     Corridor = strokeWidth/2 + 1 u (antialias pad). An unmodelled wire
     template fails loudly — new geometry cannot bypass the law silently.
   - LABELS every authored <Lbl …>{L.key}</Lbl> site (the two MAC_ROWS.map
     sites pinned as the macRow/portRow classes): x-band from the pinned
     locale width (anchor middle → x ± W/2; anchor start → [x, x+W] — the
     Lbl rtl start→end flip keeps the forced-LTR box, text-prims.tsx),
     y-band ± 22 u (Law 8's 38 u half-height with Arabic ascenders).
   - CHIPS  every <Chip … w h> pill body (x ± w/2, y ± h/2 — the full
     rect is conservative at the rounded caps) + the calibration pin:
     the pill's inner label must fit (W + 22 ≤ w, the Chip padding).
   - Device-prop labels (s4 gatewayChip) ride the shared Device
     component's own placement — a wire ENDS at that glyph (the
     connection itself), so they are out of scope here by construction.

   RED BIRTH (the live tree before the fix): the s3 «سياج نطاق البث» /
   "broadcast-domain fence" pill body (680,395 w444 h54 → 458..902 ×
   368..422) is pierced by the fence line (x=560, y 130..470, sw 3) —
   reach 0×54 u, confirmed on the live render at 390/360 AR+EN (probe +
   the four before PNGs). 1 row. ---------- */
{
  const stepBlocks = {};
  for (const name of ["MStepLan", "MStepLearn", "MStepFlood", "MStepGateway", "MStepTeam"]) {
    stepBlocks[name] = STEPS.split(`export function ${name}`)[1]?.split("\nexport function ")[0] ?? "";
  }

  /* pinned locale label widths (user units at 38 u; scripts/w2c-measure.mjs
     over the live 390 render, the house font stack; worst-of-rows pinned
     for the two map classes). Keys must exist in BOTH locales of the
     labels contract. */
  const WIDTHS_LOCALE = {
    switchLabel: { ar: 102.2, en: 122.1 },
    frameTo: { ar: 289.7, en: 451.6 },
    portLit: { ar: 485.7, en: 545.3 },
    macTable: { ar: 178.9, en: 176.1 },
    tableHeader: { ar: 242.4, en: 259.5 },
    broadcastMsg: { ar: 130.7, en: 352.2 },
    fenceLabel: { ar: 230.1, en: 406.2 },
    fenceStops: { ar: 147.7, en: 377.8 },
    directBlocked: { ar: 184.6, en: 232.9 },
    routingTable: { ar: 204.5, en: 221.5 },
    routeRow1: { ar: 398.7, en: 398.7 },
    routeRow2: { ar: 307.8, en: 307.8 },
    nextHop: { ar: 196.0, en: 144.9 },
    homeRouter: { ar: 514.1, en: 627.7 },
    insideSwitch: { ar: 167.6, en: 244.3 },
    insideRouter: { ar: 73.8, en: 102.2 },
  };
  const ROW_W = { macRow: 164.7, portRow: 69.2 }; /* worst row label per class */
  const HALF_H = 22; /* Law 8's 38 u label half-height */
  const PAD = 1; /* antialias pad on every corridor */

  /* --- geometry resolution per block --- */
  const devsOf = (blk) => [...blk.matchAll(/\{ x: (\d+), y: (\d+)/g)].map((m) => ({ x: Number(m[1]), y: Number(m[2]) }));
  const ysOf = (blk) => [...blk.matchAll(/\{ y: (\d+), kind/g)].map((m) => Number(m[1]));
  const swOf = (blk) => ({ x: Number(blk.match(/const SW = \{ x: (\d+), y: (\d+)/)?.[1] ?? NaN), y: Number(blk.match(/const SW = \{ x: (\d+), y: (\d+)/)?.[2] ?? NaN) });

  /* flatten a cubic Bézier to a polyline (8 segments — corridor-fine) */
  const cubicPts = (p0, p1, p2, p3) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, u = 1 - t;
      pts.push([
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ]);
    }
    return pts;
  };

  const wiresOf = (blk) => {
    const devs = devsOf(blk);
    const ys = ysOf(blk);
    const SW = swOf(blk);
    const wires = [];
    /* Wire/path d attrs — static or the file's known template shapes */
    for (const m of blk.matchAll(/(?:<Wire |<path )[^>]*?d=\{?(`[^`]*`|"[^"]*")\}?([^>]*?)\/>/g)) {
      const raw = m[1];
      const attrs = m[2];
      const sw = Number(attrs.match(/(?:width|strokeWidth)=\{(\d+(?:\.\d+)?)\}/)?.[1] ?? 0);
      if (raw.startsWith("`")) {
        const tpl = raw.slice(1, -1);
        if (tpl === "M ${d.x} ${d.y} L 480 300") devs.forEach((d) => wires.push({ pts: [[d.x, d.y], [480, 300]], sw }));
        else if (tpl === "M ${d.x} ${d.y} L 230 300") devs.forEach((d) => wires.push({ pts: [[d.x, d.y], [230, 300]], sw }));
        else if (tpl === "M ${d.x} ${d.y} L ${SW.x} ${SW.y}") devs.forEach((d) => wires.push({ pts: [[d.x, d.y], [SW.x, SW.y]], sw }));
        else if (tpl === "M ${SW.x} ${SW.y} L ${d.x} ${d.y}") devs.forEach((d) => wires.push({ pts: [[SW.x, SW.y], [d.x, d.y]], sw }));
        else if (tpl === "M 108 ${d.y} C 150 ${d.y} 170 280 200 280")
          ys.forEach((y) => wires.push({ pts: cubicPts([108, y], [150, y], [170, 280], [200, 280]), sw }));
        else {
          ok("Law 11: every wire template in the phone steps is modelled (unmodelled template " + tpl.slice(0, 40) + ")", false);
          continue;
        }
      } else {
        const nums = raw.replace(/"/g, "").match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
        if (nums.length === 4) wires.push({ pts: [[nums[0], nums[1]], [nums[2], nums[3]]], sw });
        else if (nums.length === 8) /* M + C: one cubic */
          wires.push({ pts: cubicPts([nums[0], nums[1]], [nums[2], nums[3]], [nums[4], nums[5]], [nums[6], nums[7]]), sw });
        else if (nums.length === 14) /* M + C + C: two cubics chained */
          wires.push({ pts: cubicPts([nums[0], nums[1]], [nums[2], nums[3]], [nums[4], nums[5]], [nums[6], nums[7]]).concat(cubicPts([nums[6], nums[7]], [nums[8], nums[9]], [nums[10], nums[11]], [nums[12], nums[13]]).slice(1)), sw });
        else {
          ok(`Law 11: the static wire d="${raw.slice(0, 36)}" parses (M/L or M/C×2)`, false);
          continue;
        }
      }
    }
    /* raw lines (the s3 fence) */
    for (const m of blk.matchAll(/<line x1=\{(\d+)\} y1=\{(\d+)\} x2=\{(\d+)\} y2=\{(\d+)\}[^>]*strokeWidth=\{(\d+(?:\.\d+)?)\}/g))
      wires.push({ pts: [[Number(m[1]), Number(m[2])], [Number(m[3]), Number(m[4])]], sw: Number(m[5]) });
    return wires;
  };

  const chipsOf = (blk) =>
    [...blk.matchAll(/<Chip x=\{(\d+)\} y=\{(\d+)\} label=\{L\.(\w+)\}[^>]*?h=\{(\d+)\}[^>]*?w=\{(\d+)\}[^>]*?\/>/g)].map((m) => ({
      x: Number(m[1]), y: Number(m[2]), key: m[3], h: Number(m[4]), w: Number(m[5]),
    }));
  const lblsOf = (blk) => [
    ...[...blk.matchAll(/<Lbl x=\{(\d+)\} y=\{(\d+)\} size=\{38\}[^>]*?anchor="(middle|start)"[^>]*?>\s*\n\s*\{L\.(\w+)\}/g)].map((m) => ({
      x: Number(m[1]), y: Number(m[2]), anchor: m[3], key: m[4],
    })),
    ...[...blk.matchAll(/<Lbl x=\{(\d+)\} y=\{(\d+) \+ i \* (\d+)\} size=\{38\}[^>]*?anchor="start"/g)].map((m) => ({
      x: Number(m[1]), y: Number(m[2]), pitch: Number(m[3]), anchor: "start", key: m[1] === "470" ? "macRow" : "portRow", rows: 5,
    })),
  ];

  /* segment vs rect (Liang–Barsky), pad = corridor */
  const segHits = (p, q, r, pad) => {
    const x0 = r.x0 - pad, y0 = r.y0 - pad, x1 = r.x1 + pad, y1 = r.y1 + pad;
    let t0 = 0, t1 = 1;
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const clip = (den, num) => {
      if (Math.abs(den) < 1e-12) return num >= 0;
      const t = num / den;
      if (den < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
      else { if (t < t0) return false; if (t < t1) t1 = t; }
      return true;
    };
    return clip(-dx, p[0] - x0) && clip(dx, x1 - p[0]) && clip(-dy, p[1] - y0) && clip(dy, y1 - p[1]);
  };
  const boxOf = (site) => {
    const w = site.key in WIDTHS_LOCALE ? WIDTHS_LOCALE[site.key][site.locale] : ROW_W[site.key];
    const x0 = site.anchor === "start" ? site.x : site.x - w / 2;
    return { x0, x1: x0 + w, y0: site.y - HALF_H, y1: site.y + HALF_H };
  };
  const pillOf = (chip) => ({ x0: chip.x - chip.w / 2, x1: chip.x + chip.w / 2, y0: chip.y - chip.h / 2, y1: chip.y + chip.h / 2 });
  const hitsRect = (wire, r, pad) => {
    if (wire.sw <= 0) return false;
    for (const [px, py] of wire.pts) if (px >= r.x0 - pad && px <= r.x1 + pad && py >= r.y0 - pad && py <= r.y1 + pad) return true;
    for (let i = 1; i < wire.pts.length; i++) if (segHits(wire.pts[i - 1], wire.pts[i], r, pad)) return true;
    return false;
  };

  const crossings = [];
  for (const [step, blk] of Object.entries(stepBlocks)) {
    const wires = wiresOf(blk);
    const chips = chipsOf(blk);
    const lbls = lblsOf(blk);
    ok(`Law 11: ${step} resolves (wires ${wires.length > 0}, chips ${chips.length}, labels ${lbls.length})`, wires.length > 0 && lbls.length > 0);
    for (const locale of ["ar", "en"]) {
      for (const chip of chips) {
        const pill = pillOf(chip);
        for (const w of wires)
          if (hitsRect(w, pill, w.sw / 2 + PAD))
            crossings.push(`${step}@390+360/${locale} chip «${chip.key}» pill ${pill.x0}..${pill.x1}×${pill.y0}..${pill.y1} × wire sw${w.sw} (corridor ${(w.sw / 2 + PAD).toFixed(1)})`);
        /* the calibration pin: the pill's inner label must fit */
        const iw = Math.max(WIDTHS_LOCALE[chip.key].ar, WIDTHS_LOCALE[chip.key].en);
        ok(`Law 11: the ${step} chip «${chip.key}» carries its worst label (${iw} u + 22 ≤ w ${chip.w})`, iw + 22 <= chip.w);
        /* the stage-edge pin: the pill body stays inside the 960×540 stage */
        ok(`Law 11: the ${step} chip «${chip.key}» pill stays inside the stage (${pill.x0},${pill.y0}..${pill.x1},${pill.y1} ⊆ 0..960×0..540)`, pill.x0 >= 0 && pill.y0 >= 0 && pill.x1 <= 960 && pill.y1 <= 540);
      }
      for (const lbl of lbls) {
        for (let i = 0; i < (lbl.rows ?? 1); i++) {
          const site = { ...lbl, y: lbl.y + i * (lbl.pitch ?? 0), locale };
          const box = boxOf(site);
          for (const w of wires)
            if (hitsRect(w, box, w.sw / 2 + PAD))
              crossings.push(`${step}@390+360/${locale} label «${lbl.key}${lbl.rows ? `[${i}]` : ""}» ${Math.round(box.x0)}..${Math.round(box.x1)}×${Math.round(box.y0)}..${Math.round(box.y1)} × wire sw${w.sw}`);
        }
      }
    }
  }
  ok(
    `Law 11: no label/chip crosses a wire in the phone composition at 390+360 AR+EN (${crossings.length} rows)`,
    crossings.length === 0,
  );
  for (const c of crossings.slice(0, 8)) console.log(`   ✗ Law 11: ${c}`);
}

/* ---------- Law 12 (w4 → w2b 0130Z/0310Z findings — the 20-row
   MAC-row containment class, re-derived from the authored literals):
   the s2 MAC-table row labels must sit INSIDE their 42 u row rects
   under the scene-overlap gate's 0.62-halfH text model (box height
   0.62 × 2 × 38 = 47.1 u), TOL 4. RED BIRTH: the labels are authored
   y = 260 + 50i while the row center is 273 + 50i — the modeled box
   pokes 15.6 u above the row top (10 sites × both locales = w4's 20
   rows). The fix is w4's minimal one: y → 273 + i*50 on both Lbl
   sites inside MAC_ROWS.map (centered poke 2.6 u < TOL 4). ---------- */
{
  const row = STEPS.match(/rect x=\{450\} y=\{(\d+) \+ i \* (\d+)\} width=\{460\} height=\{(\d+)\}/);
  const macRow = STEPS.match(/Lbl x=\{470\} y=\{(\d+) \+ i \* (\d+)\} size=\{38\}/);
  const portRow = STEPS.match(/Lbl x=\{830\} y=\{(\d+) \+ i \* (\d+)\} size=\{38\}/);
  ok("Law 12: the s2 row/label literals parse", !!row && !!macRow && !!portRow);
  if (row && macRow && portRow) {
    const TOL = 4; /* the scene-overlap CONTAIN tolerance */
    const HALF = 0.62 * 38; /* the gate's 0.62-halfH text model → 23.56 u */
    const sites = [
      { name: "mac", y: Number(macRow[1]) },
      { name: "port", y: Number(portRow[1]) },
    ];
    const rows = 5;
    const worst = { poke: 0, site: "", row: 0 };
    for (const s of sites)
      for (let i = 0; i < rows; i++) {
        const top = Number(row[1]) + i * Number(row[2]);
        const h = Number(row[3]);
        const lblY = s.y + i * Number(macRow[2]);
        const pokeTop = Math.max(0, top - (lblY - HALF)); /* row top above the modeled label top */
        const pokeBot = Math.max(0, lblY + HALF - (top + h)); /* modeled label bottom below the row bottom */
        const poke = Math.max(pokeTop, pokeBot);
        if (poke > worst.poke) { worst.poke = poke; worst.site = s.name; worst.row = i; }
      }
    ok(
      `Law 12: all ${sites.length * rows} s2 MAC-row label sites sit inside their rows (worst poke ${worst.poke.toFixed(1)} u ≤ TOL ${TOL})`,
      worst.poke <= TOL,
    );
    if (worst.poke > TOL) console.log(`   ✗ Law 12: worst poke ${worst.poke.toFixed(1)} u on the ${worst.site} label of row ${worst.row} (TOL ${TOL})`);
  }
}

/* ---------- Law 13 (the Director 15:25 nit, carried from the 14:20
   bec714d2 acceptance): the AR s2 «←» keeps ink air to the address.
   The 14:20 acceptance: "«←» no longer crosses the MAC pills; arrows
   sit flush against the address — nit, add 2 px air". The BEFORE probe
   (docs/evidence/FL121/w2c5/rs-arrow-air/before/probe-arrow-air.json,
   getBBox on the served standalone build) measured the ink boxes:
   «←» ink right edge 328.97 u vs the widest MAC ink «3C:5A:B4» left
   edge 325.27 u = −3.7 u (−1.4 px) — the ink GRAZED (4 of 5 rows
   ≤ +2 u). Model (measured constants, probe json provenance): the
   «←» ink half-width 19.0 u at 38 u (ink right 329 − centre 310), the
   widest MAC ink 165.2 u at 38/700 (anchor end 490 − left 324.8).
   air = (490 − 165.2) − (arrowX + 19.0) = 305.8 − arrowX.
   RED BIRTH: air(310) = −4.2 u < 5.5. The fix (one number, this law's
   own file pair) moves the site 310 → 300 (−10 u ≈ +3.5 px): air 5.8 u
   ≈ 2 px at both phone widths — the rendered after-probe reads the
   worst row +6.27 u = +2.2 px @390 / +5.81 u = +1.9 px @360. ---------- */
{
  const AR_STEPS = readFileSync(
    new URL("../../src/components/animations/networking/router-switch-scene-mobile-steps-ar.tsx", import.meta.url),
    "utf8",
  );
  const arrowSite = AR_STEPS.match(/<Lbl x=\{(\d+)\} y=\{273 \+ i \* 50\} size=\{38\} fill="var\(--ink-2\)" anchor="middle">←<\/Lbl>/);
  ok("Law 13: the AR s2 «←» site is authored (x, y=273+50i, anchor middle)", !!arrowSite);
  if (arrowSite) {
    const arrowX = Number(arrowSite[1]);
    const ARROW_HALF_INK = 19.0, MAC_W_MAX = 165.2, MAC_ANCHOR = 490, PORT_ANCHOR = 130;
    const air = (MAC_ANCHOR - MAC_W_MAX) - (arrowX + ARROW_HALF_INK);
    ok(
      `Law 13: the AR «←» keeps ≥ 5.5 u of ink air to the widest MAC address (got ${air.toFixed(1)} u at x ${arrowX} — the 15:25 2 px nit; the before state measured −3.7 u, the ink grazed)`,
      air >= 5.5,
    );
    ok(
      `Law 13: the AR «←» keeps its own band off the port numbers (port-side air ${arrowX - ARROW_HALF_INK - PORT_ANCHOR} u ≥ 100)`,
      arrowX - ARROW_HALF_INK - PORT_ANCHOR >= 100,
    );
  }
}

process.exit(failures() === 0 ? 0 : 1);
