/*
 * NAT-TABLE — the D16 laws as a test (Director §8 networking truth,
 * ORDERS 06:27 item 1: the nat-table rebuild is not accepted until a
 * law test pins the table; the accepted rb-frames.test.mjs pattern).
 *
 *   Run: bun tests/ci/nat-table.test.mjs
 *
 *   A. TABLE TRUTH: three rows, each row's fields are the composed
 *      strings (priv/pud/dst "ip:port"); the exported INVERSE map IS
 *      the PAT inverse of the table; inverseFor round-trips EVERY row
 *      (pub port → row → same pub port, key/priv/pub bit-exact); the
 *      stray port is behind no entry (the wall — the step-5 point);
 *      public ports are UNIQUE per public IP (one shared public
 *      address, three distinct ports — the PAT disambiguator), and
 *      the private endpoints are pairwise distinct too.
 *   B. RANGE LAWS: every private address lies inside RFC 1918
 *      (10/8, 172.16/12, 192.168/16); the ONE public address is
 *      exactly 203.0.113.7 (RFC 5737 TEST-NET-3); every token is
 *      IPv4-shaped with a numeric port; private ports sit in the
 *      ephemeral band (≥ 49152) and public ports in the registered
 *      band below it (1024..49151) — the two bands never mix, so a
 *      reader can tell a private port from a public one by value.
 *   C. ONE TABLE: the guided scene AND the ambient loop read the
 *      same pure module — import-scan law (nat-scene.tsx,
 *      nat-scene-steps.tsx, nat-loop-samples.ts all import
 *      nat-table) plus VALUE laws (the loop's published row, header
 *      chips, both flow objects and its inverse map are derived by
 *      the table module's own functions, asserted bit-exact here;
 *      the loop re-declares nothing).
 *   D. CLOCK: one deterministic choreography — flowAt segments are
 *      monotone with exact boundaries, flowPhase is the within-
 *      segment phase clamped to [0, 1], clamp01 is the single
 *      clamp; the loop's DUR (24 s) stays lockstepped by the
 *      manifest generator (not re-asserted here).
 *   E. LANE GEOMETRY (the S5 law, CI-pinnable): the step-3 header
 *      cards and the packet lane never intersect each other; the
 *      packet lane crosses ONLY the gateway box (the one intended
 *      overlap) and its midpoint is EXACTLY the gateway centre (the
 *      priv→pub flip happens on the machine); table rows sit inside
 *      the table box, below the title lane, above the caption, and
 *      the caption clears the DWG title block (top = 502); the
 *      step-4 lookup card stays inside the frame's inner brackets
 *      (520) with its three rows inside the card.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  NAT_FLOWS, FLOW_KEYS, PUB_IP, DST_IP, DST_PORT, STRAY_PORT,
  rowFor, INVERSE, inverseFor, headerLines,
  FLOW_COUNT, clamp01, flowAt, flowPhase,
  S3_BEFORE_BOX, S3_GATEWAY_BOX, S3_AFTER_BOX, S3_PACKET_LANE, packetX,
  S3_TABLE_BOX, S3_TITLE_LANE, S3_ROW_H, S3_ROW_RECTS, S3_CAPTION_Y,
  S4_LOOKUP_BOX, S4_LOOKUP_ROWS,
  M_SCALE, M_SCALE_360, M_FONT_FLOOR, M_GATE, M_GATE_BOX, M_ISP, M_PACKET_X, M_PACKET_Y,
  M_PACKET_Y0, M_PACKET_Y1, M_TABLE_BOX, M_TABLE_TITLE_Y, M_COLHEAD_Y,
  M_ROW_RECTS, M_CAPTION_Y, M_CARD_INNER,
  M_CLOUD_TOP, M_CLOUD_BOTTOM, M_CLOUD_RIGHT, M_PUB_CHIP_Y, M_ISP_LBL_Y, chipW,
  CHIP_W_PUB, CHIP_W_PACKET, CHIP_W_STRAY,
} from "../../src/components/animations/networking/nat-table.ts";
import {
  ROW_INSIDE, ROW_OUTSIDE, NAT_ROW, HDR_BEFORE, HDR_AFTER,
  OUT_FLOW, BACK_FLOW, INVERSE_MAP, TABLE_ROWS, DUR as LOOP_DUR,
} from "../../src/components/animations/ambient/networking/nat-loop-samples.ts";
import { NAT_SCENE_LABELS } from "../../src/components/animations/networking/nat-labels.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };
const lawEq = (name, got, want) => { total++; return strictEq(name, got, want); };

/* ---------- A. TABLE TRUTH ---------- */

lawEq("the table has exactly three rows (laptop, phone, console)", FLOW_COUNT, 3);
lawEq("FLOW_KEYS is the table's row order", JSON.stringify(FLOW_KEYS),
  JSON.stringify(["laptop", "phone", "console"]));
lawEq("NAT_FLOWS carries the three RFC 1918 hosts on 192.168.1.x",
  JSON.stringify(NAT_FLOWS.map((f) => f.privIp)),
  JSON.stringify(["192.168.1.10", "192.168.1.20", "192.168.1.30"]));

const rows = FLOW_KEYS.map(rowFor);
for (const r of rows) {
  lawEq(`row ${r.key}: priv == "ip:port" composed from its parts`, r.priv, `${r.privIp}:${r.privPort}`);
  lawEq(`row ${r.key}: pub == the ONE public address on its own port`, r.pub, `${r.pubIp}:${r.pubPort}`);
  lawEq(`row ${r.key}: dst == the outside server, untouched by NAT`, r.dst, `${DST_IP}:${DST_PORT}`);
  law(`row ${r.key}: pubIp IS the shared PUB_IP constant`, r.pubIp === PUB_IP);
}

/* the exported INVERSE map IS the PAT inverse of the table */
lawEq("INVERSE has one entry per public port (3 entries)", Object.keys(INVERSE).length, 3);
for (const r of rows) {
  lawEq(`INVERSE[${r.pubPort}] == ${r.priv} (the PAT inverse, exact)`, INVERSE[r.pubPort], r.priv);
}
/* the Director's inversion law: inverseFor round-trips EVERY row */
for (const r of rows) {
  const back = inverseFor(r.pubPort);
  law(`inverseFor(${r.pubPort}) round-trips row ${r.key}: defined, same key, same priv AND pub (bit-exact)`,
    back !== undefined && back.key === r.key && back.priv === r.priv && back.pub === r.pub);
}
/* the wall: the unsolicited packet's port is behind NO entry */
lawEq("inverseFor(STRAY_PORT) is undefined (no table entry — the step-5 wall)",
  inverseFor(STRAY_PORT), undefined);
law("STRAY_PORT is not any flow's private or public port (the wall is real)",
  NAT_FLOWS.every((f) => f.pubPort !== STRAY_PORT && f.privPort !== STRAY_PORT));

/* uniqueness: public ports unique per public IP (PAT disambiguator) */
const pubPorts = rows.map((r) => r.pubPort);
law("public ports are pairwise DISTINCT (three flows, three translations)",
  new Set(pubPorts).size === pubPorts.length);
law("every row shares the ONE public IP (the house's single address)",
  rows.every((r) => r.pubIp === PUB_IP));
const privIps = rows.map((r) => r.privIp);
const privPorts = rows.map((r) => r.privPort);
law("private IPs are pairwise distinct", new Set(privIps).size === privIps.length);
law("private ports are pairwise distinct", new Set(privPorts).size === privPorts.length);

/* headerLines: the ONE rewritten field per direction */
for (const k of FLOW_KEYS) {
  const out = headerLines(k, "out");
  const r = rowFor(k);
  law(`headerLines(${k}, out): src rewritten priv→pub, dst untouched, field == "src"`,
    out.before.src === r.priv && out.after.src === r.pub
    && out.before.dst === r.dst && out.after.dst === r.dst && out.field === "src");
  const back = headerLines(k, "in");
  law(`headerLines(${k}, in): dst rewritten pub→priv on the way back, src untouched, field == "dst"`,
    back.before.dst === r.pub && back.after.dst === r.priv
    && back.before.src === r.dst && back.after.src === r.dst && back.field === "dst");
}

/* ---------- B. RANGE LAWS ---------- */

const IPV4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
const octets = (ip) => {
  const m = IPV4.exec(ip);
  return m ? m.slice(1).map(Number) : null;
};
const inRfc1918 = (ip) => {
  const o = octets(ip);
  if (!o || o.some((n) => n > 255)) return false;
  const [a, b] = o;
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
};
const inTestNet3 = (ip) => {
  const o = octets(ip);
  return !!o && o[0] === 203 && o[1] === 0 && o[2] === 113;
};

for (const r of rows) {
  law(`row ${r.key}: privIp ${r.privIp} lies inside RFC 1918 (private)`, inRfc1918(r.privIp));
  law(`row ${r.key}: pubIp ${r.pubIp} lies inside RFC 5737 TEST-NET-3 (documentation public)`,
    inTestNet3(r.pubIp));
  law(`row ${r.key}: both tokens are IPv4-shaped with numeric ports`,
    octets(r.privIp) !== null && octets(r.pubIp) !== null
    && /^\d{1,5}$/.test(r.privPort) && /^\d{1,5}$/.test(r.pubPort));
  law(`row ${r.key}: private port ${r.privPort} sits in the ephemeral band (≥ 49152)`,
    Number(r.privPort) >= 49152 && Number(r.privPort) <= 65535);
  law(`row ${r.key}: public port ${r.pubPort} sits in the registered band (1024..49151) — the bands never mix`,
    Number(r.pubPort) >= 1024 && Number(r.pubPort) < 49152);
}
lawEq("PUB_IP is exactly 203.0.113.7 (TEST-NET-3, the module header's claim)", PUB_IP, "203.0.113.7");
lawEq("the one public address has three distinct translations (the PAT law in one line)",
  JSON.stringify(pubPorts), JSON.stringify(["40001", "40002", "40003"]));

/* ---------- C. ONE TABLE (scene + loop read the same module) ---------- */

const readSrc = (rel) => readFileSync(join(HERE, "../../", rel), "utf8");
const sceneSrc = readSrc("src/components/animations/networking/nat-scene.tsx");
const stepsSrc = readSrc("src/components/animations/networking/nat-scene-steps.tsx");
const loopSamplesSrc = readSrc("src/components/animations/ambient/networking/nat-loop-samples.ts");
law("the guided scene imports the nat-table module (./nat-table)",
  /from\s+"\.\//.test(sceneSrc) && /nat-table/.test(sceneSrc));
law("the scene step components import the nat-table module too",
  /nat-table/.test(stepsSrc));
law("the ambient loop's samples import the nat-table module (../../networking/nat-table)",
  /from\s+"\.\.\/\.\.\/networking\/nat-table"/.test(loopSamplesSrc));
law("the loop samples re-declare NO local table (no literal NAT_FLOWS/rowFor definition of their own)",
  !/const\s+NAT_FLOWS/.test(loopSamplesSrc) && !/function\s+rowFor/.test(loopSamplesSrc));

/* the loop's published values ARE the table module's outputs */
const r0 = rowFor("laptop");
const hOut = headerLines("laptop", "out");
const hBack = headerLines("laptop", "in");
lawEq("the loop's ROW_INSIDE is the table's priv, bit-exact", ROW_INSIDE, r0.priv);
lawEq("the loop's ROW_OUTSIDE is the table's pub, bit-exact", ROW_OUTSIDE, r0.pub);
lawEq("the loop's NAT_ROW is the composed table row", JSON.stringify(NAT_ROW),
  JSON.stringify({ inside: r0.priv, outside: r0.pub }));
lawEq("the loop's HDR_BEFORE is the table's outbound before.src", HDR_BEFORE, `src ${hOut.before.src}`);
lawEq("the loop's HDR_AFTER is the table's outbound after.src", HDR_AFTER, `src ${hOut.after.src}`);
lawEq("the loop's OUT_FLOW is the table's outbound pair (src rewritten)",
  JSON.stringify(OUT_FLOW),
  JSON.stringify({ field: "src", from: r0.priv, to: r0.pub }));
lawEq("the loop's BACK_FLOW is the table's inbound pair (dst rewritten)",
  JSON.stringify(BACK_FLOW),
  JSON.stringify({ field: "dst", from: r0.pub, to: r0.priv }));
lawEq("the loop's INVERSE_MAP is derived from inverseFor (no second source of truth)",
  JSON.stringify(INVERSE_MAP), JSON.stringify({ [r0.pub]: r0.priv }));
lawEq("the loop renders exactly the table's rows (one row, the story's row)",
  JSON.stringify(TABLE_ROWS), JSON.stringify([{ inside: r0.priv, outside: r0.pub }]));
lawEq("the loop's DUR is the 24 s standard (20–40 s rhythm)", LOOP_DUR, 24);

/* ---------- D. CLOCK (one deterministic choreography) ---------- */

lawEq("clamp01 pins to [0, 1] on both sides", JSON.stringify([clamp01(-0.5), clamp01(0.5), clamp01(1.5)]),
  JSON.stringify([0, 0.5, 1]));
lawEq("flowAt(0) == 0 (the first flow owns the stage at stepT 0)", flowAt(0), 0);
lawEq("flowAt(1) == the LAST flow (the clock ends on console)", flowAt(1), FLOW_COUNT - 1);
lawEq("flowAt segment boundaries are exact: flowAt(i/3) == i for i = 0..2",
  JSON.stringify([0, 1, 2].map((i) => flowAt(i / 3))), JSON.stringify([0, 1, 2]));
law("flowAt is monotone non-decreasing over the clock grid",
  Array.from({ length: 101 }, (_, i) => flowAt(i / 100))
    .every((v, i, a) => i === 0 || v >= a[i - 1]));
law("flowAt never leaves [0, FLOW_COUNT-1] even far outside [0,1]",
  flowAt(-3) === 0 && flowAt(7) === FLOW_COUNT - 1);
for (let i = 0; i < FLOW_COUNT; i++) {
  const mid = (i + 0.5) / FLOW_COUNT;
  lawEq(`flowPhase(${mid.toFixed(4)}, ${i}) == 0.5 (the segment's midpoint)`, flowPhase(mid, i), 0.5);
  law(`flowPhase(t, ${i}) == 0 outside segment ${i} (clamped, no bleed)`,
    flowPhase(i / FLOW_COUNT - 0.01, i) === 0 && flowPhase((i + 1) / FLOW_COUNT + 0.01, i) === 1);
}
law("flowPhase stays inside [0, 1] over the full grid for every segment",
  Array.from({ length: 101 }, (_, i) => i / 100)
    .every((t) => [0, 1, 2].every((i) => flowPhase(t, i) >= 0 && flowPhase(t, i) <= 1)));

/* ---------- E. LANE GEOMETRY (the S5 law) ---------- */

const intersect = (a, b) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

law("step 3: the BEFORE and AFTER header cards never intersect (the gateway box sits between them)",
  !intersect(S3_BEFORE_BOX, S3_AFTER_BOX));
law("step 3: the packet lane never intersects the BEFORE or AFTER card (only the gateway)",
  !intersect(S3_PACKET_LANE, S3_BEFORE_BOX) && !intersect(S3_PACKET_LANE, S3_AFTER_BOX));
law("step 3: the packet lane DOES cross the gateway box (the one intended overlap — the flip happens on the machine)",
  intersect(S3_PACKET_LANE, S3_GATEWAY_BOX));
lawEq("packetX(0) == 364 and packetX(1) == 596 (the swept body's edges)",
  JSON.stringify([packetX(0), packetX(1)]), JSON.stringify([364, 596]));
lawEq("packetX(0.5) == 480 == the gateway box centre (402 + 156/2) — the token flips exactly on the machine",
  packetX(0.5), S3_GATEWAY_BOX.x + S3_GATEWAY_BOX.w / 2);
law("step 3: the table rows sit inside the table box",
  S3_ROW_RECTS.every((b) => b.x >= S3_TABLE_BOX.x && b.x + b.w <= S3_TABLE_BOX.x + S3_TABLE_BOX.w
    && b.y >= S3_TABLE_BOX.y && b.y + b.h <= S3_TABLE_BOX.y + S3_TABLE_BOX.h));
law("step 3: the rows never enter the title lane (title bottom 298 < row 0 top)",
  S3_ROW_RECTS.every((b) => b.y >= S3_TITLE_LANE.y + S3_TITLE_LANE.h));
law("step 3: three rows of the documented height, evenly stacked (44 px pitch)",
  S3_ROW_RECTS.length === 3 && S3_ROW_H === 44
  && S3_ROW_RECTS[1].y === S3_ROW_RECTS[0].y + S3_ROW_H
  && S3_ROW_RECTS[2].y === S3_ROW_RECTS[1].y + S3_ROW_H);
law("step 3: the caption baseline (494) clears the DWG title block (top = 502)",
  S3_CAPTION_Y < 502);
law("step 4: the lookup card stays inside the frame's inner brackets (bottom ≤ 520)",
  S4_LOOKUP_BOX.y + S4_LOOKUP_BOX.h <= 520);
law("step 4: the three lookup rows sit inside the card",
  S4_LOOKUP_ROWS.every((b) => b.x >= S4_LOOKUP_BOX.x && b.x + b.w <= S4_LOOKUP_BOX.x + S4_LOOKUP_BOX.w
    && b.y >= S4_LOOKUP_BOX.y && b.y + b.h <= S4_LOOKUP_BOX.y + S4_LOOKUP_BOX.h));

/* ============================================================
   F. MOBILE 390 LAWS (D16 Wave 3, ORDERS 08:48): the phone page
   is authored AT 390 (viewBox 390×680, rendered ≈ 358 px in the
   page card → scale 358/390; at a 360 phone the card inner is
   ≈ 328 px → scale 328/390). Law 2 fix: the desktop stage scaled
   the table to 4-5 px; the mobile composition authors every font
   ≥ 14.5 u — 13.31 px rendered at 390 and 12.19 px at 360, BOTH
   ≥ 12 px (the P1 learner-path bar, ORDERS 17:11; the old 12 u
   floor measured 10.5 px on the bounced label and failed the walk)
   — and puts the table rows inside their own full-width card.
   The lane flip law mirrors the desktop packetX one, vertical:
   the chip's token flips priv→pub EXACTLY on the gateway box centre.
   ============================================================ */

const M_SOURCE_FILES = [
  "src/components/animations/networking/nat-scene-mobile.tsx",
  "src/components/animations/networking/nat-scene-mobile-steps.tsx",
];
const fontLiterals = [];
for (const rel of M_SOURCE_FILES) {
  const src = readFileSync(join(HERE, "../..", rel), "utf8");
  for (const m of src.matchAll(/(?:size|fontSize)=\{([0-9.]+)\}/g)) {
    fontLiterals.push({ file: rel.split("/").pop(), u: Number(m[1]) });
  }
}
law(`every authored font in the mobile modules is ≥ ${M_FONT_FLOOR} u (${fontLiterals.length} literals, min ${Math.min(...fontLiterals.map((f) => f.u))} u)`,
  fontLiterals.length > 0 && fontLiterals.every((f) => f.u >= M_FONT_FLOOR));
law(`the floor renders ≥ 12.3 px at 390: ${M_FONT_FLOOR} u × M_SCALE (358/390) = ${(M_FONT_FLOOR * M_SCALE).toFixed(2)} px`,
  M_FONT_FLOOR * M_SCALE >= 12.3);
law(`the floor renders ≥ 12 px at 360: ${M_FONT_FLOOR} u × M_SCALE_360 (328/390) = ${(M_FONT_FLOOR * M_SCALE_360).toFixed(2)} px`,
  M_FONT_FLOOR * M_SCALE_360 >= 12);
/* the shared Device label (rendered inside the scaled stack) stays ≥ floor */
const devSrc = readFileSync(join(HERE, "../../src/components/animations/devices.tsx"), "utf8");
law("the shared Device/MixedLbl label is authored 14 u → 12.85 px at 390 (≥ 12; shared kit — its 11.8 px at 360 is the lead's batched cosmetic)",
  /MixedLbl x=\{0\} y=\{labelBelow \? 44 : -38\} size=\{14\}/.test(devSrc));

/* the table rows sit inside their full-width card */
law("every mobile table row rect sits inside the card (M_TABLE_BOX)",
  M_ROW_RECTS.every((b) => b.x >= M_TABLE_BOX.x && b.x + b.w <= M_TABLE_BOX.x + M_TABLE_BOX.w
    && b.y >= M_TABLE_BOX.y && b.y + b.h <= M_TABLE_BOX.y + M_TABLE_BOX.h));
law("the card stack never collides: title ≤ col heads ≤ row 0 … row 2 ≤ caption (2 wrapped lines)",
  M_TABLE_TITLE_Y + 9 <= M_COLHEAD_Y - 7 && M_COLHEAD_Y + 7 <= M_ROW_RECTS[0].y
  && M_ROW_RECTS[2].y + M_ROW_RECTS[2].h <= M_CAPTION_Y - 12);

/* the vertical packet lane: the flip happens ON the machine */
law("M_PACKET_Y(0) == the house bottom, M_PACKET_Y(0.5) == the gateway centre EXACTLY, M_PACKET_Y(1) == the cloud top",
  M_PACKET_Y(0) === M_PACKET_Y0 && M_PACKET_Y(0.5) === M_GATE.y && M_PACKET_Y(1) === M_PACKET_Y1);
law("the packet lane is monotone and crosses ONLY through the gateway box",
  [0, 0.1, 0.25, 0.4, 0.5, 0.6, 0.75, 0.9, 1].every((f, i, a) => i === 0 || M_PACKET_Y(f) >= M_PACKET_Y(a[i - 1]))
  && M_PACKET_X >= M_GATE_BOX.x && M_PACKET_X <= M_GATE_BOX.x + M_GATE_BOX.w
  && M_GATE.y >= M_GATE_BOX.y && M_GATE.y <= M_GATE_BOX.y + M_GATE_BOX.h);

/* the readable row layout at the 14.5 u floor (the documented width
   model: 0.58 u/char Latin, ×1.05 bold):
   - s2 rows: the device name starts at x28, the priv token END-anchors
     at x360 — name must clear priv by ≥ 8 u;
   - s3 rows: priv starts x26, the arrow sits at x197, pub END-anchors
     at x360 — each token clears the arrow by ≥ 8 u. */
const mW = (s, size, bold) => s.length * 0.58 * size * (bold ? 1.05 : 1);
{
  const row = rowFor(FLOW_KEYS[0]);
  const privEnd = 26 + mW(row.priv, 14.5, true);
  const pubStart = 360 - mW(row.pub, 14.5, true);
  law(`the s3 row tokens never collide: priv ends ${privEnd.toFixed(1)} ≤ 189, pub starts ${pubStart.toFixed(1)} ≥ 205 (arrow at 197)`,
    privEnd <= 189 && pubStart >= 205);
  const name = NAT_SCENE_LABELS.ar.laptop;
  const nameEnd = 28 + mW(name, 14.5, true);
  const s2PrivStart = 360 - mW(row.priv, 14.5, true);
  law(`the s2 row never collides: name ends ${nameEnd.toFixed(1)} ≤ ${s2PrivStart.toFixed(1)} − 8 (priv END-anchored at 360)`,
    nameEnd <= s2PrivStart - 8);
  const rowLine = 44 + mW(`${row.pubPort} → ${row.priv}`, 14.5, true);
  law(`the s4/s5 row line fits its rect: ends ${rowLine.toFixed(1)} ≤ 362`,
    rowLine <= 362);
}

/* --- F9. the card headings fit the card (the 10:13 review's s2 fix):
   gatewaySpeaks measured x≈26..363 on ONE line — past both edges.
   It now renders through the 46-char wrap; the other headings must
   fit on one line. The measured width model: Arabic 0.52 u/char,
   space 0.30, other 0.58, at 12.5 u. --- */
const { mWrapLines } = await import("../../src/components/animations/networking/nat-scene-mobile.tsx");
const mCharW = (ch) => {
  const c = ch.codePointAt(0);
  return c >= 0x0600 && c <= 0x06ff ? 0.52 : ch === " " ? 0.3 : 0.58;
};
const headW = (s) => [...s].reduce((a, ch) => a + mCharW(ch), 0) * 14.5;

/* the s5 bounce label lives in the free zone right of the ISP cloud,
   CENTRE-anchored (dir-agnostic): AR «ارتدّت عند البوابة» models ~135 u
   wide and rtl would flip a "start" anchor, so middle at x 306 is the
   ONE placement that clears the cloud's right flank (≥ +3 u) AND the
   stage edge (≤ 374) in BOTH languages — at x 250 the label's left
   half rode the cloud glyph (ORDERS 12:07). */
{
  const m5 = readFileSync(join(HERE, "../../src/components/animations/networking/nat-scene-mobile-steps.tsx"), "utf8");
  const m = /<Lbl x=\{306\} y=\{415\} size=\{14\.5\} weight=\{700\} anchor="middle" fill="var\(--danger\)">\{L\.bounced\}<\/Lbl>/.test(m5);
  law("the s5 bounce label sits centred at x 306 / y 415 (clear of cloud, box, wire, chip, card)", m);
  const arW = [...NAT_SCENE_LABELS.ar.bounced].reduce((a, ch) => a + mCharW(ch), 0) * 14.5;
  const enW = [...NAT_SCENE_LABELS.en.bounced].reduce((a, ch) => a + mCharW(ch), 0) * 14.5;
  law(`the AR bounce label clears the cloud AND the edge (${(306 - arW / 2).toFixed(1)} ≥ ${M_CLOUD_RIGHT + 3}, right ${(306 + arW / 2).toFixed(1)} ≤ 374)`,
    306 - arW / 2 >= M_CLOUD_RIGHT + 3 && 306 + arW / 2 <= 374);
  law(`the EN bounce label fits the stage edge (${(306 - enW / 2).toFixed(1)}..${(306 + enW / 2).toFixed(1)} ⊆ 374)`,
    306 - enW / 2 >= 0 && 306 + enW / 2 <= 374);
}

/* --- F10. ORDERS 12:07 (the nat s1/s2 reject items): the public-address
   chip zone must clear the lane furniture, and the ISP label must clear
   the cloud glyph. The cloud glyph envelope at scale 1.1 comes from the
   devices.tsx path (apex −32.7 path-u → −36 rendered, bottom +10 → +11,
   right +27.6 → +31); the constants export it so scene and law share
   ONE model. --- */
{
  lawEq("M_CLOUD_TOP == the cloud apex at scale 1.1 (M_ISP.y − 36)", M_CLOUD_TOP, M_ISP.y - 36);
  lawEq("M_CLOUD_BOTTOM == the cloud's flat base (M_ISP.y + 11)", M_CLOUD_BOTTOM, M_ISP.y + 11);
  lawEq("M_CLOUD_RIGHT == the cloud's right bulge (M_ISP.x + 31)", M_CLOUD_RIGHT, M_ISP.x + 31);

  /* the static public-address chip (s1/s2 tag, the s5 stray knock —
     the SAME slot the s3/s4 packet rests on): pill h 26 centred at
     M_PUB_CHIP_Y on the lane. Its pill box must hold 3 u clear of the
     gateway box above it (box bottom 330) and of the cloud below it
     (the rejected layout had the cloud apex poking the pill's bottom
     edge and the wire stubs reading through the IP text). */
  const pillTop = M_PUB_CHIP_Y - 13;
  const pillBot = M_PUB_CHIP_Y + 13;
  law(`the static pub-IP pill clears the gateway box (top ${pillTop} ≥ box bottom ${M_GATE_BOX.y + M_GATE_BOX.h} + 3)`,
    pillTop >= M_GATE_BOX.y + M_GATE_BOX.h + 3);
  law(`the static pub-IP pill clears the cloud apex (bottom ${pillBot} ≤ cloud top ${M_CLOUD_TOP} − 3)`,
    pillBot <= M_CLOUD_TOP - 3);
  law(`the flying packet's rest chip clears the cloud too (M_PACKET_Y1 + 13 = ${M_PACKET_Y1 + 13} ≤ ${M_CLOUD_TOP - 3})`,
    M_PACKET_Y1 + 13 <= M_CLOUD_TOP - 3);
  law("the packet's rest IS the static tag slot (one public-address place on the lane)",
    M_PACKET_Y1 === M_PUB_CHIP_Y);

  /* the ISP label lives BELOW the cloud (the beside-the-cloud spot put
     its left ink on the glyph's right bulge): ink box (baseline −11..
     +4 at 14.5 u) holds 3 u off the cloud's base and 3 u off the card. */
  law(`the ISP label clears the cloud base (ink top ${M_ISP_LBL_Y - 11} ≥ ${M_CLOUD_BOTTOM + 3})`,
    M_ISP_LBL_Y - 11 >= M_CLOUD_BOTTOM + 3);
  law(`the ISP label clears the table card (ink bottom ${M_ISP_LBL_Y + 4} ≤ card top ${M_TABLE_BOX.y} − 3)`,
    M_ISP_LBL_Y + 4 <= M_TABLE_BOX.y - 3);

  /* source greps: the geometry moved with the constants — no stale
     hardcodes may keep the rejected layout alive */
  const mob = readFileSync(join(HERE, "../../src/components/animations/networking/nat-scene-mobile.tsx"), "utf8");
  const stp = readFileSync(join(HERE, "../../src/components/animations/networking/nat-scene-mobile-steps.tsx"), "utf8");
  law("the trunk wire ends AT the cloud apex (M_CLOUD_TOP) — no stale −26 lane end",
    mob.includes("${M_CLOUD_TOP}`") && !mob.includes("M_ISP.y - 26"));
  law("the ISP label is anchored to the constants (x M_ISP.x, y M_ISP_LBL_Y) — the beside-the-cloud offset is gone",
    mob.includes("x={M_ISP.x} y={M_ISP_LBL_Y}") && !mob.includes("M_ISP.x + 62"));
  law("the reply chip rides the exported lane end (M_PACKET_Y1) — no stale M_ISP.y − 26 in the steps",
    stp.includes("M_PACKET_Y1 - trunkF") && !stp.includes("M_ISP.y - 26"));
  law("the three static chips use the ONE exported slot (M_PUB_CHIP_Y) — no stale y={352}",
    (stp.match(/y=\{M_PUB_CHIP_Y\}/g) || []).length === 3 && !stp.includes("y={352}"));
}

/* --- F11. ORDERS 16:44 redo (the nat L10): a lane chip's pill must be
   sized from the MEASURED text — the 46 u SSR minimum must never be a
   chip's final width. The defect mechanism: nat mounts inside the
   phoneHidden CSS swap (display:none at 390), the measure hook's
   getComputedTextLength() reports 0 in a display:none subtree, and the
   old hook pinned width at max(46, 0+22) = 46 FOREVER (its deps never
   change afterwards), so «203.0.113.7» (~93 u at 14.5 u) overflowed its
   pill on BOTH sides once the shot instrument revealed the scene; s5's
   «:51400» only escapes it by being shorter than 46 u. The fix lives in
   the shared hook (re-measure until the subtree is renderable, bounded);
   these laws pin the mechanism so it cannot silently regress, and pin
   the modeled pub-IP pill box inside the stage. --- */
{
  const prim = readFileSync(join(HERE, "../../src/components/animations/text-prims.tsx"), "utf8");
  const hook = readFileSync(join(HERE, "../../src/components/animations/scene-text.tsx"), "utf8");
  const stp = readFileSync(join(HERE, "../../src/components/animations/networking/nat-scene-mobile-steps.tsx"), "utf8");
  law("the Chip width IS measured + 22 (the Q3.6 contract — no char-count guess)",
    prim.includes("Math.max(46, measured + 22)"));
  law("the measure hook only accepts widths > 0 — a 0 from a display:none subtree never pins the pill",
    /w > 0/.test(hook));
  law("the measure hook re-measures until the subtree is renderable (bounded rAF retry) — mounted-hidden pills cannot stick at the 46 u minimum",
    /requestAnimationFrame\(measure\)/.test(hook) && /tries <= 600/.test(hook));
  law("every nat mobile Chip authors w from the chipW model — SSR paints the pill already containing its text (the static gate's contract)",
    stp.split("<Chip").slice(1).every((chunk) => chunk.slice(0, chunk.indexOf("/>")).includes("CHIP_W"))
    && (stp.match(/<Chip/g) || []).length === 6);
  lawEq("chipW(PUB_IP) == the modeled pill width (11 chars × 0.58 × 14.5 + 22)", +chipW(PUB_IP).toFixed(2), +(PUB_IP.length * 0.58 * M_FONT_FLOOR + 22).toFixed(2));
  lawEq("CHIP_W_PUB == chipW(PUB_IP) — the authored literal cannot drift from the model", CHIP_W_PUB, +chipW(PUB_IP).toFixed(2));
  lawEq("CHIP_W_PACKET == max(chipW(priv), chipW(pub)) (the riding chips' width)", CHIP_W_PACKET, +Math.max(chipW(rowFor(FLOW_KEYS[0]).priv), chipW(rowFor(FLOW_KEYS[0]).pub)).toFixed(2));
  lawEq("CHIP_W_STRAY == chipW(':51400')", CHIP_W_STRAY, +chipW(`:${STRAY_PORT}`).toFixed(2));
  /* the widest static lane chip's MODELED pill box (the F-group model:
     0.58 u/char Latin, + 22 u padding) stays inside the stage; the
     vertical clearances are pinned by F10 (the pill only grows
     horizontally, centred on the lane at M_PACKET_X) */
  const pillW = chipW(PUB_IP);
  law(`the pub-IP pill (chipW w ${pillW.toFixed(1)} u for «${PUB_IP}» at 14.5 u) stays inside the stage (x ${(M_PACKET_X - pillW / 2).toFixed(1)}..${(M_PACKET_X + pillW / 2).toFixed(1)} ⊆ 0..390)`,
    M_PACKET_X - pillW / 2 >= 0 && M_PACKET_X + pillW / 2 <= 390);
}

for (const lang of ["ar", "en"]) {
  const L = NAT_SCENE_LABELS[lang];
  for (const k of ["publicCard", "natTable", "tableRowsTitle"]) {
    law(`${lang} card heading ${k} fits the card on ONE line (${headW(L[k]).toFixed(0)} ≤ ${M_CARD_INNER})`,
      headW(L[k]) <= M_CARD_INNER);
  }
  /* EVERY string that renders inside the card (title/note/row/caption
     sites) must fit at 14.5 u: one line if it measures ≤ M_CARD_INNER,
     otherwise its 38-char wrap lines each ≤ M_CARD_INNER — nothing may
     rely on the old 12.5 u widths. */
  for (const k of ["publicCard", "natTable", "tableRowsTitle", "gatewaySpeaks", "sameInstant", "repliesDone", "noEntry"]) {
    const s = L[k];
    const lines = headW(s) <= M_CARD_INNER ? [s] : mWrapLines(s);
    law(`${lang} card string ${k} fits at 14.5 u (${lines.map((w) => headW(w).toFixed(0)).join(" / ")} ≤ ${M_CARD_INNER})`,
      lines.length >= 1 && lines.every((w) => headW(w) <= M_CARD_INNER));
  }
  const wrapped = mWrapLines(L.gatewaySpeaks).slice(0, 2);
  law(`${lang} card heading gatewaySpeaks WRAPS to exactly 2 rendered lines inside the card (${wrapped.map((w) => headW(w).toFixed(0)).join(" / ")} ≤ ${M_CARD_INNER})`,
    mWrapLines(L.gatewaySpeaks).length === 2 && wrapped.every((w) => headW(w) <= M_CARD_INNER));
}



/* ---------- the verdict ---------- */
const fails = failures();
console.log(fails === 0 ? `${total} assertions green` : `${total} assertions, ${fails} FAILED`);

/* ---------- Law 12 (R7, ORDERS 04:45 + Director): the pill∩line family ----------
 * The dns s4 reject generalized: a line must never strike through a pill.
 * nat's pills LEGITIMATELY ride lines (the packet ON the lane) — for a
 * ride-pair the contract is paint order (the line renders BEFORE the
 * pill, so the pill occludes it); every OTHER line must stay out of the
 * pill box entirely. Static, from the authored source + nat-table
 * constants (the s3/s4 flight chips are animated — the runtime occlusion
 * is the visual-truth detector's job, this law pins the authored statics).
 *
 * SELFTEST (the detector must be able to fail): the sampler MUST fire on
 * the synthetic dns strike (M 660 470 L 300 470 through the pill box) and
 * MUST stay silent on the broken (gapped) form. */
{
  const STEPS = readFileSync(
    new URL("../../src/components/animations/networking/nat-scene-mobile-steps.tsx", import.meta.url),
    "utf8",
  );
  /* the constants are parsed from the module's text (no runtime import —
     the static-law style; the module itself stays import-pure) */
  const TBSRC = readFileSync(
    new URL("../../src/components/animations/networking/nat-table.ts", import.meta.url),
    "utf8",
  );
  const num = (name) => Number(TBSRC.match(new RegExp(`export const ${name} = ([\\d.]+)`))[1]);
  const TB = {
    M_PACKET_X: num("M_PACKET_X"),
    M_PUB_CHIP_Y: num("M_PUB_CHIP_Y"),
    M_PACKET_Y1: num("M_PUB_CHIP_Y"), /* M_PACKET_Y1 == M_PUB_CHIP_Y in the module (an alias, not a literal) */
    M_LAN_Y: num("M_LAN_Y"),
    CHIP_W_PUB: num("CHIP_W_PUB"),
    CHIP_W_PACKET: num("CHIP_W_PACKET"),
    CHIP_W_STRAY: num("CHIP_W_STRAY"),
    M_GATE: (() => {
      const m = TBSRC.match(/export const M_GATE = \{ x: ([\d.]+), y: ([\d.]+) \}/);
      return { x: Number(m[1]), y: Number(m[2]) };
    })(),
    M_GATE_BOX: (() => {
      const m = TBSRC.match(/export const M_GATE_BOX[^=]*= \{ x: ([\d.]+), y: ([\d.]+), w: ([\d.]+), h: ([\d.]+) \}/);
      return { x: Number(m[1]), y: Number(m[2]), w: Number(m[3]), h: Number(m[4]) };
    })(),
    M_LAN_XS: (() => {
      const m = TBSRC.match(/export const M_LAN_XS = \[([^\]]+)\]/);
      return m[1].split(",").map((s) => Number(s.trim()));
    })(),
  };
  const pillBox = (x, y, w, h) => ({ x0: x - w / 2, x1: x + w / 2, y0: y - h / 2, y1: y + h / 2 });
  const insideBox = (px, py, b, inflate) =>
    px >= b.x0 - inflate && px <= b.x1 + inflate && py >= b.y0 - inflate && py <= b.y1 + inflate;
  /* token-based sampler: M positions, L segments (8 steps), C cubics
     (24 de Casteljau steps) — the selftest's plain-line strike needs L */
  const samplePath = (d) => {
    const tokens = d.match(/[MLC]|-?\d+(?:\.\d+)?/g) || [];
    const pts = [];
    let cx = 0, cy = 0, i = 0;
    while (i < tokens.length) {
      const cmd = tokens[i];
      if (cmd === "M") { cx = Number(tokens[i + 1]); cy = Number(tokens[i + 2]); pts.push([cx, cy]); i += 3; }
      else if (cmd === "L") {
        const x3 = Number(tokens[i + 1]), y3 = Number(tokens[i + 2]);
        for (let k = 1; k <= 8; k++) pts.push([cx + ((x3 - cx) * k) / 8, cy + ((y3 - cy) * k) / 8]);
        cx = x3; cy = y3; i += 3;
      } else if (cmd === "C") {
        const [x1, y1, x2, y2, x3, y3] = tokens.slice(i + 1, i + 7).map(Number);
        for (let k = 1; k <= 24; k++) {
          const t = k / 24, u = 1 - t;
          pts.push([
            u * u * u * cx + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
            u * u * u * cy + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
          ]);
        }
        cx = x3; cy = y3; i += 7;
      } else i += 1;
    }
    return pts;
  };
  /* -- selftest: the detector fires on the dns strike, not on the fix -- */
  {
    const strike = samplePath("M 660 470 L 300 470");
    const gapped = [...samplePath("M 692 470 L 666 470"), ...samplePath("M 274 470 L 248 470")];
    const box = pillBox(470, 470, 360, 56);
    const hit = (pts) => pts.filter(([x, y]) => insideBox(x, y, box, 0)).length;
    law("selftest: the sampler fires on a synthetic strike (dns s4 reject geometry)", hit(strike) > 0);
    law("selftest: the sampler stays silent on the gapped fix", hit(gapped) === 0);
  }
  /* -- the authored static lines (templates evaluated against nat-table) -- */
  const tmpl = [...STEPS.matchAll(/d=\{`([^`]+)`\}/g)].map((m) => m[1]);
  law("the authored template paths are present (s4 branch, s5 knock ×2)", tmpl.length === 3, );
  const scope = {
    M_PACKET_X: TB.M_PACKET_X, M_GATE: TB.M_GATE, M_GATE_BOX: TB.M_GATE_BOX,
    M_LAN_XS: TB.M_LAN_XS, M_LAN_Y: TB.M_LAN_Y,
  };
  const evalD = (tpl, devX) =>
    tpl.replace(/\$\{([^}]+)\}/g, (_, expr) => {
      const v = Function("scope", "devX", `"use strict"; const { M_PACKET_X, M_GATE, M_GATE_BOX, M_LAN_XS, M_LAN_Y } = scope; return (${expr});`)(scope, devX);
      return String(v);
    });
  /* -- the pills (authored literals + nat-table constants) -- */
  const pubChip = pillBox(TB.M_PACKET_X, TB.M_PUB_CHIP_Y, TB.CHIP_W_PUB, 26);
  const handoff = pillBox(TB.M_GATE.x, 252, TB.CHIP_W_PACKET, 24);
  const stray = pillBox(TB.M_PACKET_X, TB.M_PUB_CHIP_Y, TB.CHIP_W_STRAY, 26);
  const replyRange = pillBox(TB.M_PACKET_X, (TB.M_GATE.y + TB.M_PACKET_Y1) / 2, TB.CHIP_W_PACKET, TB.M_PACKET_Y1 - TB.M_GATE.y + 26);
  /* -- s4: the branch path rides UNDER the hand-off pill (paint order) -- */
  {
    const branchTpl = tmpl.find((s) => s.includes("M_GATE_BOX.y"));
    law("s4: the gateway branch path is authored", !!branchTpl);
    if (branchTpl) {
      const allPts = [...TB.M_LAN_XS].flatMap((devX) => samplePath(evalD(branchTpl, devX)));
      const riding = allPts.filter(([x, y]) => insideBox(x, y, handoff, 1)).length;
      law(`s4: the branch path rides the hand-off pill (${riding} sample(s) in its box)`, riding > 0);
      const lineAt = STEPS.indexOf("M_GATE_BOX.y");
      const chipAt = STEPS.indexOf('x={M_GATE.x} y={252}');
      law(
        `s4: the line paints BEHIND the pill (path ${lineAt} < chip ${chipAt})`,
        lineAt > -1 && chipAt > -1 && lineAt < chipAt,
      );
      /* the reply chip's flight range must stay clear of the branch */
      const replyHits = allPts.filter(([x, y]) => insideBox(x, y, replyRange, 0)).length;
      law(`s4: the reply chip's flight range clears the branch path (${replyHits} sample(s) inside)`, replyHits === 0);
    }
  }
  /* -- s5: the knock strokes must not enter the stray pill box -- */
  {
    const S5 = STEPS.slice(STEPS.indexOf("MStepWalls"));
    const s5Tmpl = [...S5.matchAll(/d=\{`([^`]+)`\}/g)].map((m) => m[1]);
    law("s5: both knock strokes are authored", s5Tmpl.length === 2);
    s5Tmpl.forEach((tpl, i) => {
      const pts = samplePath(evalD(tpl, [...TB.M_LAN_XS][0]));
      const hits = pts.filter(([x, y]) => insideBox(x, y, stray, 1)).length;
      law(
        `s5: knock stroke ${i + 1} stays clear of the stray pill box (+1 u — ${hits} sample(s) inside)`,
        hits === 0,
      );
    });
  }
  /* -- s1/s2: the resting pub pill — no static line is authored in its
     steps at all (steps are separate compositions; the s5 knock strokes
     live in s5 and are judged there) -- */
  {
    const S12 = STEPS.slice(STEPS.indexOf("MStepOne"), STEPS.indexOf("MStepTranslate"));
    const s12Lines = [...S12.matchAll(/d=\{`([^`]+)`\}/g)].length;
    law(`s1/s2: no static line is authored against the resting pub pill (${s12Lines} line(s) in s1/s2)`, s12Lines === 0);
  }
}


process.exit(fails === 0 ? 0 : 1);
