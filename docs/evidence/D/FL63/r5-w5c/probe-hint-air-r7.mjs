/* FL63 w5c r7 pre-law probe — hint line air, robust (crash-resilient). */
import { ensureStandaloneServer, launchChromium } from "../../../../../tests/ci/standalone-server.mjs";

const srv = await ensureStandaloneServer();
if (!srv.up) { console.log("SERVER DOWN", srv.logs.slice(-8).join("")); process.exit(1); }
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const ONLY = process.env.PROBE_LOCS ? process.env.PROBE_LOCS.split(",") : ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5, 6];

async function measure(b, loc, width, step) {
  const ctx = await b.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(`${srv.base}/${loc}/robotics/rb-kinematics?step=${step}`, { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 15000 });
  await p.waitForTimeout(1500);
  const rows = await p.evaluate(() => {
    const svg = document.querySelector('svg[role="group"][aria-label]');
    if (!svg) return null;
    const sr = svg.getBoundingClientRect();
    const k = sr.width / 390;
    const out = [];
    for (const t of svg.querySelectorAll("text")) {
      const y = Number(t.getAttribute("y") || -1);
      if (y < 40 || y > 100) continue;
      const r = t.getBoundingClientRect();
      out.push({ text: (t.textContent || "").trim(), y, wUnits: +(r.width / k).toFixed(1), airLpx: +(r.left - sr.left).toFixed(2), airRpx: +(sr.right - r.right).toFixed(2) });
    }
    return { scale: +k.toFixed(4), lines: out };
  });
  await ctx.close();
  return rows;
}

let b = await launchChromium();
if (!b) { console.log("NO CHROMIUM"); process.exit(1); }
for (const loc of ONLY) {
  for (const width of [390, 360]) {
    for (const step of STEPS) {
      for (let att = 0; att < 2; att++) {
        try {
          if (!b.isConnected()) { await b.close().catch(() => {}); b = await launchChromium(); }
          const rows = await measure(b, loc, width, step);
          const worst = (rows?.lines || []).reduce((m, l) => Math.min(m, l.airLpx, l.airRpx), 999);
          const widest = (rows?.lines || []).reduce((m, l) => Math.max(m, l.wUnits), 0);
          console.log(`${loc} ${width} s${step}: scale=${rows?.scale} lines=${rows?.lines.length} minAirPx=${worst} widestU=${widest}`);
          for (const l of rows?.lines || []) console.log(`   y${l.y} w=${l.wUnits}u airL=${l.airLpx} airR=${l.airRpx} ${JSON.stringify(l.text)}`);
          break;
        } catch (e) {
          console.log(`${loc} ${width} s${step}: attempt${att} ERR ${String(e).split("\n")[0]}`);
          try { await b.close(); } catch {}
          b = await launchChromium();
          if (att === 1) console.log(`${loc} ${width} s${step}: FAILED-TWICE`);
        }
      }
    }
  }
}
await b.close().catch(() => {});
await srv.stop();
console.log("PROBE DONE");
