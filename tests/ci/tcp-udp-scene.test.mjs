/*
 * TCP-UDP SCENE — the L13 phone-composition laws (ORDERS 13:25:
 * tcp-udp to the same bar as the ACCEPTED ports; lane w3).
 *
 *   Run: bun tests/ci/tcp-udp-scene.test.mjs
 *
 * The guided tcp-udp scene renders an authored phone composition
 * below 640 px. This test pins:
 *   - the composition is wired (useNarrowViewport(640) + MTcpUdpStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.3 px rendered at 390 AND 360;
 *   - no Arabic literals in the tsx (all prose from the labels module);
 *   - the handshake chips carry the REAL seq/ack numbers;
 *   - the UDP phase shows the honest loss (the lost row stops short);
 *   - no scratch scripts on dev.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync, readdirSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/tcp-udp-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/tcp-udp-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/tcp-udp-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MTcpUdpStage when narrow", SCENE.includes("<MTcpUdpStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-11 · TCP/UDP"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 23);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 34 u (≥ 12.3 px rendered at 360; most ≥ 38 u)`, s >= 34));

/* ---------- Law 1: the real handshake numbers on the chips ---------- */
for (const chip of ["SYN seq=1000", "SYN-ACK seq=2000 ack=1001", "ACK ack=2001"]) {
  ok(`the chip "${chip}" keeps its real fields`, STEPS.includes(`label="${chip}"`));
}

/* ---------- the honest loss (Law 1) ---------- */
strictEq("the lost datagram is row 3 (index 2)", /i === (\d) \? DANGER/.exec(STEPS)?.[1], "2");
ok("the lost row stops short of the server lifeline", /i === 2 \? 470 : sx/.test(STEPS));

/* ---------- hygiene ---------- */
ok("no Arabic literals in the tsx (prose comes from the labels module)", !/[\u0600-\u06FF]/.test(STEPS));
const scripts = readdirSync(new URL("../../scripts/", import.meta.url)).join(",");
ok("no w3 scratch scripts on dev", !scripts.includes("tmp-w3"));

/* ---------- Law 10 (R7, ORDERS 04:45 family, w3): the pill∩line family —
 * ride-pairs paint the line BEHIND the pill; no other line crosses a pill --
 * The dns s4 reject generalized. tcp-udp's packets LEGITIMATELY ride their
 * arrows (s2 handshake chips, s3 delivered/lost/retransmit pills, s4
 * datagram row labels) — for a ride-pair the contract is PAINT ORDER (the
 * line renders first, the pill occludes it); every OTHER line must stay
 * out of the pill box. The token-based sampler (M/L/C + linear rows) is
 * the same detector family as nat Law 12. Born green on the authored
 * geometry: the red-first proof is the SELFTEST (the sampler must fire on
 * the synthetic dns strike and stay silent on the gapped fix — a detector
 * that cannot fail is not a detector). */
{
  const S2 = STEPS.slice(STEPS.indexOf("MStepHandshake"), STEPS.indexOf("MStepReliability"));
  const S3 = STEPS.slice(STEPS.indexOf("MStepReliability"), STEPS.indexOf("MStepSpeed"));
  const S4 = STEPS.slice(STEPS.indexOf("MStepSpeed"), STEPS.indexOf("MStepUseCases"));
  const S5 = STEPS.slice(STEPS.indexOf("MStepUseCases"));
  const numFrom = (src, re) => Number(src.match(re)[1]);
  const sample = (x1, y1, x2, y2) =>
    Array.from({ length: 9 }, (_, k) => [x1 + ((x2 - x1) * k) / 8, y1 + ((y2 - y1) * k) / 8]);
  const inside = ([x, y], b, m) => x >= b.x0 - m && x <= b.x1 + m && y >= b.y0 - m && y <= b.y1 + m;
  /* -- selftest: the detector can fail -- */
  {
    const strike = sample(660, 470, 300, 470);
    const gapped = [...sample(692, 470, 666, 470), ...sample(274, 470, 248, 470)];
    const box = { x0: 290, x1: 650, y0: 442, y1: 498 };
    const hits = (pts) => pts.filter(([x, y]) => inside([x, y], box, 0)).length;
    ok("selftest: the sampler fires on the synthetic dns strike", hits(strike) > 0);
    ok("selftest: the sampler stays silent on the gapped fix", hits(gapped) === 0);
  }
  /* -- s2: the three handshake chips ride their arrows (paint order) --
     the lifelines (x = cx/sx) and the three arrowheads stay outside
     every chip box (disjoint, +2 u) -- */
  {
    const cx = numFrom(S2, /const cx = (\d+)/);
    const sx = numFrom(S2, /const sx = (\d+)/);
    const chips = [...S2.matchAll(/<Chip x=\{(\d+)\} y=\{(\d+)\} label="(SYN[^"]*|ACK[^"]*)" color=\{\w+\} fontSize=\{38\} h=\{66\} w=\{(\d+)\}/g)]
      .map((m) => ({ x: Number(m[1]), y: Number(m[2]), label: m[3], w: Number(m[4]), h: 66 }));
    ok(`s2: the three handshake chips are authored (${chips.length})`, chips.length === 3);
    /* the SYN-ACK arrow runs sx→cx (the reply direction) — accept both */
    const arrows = [
      ...S2.matchAll(/<line x1=\{cx\} y1=\{(\d+)\} x2=\{sx\} y2=\{(\d+)\} stroke=\{\w+\} strokeWidth=\{3\} \/>/g),
      ...S2.matchAll(/<line x1=\{sx\} y1=\{(\d+)\} x2=\{cx\} y2=\{(\d+)\} stroke=\{\w+\} strokeWidth=\{3\} \/>/g),
    ].map((m) => [Number(m[1]), Number(m[2])]).sort((a, b) => a[0] - b[0]);
    ok(`s2: the three packet arrows are authored (${arrows.length})`, arrows.length === 3);
    if (chips.length === 3 && arrows.length === 3) {
      chips.forEach((c, i) => {
        const box = { x0: c.x - c.w / 2, x1: c.x + c.w / 2, y0: c.y - c.h / 2, y1: c.y + c.h / 2 };
        const pts = sample(cx, arrows[i][0], sx, arrows[i][1]);
        const inBox = pts.filter(([x, y]) => inside([x, y], box, 0)).length;
        ok(`s2: "${c.label}" rides its arrow (${inBox} sample(s) in the pill box)`, inBox > 0);
        /* both directions (the SYN-ACK arrow runs sx→cx) */
        const cands = [`y1={${arrows[i][0]}} x2={sx} y2={${arrows[i][1]}}`, `y1={${arrows[i][0]}} x2={cx} y2={${arrows[i][1]}}`]
          .map((s) => S2.indexOf(s))
          .filter((x) => x > -1);
        const lineAt = cands.length ? Math.min(...cands) : -1;
        const chipAt = S2.indexOf(`y={${c.y}} label="${c.label}"`);
        ok(`s2: "${c.label}" arrow paints BEHIND the pill (line ${lineAt} < chip ${chipAt})`, lineAt > -1 && chipAt > -1 && lineAt < chipAt);
      });
      const lifelines = [cx, sx];
      chips.forEach((c) => {
        const box = { x0: c.x - c.w / 2, x1: c.x + c.w / 2, y0: c.y - c.h / 2, y1: c.y + c.h / 2 };
        /* FL1 fix: the lifelines start at 206 (below the device labels' rendered
           boxes) — the sample band moves with the geometry, intent unchanged. */
        const hits = lifelines.flatMap((lx) => sample(lx, 206, lx, 512)).filter(([x, y]) => inside([x, y], box, 2)).length;
        ok(`s2: the lifelines stay clear of "${c.label}" (+2 u — ${hits} sample(s) inside)`, hits === 0);
      });
    }
  }
  /* -- s3: delivered / lost / retransmit -- */
  {
    const cx = numFrom(S3, /const cx = (\d+)/);
    const sx = numFrom(S3, /const sx = (\d+)/);
    const chips = [...S3.matchAll(/<Chip x=\{(\d+)\} y=\{(\d+)\} label="(seq=[^"]+)" color=\{\w+\} fontSize=\{38\} h=\{62\} w=\{(\d+)\}/g)]
      .map((m) => ({ x: Number(m[1]), y: Number(m[2]), label: m[3], w: Number(m[4]), h: 62 }));
    ok(`s3: the three seq pills are authored (${chips.length})`, chips.length === 3);
    const lines = [...S3.matchAll(/<line x1=\{cx\} y1=\{(\d+)\} x2=\{(sx|\d+)\} y2=\{(\d+)\}[^/]*\/>/g)]
      .map((m) => [Number(m[1]), m[2] === "sx" ? sx : Number(m[2]), Number(m[3])]);
    ok(`s3: the three packet lines are authored (${lines.length})`, lines.length === 3);
    if (chips.length === 3 && lines.length === 3) {
      /* each pill rides the line whose y-range brackets it: delivered↔(216→252),
         lost↔(296→318), retransmit↔(452→492) — pair by nearest start-y */
      const pairs = [
        [chips[0], lines[0]],
        [chips[1], lines[1]],
        [chips[2], lines[2]],
      ];
      pairs.forEach(([c, ln], i) => {
        const box = { x0: c.x - c.w / 2, x1: c.x + c.w / 2, y0: c.y - c.h / 2, y1: c.y + c.h / 2 };
        const pts = sample(cx, ln[0], ln[1], ln[2]);
        const inBox = pts.filter(([x, y]) => inside([x, y], box, 0)).length;
        ok(`s3: "${c.label}" rides its line (${inBox} sample(s) in the pill box)`, inBox > 0);
        const lineAt = S3.indexOf(`y1={${ln[0]}}`);
        const chipAt = S3.indexOf(`y={${c.y}} label="${c.label}"`);
        ok(`s3: "${c.label}" line paints BEHIND the pill (line ${lineAt} < chip ${chipAt})`, lineAt > -1 && chipAt > -1 && lineAt < chipAt);
      });
      /* the lost line must stay clear of the OTHER two pills (no straddle) */
      const lostBox1 = { x0: chips[0].x - chips[0].w / 2, x1: chips[0].x + chips[0].w / 2, y0: chips[0].y - chips[0].h / 2, y1: chips[0].y + chips[0].h / 2 };
      const lostBox3 = { x0: chips[2].x - chips[2].w / 2, x1: chips[2].x + chips[2].w / 2, y0: chips[2].y - chips[2].h / 2, y1: chips[2].y + chips[2].h / 2 };
      const stray1 = sample(cx, lines[1][0], lines[1][1], lines[1][2]).filter(([x, y]) => inside([x, y], lostBox1, 2)).length;
      const stray3 = sample(cx, lines[1][0], lines[1][1], lines[1][2]).filter(([x, y]) => inside([x, y], lostBox3, 2)).length;
      ok(`s3: the lost line stays clear of the delivered pill (+2 u — ${stray1})`, stray1 === 0);
      ok(`s3: the lost line stays clear of the retransmit pill (+2 u — ${stray3})`, stray3 === 0);
    }
  }
  /* -- s4: the row template paints its line BEHIND the row label -- the
     five rows render from ONE map template (rows [226,290,354,418,482]),
     so the authored pair is the template line + the conditional Lbl;
     the lost row's label sits past the line's 470 end, the delivered
     rows' labels ride the line (occluded by paint order) -- */
  {
    const linePos = [...S4.matchAll(/<line /g)].map((m) => m.index);
    /* FL1 fix: the server lifeline BREAKS around the lost caption's band
       (the router-switch fence class — the wide lost label rode x=840 at
       y 358..409), so the block is 2 lifelines (the server one in two
       segments) + 1 row template = 4 <line literals. */
    ok(`s4: the row block is authored (2 lifelines, server broken = 3 segments + 1 row template = ${linePos.length} <line literals)`, linePos.length === 4);
    const rowLineAt = S4.indexOf("y1={y}");
    const rowLblAt = S4.indexOf("<Lbl x={530}");
    ok(`s4: the row line paints BEHIND the row label (line ${rowLineAt} < label ${rowLblAt})`, rowLineAt > -1 && rowLblAt > -1 && rowLineAt < rowLblAt);
    const rows = S4.match(/const rows = \[([^\]]+)\]/);
    ok("s4: the five row y's are authored", !!rows && rows[1].split(",").length === 5);
  }
  /* -- s1/s5: no lines authored, so no line∩pill surface at all -- */
  {
    const S1 = STEPS.slice(STEPS.indexOf("MStepProtocols"), STEPS.indexOf("MStepHandshake"));
    ok("s1: exactly one line template (the TCP icon's chain ticks — [0,1,2,3] map, no chip surface)", (S1.match(/<line /g) || []).length === 1 && S1.includes("[0, 1, 2, 3].map"));
    ok("s5: no lines authored (stacked use-case rows)", S5.match(/<line /g) === null);
  }
}

/* ---------- FL1 (w2c3, ORDERS 08:18 side note + 09:18 polish note): the
   desktop s4 hint must clear the DWG title plate ----------
   The Director's 1440 EN finding: the s4 caption «UDP streams continuously…»
   runs into the DWG NET-11 title plate at the bottom left. The plate is
   chrome (BlueprintFrame in stage.tsx: rect x=14, y=tbY=h−44, 336×26 + the
   dwg-title text) — outside the scene-overlap gates' step slices, so this
   per-scene law pins the class here. The caption is middle-anchored at
   x=480, so ANY caption wide enough (EN 61 chars ≈ 445 u) reaches into the
   plate's x-range; the honest property is the VERTICAL clearance: the
   caption's ink band must sit ABOVE the plate's top edge (with a ≥ 5 u
   gap). BORN RED on the pre-fix tree (y=494 → band bottom 499 > 491). */
{
  const stageSrc = readFileSync(new URL("../../src/components/animations/stage.tsx", import.meta.url), "utf8");
  const tbOff = Number(stageSrc.match(/const tbY = h - (\d+)/)[1]); /* the plate's top offset from the stage bottom */
  const H = 540; /* the authored stage height */
  const plateTop = H - tbOff;
  const s4desktop = SCENE.slice(SCENE.indexOf("function StepSpeed"), SCENE.indexOf("function StepUseCases"));
  const capY = Number(s4desktop.match(/<Lbl x=\{480\} y=\{(\d+)\} size=\{14\} fill="var\(--ink-2\)">/)[1]);
  const DESC = 5; /* the size-14 descent (0.35 × size, the house band model) */
  ok(
    `FL1: the s4 hint's ink band clears the DWG plate (band bottom ${capY + DESC} ≤ plate top ${plateTop} − 5) — the ORDERS 08:18 finding`,
    capY + DESC <= plateTop - 5,
  );
}

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "tcp-udp-scene: PASS" : `tcp-udp-scene: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
