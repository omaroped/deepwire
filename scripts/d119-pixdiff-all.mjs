/* FL119 closure (w2c5, Director IM 18:30) — pixdiff of EVERY rb-fsm step
   AR+EN at 390×844 DPR2: the fresh frames-390/ shots (tip 4b4f070e,
   standalone of the split tree) vs the accepted frames-green/ set, all
   10 pairs, no skipping. Each pair reports its MD5 equality and a
   canvas pixel diff (threshold 8/255 channel, the AA noise floor).
   Proof shape: byte-identical cells report changed 0; the time-based
   animation cells (s2 halo, s3 ping, s4 ride lane) report their known
   phase diffs confined to those surfaces — never the pills, labels,
   arrows, panel head/hints/narration (LAYOUT).
   Output: docs/evidence/D/FL119/w2c5/frames-390/pixdiff-all-390.json */
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const GREEN2 = "docs/evidence/D/FL119/w2c5/frames-390";
const ACC = "docs/evidence/D/FL63-FSM/frames-green";
const PAIRS = [];
for (const lang of ["ar", "en"]) for (let s = 1; s <= 5; s++) PAIRS.push([lang, s]);

const md5 = (b) => createHash("md5").update(b).digest("hex");
const browser = await chromium.launch({ timeout: 30_000 });
const page = await browser.newPage();
const results = [];

for (const [lang, step] of PAIRS) {
  const a = readFileSync(resolve(ACC, `rbfsm-${lang}-390-s${step}-after.png`));
  const b = readFileSync(resolve(GREEN2, `rbfsm-${lang}-390-s${step}-split.png`));
  const same = md5(a) === md5(b);
  const out = await page.evaluate(async ([b64a, b64b]) => {
    const img = (b64) => new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = `data:image/png;base64,${b64}`;
    });
    const [ia, ib] = await Promise.all([img(b64a), img(b64b)]);
    if (ia.width !== ib.width || ia.height !== ib.height) return { error: `size mismatch` };
    const ca = document.createElement("canvas");
    ca.width = ia.width; ca.height = ia.height;
    const cb = document.createElement("canvas");
    cb.width = ib.width; cb.height = ib.height;
    const xa = ca.getContext("2d"), xb = cb.getContext("2d");
    xa.drawImage(ia, 0, 0); xb.drawImage(ib, 0, 0);
    const da = xa.getImageData(0, 0, ia.width, ia.height).data;
    const db = xb.getImageData(0, 0, ib.width, ib.height).data;
    let n = 0;
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (let y = 0; y < ia.height; y++) {
      for (let x = 0; x < ia.width; x++) {
        const p = (y * ia.width + x) * 4;
        if (Math.abs(da[p] - db[p]) >= 8 || Math.abs(da[p + 1] - db[p + 1]) >= 8 || Math.abs(da[p + 2] - db[p + 2]) >= 8 || Math.abs(da[p + 3] - db[p + 3]) >= 8) {
          n++;
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
    }
    return { w: ia.width, h: ia.height, changed: n, bbox: n ? { x0, y0, x1, y1 } : null };
  }, [a.toString("base64"), b.toString("base64")]);
  results.push({ lang, step, md5Equal: same, ...out });
  console.log(`${lang} s${step}: md5Equal=${same} changed=${out.changed ?? out.error}`);
}

writeFileSync(resolve(GREEN2, "pixdiff-all-390.json"), JSON.stringify({ threshold: 8, accepted: ACC, fresh: GREEN2, pairs: results }, null, 2));
await browser.close();
