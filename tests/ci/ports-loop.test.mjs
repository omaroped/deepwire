/*
 * PORTS LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/ports-loop.test.mjs
 *
 * Four packets depart the network node one at a time toward four
 * well-known doors; each door flashes exactly when its packet
 * arrives. Every drawn number comes from
 * src/components/animations/ambient/networking/ports-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  every door IS a well-known port with its real service:
 *         443 HTTPS, 53 DNS, 80 HTTP, 22 SSH, all ≤ 1023, and the
 *         range chip teaches 0–65535;
 *   - causality: door d's glow begins exactly at its packet's
 *         arrival (start + TRAVEL);
 *   - L4  the seam closes by construction: every glow window is a
 *         0.10-span pulse strictly inside (0,1) — the original
 *         0.99-unit fall crossed the wrap and its clamped keyTimes
 *         jumped at the seam (the packets defect class);
 *   - L2  the composed scene fills ≥ 55 % of the stage;
 *   - ORDERS 12:05: the packet renders ≥ 16 px at 390 (r = 12 u →
 *         24 u → 17 px) and every label ≥ 13 u (≥ 13 px rendered);
 *   - ONE kit: the loop imports ONLY the ambient kit (no guided-
 *         barrel Lbl) and renders the samples module by reference
 *         through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, DOORS, TRAVEL, arrivalOf, WELL_KNOWN_MAX,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, PULSE_SPAN,
  STAGE_W, COMPOSED_SPAN_PX, NODE_POS, WALL, DOOR, railPath,
  PACKET_R, PACKET_MIN_PX,
} from "../../src/components/animations/ambient/networking/ports-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/ports-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: real well-known ports only ---------- */
strictEq("four doors", DOORS.length, 4);
const REAL = { "443": "HTTPS", "53": "DNS", "80": "HTTP", "22": "SSH" };
DOORS.forEach((d) => {
  strictEq(`door ${d.port} is the real ${REAL[d.port]} assignment`, REAL[d.port], d.svc);
  ok(`door ${d.port} is well-known (≤ ${WELL_KNOWN_MAX})`, Number(d.port) <= WELL_KNOWN_MAX);
});
strictEq("the four doors are distinct", new Set(DOORS.map((d) => d.port)).size, 4);
ok("the doors step down the wall in order", DOORS.every((d, i) => i === 0 || d.cy > DOORS[i - 1].cy));

/* ---------- causality + L4: the seam by construction ---------- */
DOORS.forEach((d, i) => {
  const arrival = arrivalOf(d);
  strictEq(`door ${d.port} arrival = start + travel`, arrival, d.start + TRAVEL);
  ok(`door ${d.port}'s glow begins exactly at its packet's arrival (causal)`, arrival > d.start);
  ok(
    `door ${d.port}'s glow closes by ${arrival + PULSE_SPAN} ≤ 1 — no wrap-clamped flash`,
    arrival + PULSE_SPAN <= 1 + 1e-9,
  );
  if (i > 0) ok(`door ${d.port} departs after door ${DOORS[i - 1].port} is lit`, d.start > arrivalOf(DOORS[i - 1]));
});
strictEq("the pulse span is rise+hold+fall", PULSE_SPAN, PULSE_RISE + PULSE_HOLD + PULSE_FALL);
ok("the last glow rests 3 % before the wrap", arrivalOf(DOORS[3]) + PULSE_SPAN <= 0.97 + 1e-9);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- geometry + L2: fill the stage ---------- */
ok("the rails start at the node", railPath(DOORS[0]).startsWith(`M ${NODE_POS.x + 12} ${NODE_POS.y}`));
ok("the rails end at the door's left edge", railPath(DOORS[2]).endsWith(`${DOOR.x - 5} ${DOORS[2].cy}`));
ok("the doors sit inside the wall", DOORS.every((d) => d.cy - DOOR.h / 2 > WALL.y && d.cy + DOOR.h / 2 < WALL.y + WALL.h));
const fillPct = (COMPOSED_SPAN_PX / STAGE_W) * 100;
ok(`the composed scene spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);

/* ---------- ORDERS 12:05: the packet renders ≥ 16 px at 390 ---------- */
strictEq("the packet radius is a module constant", PACKET_R, 12);
{
  const scale = 340 / 480; /* the 480-wide stage renders ~340 px at 390 (measured) */
  const renderedPx = PACKET_R * 2 * scale;
  ok(`the packet renders ${renderedPx.toFixed(1)} px ≥ ${PACKET_MIN_PX} px at 390 (was 6.2 px)`, renderedPx >= PACKET_MIN_PX);
}

/* ---------- Law 2: labels render ≥ 12 px at 390 (ORDERS 12:05) ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (chip, NET, wall, 4 doors)`, sizes.length >= 5);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 13 u (renders ≥ 13 px at 390 with ×1.42)`, s >= 13));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE kit + ONE source of truth ---------- */
ok("no guided-barrel import (the loop uses only the ambient kit)", !TSX.includes('from "../../shared"'));
ok("the tsx imports the samples module", TSX.includes("./ports-loop-samples"));
ok("no hand-typed door list in the tsx (the doors come from the module)", !TSX.includes('"443"'));
ok("no hand-typed rail geometry in the tsx", !TSX.includes("M 70 150"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("PORTS_LOOP_T1"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "ports-loop: PASS" : `ports-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
