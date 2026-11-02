/* FL63 w5c r8 — shoot-s6hint-r8.mjs (ORDERS 21:40, the s6 leg).
   The rb-kinematics-s6-hint-air law (born RED law-red-r8.txt) forced the EN
   s5Hint restructure (commit 885701ea); this harness shoots the FIXED landed
   state over the production standalone: goto ?step=6, the player's own Play,
   poll until the big counter draws ٦/6, all six pair chips x·y·z·R·P·Y are
   lit (no dim g[opacity="0.22"] ancestor) and the verdict chip is drawn —
   settle, shoot plain; focus with the stage's own fullscreen affordance,
   re-verify the landed state survives, shoot focused. The law's cell grid:
   AR+EN x 390 AND 360 x plain+focused = 8 frames. Emits the r2 digit-probe
   protocol (textContent + U+ codepoints + fonts) for the hint lines, the
   verdict chip and every digit/arrow svg text, plus MD5SUMS. */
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
const WIDTHS = [390, 360];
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
  for (const width of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
    const p = await ctx.newPage();
    await p.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=6`, { waitUntil: "load", timeout: 30000 });
    await p.waitForSelector("[role=dialog]", { timeout: 15000 });
    await p.waitForTimeout(2500);
    /* land it: the player's own Play, then poll the stage DOM (r5 recipe) */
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
        chips: lit,
        allLit: chips.every((c) => lit[c]),
        verdictOk: texts.includes(verdict),
      };
    }, { counter: COUNTER[loc], verdict: VERDICT[loc], chips: CHIPS });
    let st = null, landed = false;
    for (let i = 0; i < 150; i++) {
      st = await check();
      if (st.counterOk && st.allLit && st.verdictOk) { landed = true; break; }
      await p.waitForTimeout(300);
    }
    if (!landed) {
      console.error(`${loc} ${width}: NOT LANDED after 45s — ${JSON.stringify(st)}`);
      await ctx.close();
      process.exit(1);
    }
    await p.waitForTimeout(1700); /* stamp + verdict keyframes settle */
    /* hint-line air probe (the law's instrument, recorded for the VIEWED) */
    const air = await p.evaluate(() => {
      const svg = document.querySelector('svg[role="group"][aria-label]');
      const sr = svg.getBoundingClientRect();
      let left = sr.left, right = sr.right;
      for (let el = svg.parentElement; el && el !== document.body; el = el.parentElement) {
        const ov = getComputedStyle(el).overflowX;
        if (ov === "hidden" || ov === "clip" || ov === "auto" || ov === "scroll") {
          const r = el.getBoundingClientRect();
          if (r.right < right) right = r.right;
          if (r.left > left) left = r.left;
        }
      }
      const lines = [];
      for (const t of svg.querySelectorAll("text")) {
        const y = Number(t.getAttribute("y") || -1);
        if (y < 40 || y > 100) continue;
        const r = t.getBoundingClientRect();
        const cs = getComputedStyle(t);
        lines.push({ text: (t.textContent || "").trim(), airL: +(r.left - left).toFixed(1), airR: +(right - r.right).toFixed(1), ff: cs.fontFamily, fvs: cs.fontFeatureSettings, fvn: cs.fontVariantNumeric });
      }
      return lines;
    });
    await shot(p, `${OUT}/rb-kinematics-s6-landed-${loc}-${width}-plain.png`);
    /* focus with the stage's own affordance; the player state lives in the
       hook above the frame, so the landed state must survive — re-verify */
    await p.locator(`[aria-label="${FOCUS[loc]}"]`).first().click();
    await p.waitForTimeout(2200);
    const st2 = await check();
    if (!(st2.counterOk && st2.allLit && st2.verdictOk)) {
      console.error(`${loc} ${width}: focused view NOT landed — ${JSON.stringify(st2)}`);
      await ctx.close();
      process.exit(1);
    }
    await p.waitForTimeout(900);
    await shot(p, `${OUT}/rb-kinematics-s6-landed-${loc}-${width}-focused.png`);
    /* digit probe protocol (r2), taken in the focused (shipped) state */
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
    const vcs = await p.evaluate((verdict) => {
      const el = [...document.querySelectorAll("svg text")].find((t) => (t.textContent || "").trim() === verdict);
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { text: verdict, ff: cs.fontFamily, fvs: cs.fontFeatureSettings, fvn: cs.fontVariantNumeric };
    }, VERDICT[loc]);
    probe.push(`s6 ${loc} ${width}: landed=counter ${COUNTER[loc]} chips x·y·z·R·P·Y allLit=true verdict=true focusedHold=true`);
    for (const l of air) probe.push(`s6 ${loc} ${width} hint: air L${l.airL} R${l.airR} ${JSON.stringify(l.text)} cps=${cps(l.text)}`);
    probe.push(`s6 ${loc} ${width} hintfont: ff=${air[0]?.ff} fvs=${air[0]?.fvs} fvn=${air[0]?.fvn}`);
    probe.push(`s6 ${loc} ${width} verdict: ${JSON.stringify(vcs?.text ?? "")} cps=${cps(vcs?.text ?? "")} | font=${vcs?.ff} | font-feature-settings=${vcs?.fvs} | font-variant-numeric=${vcs?.fvn}`);
    for (const r of info) probe.push(`s6 ${loc} ${width} digits: text=${JSON.stringify(r.text)} | cps=${cps(r.text)} | font=${r.ff} | font-feature-settings=${r.fvs} | font-variant-numeric=${r.fvn}`);
    console.log(`${loc} ${width}: LANDED plain+focused | hint lines=${air.length} minAir=${Math.min(...air.flatMap((l) => [l.airL, l.airR]))}px | svg-digit-texts=${info.length}`);
    await ctx.close();
  }
}
await b.close();
writeFileSync(`${OUT}/MD5SUMS-s6hint.txt`, md5.join("\n") + "\n");
writeFileSync(process.env.PROBE ?? "s6hint-digit-probe.txt", probe.join("\n") + "\n");
console.log("md5 lines:", md5.length, "| probe lines:", probe.length);
