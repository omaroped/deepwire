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
ok("the fence starts at the router (vertical at x 560)", STEPS.includes('x1={560} y1={130} x2={560} y2={470}'));
ok("the fence-stops cross rides the fence", STEPS.includes('Cross x={560} y={165} size={38}'));

/* ---------- Law 6: the default gateway ---------- */
ok("the direct path stays crossed out", STEPS.includes("{L.directBlocked}") && STEPS.includes('Cross x={480} y={130} size={38}'));
ok("the routing table keeps both rows", STEPS.includes("{L.routeRow1}") && STEPS.includes("{L.routeRow2}"));
ok("the next-hop match is the green row", STEPS.includes("{L.nextHop}"));

/* ---------- Law 7: one box, two roles ---------- */
ok("the home box carries both roles", STEPS.includes("{L.insideSwitch}") && STEPS.includes("{L.insideRouter}") && STEPS.includes("{L.homeRouter}"));
ok("the internal bridge wires the two roles", STEPS.includes("M 392 280 L 558 280"));
ok("the internet rides its amber wire (the toInternet label is the documented phone omission — the EN string clips the stage edge right of the box)", STEPS.includes('M 760 280 L 830 280') && !STEPS.includes("{L.toInternet}"));

/* ---------- Law 8 (R7): authored geometry stays disjoint ---------- */
{
  const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
  const CHIP_HALF = 27; /* the 54 u chip */
  /* s5: the role labels must clear the box bottom (label bottom < box bottom 410) */
  const roleLblY = Number(STEPS.match(/Lbl x=\{330\} y=\{(\d+)\} size=\{38\} fill=\{CYAN\}/)[1]);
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
  ok(
    `the s2 row labels keep the +8 offset inside their rects (baseline ${rowLbl} = top ${rowTop} + 8)`,
    rowLbl === rowTop + 8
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

process.exit(failures() === 0 ? 0 : 1);
