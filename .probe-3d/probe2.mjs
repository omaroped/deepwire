import { chromium } from "playwright";
const b = await chromium.launch();
async function probe(url, w, h) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e).slice(0, 80)));
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(4000);
  const out = await p.evaluate(() => {
    return [...document.querySelectorAll("svg[viewBox]")].map((s) => {
      const r = s.getBoundingClientRect();
      return { vb: s.getAttribute("viewBox"), w: Math.round(r.width), h: Math.round(r.height) };
    }).filter((o) => Number(o.vb.split(" ")[2]) > 100);
  });
  console.log(url.replace("http://localhost:3100", ""), `${w}x${h}`, JSON.stringify(out), "pageerrors:", errs.length, errs[0] ?? "");
  await p.close();
}
await probe("http://localhost:3100/en/python/py-functions?step=3", 390, 844);
await probe("http://localhost:3100/en/python/py-variables?step=2", 390, 844);
await probe("http://localhost:3100/en/python/py-functions?step=3", 1280, 800);
await b.close();
