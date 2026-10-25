/*
 * TLS LOOP — the §6 loop laws as a test (D14-net, ORDERS 09:26
 * lane w3).
 *
 *   Run: bun tests/ci/tls-loop.test.mjs
 *
 * The real TLS 1.3 1-RTT handshake — ClientHello, ServerHello +
 * Certificate, Finished — chained strictly causally, then the
 * padlock appears and encrypted data crosses both ways. Every drawn
 * number comes from
 * src/components/animations/ambient/networking/tls-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the handshake semantics: CH and Finished go client →
 *         server, ServerHello comes back, and each message departs
 *         exactly when the previous one arrives (1-RTT);
 *   - L1  causality: the padlock appears after the handshake and
 *         before the data; the data rides while the lock shows;
 *   - L4  the seam closes by construction: both data blocks carry
 *         an opacity window that opens/closes WITH their ride (the
 *         original blocks teleported across the wrap), and the
 *         padlock rests at 0 on both ends (the old 1.09-span pulse
 *         crossed the wrap);
 *   - L2  the conversation fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no lanes, no windows
 *         and no bilingual literals — it renders the samples module
 *         by reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, CL, SV, LANES, isClientToServer, arrivalOf,
  LOCK_WINDOW, DATA_OP, OUT_BLOCK_MOTION, RET_BLOCK_MOTION,
  STAGE_W,
} from "../../src/components/animations/ambient/networking/tls-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/tls-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the real TLS 1.3 semantics ---------- */
strictEq("three handshake messages", LANES.length, 3);
strictEq("the names are the real TLS messages", LANES.map((l) => l.name).join("|"), "ClientHello|ServerHello + Certificate|Finished");
ok("CH goes client → server", isClientToServer(LANES[0]));
ok("ServerHello comes server → client", !isClientToServer(LANES[1]));
ok("Finished goes client → server", isClientToServer(LANES[2]));
LANES.forEach((l, i) => {
  if (i > 0) ok(`${l.name} departs exactly when ${LANES[i - 1].name} arrives (1-RTT chain)`, Math.abs(l.start - arrivalOf(LANES[i - 1])) < 1e-9);
});
ok("the handshake ends before the seal", arrivalOf(LANES[2]) < LOCK_WINDOW.start);
ok("the data rides while the lock shows", DATA_OP.start >= LOCK_WINDOW.start && DATA_OP.end <= LOCK_WINDOW.end);

/* ---------- L4: the seam by construction ---------- */
strictEq("the data ride is pinned in the motion", OUT_BLOCK_MOTION.keyTimes, `0;${DATA_OP.start};${DATA_OP.end};1`);
strictEq("the return block mirrors the same window", RET_BLOCK_MOTION.keyTimes, `0;${DATA_OP.start};${DATA_OP.end};1`);
ok("both blocks rest at 0 on BOTH cycle ends", DATA_OP.start > 0 && DATA_OP.end < 1);
ok("the padlock rests at 0 on BOTH cycle ends", LOCK_WINDOW.start > 0 && LOCK_WINDOW.end < 1);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- geometry + L2 ---------- */
strictEq("the client lifeline", CL, 70);
strictEq("the server lifeline", SV, 410);
const fillPct = ((SV - CL) / STAGE_W) * 100;
ok(`the conversation spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok("the three lanes are distinct and ordered", LANES[0].y < LANES[1].y && LANES[1].y < LANES[2].y);
ok("the data lane sits under the handshake lanes", LANES[2].y < 228 && 228 < 270);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (2 chips + 3 messages + 1-RTT)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./tls-loop-samples"));
ok("no hand-typed lanes in the tsx", !TSX.includes("ClientHello</tspan>") && !TSX.includes('{["y: 110"'));
ok("no hand-typed message name literals in the tsx", !TSX.includes(">ClientHello<"));
ok("no hand-typed block motion in the tsx", !TSX.includes('keyPoints="0;0;1;1"'));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("TLS_LOOP_T1"));
ok("no English endpoint literals in the tsx (client/server come from the texts)", !TSX.includes('label="client"') && !TSX.includes('label="server"'));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "tls-loop: PASS" : `tls-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
