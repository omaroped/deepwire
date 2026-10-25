/*
 * DHCP LOOP — the §6 loop laws as a test (D14-net, ORDERS 09:26
 * lane w3).
 *
 *   Run: bun tests/ci/dhcp-loop.test.mjs
 *
 * The DORA cycle: four messages with their REAL directions chained
 * strictly causally, then the lease bar fills and the stamp pulses
 * at the ACK's arrival. Every drawn number comes from
 * src/components/animations/ambient/networking/dhcp-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the DORA semantics: D and R go client → server,
 *         O and A come server → client (the real protocol);
 *   - L1  the causal chain: each message departs exactly when the
 *         previous one arrives, the stamp fires at the ACK's
 *         arrival, the lease fills after the ACK;
 *   - L4  the seam closes by construction: the stamp is a 0.10-span
 *         pulse strictly inside (0,1) (the original 1.03-unit span
 *         crossed the wrap), and the lease bar's opacity rests at 0
 *         on both ends so its width reset is never visible;
 *   - L2  the conversation fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no messages, no windows
 *         and no bilingual literals — it renders the samples module
 *         by reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, CLIENT_X, SERVER_X, MSGS, isClientToServer, arrivalOf,
  LEASE_BAR, LEASE_WINDOW, LEASE_OP, LEASE_WIDTH,
  STAMP_AT, PULSE_SPAN, PULSE_RISE, PULSE_HOLD, PULSE_FALL, STAMP_POS,
  STAGE_W,
} from "../../src/components/animations/ambient/networking/dhcp-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/dhcp-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the real DORA semantics ---------- */
strictEq("four messages", MSGS.length, 4);
strictEq("the names are D, O, R, A", MSGS.map((m) => m.name).join(""), "DORA");
ok("D goes client → server (discover)", isClientToServer(MSGS[0]));
ok("O comes server → client (offer)", !isClientToServer(MSGS[1]));
ok("R goes client → server (request)", isClientToServer(MSGS[2]));
ok("A comes server → client (acknowledge)", !isClientToServer(MSGS[3]));
strictEq("every leg takes the same 0.12 of the cycle", MSGS.every((m) => m.travel === 0.12), true);
ok("the four rails are distinct", new Set(MSGS.map((m) => m.y)).size === 4);

/* ---------- L1: the causal chain ---------- */
MSGS.forEach((m, i) => {
  if (i > 0) {
    const prev = MSGS[i - 1];
    ok(`${m.name} departs exactly when ${prev.name} arrives`, Math.abs(m.start - arrivalOf(prev)) < 1e-9);
  }
});
strictEq("the ACK arrives at 0.5", arrivalOf(MSGS[3]), 0.5);
strictEq("the stamp fires at the ACK's arrival (causal)", STAMP_AT, arrivalOf(MSGS[3]));
ok("the lease fills after the ACK", LEASE_WINDOW.start > arrivalOf(MSGS[3]));
ok("the lease fills completely before the wrap", LEASE_WINDOW.end < 1);

/* ---------- L4: the seam by construction ---------- */
ok(
  `the stamp window closes by ${STAMP_AT + PULSE_SPAN} ≤ 1 — no wrap-clamped pulse`,
  STAMP_AT + PULSE_SPAN <= 1 + 1e-9,
);
strictEq("the stamp span is rise+hold+fall", PULSE_SPAN, PULSE_RISE + PULSE_HOLD + PULSE_FALL);
ok("the lease bar's opacity rests at 0 on BOTH ends", LEASE_OP.values.startsWith("0;") && LEASE_OP.values.endsWith("0"));
ok("the width reset happens while the bar is invisible", LEASE_WIDTH.keyTimes.split(";")[3] === "1" && LEASE_OP.keyTimes.split(";")[2] === "0.93");
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- geometry + L2 ---------- */
strictEq("the client lifeline", CLIENT_X, 70);
strictEq("the server lifeline", SERVER_X, 410);
const fillPct = ((SERVER_X - CLIENT_X) / STAGE_W) * 100;
ok(`the conversation spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok("the lease bar sits inside the stage", LEASE_BAR.x > 0 && LEASE_BAR.x + LEASE_BAR.w < STAGE_W);
ok("the stamp sits on the client's lifeline", STAMP_POS.x === CLIENT_X);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (7 rendered labels: 2 chips + 4 names + lease)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./dhcp-loop-samples"));
ok("no hand-typed message list in the tsx", !TSX.includes('name: "D"'));
ok("no hand-typed window constants in the tsx", !TSX.includes("start: 0.02"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("DHCP_LOOP_T1"));
ok("no English chip literals in the tsx (CLIENT/24h come from the texts)", !TSX.includes('"CLIENT"') && !TSX.includes('"24h"'));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "dhcp-loop: PASS" : `dhcp-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
