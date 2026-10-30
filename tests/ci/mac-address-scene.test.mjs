/*
 * MAC-ADDRESS SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/mac-address-scene.test.mjs
 *
 * The guided mac-address scene renders an authored phone composition
 * below 640 px (mac-address-scene-mobile.tsx + -steps.tsx). The P1
 * learner-path row failed on the shrunk desktop stage (960×540 at
 * ~340 px → ≈ 4–5 px labels). This test pins the rendered-px laws
 * the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MMacStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the real MAC 3C:5A:B4:9F:1E:02 and its EXACT pair bits ride the
 *     phone stage (the bits come from the shift math, never guesses);
 *   - the three network stops keep their real IPs and the desktop's
 *     flip timing (the blue card flips, the gold card never);
 *   - the OUI/NIC split sits at the middle colon (3 + 3 pairs);
 *   - the switch table keeps the real ports (2 and 5) and the two
 *     hop chips carry the replacement story (hop1 plain, hop2 gold);
 *   - the three randomized per-network MACs are the desktop table
 *     verbatim (deterministic — no Math.random);
 *   - the desktop scene keeps its line budget (the wiring must not
 *     push the 402-line baseline file over).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/mac-address-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/mac-address-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/mac-address-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MMacStage when narrow", SCENE.includes("<MMacStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-04 · MAC ADDRESS"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 30);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the real MAC and its exact bits ---------- */
ok("the real MAC rides the phone stage", STEPS.includes('"3C:5A:B4:9F:1E:02"'));
ok("six pairs, 3C first and 02 last", STEPS.includes('["3C", "5A", "B4", "9F", "1E", "02"]'));
/* ORDERS 07:35 (the unroll reopen): the steps file now authors the bit rows
 * as a LITERAL table (the unrolled scene-overlap extractor expands
 * PAIR_BITS[i].map over authored rows — the hex-compute form was an honest
 * skip forever). The law does NOT trust the table: it COMPUTES the true
 * bits with the shift math here and holds the authored rows to them
 * exactly. The selftest below flips one bit and proves the check bites. */
const SHIFT_PAIRS = [0x3c, 0x5a, 0xb4, 0x9f, 0x1e, 0x02];
const SHIFT_BITS = SHIFT_PAIRS.map((v) => Array.from({ length: 8 }, (_, i) => (v >> (7 - i)) & 1));
const bitsMatchLaw = (rows) =>
  Array.isArray(rows) && rows.length === 6 && rows.every((r) => r.length === 8 && r.every((b) => b === 0 || b === 1))
  && rows.flat().every((b, i) => b === SHIFT_BITS.flat()[i]);
const tableMatch = STEPS.match(/const PAIR_BITS = \[([\s\S]*?)\];/);
ok("the pair bits are an authored literal table (PAIR_BITS = [ ... ])", tableMatch != null);
if (tableMatch) {
  const rows = [...tableMatch[1].matchAll(/\[([0-9,\s]+)\]/g)].map((m) => m[1].split(",").map((x) => Number(x.trim())).filter((b) => !Number.isNaN(b)));
  ok("the table parses to six rows of eight 0/1 bits", rows.length === 6 && rows.every((r) => r.length === 8));
  ok(bitsMatchLaw(rows)
    ? "every authored bit equals the shift math (48/48 — 0x3c 0x5a 0xb4 0x9f 0x1e 0x02, never guesses)"
    : "an authored bit DIVERGES from the shift math (never guesses)", bitsMatchLaw(rows));
  if (rows.length === 6 && rows.every((r) => r.length === 8)) {
    const flipped = rows.map((r) => [...r]);
    flipped[0][0] = flipped[0][0] === 0 ? 1 : 0;
    ok("selftest: the same law flips red on a one-bit mutation (0x3c bit 0 → 1)", !bitsMatchLaw(flipped));
  }
}

/* ---------- Law 4: the three network stops, real IPs ---------- */
for (const ip of ["192.168.1.20", "10.0.0.5", "172.16.8.14"]) {
  ok(`the network stop ${ip} is real`, STEPS.includes(`"${ip}"`));
}
ok("the IP flip keeps the desktop beat (4.2 s timed keys)", STEPS.includes("duration: 4.2, times: [...n.times]"));

/* ---------- Law 5: the OUI/NIC split at the middle colon ---------- */
ok("three OUI pairs then three NIC pairs", STEPS.includes("const isOui = i < 3;"));
ok("the divider pins the middle colon (divX 480)", STEPS.includes("const divX = 480;"));
ok("the OUI and NIC tags ride the cards", STEPS.includes('"OUI"') && STEPS.includes('"NIC"'));

/* ---------- Law 6: the switch table and the replacement story ---------- */
ok("the switch table rows keep the real ports (2 and 5)", STEPS.includes("{L.tableRowPhone}") && STEPS.includes("{L.tableRowLaptop}"));
ok("the LAN frame chip rides the stage", STEPS.includes("{L.frameLan}"));
ok("hop 1 rides plain, hop 2 rides gold with the replacement note", STEPS.includes("{L.frameHop1}") && STEPS.includes("{L.frameHop2}") && STEPS.includes("{L.macReplaced}"));

/* ---------- Law 7: the privacy MACs are the desktop table verbatim ---------- */
for (const mac of ["9E:7D:22:44:0A:11", "62:C1:08:9B:33:7F", "18:F4:5C:D2:81:9E"]) {
  ok(`the randomized MAC ${mac} is real`, STEPS.includes(`"${mac}"`));
}
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);

/* ---------- Law 7b (R7): the s4 labels clear the chip row and the card ----------
 * The Director's L10 reject on f53f0aca: the member labels (الهاتف/الحاسوب)
 * were cut by the frame chip, and the lanBox label sat half under the
 * switch-table card. These assertions read the authored constants and must
 * stay disjoint — RED on the rejected geometry, GREEN after the re-layout. */
{
  const memberLabelY = Number(STEPS.match(/Lbl x=\{492\} y=\{(\d+)\}/)[1]);
  const lanBoxY = Number(STEPS.match(/Lbl x=\{60\} y=\{(\d+)\} size=\{38\} fill=\"var\(--ink-2\)\" anchor=\"start\"/)[1]);
  const frameLanY = Number(STEPS.match(/Chip x=\{480\} y=\{(\d+)\} label=\{L\.frameLan\}/)[1]);
  const cardY = Number(STEPS.match(/rect x=\{250\} y=\{(\d+)\} width=\{670\}/)[1]);
  const cardH = Number(STEPS.match(/rect x=\{250\} y=\{\d+\} width=\{670\} height=\{(\d+)\}/)[1]);
  const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
  const CHIP_HALF = 26; /* the 52 u chip half-height */
  ok(
    'member labels clear the frame-chip row (label bottom < chip top)',
    memberLabelY + HALF < frameLanY - CHIP_HALF,
    `label bottom ${memberLabelY + HALF} vs chip top ${frameLanY - CHIP_HALF}`
  );
  ok(
    'lanBox label clears the card rect (lanBox bottom < card top)',
    lanBoxY + HALF < cardY,
    `lanBox bottom ${lanBoxY + HALF} vs card top ${cardY}`
  );
}

/* ---------- Law 7c (un-hide audit, w3): the s4 table rows are disjoint ----------
 * The vt detector measured the 38 u bold title overlapping table row 1 by 21%
 * (both langs, 390) at the authored 40 u delta — the re-layout spreads the
 * rows (title 148 / row1 196 / row2 238, card 124+146). These pins keep the
 * disjointness from regressing. */
{
  const titleY = Number(STEPS.match(/Lbl x=\{525\} y=\{(\d+)\} size=\{38\} weight=\{700\}/)[1]);
  const row1Y = Number(STEPS.match(/Lbl x=\{282\} y=\{(\d+)\} size=\{38\} anchor="start" fill="var\(--ink-2\)"/)[1]);
  const row2Y = Number(STEPS.match(/Lbl x=\{282\} y=\{(\d+)\} size=\{38\} anchor="start" fill=\{GREEN\}/)[1]);
  const cardY = Number(STEPS.match(/rect x=\{250\} y=\{(\d+)\} width=\{670\}/)[1]);
  const cardH = Number(STEPS.match(/rect x=\{250\} y=\{\d+\} width=\{670\} height=\{(\d+)\}/)[1]);
  ok("s4: title clears row 1 (delta ≥ 46 u)", row1Y - titleY >= 46, `delta ${row1Y - titleY}`);
  ok("s4: row 1 clears row 2 (delta ≥ 40 u)", row2Y - row1Y >= 40, `delta ${row2Y - row1Y}`);
  ok("s4: row 2 stays inside the card (bottom + 26 ≤ card bottom)", row2Y + 26 <= cardY + cardH, `row2 bottom ${row2Y + 26} vs card bottom ${cardY + cardH}`);
  ok("s4: card bottom clears the member wires (≤ 276)", cardY + cardH <= 276, `card bottom ${cardY + cardH}`);
}

/* ---------- Law 7d (R7, ORDERS 04:45): the s4 member wires clear the
 * switch-table card — the polyline∩box sampled disjointness assertion ---
 * The Director's L10 graze (04:20, folded into this commit per 04:45):
 * the dashed switch→device member links cut the switch-table card's
 * bottom-left corner — the card bottom is 270 but the old cubics rose to
 * y ≈ 240–257 while x ≥ 250 (they cleared the START points at y 280/282,
 * not the curve midpoints). The fix re-routes both wires through the
 * corridor under the card (y ≥ 276 while x ≥ 244) and only then lifts to
 * the switch. These assertions sample both authored wire paths (de
 * Casteljau, 24 steps per cubic segment) and fail if any sample enters
 * the card box inflated by a 6 u margin: RED on the grazed geometry,
 * GREEN after the re-route. The label∩polyline half: the member labels'
 * tops sit at y 310 − 22 = 288 (the Law 7b half-height model), so the
 * laptop wire must hold y ≤ 286 wherever it crosses the phone label's
 * x-window (anchor 492, generous width bound). */
{
  const S4 = STEPS.slice(STEPS.indexOf("MStepLocal"), STEPS.indexOf("MStepPrivacy"));
  const cardY = Number(STEPS.match(/rect x=\{250\} y=\{(\d+)\} width=\{670\}/)[1]);
  const cardH = Number(STEPS.match(/rect x=\{250\} y=\{\d+\} width=\{670\} height=\{(\d+)\}/)[1]);
  /* the wires wrap their attributes across lines (the ≤ 160-char pin) —
     match the d="M …" literal itself: the only path data in MStepLocal
     belongs to the two member wires */
  const wires = [...S4.matchAll(/\s+d="([^"]+)"/g)].map((m) => m[1]);
  ok("s4: both member wires are authored in MStepLocal", wires.length === 2);
  const samplePath = (d) => {
    const n = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    const pts = [[n[0], n[1]]];
    let cx = n[0], cy = n[1];
    for (let i = 2; i + 5 < n.length + 1; i += 6) {
      const [x1, y1, x2, y2, x3, y3] = [n[i], n[i + 1], n[i + 2], n[i + 3], n[i + 4], n[i + 5]];
      for (let k = 1; k <= 24; k++) {
        const t = k / 24, u = 1 - t;
        pts.push([
          u * u * u * cx + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
          u * u * u * cy + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
        ]);
      }
      cx = x3; cy = y3;
    }
    return pts;
  };
  const MARGIN = 6;
  const cardX0 = 250, cardX1 = 250 + 670;
  wires.forEach((d, i) => {
    const inside = samplePath(d).filter(
      ([x, y]) => x >= cardX0 - MARGIN && x <= cardX1 + MARGIN && y >= cardY - MARGIN && y <= cardY + cardH + MARGIN,
    );
    ok(
      `s4: member wire ${i + 1} clears the switch-table card (+${MARGIN} u margin — ${inside.length} sample(s) inside)`,
      inside.length === 0,
    );
  });
  if (wires.length === 2) {
    const greenPts = samplePath(wires[1]); /* the laptop wire crosses the phone label's x-window */
    const win = greenPts.filter(([x]) => x >= 488 && x <= 614);
    const maxY = win.length ? Math.max(...win.map((p) => p[1])) : NaN;
    ok(
      `s4: the laptop wire stays clear of the phone label (max y ${Number.isNaN(maxY) ? "n/a" : maxY.toFixed(1)} ≤ 286 in x [488,614])`,
      win.length > 0 && maxY <= 286,
    );
  }
}

/* ---------- Law 9: the un-hide (ORDERS 00:30, g1 dhcp Law-9 pattern) ---------- */
{
  const META = readFileSync(new URL("../../courses/networking/concepts/mac-address/meta.yaml", import.meta.url), "utf8");
  const MANIFEST = readFileSync(new URL("../../src/generated/manifest.ts", import.meta.url), "utf8");
  ok("mac-address meta.yaml sets phoneHidden: false", /^phoneHidden:\s*false$/m.test(META));
  ok("mac-address is not phoneHidden in the generated manifest", /"id":\s*"mac-address"[\s\S]*?"phoneHidden":\s*false/.test(MANIFEST));
  ok("no mobile-steps line exceeds 160 chars", STEPS.split("\n").every((l) => l.length <= 160));
}

/* ---------- Law 8: the desktop scene keeps its line budget ---------- */
ok("the desktop scene stays within its 402-line baseline", SCENE.split("\n").length <= 402);
ok("the barrel re-exports every step the scene wires", ["MStepTwoCards", "MStepFormat", "MStepOui", "MStepLocal", "MStepPrivacy"].every((s) => BARREL.includes(s)));

process.exit(failures() === 0 ? 0 : 1);
