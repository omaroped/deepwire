import { chromium } from "playwright";
const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"state":{"accepted":true},"version":1}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;
const browser = await chromium.launch();
for (const [W, H] of [[360, 740], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4173/ar/networking/router-switch?step=3", { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(3500);
  const r = await page.evaluate(() => {
    const svg = [...document.querySelectorAll("svg")]
      .filter((s) => (s.viewBox?.baseVal?.width ?? 0) >= 400 && s.querySelector("text.svg-lbl"))
      .sort((a, b) => b.querySelectorAll("text.svg-lbl").length - a.querySelectorAll("text.svg-lbl").length)[0];
    const pill = [...svg.querySelectorAll("rect")].find((q) => Number(q.getAttribute("height")) === 54 && Number(q.getAttribute("rx")) === 27 && Number(q.getAttribute("y")) > 300);
    const chain = [];
    for (let n = svg.parentElement; n && chain.length < 6; n = n.parentElement) {
      const cs = getComputedStyle(n);
      const b = n.getBoundingClientRect();
      chain.push({ tag: n.tagName.toLowerCase(), cls: (n.className?.baseVal ?? n.className ?? "").toString().slice(0, 40), top: Math.round(b.top), bottom: Math.round(b.bottom), overflow: cs.overflow, h: cs.height.slice(0, 14), maxH: cs.maxHeight.slice(0, 14), aspect: cs.aspectRatio.slice(0, 12) });
    }
    /* is the pill's center actually visible? elementFromPoint probe */
    const pb = pill.getBoundingClientRect();
    const cx = pb.left + pb.width / 2, cy = pb.top + pb.height / 2;
    window.scrollTo(0, 0);
    const el = document.elementFromPoint(cx, cy);
    return { chain, pillCenter: { cx: Math.round(cx), cy: Math.round(cy) }, hit: el ? el.tagName + "." + (el.className?.baseVal ?? el.className ?? "").toString().slice(0, 24) : "none" };
  });
  console.log(W, JSON.stringify(r, null, 1));
  await ctx.close();
}
await browser.close();
