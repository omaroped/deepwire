/* D19 w6 — visibility + font correlation: when does the learner-visible
   overview text actually paint, and which @font-face was it waiting for? */
import { chromium } from "playwright";
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3123";
const route = process.argv[2] || "/ar/networking/nat";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const client = await page.context().newCDPSession(page);
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6384 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await page.addInitScript(() => {
  window.__fontEvents = [];
  try {
    document.fonts.addEventListener("loadingdone", (e) => {
      for (const f of e.fontfaces ?? []) {
        window.__fontEvents.push({
          t: Math.round(performance.now()),
          family: f.family, weight: f.weight, display: f.display, status: f.status,
        });
      }
    });
    document.fonts.addEventListener("loading", (e) => {
      for (const f of e.fontfaces ?? []) {
        window.__fontEvents.push({
          t: Math.round(performance.now()),
          loading: true, family: f.family, weight: f.weight, display: f.display,
        });
      }
    });
  } catch {}
});
await page.goto(BASE + route, { waitUntil: "commit", timeout: 90_000 });

/* poll the first big paragraph's paint state every 250 ms for 7 s */
const snaps = [];
for (let i = 0; i < 28; i++) {
  await page.waitForTimeout(250);
  const s = await page.evaluate(() => {
    const ps = [...document.querySelectorAll("p")];
    const p = ps.find((x) => (x.textContent || "").includes("يملك عنوان") && x.closest("article") === null)
      ?? ps.find((x) => (x.textContent || "").includes("يملك عنوان"));
    if (!p) return { found: false };
    const r = p.getBoundingClientRect();
    const cs = getComputedStyle(p);
    return {
      found: true, hidden: p.closest("article") !== null,
      t: Math.round(performance.now()),
      top: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width),
      vis: p.checkVisibility(), opacity: cs.opacity, display: cs.display,
      font: cs.fontFamily.slice(0, 40), weight: cs.fontWeight,
      inVp: r.top < innerHeight && r.bottom > 0,
    };
  });
  snaps.push(s);
  /* stop early once visible-in-viewport with opacity 1 */
  if (s.found && !s.hidden && s.vis && s.opacity === "1" && s.inVp && snaps.length > 2) break;
}
console.log("poll of the overview <p> (hidden=inside SEO article):");
for (const s of snaps) console.log(" ", JSON.stringify(s));
const fonts = await page.evaluate(() => window.__fontEvents);
console.log("font events (t, family, weight, display, status):");
for (const f of fonts) console.log(" ", JSON.stringify(f));
await browser.close();
