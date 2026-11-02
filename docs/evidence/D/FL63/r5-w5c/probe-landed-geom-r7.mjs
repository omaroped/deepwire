/* FL63 w5c r7 — reproduce the SHIPPED state: land s4 via the r6 recipe,
   then dump svg/text/ancestor geometry plain + focused. */
import { chromium } from "playwright";
import { ensureStandaloneServer } from "../../../../../tests/ci/standalone-server.mjs";
const srv = await ensureStandaloneServer();
if (!srv.up) { console.log("SERVER DOWN"); process.exit(1); }
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const PAUSE = { ar: "إيقاف مؤقت", en: "Pause" };
const segLabel = (loc, n) => (loc === "ar" ? `الخطوة ${n} من 6` : `Step ${n} of 6`);

async function ensureLanded(p, loc, step) {
  const stateOf = () => p.evaluate(({ segL }) => {
    const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
    const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find((x) => x.getAttribute("aria-label") === segL);
    const sp = btn ? btn.querySelector("span span") : null;
    return { counter: counterEl ? Number(counterEl.textContent.trim().split("/")[0]) : -1, fill: sp ? (parseFloat(sp.style.width) || 0) : -1 };
  }, { segL: segLabel(loc, step) });
  const segL = segLabel(loc, step);
  for (let attempt = 0; attempt < 3; attempt++) {
    await p.evaluate(({ segL }) => {
      const btn = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === segL);
      const rect = btn.getBoundingClientRect();
      const local = document.documentElement.dir === "rtl" ? 1 - 0.9 : 0.9;
      btn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: rect.left + local * rect.width, clientY: rect.top + rect.height / 2 }));
    }, { segL });
    await p.waitForTimeout(450);
    const seeked = await stateOf();
    if (seeked.counter !== step) continue;
    await p.evaluate(({ loc }) => {
      const play = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === (loc === "ar" ? "تشغيل" : "Play"));
      play.click();
    }, { loc });
    let paused = false;
    for (let i = 0; i < 80 && !paused; i++) {
      const st = await stateOf();
      if (st.counter !== step) break;
      if (st.fill >= 98.5) {
        await p.evaluate(({ pauseLabel }) => {
          const toggle = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === pauseLabel && b.getAttribute("aria-pressed") == null);
          toggle.click();
        }, { pauseLabel: PAUSE[loc] });
        paused = true;
        break;
      }
      await p.waitForTimeout(40);
    }
    for (let i = 0; i < 10; i++) {
      const st = await stateOf();
      if (st.counter === step && st.fill >= 98 && st.fill < 100) return `counter ${st.counter} fill ${st.fill.toFixed(1)}%`;
      await p.waitForTimeout(250);
    }
  }
  throw new Error("NOT LANDED");
}

async function geom(p, tag) {
  const r = await p.evaluate(() => {
    const svg = document.querySelector('svg[role="group"][aria-label]');
    const sr = svg.getBoundingClientRect();
    const k = sr.width / 390;
    const lines = [];
    for (const t of svg.querySelectorAll("text")) {
      const y = Number(t.getAttribute("y") || -1);
      if (y < 40 || y > 100) continue;
      const tr = t.getBoundingClientRect();
      lines.push({ text: (t.textContent || "").trim(), wUnits: +(tr.width / k).toFixed(1), airL: +(tr.left - sr.left).toFixed(2), airR: +(sr.right - tr.right).toFixed(2) });
    }
    const chain = [];
    let el = svg;
    while (el && el !== document.body) {
      const cs = getComputedStyle(el);
      if (cs.overflow !== "visible" || el.tagName === "svg") chain.push({ tag: el.tagName + "." + String(el.className.baseVal ?? el.className).slice(0, 40), rect: (({ left, right, width }) => ({ left: +left.toFixed(1), right: +right.toFixed(1), width: +width.toFixed(1) }))(el.getBoundingClientRect()) });
      el = el.parentElement;
    }
    return { svgW: +sr.width.toFixed(1), svgL: +sr.left.toFixed(1), svgR: +sr.right.toFixed(1), lines, chain };
  });
  console.log(`${tag}: svg w=${r.svgW} left=${r.svgL} right=${r.svgR}`);
  for (const l of r.lines) console.log(`   w=${l.wUnits}u airL=${l.airL} airR=${l.airR} ${JSON.stringify(l.text.slice(0, 44))}`);
  for (const c of r.chain) console.log(`   clipper? ${c.tag} right=${c.rect.right} w=${c.rect.width}`);
}

const b = await chromium.launch();
for (const loc of ["en"]) {
  for (const width of [390, 360]) {
    const ctx = await b.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
    const p = await ctx.newPage();
    await p.goto(`${srv.base}/${loc}/robotics/rb-kinematics?step=4`, { waitUntil: "load", timeout: 30000 });
    await p.waitForSelector("[role=dialog]", { timeout: 15000 });
    await p.waitForTimeout(2000);
    const landed = await ensureLanded(p, loc, 4);
    await p.waitForTimeout(1500);
    await geom(p, `${loc} ${width} LANDED-plain (${landed})`);
    await p.locator(`[aria-label="${loc === "ar" ? "ملء الشاشة" : "Fullscreen"}"]`).first().click();
    await p.waitForTimeout(2000);
    await geom(p, `${loc} ${width} LANDED-focused`);
    await ctx.close();
  }
}
await b.close();
await srv.stop();
console.log("LANDED GEOM DONE");
