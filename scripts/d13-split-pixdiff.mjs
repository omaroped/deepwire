/* D13-SPLIT pixel proof — for the rb-fsm 390 cells whose MD5 differs from
   the accepted frames-green set (the steps with time-based mid-flight
   animations at capture), diff the accepted vs split PNGs on a canvas and
   report the changed-pixel count + bounding box. Proof shape: the bbox
   must sit in the chip-ride lane / radar-ping region (animation PHASE),
   never on the pills, strips, rover, box, map arrows or captions
   (LAYOUT). The other cells are MD5-identical, no diff needed.
   16:0xZ refresh: re-run for ar/en s2+s3+s4 — the second shooter pass
   overwrote those bytes after the first MD5SUMS.txt was written, so the
   stale 4-pair set (s3+s4 only) is superseded by this 6-pair run.
   Output: docs/evidence/D/FL63-FSM/frames-green2/pixdiff.json */
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const DIR = "docs/evidence/D/FL63-FSM";
const PAIRS = [
  ["ar", 2],
  ["ar", 3],
  ["ar", 4],
  ["en", 2],
  ["en", 3],
  ["en", 4],
];

const browser = await chromium.launch({ timeout: 30_000 });
const page = await browser.newPage();
const results = [];

for (const [lang, step] of PAIRS) {
  const a = readFileSync(resolve(DIR, "frames-green", `rbfsm-${lang}-390-s${step}-after.png`));
  const b = readFileSync(resolve(DIR, "frames-green2", `rbfsm-${lang}-390-s${step}-split.png`));
  const out = await page.evaluate(async ([b64a, b64b]) => {
    const img = (b64) => new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = `data:image/png;base64,${b64}`;
    });
    const [ia, ib] = await Promise.all([img(b64a), img(b64b)]);
    if (ia.width !== ib.width || ia.height !== ib.height) return { error: `size mismatch ${ia.width}x${ia.height} vs ${ib.width}x${ib.height}` };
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
        /* DPR2 shot: count a pixel changed if any channel moves ≥ 8 (AA noise floor) */
        if (Math.abs(da[p] - db[p]) >= 8 || Math.abs(da[p + 1] - db[p + 1]) >= 8 || Math.abs(da[p + 2] - db[p + 2]) >= 8 || Math.abs(da[p + 3] - db[p + 3]) >= 8) {
          n++;
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
    }
    return { w: ia.width, h: ia.height, changed: n, bbox: n ? { x0, y0, x1, y1 } : null };
  }, [a.toString("base64"), b.toString("base64")]);
  results.push({ lang, step, ...out });
  console.log(`${lang} s${step}: ${JSON.stringify(out)}`);
}

writeFileSync(resolve(DIR, "frames-green2", "pixdiff.json"), JSON.stringify({ threshold: 8, pairs: results }, null, 2));
await browser.close();
