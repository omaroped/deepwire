/*
 * DNS LOOP — the §6 loop laws as a test (D14-net, ORDERS 09:26
 * lane w3).
 *
 *   Run: bun tests/ci/dns-loop.test.mjs
 *
 * The query climbs root → TLD → authoritative; the answer chip
 * appears; the green answer returns. Every drawn number comes from
 * src/components/animations/ambient/networking/dns-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the answer IS the house example server (the same
 *         address the dns content record teaches — one example per
 *         concept), the TLD is the ".com" token;
 *   - L1  the causal chain: the query ends before the chip opens,
 *         the chip opens before the answer leaves;
 *   - L4  every window lives inside (0,1) and rests at 0 on both
 *         cycle ends; the dead degenerate path is gone;
 *   - L2  the ladder fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no geometry, no phases
 *         and no AR-only strings — it renders the samples module by
 *         reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, ANSWER_IP, TLD_TOKEN, X_ROOT, X_TLD, X_AUTH, Y_TOP, Y_BOT,
  UP_PATH, ANSWER_PATH, CHIP_POINTER,
  QUERY_START, QUERY_TRAVEL, CHIP_WINDOW, ANSWER_START, ANSWER_TRAVEL,
  STAGE_W, COMPOSED_SPAN_PX,
} from "../../src/components/animations/ambient/networking/dns-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/dns-loop.tsx", import.meta.url),
  "utf8",
);
const CONTENT = readFileSync(
  new URL("../../src/content/networking/dns.ts", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the ONE example, shared with the content ---------- */
strictEq("the answer is the house example server", ANSWER_IP, "93.184.216.34");
ok("the content record teaches the SAME address", CONTENT.includes(ANSWER_IP));
strictEq("the TLD token", TLD_TOKEN, ".com");
ok("the address is a valid dotted quad", ANSWER_IP.split(".").length === 4 && ANSWER_IP.split(".").every((o) => Number(o) >= 0 && Number(o) <= 255));

/* ---------- the ladder geometry + L2 ---------- */
strictEq("the rails sit at 120/240/360", `${X_ROOT},${X_TLD},${X_AUTH}`, "120,240,360");
ok("the rails are evenly spaced", X_TLD - X_ROOT === X_AUTH - X_TLD);
ok("the top nodes sit above the bottom nodes", Y_TOP < Y_BOT);
const fillPct = (COMPOSED_SPAN_PX / STAGE_W) * 100;
ok(`the ladder spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);

/* ---------- L1: the causal chain ---------- */
strictEq("the query ends at 0.55", QUERY_START + QUERY_TRAVEL, 0.55);
ok("the query ENDS before the chip OPENS", QUERY_START + QUERY_TRAVEL < CHIP_WINDOW.start);
ok("the chip OPENS before the answer LEAVES", CHIP_WINDOW.start < ANSWER_START);
ok("the answer departs while the chip is up", ANSWER_START < CHIP_WINDOW.end);

/* ---------- L4: the seam by construction ---------- */
ok("the chip window closes before the wrap", CHIP_WINDOW.end < 1);
ok("the answer window closes before the wrap", ANSWER_START + ANSWER_TRAVEL < 1);
ok("every window rests at 0 on BOTH cycle ends", CHIP_WINDOW.start > 0 && ANSWER_START > 0);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));
ok("the degenerate dead path is gone (downPath)", !TSX.includes("downPath"));
ok("UP_PATH is a real walk (6 points)", UP_PATH.split(" L ").length === 6);
ok("ANSWER_PATH is a real ride home (3 points, distinct)", ANSWER_PATH.split(" L ").length === 3 && !ANSWER_PATH.includes("L 360 80 L 360 80"));
strictEq("the chip pointer aims at the auth rail", CHIP_POINTER.x2, X_AUTH - 10);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (3 servers + answer chip)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./dns-loop-samples"));
ok("no hand-typed ladder geometry in the tsx", !TSX.includes("M 120 210"));
ok("no hand-typed answer IP in the tsx (it comes from the module)", !TSX.includes('label="93.184.216.34"'));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("DNS_LOOP_T1") && !TSX.includes("DNS_LOOP_T2") && !TSX.includes("DNS_LOOP_T3"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "dns-loop: PASS" : `dns-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
