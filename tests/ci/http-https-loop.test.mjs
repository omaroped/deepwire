/*
 * HTTP-HTTPS LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/http-https-loop.test.mjs
 *
 * A plain request dot leaves the browser, becomes scrambled inside
 * the TLS tunnel, lands plain at the server; the response returns
 * the same way; the padlock glows while traffic flows. Every drawn
 * number comes from
 * src/components/animations/ambient/networking/http-https-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L1  the causal handovers: plain dot → block at the mouth
 *         (0.16), block → plain dot at the far mouth (0.34); the
 *         return mirrors it (0.66/0.84);
 *   - L4  the seam closes by construction: each block's opacity
 *         window opens and closes WITH its ride (the original
 *         blocks sat visible at the tunnel ends and TELEPORTED
 *         across the wrap), and the padlock rests at 0 on both
 *         ends (the old 1.22-span pulse crossed the wrap);
 *   - L2  the composed scene fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no geometry, no windows
 *         and no bilingual literals — it renders the samples module
 *         by reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, BR, SRV, TUN, BYTE_BLOCKS,
  OUT_IN, OUT_RIDE, OUT_OUT, RET_IN, RET_RIDE, RET_OUT,
  OUT_BLOCK_MOTION, RET_BLOCK_MOTION, OUT_BLOCK_OP, RET_BLOCK_OP,
  LOCK_WINDOW, STAGE_W,
} from "../../src/components/animations/ambient/networking/http-https-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/http-https-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- L1: the causal handovers ---------- */
strictEq("the plain dot reaches the mouth at 0.16", OUT_IN.start + OUT_IN.travel, OUT_RIDE.start);
ok("the block crosses by 0.34", Math.abs(OUT_RIDE.start + OUT_RIDE.travel - OUT_OUT.start) < 1e-9);
strictEq("the return mirror matches (in)", RET_IN.start + RET_IN.travel, RET_RIDE.start);
ok("the return mirror matches (out)", Math.abs(RET_RIDE.start + RET_RIDE.travel - RET_OUT.start) < 1e-9);
ok("the return starts after the outbound lands", RET_IN.start > OUT_OUT.start + OUT_OUT.travel);
strictEq("the block motion is pinned to its ride window", OUT_BLOCK_MOTION.keyTimes, "0;0.16;0.34;1");
strictEq("the return block motion is pinned too", RET_BLOCK_MOTION.keyTimes, "0;0.66;0.84;1");

/* ---------- L4: the seam by construction ---------- */
strictEq("the outbound block's opacity window IS its ride", `${OUT_BLOCK_OP.start.toFixed(2)},${OUT_BLOCK_OP.end.toFixed(2)}`, `${OUT_RIDE.start.toFixed(2)},${(OUT_RIDE.start + OUT_RIDE.travel).toFixed(2)}`);
strictEq("the return block's opacity window IS its ride", `${RET_BLOCK_OP.start},${RET_BLOCK_OP.end}`, `${RET_RIDE.start},${RET_RIDE.start + RET_RIDE.travel}`);
ok("both blocks rest at 0 on BOTH cycle ends", OUT_BLOCK_OP.start > 0 && OUT_BLOCK_OP.end < 1 && RET_BLOCK_OP.start > 0 && RET_BLOCK_OP.end < 1);
ok("the padlock glows over the traffic and rests at 0 on both ends", LOCK_WINDOW.start > 0 && LOCK_WINDOW.end < 1);
ok("the padlock covers every moving leg", LOCK_WINDOW.start <= OUT_IN.start && LOCK_WINDOW.end >= RET_OUT.start + RET_OUT.travel);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- geometry + L2 ---------- */
ok("the tunnel sits between the endpoints", BR.x < TUN.x1 && TUN.x2 < SRV.x);
ok("the tunnel is centred on the wire", Math.abs(TUN.x1 - BR.x - (SRV.x - TUN.x2)) < 3);
strictEq("eight scrambled texture blocks", BYTE_BLOCKS.length, 8);
const fillPct = ((SRV.x - BR.x + 20) / STAGE_W) * 100;
ok(`the composed scene spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (2 chips + 2 endpoints + TLS + TLS 1.3)`, sizes.length >= 6);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./http-https-loop-samples"));
ok("no hand-typed block texture in the tsx", !TSX.includes("[TUN.x1 + 16"));
ok("no hand-typed motion windows in the tsx", !TSX.includes('keyPoints="0;0;1;1"'));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("HTTP_HTTPS_LOOP_T1"));
ok("no English endpoint literals in the tsx (browser/server come from the texts)", !TSX.includes(">\n        browser") && !TSX.includes(">\n        server"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "http-https-loop: PASS" : `http-https-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
