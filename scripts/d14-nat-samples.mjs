/* ============================================================
   D14-nat — the generated samples for the nat loop (the D5–D12
   architecture: a deterministic generator emits a samples module;
   the component replays it with ONE SMIL clock).

   The cycle (24 s, L6 band) tells the NAT idea once, causally:
     OUTBOUND  the private packet rides device→gate; the table
               writes the public rewrite exactly on arrival; the
               public packet departs.
     REPLY     the server's reply returns to the PUBLIC address;
               the table unmaps it; the private packet goes home.
     SECOND HOST   a second device sends; a SECOND row writes —
               the PORT is what distinguishes them (PAT).
     EXPIRY    the entries age out; the table empties; the wrap
               lands on the first frame (L4 seam by construction).

   All addresses are the SCENE's contract values (read from
   nat-scene.tsx and asserted in tests/ci/d14-nat-loop.test.mjs —
   one truth, not two). Deterministic: bun scripts/d14-nat-samples.mjs
   is byte-stable; run it twice and diff.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";

const REPO = path.resolve(import.meta.dirname, "..");
const OUT = path.join(REPO, "src/components/animations/ambient/networking/nat-loop-samples.ts");

/* ---------- the scene's contract (asserted against nat-scene.tsx) ---------- */
const PRIV1 = "192.168.1.10:51723";
const PUB1 = "203.0.113.7:40001";
const PRIV2 = "192.168.1.11:51880";
const PUB2 = "203.0.113.7:40002";
const DST = "93.184.216.34:443";

/* ---------- geometry (480×270) ---------- */
const DEV1 = { x: 78, y: 96 };
const DEV2 = { x: 78, y: 132 };
const GATE = { x: 240, y: 96 };
const NET = { x: 402, y: 96 };
const TABLE = { x: 240, y: 196 };

/* ---------- the one clock: 25 keyTimes, 1 s steps over 24 s ---------- */
const N = 25;
const KT = [];
for (let i = 0; i < N; i++) KT.push((i / (N - 1)).toFixed(4));

const q = (v) => Math.round(v * 100) / 100;

/* interface Mover — documented shape:
   from/to/rest {x,y}, t0/t1 seconds, v0/v1 fractions */
/* /* Mover: { from, to, rest: {x,y}; t0, t1: seconds; v0, v1: fractions } */

/** translate + discrete opacity values for one mover at the 25 keyTimes */
function moverStrings(m) {
  const tx = [];
  const op = [];
  for (let i = 0; i < N; i++) {
    const t = (i / (N - 1)) * 24;
    let x;
    let y;
    const fHere = i / (N - 1);
    if (fHere > m.v1 + 1e-9) {
      /* past the visible window: back at rest, invisible (the L4 seam) */
      x = m.rest.x;
      y = m.rest.y;
    } else if (t <= m.t0) {
      x = m.rest.x;
      y = m.rest.y;
    } else if (t >= m.t1) {
      x = m.to.x;
      y = m.to.y;
    } else {
      const u = (t - m.t0) / (m.t1 - m.t0);
      x = m.from.x + (m.to.x - m.from.x) * u;
      y = m.from.y + (m.to.y - m.from.y) * u;
    }
    tx.push(`${q(x)} ${q(y)}`);
    const f = i / (N - 1);
    op.push(f >= m.v0 - 1e-9 && f <= m.v1 + 1e-9 ? "1" : "0");
  }
  /* L4 seam: last frame == first frame */
  if (tx[0] !== tx[N - 1]) throw new Error(`seam: mover translate ${tx[0]} ≠ ${tx[N - 1]}`);
  if (op[0] !== op[N - 1]) throw new Error(`seam: mover opacity ${op[0]} ≠ ${op[N - 1]}`);
  return { tx: tx.join(";"), op: op.join(";") };
}

/* ---------- the beats (seconds on the 24 s clock) ---------- */
const OUT_PRIV = { t0: 0.5, t1: 3.4 }; /* device1 → gate */
const ROW1_WRITE = OUT_PRIV.t1; /* the row writes EXACTLY on arrival (causal) */
const OUT_PUB = { t0: 3.9, t1: 6.8 }; /* gate → net */
const IN_PUB = { t0: 8.0, t1: 10.8 }; /* net → gate (the reply) */
const IN_PRIV = { t0: 11.3, t1: 14.2 }; /* gate → device1 */
const OUT_PRIV2 = { t0: 15.0, t1: 17.8 }; /* device2 → gate */
const ROW2_WRITE = OUT_PRIV2.t1;
const OUT_PUB2 = { t0: 18.3, t1: 21.2 }; /* gate → net (port 2) */
const EXPIRY = { t0: 21.8, t1: 23.6 }; /* the rows age out */

/* rows: discrete opacity 0→1 at their write, →0 across expiry */
function rowOp(writeS) {
  const vals = [];
  for (let i = 0; i < N; i++) {
    const t = (i / (N - 1)) * 24;
    vals.push(t >= writeS && t <= EXPIRY.t0 + (EXPIRY.t1 - EXPIRY.t0) * (t - EXPIRY.t0) / 24 * 0 + (t < EXPIRY.t0 ? 0 : 0) || (t >= writeS && t < EXPIRY.t0) ? "1" : t >= EXPIRY.t0 ? (t >= EXPIRY.t1 ? "0" : "1") : "0");
  }
  return vals.join(";");
}

/* simpler, honest row opacity: 1 from write until expiry end, then 0
   (the fade itself rides the component's 400 ms crossfade allowance) */
function rowOpClean(writeS) {
  const vals = [];
  for (let i = 0; i < N; i++) {
    const t = (i / (N - 1)) * 24;
    vals.push(t >= writeS && t <= EXPIRY.t1 ? "1" : "0");
  }
  return vals.join(";");
}

const mOutPriv = moverStrings({
  from: DEV1, to: GATE, t0: OUT_PRIV.t0, t1: OUT_PRIV.t1, rest: DEV1,
  v0: OUT_PRIV.t0 / 24, v1: (IN_PRIV.t1 + 1.2) / 24,
});
const mOutPub = moverStrings({
  from: GATE, to: NET, t0: OUT_PUB.t0, t1: OUT_PUB.t1, rest: GATE,
  v0: OUT_PUB.t0 / 24, v1: OUT_PUB.t1 / 24 + 0.02,
});
const mInPub = moverStrings({
  from: NET, to: GATE, t0: IN_PUB.t0, t1: IN_PUB.t1, rest: NET,
  v0: IN_PUB.t0 / 24, v1: IN_PUB.t1 / 24 + 0.02,
});
const mInPriv = moverStrings({
  from: GATE, to: DEV1, t0: IN_PRIV.t0, t1: IN_PRIV.t1, rest: DEV1,
  v0: IN_PRIV.t0 / 24, v1: (IN_PRIV.t1 + 0.8) / 24 > 1 ? 1 : (IN_PRIV.t1 + 0.8) / 24,
});
const mOutPriv2 = moverStrings({
  from: DEV2, to: GATE, t0: OUT_PRIV2.t0, t1: OUT_PRIV2.t1, rest: DEV2,
  v0: OUT_PRIV2.t0 / 24, v1: (OUT_PRIV2.t1 + 0.5) / 24,
});
const mOutPub2 = moverStrings({
  from: GATE, to: NET, t0: OUT_PUB2.t0, t1: OUT_PUB2.t1, rest: GATE,
  v0: OUT_PUB2.t0 / 24, v1: (OUT_PUB2.t1 + 0.5) / 24,
});

/* ---------- captions: ONE centred slot, each ≥ 2.5 s (L3) ---------- */
const CAPS = [
  { id: "arrive", w: [0.0, 0.15] }, /* 3.6 s */
  { id: "write", w: [0.16, 0.31] }, /* 3.6 s */
  { id: "reply", w: [0.33, 0.6] }, /* 6.5 s */
  { id: "second", w: [0.62, 0.87] }, /* 6.0 s */
  { id: "expire", w: [0.885, 1.0] }, /* 2.76 s */
];
for (const c of CAPS) {
  const dur = (c.w[1] - c.w[0]) * 24;
  if (dur < 2.5) throw new Error(`caption ${c.id} holds ${dur.toFixed(2)} s < 2.5 (L3)`);
}

/* ---------- the seam: the whole table empty at both ends ---------- */
if (rowOpClean(ROW1_WRITE).split(";")[0] !== "0" || rowOpClean(ROW1_WRITE).split(";")[N - 1] !== "0") {
  throw new Error("seam: the table must be empty on the first AND last frame (L4)");
}

const body = `/* ============================================================
   GENERATED by scripts/d14-nat-samples.mjs — do not hand-edit.
   The nat loop's ONE clock (24 s, 25 keyTimes) and every mover,
   row and caption window, precomputed. Seam-checked: the first
   frame equals the last for every mover and the table is empty
   at both ends (L4). Addresses are the SCENE's contract values
   (asserted in tests/ci/d14-nat-loop.test.mjs).
   ============================================================ */

export const DUR = 24;
export const KT =
  "${KT.join(";")}";

/* the scene's contract addresses (one truth with nat-scene.tsx) */
export const ADDR = {
  priv1: "${PRIV1}",
  pub1: "${PUB1}",
  priv2: "${PRIV2}",
  pub2: "${PUB2}",
  dst: "${DST}",
};

/* geometry */
export const G = {
  dev1: { x: ${DEV1.x}, y: ${DEV1.y} },
  dev2: { x: ${DEV2.x}, y: ${DEV2.y} },
  gate: { x: ${GATE.x}, y: ${GATE.y} },
  net: { x: ${NET.x}, y: ${NET.y} },
  table: { x: ${TABLE.x}, y: ${TABLE.y} },
};

/* beats (seconds) — the row writes EXACTLY on the packet's arrival */
export const BEATS = {
  outPriv: { t0: ${OUT_PRIV.t0}, t1: ${OUT_PRIV.t1} },
  row1Write: ${ROW1_WRITE},
  outPub: { t0: ${OUT_PUB.t0}, t1: ${OUT_PUB.t1} },
  inPub: { t0: ${IN_PUB.t0}, t1: ${IN_PUB.t1} },
  inPriv: { t0: ${IN_PRIV.t0}, t1: ${IN_PRIV.t1} },
  outPriv2: { t0: ${OUT_PRIV2.t0}, t1: ${OUT_PRIV2.t1} },
  row2Write: ${ROW2_WRITE},
  outPub2: { t0: ${OUT_PUB2.t0}, t1: ${OUT_PUB2.t1} },
  expiry: { t0: ${EXPIRY.t0}, t1: ${EXPIRY.t1} },
};

/* movers: translate values ("x y" ×25) + discrete opacity (×25) */
export const M_OUT_PRIV = {
  tx: "${mOutPriv.tx}",
  op: "${mOutPriv.op}",
};
export const M_OUT_PUB = {
  tx: "${mOutPub.tx}",
  op: "${mOutPub.op}",
};
export const M_IN_PUB = {
  tx: "${mInPub.tx}",
  op: "${mInPub.op}",
};
export const M_IN_PRIV = {
  tx: "${mInPriv.tx}",
  op: "${mInPriv.op}",
};
export const M_OUT_PRIV2 = {
  tx: "${mOutPriv2.tx}",
  op: "${mOutPriv2.op}",
};
export const M_OUT_PUB2 = {
  tx: "${mOutPub2.tx}",
  op: "${mOutPub2.op}",
};

/* table rows: discrete opacity (write → expiry end) */
export const ROW1_OP = "${rowOpClean(ROW1_WRITE)}";
export const ROW2_OP = "${rowOpClean(ROW2_WRITE)}";

/* caption windows (fractions; each holds ≥ 2.5 s at full contrast) */
export const CAPS = {
  arrive: [${CAPS[0].w[0]}, ${CAPS[0].w[1]}],
  write: [${CAPS[1].w[0]}, ${CAPS[1].w[1]}],
  reply: [${CAPS[2].w[0]}, ${CAPS[2].w[1]}],
  second: [${CAPS[3].w[0]}, ${CAPS[3].w[1]}],
  expire: [${CAPS[4].w[0]}, ${CAPS[4].w[1]}],
};
`;

fs.writeFileSync(OUT, body);
const bytes = fs.statSync(OUT).size;
console.log(`d14-nat-samples: wrote ${OUT} (${bytes} bytes)`);
console.log(`  · 25 keyTimes over 24 s · 6 movers · 2 table rows · 5 captions (all ≥ 2.5 s)`);
console.log(`  · row1 writes at ${ROW1_WRITE} s == the packet's arrival (causal)`);
console.log(`  · L4 seam: every mover's first frame == its last; the table is empty at both ends`);
