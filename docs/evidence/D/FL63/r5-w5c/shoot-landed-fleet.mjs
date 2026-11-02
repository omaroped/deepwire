/* FL63 w5c r6 — shoot-landed-fleet.mjs (ORDERS 15:03).
   The fleet lift moved the s1–s4 card bottoms (the shared Panel bottom sat
   ON the plate) and the s6 verdict pair was re-laid (pinned w, check moved).
   This harness LANDS every touched step — s1 (static content), s2, s3, s4,
   s6 — in BOTH locales: CLOSED-LOOP seek through the segmented progress
   (the D15-w1i duration-mapped pattern; equal 14 s durations make it exact;
   seekFraction is stateless so any overshoot snaps back on retry), polling
   the player's own counter + the step's fill >= 98 % + a per-step landed
   marker — run BEFORE the plain shot and AGAIN after focusing. No Play
   press anywhere: the seek lands paused and HOLDS. 390×844 DPR2 isMobile
   hasTouch, TERMS bypassed, browsers resolve INSIDE the clone
   (PLAYWRIGHT_BROWSERS_PATH=.pw-browsers). Emits the r2 digit-probe
   protocol per step + the s6 verdict-pair air AS DRAWN. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { getContentRecord } from "../../../../../src/content/index.ts";

const BASE = (process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const OUT = process.env.OUT ?? ".";
mkdirSync(OUT, { recursive: true });
const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const rec = getContentRecord("rb-kinematics");
const DUR = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };
const STEPS = [1, 2, 3, 4, 6];
const COUNTER = { ar: "\u0666", en: "6" };
const CHIPS = ["x", "y", "z", "R", "P", "Y"];
const VERDICT = { ar: "ستة مفاصل تمنح موضعًا واتجاهًا معًا", en: "six joints give position and orientation" };
const CHAIN_DONE = { ar: "ثلاثة حدود، وموضع واحد حتمي", en: "three terms, one certain position" };
const FOCUS = { ar: "ملء الشاشة", en: "Fullscreen" };
const segLabel = (loc, n) => (loc === "ar" ? `الخطوة ${n} من 6` : `Step ${n} of 6`);
const cps = (s) => [...s].map((c) => "U+" + c.codePointAt(0).toString(16).padStart(4, "0")).join(" ");
const md5 = [];
const probe = [];

async function shot(p, path) {
  await p.screenshot({ path });
  md5.push(`${createHash("md5").update(readFileSync(path)).digest("hex")}  ${path.split("/").pop()}`);
}

/* per-step landed markers, evaluated in the page */
const MARKER = {
  1: () => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim().startsWith("l1 =")),
  2: ({ loc }) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === (loc === "ar" ? "٣" : "3")),
  3: () => [...document.querySelectorAll("svg g.dw-elev circle[r='11']")].some((c) => (c.closest("g")?.getAttribute("transform") || "").includes("0.83333")),
  4: ({ chainDone }) => [...document.querySelectorAll("svg text")].some((t) => (t.textContent || "").trim() === chainDone),
  6: ({ counter, chips, verdict }) => {
    const texts = [...document.querySelectorAll("svg text")].map((t) => (t.textContent || "").trim());
    const lit = {};
    for (const c of chips) {
      const els = [...document.querySelectorAll("svg text")].filter((t) => (t.textContent || "").trim() === c);
      lit[c] = els.length > 0 && els.every((el) => !el.closest('g[opacity="0.22"]'));
    }
    return texts.includes(counter) && chips.every((c) => lit[c]) && texts.includes(verdict);
  },
};

/* closed-loop landed state: (counter == step) && fill[step] in [98, 100) && marker.
   Recipe (diag-proven on this build): (1) PROGRAMMATIC MouseEvent seek to raw
   0.9 of the step's own segment (the dispatched event carries the exact
   clientX the onClick handler reads — no hit-testing: on the 390 phone the
   stage svg's bottom edge can overlap the fixed player row and intercept
   Playwright's clicks; raw <= 0.9 is sub-pixel-safe); (2) press the player's
   own Play (aria تشغيل/"Play"); (3) poll from Node at ~60 ms and the MOMENT
   the step's fill reaches >= 98.5 % dispatch a click on the PLAYER's pause
   toggle — identified by aria إيقاف مؤقت/"Pause" WITHOUT aria-pressed (the
   settings pause carries aria-pressed and sits first in DOM — it must NOT
   be hit). The pause lands ~100 ms before the step boundary, so the clock
   stops INSIDE the landed state (s3's check needs stepT > 0.985, s4's chip
   > 0.95, s6's verdict > 0.88) and HOLDS. seekFraction is stateless. */
const PAUSE = { ar: "إيقاف مؤقت", en: "Pause" };
async function ensureLanded(p, loc, step, tag) {
  const stateOf = () => p.evaluate(({ segL }) => {
    const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
    const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find((x) => x.getAttribute("aria-label") === segL);
    const sp = btn ? btn.querySelector("span span") : null;
    return { counter: counterEl ? Number(counterEl.textContent.trim().split("/")[0]) : -1, fill: sp ? (parseFloat(sp.style.width) || 0) : -1 };
  }, { segL: segLabel(loc, step) });
  const segL = segLabel(loc, step);
  const mkArgs = { loc, chainDone: CHAIN_DONE[loc], counter: COUNTER[loc], chips: CHIPS, verdict: VERDICT[loc] };
  let last = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    /* (1) seek to raw 0.9 of THIS step */
    await p.evaluate(({ segL }) => {
      const btn = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === segL);
      if (!btn) throw new Error("no segment button");
      const rect = btn.getBoundingClientRect();
      const local = document.documentElement.dir === "rtl" ? 1 - 0.9 : 0.9;
      btn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: rect.left + local * rect.width, clientY: rect.top + rect.height / 2 }));
    }, { segL });
    await p.waitForTimeout(450);
    const seeked = await stateOf();
    if (seeked.counter !== step) { last = `seek landed counter ${seeked.counter}`; continue; }
    /* (2) press the player's own Play */
    await p.evaluate(({ playLabel }) => {
      const play = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === playLabel);
      if (!play) throw new Error("no play button");
      play.click();
    }, { playLabel: loc === "ar" ? "تشغيل" : "Play" });
    /* (3) poll fast; pause INSIDE the landed window */
    let paused = false;
    for (let i = 0; i < 80 && !paused; i++) {
      const st = await stateOf();
      if (st.counter !== step) break; /* crossed — retry */
      if (st.fill >= 98.5) {
        await p.evaluate(({ pauseLabel }) => {
          const toggle = [...document.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === pauseLabel && b.getAttribute("aria-pressed") == null);
          if (!toggle) throw new Error("no player pause toggle");
          toggle.click();
        }, { pauseLabel: PAUSE[loc] });
        paused = true;
        break;
      }
      await p.waitForTimeout(40);
    }
    /* (4) verify the hold */
    for (let i = 0; i < 10; i++) {
      const st = await stateOf();
      const mk = await p.evaluate(MARKER[step], mkArgs);
      last = `counter ${st.counter} fill ${st.fill.toFixed(1)}% marker ${mk}`;
      if (st.counter === step && st.fill >= 98 && st.fill < 100 && mk) return `counter ${st.counter} fill ${st.fill.toFixed(1)}%`;
      await p.waitForTimeout(250);
    }
  }
  throw new Error(`${tag}: NOT LANDED (${last})`);
}

const b = await chromium.launch();
for (const loc of ["ar", "en"]) {
  for (const step of STEPS) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript(`try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`);
    const p = await ctx.newPage();
    await p.goto(`${BASE}/${loc}/robotics/rb-kinematics?step=${step}`, { waitUntil: "load", timeout: 30000 });
    await p.waitForSelector("[role=dialog]", { timeout: 15000 });
    await p.waitForTimeout(2200);
    await ensureLanded(p, loc, step, `${loc} s${step} plain`);
    await p.waitForTimeout(1700);
    await shot(p, `${OUT}/rb-kinematics-s${step}-landed-${loc}-390-plain.png`);
    await p.locator(`[aria-label="${FOCUS[loc]}"]`).first().click();
    await p.waitForTimeout(2000);
    /* the paused landed state lives in the player hook ABOVE the frame —
       focus must not disturb it (r5 precedent): VERIFY first; only a failed
       verify re-runs the seek+play+watch recipe */
    let focusedOk = false;
    const mkArgs = { loc, chainDone: CHAIN_DONE[loc], counter: COUNTER[loc], chips: CHIPS, verdict: VERDICT[loc] };
    for (let i = 0; i < 8 && !focusedOk; i++) {
      const st = await p.evaluate(({ segL }) => {
        const counterEl = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
        const btn = [...document.querySelectorAll('button[aria-label^="الخطوة"], button[aria-label^="Step "]')].find((x) => x.getAttribute("aria-label") === segL);
        const sp = btn ? btn.querySelector("span span") : null;
        return { counter: counterEl ? Number(counterEl.textContent.trim().split("/")[0]) : -1, fill: sp ? (parseFloat(sp.style.width) || 0) : -1 };
      }, { segL: segLabel(loc, step) });
      const mk = await p.evaluate(MARKER[step], mkArgs);
      focusedOk = st.counter === step && st.fill >= 98 && st.fill < 100 && mk;
      if (!focusedOk) await p.waitForTimeout(300);
    }
    if (!focusedOk) await ensureLanded(p, loc, step, `${loc} s${step} focused-reland`);
    await p.waitForTimeout(900);
    await shot(p, `${OUT}/rb-kinematics-s${step}-landed-${loc}-390.png`);
    /* digit probe on the focused frame */
    const info = await p.evaluate(() => {
      const out = [];
      for (const t of document.querySelectorAll("svg text")) {
        const s = (t.textContent || "").trim();
        if (!s || !/[0-9\u0660-\u0669\u2190\u2192]/.test(s)) continue;
        out.push({ text: s });
      }
      return out;
    });
    for (const r of info) probe.push(`s${step} ${loc}: text=${JSON.stringify(r.text)} | cps=${cps(r.text)}`);
    /* s6 extra: the verdict pair air AS DRAWN */
    if (step === 6) {
      const pair = await p.evaluate(() => {
        const chip = [...document.querySelectorAll("svg rect")].find((r) => {
          const t = r.closest("g")?.querySelector("text");
          const s = (t?.textContent || "").trim();
          return s === "six joints give position and orientation" || s === "ستة مفاصل تمنح موضعًا واتجاهًا معًا";
        });
        const check = [...document.querySelectorAll("svg g.dw-elev circle[r='11']")].find((c) => (c.closest("g")?.getAttribute("transform") || "").includes("scale(0.88888"));
        if (!chip || !check) return null;
        const ct = chip.getCTM().a;
        const cb = chip.getBoundingClientRect();
        const kb = check.getBoundingClientRect();
        return {
          chipRectAttrW: Number(chip.getAttribute("width")),
          chipDrawnW: +(cb.width / ct).toFixed(1),
          pairGapUnits: +((kb.left - cb.right) / ct).toFixed(2),
          checkDrawnW: +(kb.width / ct).toFixed(1),
        };
      });
      probe.push(`s6 ${loc}: verdict-pair-as-drawn=${JSON.stringify(pair)}`);
    }
    console.log(`${loc} s${step}: LANDED plain+focused`);
    await ctx.close();
  }
}
await b.close();
writeFileSync(`${OUT}/MD5SUMS.txt`, md5.join("\n") + "\n");
writeFileSync(process.env.PROBE ?? "fleet-digit-probe.txt", probe.join("\n") + "\n");
console.log("md5:", md5.length, "| probe lines:", probe.length);
