import { chromium } from "playwright";
const b = await chromium.launch();
for (const url of ["http://localhost:3000/en/networking/ports", "http://localhost:3000/en/networking/ports?mode=loop"]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  const acc = p.locator(".terms-accept");
  if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(300); }
  await p.waitForTimeout(800);
  const info = await p.evaluate(() => {
    const out = [];
    for (const svg of document.querySelectorAll("svg")) {
      const vb = svg.getAttribute("viewBox") || "";
      const r = svg.getBoundingClientRect();
      if (r.width > 30) out.push({ vb, w: +r.width.toFixed(1), h: +r.height.toFixed(1), scale: +(r.width / +vb.split(" ")[2]).toFixed(3) });
    }
    // biggest rendered text inside the biggest svg
    let best = null;
    for (const t of document.querySelectorAll("svg text, svg text tspan")) {
      const r = t.getBoundingClientRect();
      const fs = +getComputedStyle(t).fontSize.replace("px", "");
      if (r.width > 0 && (!best || fs * (r.width > 0 ? 1 : 1) > best.px)) best = { text: (t.textContent || "").trim().slice(0, 18), px: +fs.toFixed(1) };
    }
    return { svgs: out, biggestText: best };
  });
  console.log(url.replace("http://localhost:3000", ""), JSON.stringify(info));
  await p.close();
}
await b.close();
