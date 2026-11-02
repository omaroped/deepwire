/* FL63 w5c r7 — measure hint air in the FOCUSED (shipped) state. */
import { ensureStandaloneServer, launchChromium } from "../../../../../tests/ci/standalone-server.mjs";
const srv = await ensureStandaloneServer();
if (!srv.up) { console.log("SERVER DOWN"); process.exit(1); }
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const b = await launchChromium();
for (const loc of ["en", "ar"]) {
  for (const width of [390, 360]) {
    const ctx = await b.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
    const p = await ctx.newPage();
    await p.goto(`${srv.base}/${loc}/robotics/rb-kinematics?step=4`, { waitUntil: "load", timeout: 30000 });
    await p.waitForSelector("[role=dialog]", { timeout: 15000 });
    await p.waitForTimeout(1500);
    const focusLabel = loc === "ar" ? "ملء الشاشة" : "Fullscreen";
    await p.locator(`[aria-label="${focusLabel}"]`).first().click();
    await p.waitForTimeout(2000);
    const r = await p.evaluate(() => {
      const svg = document.querySelector('svg[role="group"][aria-label]');
      const holder = svg?.closest(".dw-stage-holder") ?? svg?.parentElement;
      const sr = svg.getBoundingClientRect();
      const hr = holder?.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const k = sr.width / 390;
      const lines = [];
      for (const t of svg.querySelectorAll("text")) {
        const y = Number(t.getAttribute("y") || -1);
        if (y < 40 || y > 100) continue;
        const tr = t.getBoundingClientRect();
        lines.push({
          text: (t.textContent || "").trim(), wUnits: +(tr.width / k).toFixed(1),
          airSvgL: +(tr.left - sr.left).toFixed(2), airSvgR: +(sr.right - tr.right).toFixed(2),
          airVpL: +(tr.left).toFixed(2), airVpR: +(vw - tr.right).toFixed(2),
        });
      }
      return { svgW: +sr.width.toFixed(1), svgH: +sr.height.toFixed(1), svgL: +sr.left.toFixed(1), svgR: +sr.right.toFixed(1), holderW: hr ? +hr.width.toFixed(1) : null, holderR: hr ? +hr.right.toFixed(1) : null, vw, lines };
    });
    console.log(`${loc} ${width} FOCUSED: svg ${r.svgW}x${r.svgH} left=${r.svgL} right=${r.svgR} holderW=${r.holderW} holderR=${r.holderR} vw=${r.vw}`);
    for (const l of r.lines) console.log(`   w=${l.wUnits}u airSvgL=${l.airSvgL} airSvgR=${l.airSvgR} | fromVpL=${l.airVpL} toVpR=${l.airVpR} ${JSON.stringify(l.text)}`);
    await ctx.close();
  }
}
await b.close();
await srv.stop();
console.log("FOCUS PROBE DONE");
