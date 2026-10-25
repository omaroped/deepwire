import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3100/en/python/py-functions?step=4", { waitUntil: "domcontentloaded", timeout: 45000 });
await p.waitForTimeout(1500);
const acc = p.locator(".terms-accept");
if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(300); }
await p.waitForTimeout(1800);
const res = await p.evaluate(() => {
  const svgs = [...document.querySelectorAll('[role="dialog"] svg[viewBox]')];
  let best = null, bestArea = 0;
  for (const s of svgs) {
    const [, , w, h] = (s.getAttribute("viewBox") ?? "0 0 0 0").split(/\s+/).map(Number);
    if (w * h > bestArea) { bestArea = w * h; best = s; }
  }
  const texts = [...best.querySelectorAll("text")].filter((t) => (t.textContent ?? "").trim());
  const eff = (el) => { let op = 1, n = el; while (n && n.nodeType === 1) { op *= Number(getComputedStyle(n).opacity); n = n.parentElement; } return op; };
  const boxes = texts.map((t) => ({ t: (t.textContent ?? "").slice(0, 26), r: t.getBoundingClientRect(), o: eff(t) }));
  const out = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].r, c = boxes[j].r;
    const ix = Math.max(0, Math.min(a.right, c.right) - Math.max(a.left, c.left));
    const iy = Math.max(0, Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top));
    const inter = ix * iy;
    const min = Math.min(a.width * a.height, c.width * c.height);
    if (inter > 0.2 * min && min > 0 && boxes[i].o >= 0.35 && boxes[j].o >= 0.35) out.push([boxes[i].t, boxes[j].t, (inter / min).toFixed(2), { ax: Math.round(boxes[i].r.x), ay: Math.round(boxes[i].r.y), aw: Math.round(boxes[i].r.width), bx: Math.round(boxes[j].r.x), by: Math.round(boxes[j].r.y), bw: Math.round(boxes[j].r.width) }]);
  }
  return out;
});
console.log(JSON.stringify(res, null, 1));
await b.close();
