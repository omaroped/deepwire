import { chromium } from "playwright";
const b = await chromium.launch();
async function ancestors(url) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(5000);
  const out = await p.evaluate(() => {
    const svg = [...document.querySelectorAll("svg[viewBox='0 0 390 680']")][0];
    if (!svg) return "NO SVG";
    const chain = [];
    let el = svg;
    for (let i = 0; i < 8 && el; i++) {
      const r = el.getBoundingClientRect();
      const st = getComputedStyle(el);
      chain.push({ tag: el.tagName + (el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""), w: Math.round(r.width), h: Math.round(r.height), disp: st.display, pos: st.position, ov: st.overflow, ar: st.aspectRatio });
      el = el.parentElement;
    }
    return chain;
  });
  console.log(url.replace("http://localhost:3100", ""));
  console.log(JSON.stringify(out, null, 1));
  await p.close();
}
await ancestors("http://localhost:3100/en/python/py-functions?step=3");
await ancestors("http://localhost:3100/en/python/py-variables?step=2");
await b.close();
