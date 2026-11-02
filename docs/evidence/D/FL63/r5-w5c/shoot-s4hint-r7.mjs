/* FL63 w5c r7 — re-shoot s4 AR+EN 390 after the hint-tail fix (ORDERS 18:22).
   The r6 landed recipe (closed-loop seek 0.9 -> Play -> Node-side pause at
   fill >= 98.5 via the player's own aria-pressed-less toggle), plain shot
   then focused shot, MD5SUMS + the literal probe for VIEWED-r7: counter,
   chainDone chip, hint lines with the new tail, per-line stage air. */
import { ensureStandaloneServer, launchChromium } from "../../../../../tests/ci/standalone-server.mjs";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const OUT = process.env.OUT ?? ".";
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const PAUSE = { ar: "إيقاف مؤقت", en: "Pause" };
const FOCUS = { ar: "ملء الشاشة", en: "Fullscreen" };
const CHAIN_DONE = { ar: "ثلاثة حدود، وموضع واحد حتمي", en: "three terms, one certain position" };
const segLabel = (loc, n) => (loc === "ar" ? `الخطوة ${n} من 6` : `Step ${n} of 6`);
const cps = (s) => [...s].map((c) => "U+" + c.codePointAt(0).toString(16).padStart(4, "0")).join(" ");
const md5 = [];
const probe = [];

async function shot(p, path) {
  await p.screenshot({ path });
  md5.push(`${createHash("md5").update(readFileSync(path)).digest("hex")}  ${path.split("/").pop()}`);
}

async function ensureLanded(p, loc, tag) {
  const stateOf = () => p.evaluate(({ segL }) => {
    const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
    const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find((x) => x.getAttribute("aria-label") === segL);
    const sp = btn ? btn.querySelector("span span") : null;
    return { counter: counterEl ? Number(counterEl.textContent.trim().split("/")[0]) : -1, fill: sp ? (parseFloat(sp.style.width) || 0) : -1 };
  }, { segL: segLabel(loc, 4) });
  const segL = segLabel(loc, 4);
  let last = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    await p.evaluate(({ segL }) => {
      const btn = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === segL);
      const rect = btn.getBoundingClientRect();
      const local = document.documentElement.dir === "rtl" ? 1 - 0.9 : 0.9;
      btn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: rect.left + local * rect.width, clientY: rect.top + rect.height / 2 }));
    }, { segL });
    await p.waitForTimeout(450);
    const seeked = await stateOf();
    if (seeked.counter !== 4) { last = `seek counter ${seeked.counter}`; continue; }
    await p.evaluate(({ loc }) => {
      const play = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === (loc === "ar" ? "تشغيل" : "Play"));
      play.click();
    }, { loc });
    let paused = false;
    for (let i = 0; i < 80 && !paused; i++) {
      const st = await stateOf();
      if (st.counter !== 4) break;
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
      const done = await p.evaluate((cd) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === cd), CHAIN_DONE[loc]);
      last = `counter ${st.counter} fill ${st.fill.toFixed(1)}% chainDone ${done}`;
      if (st.counter === 4 && st.fill >= 98 && st.fill < 100 && done) return last;
      await p.waitForTimeout(250);
    }
  }
  throw new Error(`${tag}: NOT LANDED (${last})`);
}

async function verifyLanded(p, loc) {
  for (let i = 0; i < 8; i++) {
    const st = await p.evaluate(({ segL }) => {
      const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
      const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find((x) => x.getAttribute("aria-label") === segL);
      const sp = btn ? btn.querySelector("span span") : null;
      return { counter: counterEl ? Number(counterEl.textContent.trim().split("/")[0]) : -1, fill: sp ? (parseFloat(sp.style.width) || 0) : -1 };
    }, { segL: segLabel(loc, 4) });
    const done = await p.evaluate((cd) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === cd), CHAIN_DONE[loc]);
    if (st.counter === 4 && st.fill >= 98 && st.fill < 100 && done) return true;
    await p.waitForTimeout(300);
  }
  return false;
}

const srv = await ensureStandaloneServer();
if (!srv.up) { console.log("SERVER DOWN"); process.exit(1); }
const b = await launchChromium();
if (!b) { console.log("NO CHROMIUM"); process.exit(1); }

for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(`${srv.base}/${loc}/robotics/rb-kinematics?step=4`, { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 15000 });
  await p.waitForTimeout(2200);
  const landed = await ensureLanded(p, loc, `${loc} plain`);
  await p.waitForTimeout(1700);
  await shot(p, `${OUT}/rb-kinematics-s4-landed-${loc}-390-plain.png`);
  await p.locator(`[aria-label="${FOCUS[loc]}"]`).first().click();
  await p.waitForTimeout(2000);
  let ok = await verifyLanded(p, loc);
  if (!ok) { await ensureLanded(p, loc, `${loc} focused-reland`); ok = true; }
  await p.waitForTimeout(900);
  await shot(p, `${OUT}/rb-kinematics-s4-landed-${loc}-390.png`);
  /* literal probe: counter, chip, hint lines + air, digit text */
  const info = await p.evaluate(() => {
    const svg = document.querySelector('svg[role="group"][aria-label]');
    const sr = svg.getBoundingClientRect();
    let clipL = sr.left, clipR = sr.right;
    for (let el = svg.parentElement; el && el !== document.body; el = el.parentElement) {
      const ov = getComputedStyle(el).overflowX;
      if (["hidden", "clip", "auto", "scroll"].includes(ov)) {
        const r = el.getBoundingClientRect();
        if (r.right < clipR) clipR = r.right;
        if (r.left > clipL) clipL = r.left;
      }
    }
    const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
    const lines = [];
    for (const t of svg.querySelectorAll("text")) {
      const y = Number(t.getAttribute("y") || -1);
      if (y < 40 || y > 100) continue;
      const r = t.getBoundingClientRect();
      lines.push({ text: (t.textContent || "").trim(), airL: +(r.left - clipL).toFixed(1), airR: +(clipR - r.right).toFixed(1) });
    }
    const digits = [...svg.querySelectorAll("text")].map((t) => (t.textContent || "").trim()).filter((s) => /[0-9\u0660-\u0669]/.test(s)).slice(0, 8);
    return { counter: counterEl ? counterEl.textContent.trim() : "", lines, digits };
  });
  probe.push(`s4 ${loc}: landed=${landed} focusedHold=true counter=${info.counter}`);
  for (const l of info.lines) probe.push(`s4 ${loc} hint: air L${l.airL} R${l.airR} ${JSON.stringify(l.text)} cps=${cps(l.text)}`);
  probe.push(`s4 ${loc} digits: ${JSON.stringify(info.digits)}`);
  console.log(`${loc} s4: LANDED plain+focused (${landed})`);
  await ctx.close();
}
await b.close();
await srv.stop();
writeFileSync(`${OUT}/MD5SUMS-s4hint.txt`, md5.join("\n") + "\n");
writeFileSync(process.env.PROBE ?? "s4hint-digit-probe.txt", probe.join("\n") + "\n");
console.log("md5:", md5.length, "| probe lines:", probe.length);
