/* FL63 w5c r6b — shoot-s4-pair-fix.mjs: the s4 chainDone pair got the s6
   verdict treatment (w pinned 262, check 310 → 328) after the EN pill's rim
   reached the check (the ORDERS 15:03 defect class, found while viewing the
   fleet frames). Same landing recipe as shoot-landed-fleet.mjs: dispatch
   seek to raw 0.9, the player's own Play, Node-side pause at fill >= 98.5 %
   (the player's own toggle — aria-pressed filter excludes the settings
   pause), verify the chainDone marker, settle, shoot plain + focused, and
   probe the pair air AS DRAWN. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100";
const OUT = process.env.OUT ?? ".";
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const CHAIN_DONE = { ar: "ثلاثة حدود، وموضع واحد حتمي", en: "three terms, one certain position" };
const FOCUS = { ar: "ملء الشاشة", en: "Fullscreen" };
const PAUSE = { ar: "إيقاف مؤقت", en: "Pause" };
const segLabel = (loc, n) => (loc === "ar" ? `الخطوة ${n} من 6` : `Step ${n} of 6`);
const md5 = [];
const probe = [];
const shot = async (p, path) => {
  await p.screenshot({ path });
  md5.push(`${createHash("md5").update(readFileSync(path)).digest("hex")}  ${path.split("/").pop()}`);
};
const b = await chromium.launch();
for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=4`, { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 15000 });
  await p.waitForTimeout(2200);
  const segL = segLabel(loc, 4);
  await p.evaluate(({ segL }) => {
    const btn = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === segL);
    const rect = btn.getBoundingClientRect();
    const local = document.documentElement.dir === "rtl" ? 1 - 0.9 : 0.9;
    btn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: rect.left + local * rect.width, clientY: rect.top + rect.height / 2 }));
  }, { segL });
  await p.waitForTimeout(450);
  await p.evaluate(({ playLabel }) => {
    const play = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === playLabel);
    play.click();
  }, { playLabel: loc === "ar" ? "تشغيل" : "Play" });
  let paused = false;
  for (let i = 0; i < 80 && !paused; i++) {
    const st = await p.evaluate(({ segL }) => {
      const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find((x) => x.getAttribute("aria-label") === segL);
      const sp = btn ? btn.querySelector("span span") : null;
      return sp ? (parseFloat(sp.style.width) || 0) : -1;
    }, { segL });
    if (st >= 98.5) {
      await p.evaluate(({ pauseLabel }) => {
        const toggle = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === pauseLabel && b.getAttribute("aria-pressed") == null);
        toggle.click();
      }, { pauseLabel: PAUSE[loc] });
      paused = true;
      break;
    }
    await p.waitForTimeout(40);
  }
  if (!paused) throw new Error(`${loc}: never reached 98.5`);
  const mk = await p.evaluate(({ chainDone }) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === chainDone), { chainDone: CHAIN_DONE[loc] });
  if (!mk) throw new Error(`${loc}: chainDone not drawn`);
  await p.waitForTimeout(1700);
  await shot(p, `${OUT}/rb-kinematics-s4-landed-${loc}-390-plain.png`);
  await p.locator(`[aria-label="${FOCUS[loc]}"]`).first().click();
  await p.waitForTimeout(2000);
  const mk2 = await p.evaluate(({ chainDone }) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === chainDone), { chainDone: CHAIN_DONE[loc] });
  if (!mk2) throw new Error(`${loc}: focused lost chainDone`);
  await p.waitForTimeout(900);
  await shot(p, `${OUT}/rb-kinematics-s4-landed-${loc}-390.png`);
  const pair = await p.evaluate(() => {
    const chip = [...document.querySelectorAll("svg rect")].find((r) => {
      const t = r.closest("g")?.querySelector("text");
      const s = (t?.textContent || "").trim();
      return s === "three terms, one certain position" || s === "ثلاثة حدود، وموضع واحد حتمي";
    });
    const check = [...document.querySelectorAll("svg g.dw-elev circle[r='11']")].find((c) => (c.closest("g")?.getAttribute("transform") || "").includes("scale(0.83333"));
    if (!chip || !check) return null;
    const ct = chip.getCTM().a;
    const cb = chip.getBoundingClientRect();
    const kb = check.getBoundingClientRect();
    return { chipRectAttrW: Number(chip.getAttribute("width")), chipDrawnW: +(cb.width / ct).toFixed(1), pairGapUnits: +((kb.left - cb.right) / ct).toFixed(2) };
  });
  probe.push(`s4 ${loc}: chainDone-pair-as-drawn=${JSON.stringify(pair)}`);
  console.log(`${loc} s4: LANDED plain+focused pair=${JSON.stringify(pair)}`);
  await ctx.close();
}
await b.close();
writeFileSync(`${OUT}/MD5SUMS-s4.txt`, md5.join("\n") + "\n");
writeFileSync(`${OUT}/s4-pair-probe.txt`, probe.join("\n") + "\n");
