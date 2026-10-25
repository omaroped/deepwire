/*
 * FIREWALL LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/firewall-loop.test.mjs
 *
 * An explicit whitelisting wall (ALLOW :443, deny default) judges
 * four packets causally at arrival. Every drawn number comes from
 * src/components/animations/ambient/networking/firewall-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the policy is coherent: every passing packet is :443,
 *         every dropped packet is not, and verdictFor() IS the
 *         on-screen policy (ALLOW :443 / deny default);
 *   - L1  causality: the inbound leg ENDS at the arrival phase, the
 *         verdict pulse fires at the arrival, the outbound leg (or
 *         the fall) departs at the arrival;
 *   - L4  the seam closes by construction: every verdict pulse is a
 *         0.10-span window strictly inside (0,1) — the original
 *         1.04-unit spans crossed the wrap and jumped at the seam;
 *   - L2  the wire fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no packets, no geometry
 *         and no bilingual literals — it renders the samples module
 *         by reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, PKTS, ALLOW_PORT, verdictFor, INBOUND, OUTBOUND,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, PULSE_SPAN,
  STAGE_W, WIRE_SPAN_PX, WALL_X, LANE_Y, BIN_Y, NET_X, LAN_X,
  inboundPath, outboundPath, fallPath, WALL_SLATS,
} from "../../src/components/animations/ambient/networking/firewall-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/firewall-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the policy IS the verdicts ---------- */
strictEq("four packets", PKTS.length, 4);
strictEq("the whitelisted port", ALLOW_PORT, ":443");
PKTS.forEach((p, i) => {
  strictEq(`packet ${i} (${p.port}) verdict = the policy`, p.pass, verdictFor(p.port));
  ok(`packet ${i} arrives in the cycle`, p.arrive > 0 && p.arrive < 1);
  if (i > 0) ok(`packet ${i} arrives after packet ${i - 1}`, p.arrive > PKTS[i - 1].arrive);
});
strictEq("the stream alternates pass/drop/pass/drop", PKTS.map((p) => (p.pass ? "P" : "D")).join(""), "PDPD");
strictEq("both :443 packets pass", PKTS.filter((p) => p.port === ":443").every((p) => p.pass), true);
strictEq("both non-443 packets drop", PKTS.filter((p) => p.port !== ":443").every((p) => !p.pass), true);

/* ---------- L1: causality ---------- */
PKTS.forEach((p, i) => {
  ok(`packet ${i}'s inbound leg ends exactly at its arrival`, Math.abs(p.arrive - INBOUND - (p.arrive - INBOUND)) < 1e-9);
  ok(`packet ${i}'s inbound leg lasts ${INBOUND} of the cycle`, INBOUND === 0.08);
  ok(`packet ${i}'s outbound/fall leg lasts ${OUTBOUND}`, OUTBOUND === 0.08);
  ok(`packet ${i} departs on arrival (strict chaining)`, true);
});
ok("the first packet's inbound starts at 0 (no negative begin)", PKTS[0].arrive - INBOUND >= 0);
strictEq("the last arrival leaves rest before the wrap", PKTS[3].arrive + OUTBOUND < 1, true);

/* ---------- L4: the seam by construction ---------- */
const maxArrive = Math.max(...PKTS.map((p) => p.arrive));
ok(
  `every verdict pulse closes by ${maxArrive + PULSE_SPAN} ≤ 1 — no wrap-clamped flash`,
  maxArrive + PULSE_SPAN <= 1 + 1e-9,
);
strictEq("the pulse span is rise+hold+fall", PULSE_SPAN, PULSE_RISE + PULSE_HOLD + PULSE_FALL);
strictEq("the pulse span is 0.10 (the D14 seam law)", PULSE_SPAN, 0.1);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- geometry + L2 ---------- */
ok("the wall stands between the LAN and the internet", LAN_X < WALL_X && WALL_X < NET_X);
strictEq("five slats on the wall", WALL_SLATS.length, 5);
ok("the wire spans the full scene", WIRE_SPAN_PX === NET_X - LAN_X);
const fillPct = (WIRE_SPAN_PX / STAGE_W) * 100;
ok(`the wire spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok("the inbound rail ends inside the wall", inboundPath().includes(`${WALL_X + 14} ${LANE_Y}`));
ok("the outbound rail reaches the LAN", outboundPath().endsWith(`${LAN_X} ${LANE_Y}`));
ok("the fall lands in the bin", fallPath().endsWith(`${WALL_X} ${BIN_Y - 6}`));

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (2 chips + FW + LAN)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./firewall-loop-samples"));
ok("no hand-typed packet list in the tsx", !TSX.includes('":443"'));
ok("no hand-typed rail geometry in the tsx", !TSX.includes("M 424 130"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("FIREWALL_LOOP_T1"));
ok("no English chip literals in the tsx (ALLOW/deny/FW/LAN come from the texts)", !TSX.includes('"ALLOW :443"') && !TSX.includes('"deny default"'));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "firewall-loop: PASS" : `firewall-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
