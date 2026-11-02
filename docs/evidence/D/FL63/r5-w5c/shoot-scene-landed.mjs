/* FL63 w5c r5 — shoot-scene-landed.mjs (ORDERS 10:17 item 1).
   The r4 s6 frames caught the DEEP-LINK BIRTH state (player paused,
   stepT 0): the counter drew «٣»/3 and all six chips were dimmed.
   This harness LANDS the scene before shooting: goto ?step=6, click
   the player's own Play button, then POLL the stage DOM until the
   landed state — the big counter draws ٦/6, all six pair chips
   x·y·z·R·P·Y are lit (no dim ancestor g[opacity="0.22"]), and the
   verdict chip is drawn (stepT > 0.88) — settle, shoot plain, focus
   (the stage's own fullscreen affordance), re-verify, shoot focused.
   Also emits the r2 digit-probe protocol (code points + fonts) for
   the counter and readout as drawn. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const OUT = process.env.OUT ?? ".";
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const COUNTER = { ar: "\u0666", en: "6" };
const VERDICT = { ar: "ستة مفاصل تمنح موضعًا واتجاهًا معًا", en: "six joints give position and orientation" };
const CHIPS = ["x", "y", "z", "R", "P", "Y"];
const PLAY = { ar: "تشغيل", en: "Play" };
const FOCUS = { ar: "ملء الشاشة", en: "Fullscreen" };
const cps = (s) => [...s].map((c) => "U+" + c.codePointAt(0).toString(16).padStart(4, "0")).join(" ");
const md5 = [];
const probe = [];

async function shot(p, path) {
  await p.screenshot({ path });
  const buf = readFileSync(path);
  md5.push(`${createHash("md5").update(buf).digest("hex")}  ${path.split("/").pop()}`);
}

const b = await chromium.launch();
for (const loc of ["ar", "en"]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
  const p = await ctx.newPage();
  await p.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=6`, { waitUntil: "load", timeout: 30000 });
  await p.waitForSelector("[role=dialog]", { timeout: 15000 });
  await p.waitForTimeout(2500);
  await shot(p, `${OUT}/rb-kinematics-s6-birth-${loc}-390-plain.png`);
  /* land it: the player's own Play, then poll the stage DOM */
  await p.locator(`[aria-label="${PLAY[loc]}"]`).first().click();
  const check = () => p.evaluate(({ counter, verdict, chips }) => {
    const texts = [...document.querySelectorAll("svg text")].map((t) => (t.textContent || "").trim());
    const lit = {};
    for (const c of chips) {
      const els = [...document.querySelectorAll("svg text")].filter((t) => (t.textContent || "").trim() === c);
      lit[c] = els.length > 0 && els.every((el) => !el.closest('g[opacity="0.22"]'));
    }
    return {
      counterOk: texts.includes(counter),
      counterDrawn: texts.filter((t) => t === counter).length,
      chips: lit,
      allLit: chips.every((c) => lit[c]),
      verdictOk: texts.includes(verdict),
    };
  }, { counter: COUNTER[loc], verdict: VERDICT[loc], chips: CHIPS });
  let st = null;
  let landed = false;
  for (let i = 0; i < 150; i++) {
    st = await check();
    if (st.counterOk && st.allLit && st.verdictOk) { landed = true; break; }
    await p.waitForTimeout(300);
  }
  if (!landed) {
    console.error(`${loc}: NOT LANDED after 45s — ${JSON.stringify(st)}`);
    await ctx.close();
    process.exit(1);
  }
  await p.waitForTimeout(1700); /* stamp + verdict keyframes settle */
  await shot(p, `${OUT}/rb-kinematics-s6-landed-${loc}-390-plain.png`);
  /* focus with the stage's own affordance, re-verify (state lives in the
     player hook above the frame, so the landed state must survive), shoot */
  await p.locator(`[aria-label="${FOCUS[loc]}"]`).first().click();
  await p.waitForTimeout(2200);
  const st2 = await check();
  if (!(st2.counterOk && st2.allLit && st2.verdictOk)) {
    console.error(`${loc}: focused view NOT landed — ${JSON.stringify(st2)}`);
    await ctx.close();
    process.exit(1);
  }
  await p.waitForTimeout(900);
  await shot(p, `${OUT}/rb-kinematics-s6-landed-${loc}-390.png`);
  /* digit probe protocol (r2): every svg text carrying a digit or arrow */
  const info = await p.evaluate(() => {
    const out = [];
    for (const t of document.querySelectorAll("svg text")) {
      const s = (t.textContent || "").trim();
      if (!s || !/[0-9\u0660-\u0669\u2190\u2192]/.test(s)) continue;
      const cs = getComputedStyle(t);
      out.push({ text: s, ff: cs.fontFamily, fvs: cs.fontFeatureSettings, fvn: cs.fontVariantNumeric });
    }
    return out;
  });
  for (const r of info) probe.push(`${loc}: text=${JSON.stringify(r.text)} | cps=${cps(r.text)} | font=${r.ff} | font-feature-settings=${r.fvs} | font-variant-numeric=${r.fvn}`);
  console.log(`${loc}: LANDED counter=${COUNTER[loc]} allLit=true verdict=true | svg-digit-texts=${info.length}`);
  await ctx.close();
}
await b.close();
writeFileSync(`${OUT}/MD5SUMS.txt`, md5.join("\n") + "\n");
writeFileSync(process.env.PROBE ?? "s6-landed-digit-probe.txt", probe.join("\n") + "\n");
console.log("md5 lines:", md5.length, "| probe lines:", probe.length);
