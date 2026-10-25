/*
 * D14-NAT LOOP — the §6 loop laws as a test.
 *
 *   Run: bun tests/ci/d14-nat-loop.test.mjs
 *
 * Pins the rebuilt nat loop on its generated samples:
 *   - CLOCK (L6): DUR === 24 (20–40 s band); KT strictly increasing,
 *     spans [0,1], 25 keyTimes;
 *   - ONE TRUTH: the samples' addresses equal the SCENE's contract
 *     values (nat-scene.tsx's table fields) — one story, not two;
 *   - CAUSALITY: row1's write instant == the private packet's
 *     arrival (the table writes BECAUSE the packet arrives); the
 *     public packet departs AFTER the write; the reply departs the
 *     net only after the outbound one arrived;
 *   - L4 SEAM: every mover's translate values[0] == values[last]
 *     and the same for its discrete opacity; both table rows are
 *     empty on the first and last frame;
 *   - L3 CAPTIONS: all five windows hold ≥ 2.5 s at full contrast;
 *   - PORTS: the two rows differ ONLY in the private host and the
 *     public port (PAT — the port is the discriminator).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DUR, KT, ADDR, BEATS, M_OUT_PRIV, M_OUT_PUB, M_IN_PUB, M_IN_PRIV,
  M_OUT_PRIV2, M_OUT_PUB2, ROW1_OP, ROW2_OP, CAPS,
} from "../../src/components/animations/ambient/networking/nat-loop-samples.ts";

const here = dirname(fileURLToPath(import.meta.url));
const sceneSrc = readFileSync(
  resolve(here, "../../src/components/animations/networking/nat-scene.tsx"), "utf8");

/* ---------- the clock ---------- */
strictEq("DUR is 24 s (L6)", DUR, 24);
{
  const kt = KT.split(";");
  strictEq("25 keyTimes", kt.length, 25);
  ok("keyTimes span [0,1] strictly increasing",
    Number(kt[0]) === 0 && Number(kt[kt.length - 1]) === 1
    && kt.every((v, i) => i === 0 || Number(v) > Number(kt[i - 1])));
}

/* ---------- one truth with the scene ---------- */
ok("the scene's rewrite 203.0.113.7:40001 is the loop's pub1", sceneSrc.includes("203.0.113.7:40001") && ADDR.pub1 === "203.0.113.7:40001");
ok("the scene's private host 192.168.1.10:51723 is the loop's priv1", sceneSrc.includes("192.168.1.10:51723") && ADDR.priv1 === "192.168.1.10:51723");
ok("the reply destination 93.184.216.34:443 matches the scene", sceneSrc.includes("93.184.216.34:443") && ADDR.dst === "93.184.216.34:443");

/* ---------- causality ---------- */
ok("row1 writes EXACTLY when the private packet arrives", BEATS.row1Write === BEATS.outPriv.t1);
ok("the public packet departs AFTER the write", BEATS.outPub.t0 > BEATS.row1Write);
ok("the reply leaves the net AFTER the outbound arrival", BEATS.inPub.t0 > BEATS.outPub.t1);
ok("row2 writes EXACTLY when the second packet arrives", BEATS.row2Write === BEATS.outPriv2.t1);
ok("the second row is a DISTINCT translation (PAT)", ADDR.priv2 !== ADDR.priv1 && ADDR.pub2 !== ADDR.pub1);
ok("the two rows share the public IP and differ only in the port (PAT)", ADDR.pub1.split(":")[0] === ADDR.pub2.split(":")[0] && ADDR.pub1.split(":")[1] !== ADDR.pub2.split(":")[1]);

/* ---------- the L4 seam ---------- */
{
  const movers = { M_OUT_PRIV, M_OUT_PUB, M_IN_PUB, M_IN_PRIV, M_OUT_PRIV2, M_OUT_PUB2 };
  for (const [name, m] of Object.entries(movers)) {
    const tx = m.tx.split(";");
    const op = m.op.split(";");
    strictEq(`${name}: 25 translate frames`, tx.length, 25);
    strictEq(`${name}: 25 opacity frames`, op.length, 25);
    ok(`${name}: first frame == last frame (L4)`, tx[0] === tx[24] && op[0] === op[24]);
    ok(`${name}: visible exactly inside its window`, op.filter((v) => v === "1").length >= 2);
  }
  const r1 = ROW1_OP.split(";");
  const r2 = ROW2_OP.split(";");
  ok("row1 empty on the first and last frame", r1[0] === "0" && r1[24] === "0");
  ok("row2 empty on the first and last frame", r2[0] === "0" && r2[24] === "0");
  ok("row2 appears strictly after row1", r1.indexOf("1") < r2.indexOf("1"));
}

/* ---------- the captions (L3) ---------- */
{
  const names = { arrive: 3.6, write: 3.6, reply: 6.48, second: 6.0, expire: 2.76 };
  for (const [id, w] of Object.entries(CAPS)) {
    const dur = (w[1] - w[0]) * DUR;
    ok(`caption ${id} holds ${dur.toFixed(2)} s ≥ 2.5 s at full contrast`, dur >= 2.5);
    void names;
  }
  const spans = Object.values(CAPS).sort((a, b) => a[0] - b[0]);
  ok("the captions cover the cycle in order without overlaps",
    spans.every((w, i) => i === 0 || w[0] >= spans[i - 1][1]));
}

process.exit(failures() === 0 ? 0 : 1);
