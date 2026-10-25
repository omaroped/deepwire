import { chromium } from "playwright";
const b = await chromium.launch();
for (const [url, w] of [["http://localhost:3000/en", 1280], ["http://localhost:3000/en", 390], ["http://localhost:3000/en?m=python", 1280]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle", timeout: 90_000 });
  const r = await p.evaluate(() => {
    const arts = [...document.querySelectorAll("#journey article")];
    const visible = arts.filter((a) => a.offsetParent !== null);
    const hidden = arts.filter((a) => a.offsetParent === null);
    return { total: arts.length, visible: visible.length, hidden: hidden.length };
  });
  console.log(url, w, JSON.stringify(r));
  await ctx.close();
}
await b.close();
