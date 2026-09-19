#!/usr/bin/env node
/* ============================================================
   Phase F smoke test — labs + tutor API end-to-end (Playwright)
   Verifies: lab routes mount, Pyodide really executes Python,
   network journey animation runs, IK drag works, tutor API
   answers (or degrades honestly to offline).
   ============================================================ */

import { chromium } from "playwright";

const BASE = "http://localhost:3000";

function log(...args) {
  console.log("  ", ...args);
}

const browser = await chromium.launch();
const errors = [];

async function newPage(name) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
  const page = await ctx.newPage();
  page.on("pageerror", (err) => errors.push(`[${name}] pageerror: ${String(err).split("\n")[0]}`));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !/Download the React DevTools|Fast Refresh|webpack|hmr/i.test(msg.text())) {
      errors.push(`[${name}] console.error: ${msg.text().split("\n")[0]}`);
    }
  });
  return { ctx, page };
}

/* ---------- 1) network lab ---------- */
{
  const { ctx, page } = await newPage("network");
  await page.goto(`${BASE}/?m=networking&lab=network`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector('[data-lab="network"]', { timeout: 30000 });
  log("network: lab mounted");
  await page.waitForTimeout(800);
  const before = await page.locator('[data-lab="network"] svg').count();
  log("network: stage svg count =", before);
  /* inject the default packet */
  await page.getByRole("button", { name: /أطلقوا الحزمة|Inject the packet/ }).first().click();
  await page.waitForTimeout(2500);
  const logRows = await page.locator('[role="log"] > div').count();
  log("network: event log rows after 2.5s =", logRows);
  await page.waitForTimeout(6000);
  const logRowsFinal = await page.locator('[role="log"] > div').count();
  log("network: event log rows final =", logRowsFinal);
  if (logRowsFinal < 5) errors.push("[network] expected >= 5 log rows, got " + logRowsFinal);
  await ctx.close();
}

/* ---------- 2) robotics lab ---------- */
{
  const { ctx, page } = await newPage("robotics");
  await page.goto(`${BASE}/?m=robotics&lab=robotics`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector('[data-lab="robotics"]', { timeout: 30000 });
  log("robotics: lab mounted");
  await page.waitForTimeout(600);
  /* read the FK check row (live no-false-geometry proof) */
  const fkText = await page.locator("text=/Δ = 0\\.000/").first().textContent().catch(() => null);
  log("robotics: FK delta row =", fkText ? fkText.trim().slice(0, 60) : "NOT FOUND");
  if (!fkText) errors.push("[robotics] FK check row (Δ = 0.000) not found");
  /* drag the target: pointer down on the stage, move, up */
  const stage = page.locator('[data-lab="robotics"] .touch-none svg').first();
  const box = await stage.boundingBox();
  if (box) {
    const cx = box.x + box.width * 0.62;
    const cy = box.y + box.height * 0.42;
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx - 90, cy - 60, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(300);
    const fkAfter = await page.locator("text=/Δ = 0\\.000/").first().textContent().catch(() => null);
    log("robotics: FK delta after drag =", fkAfter ? fkAfter.trim().slice(0, 60) : "NOT FOUND");
    if (!fkAfter) errors.push("[robotics] FK check missing after drag");
  }
  await ctx.close();
}

/* ---------- 3) python lab (real Pyodide execution) ---------- */
{
  const { ctx, page } = await newPage("python");
  await page.goto(`${BASE}/?m=python&lab=python`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector('[data-lab="python"]', { timeout: 30000 });
  log("python: lab mounted — waiting for WASM runtime…");
  await page.waitForFunction(
    'document.querySelector(\'[data-lab="python"]\')?.getAttribute("data-lab-ready") === "true"',
    null,
    { timeout: 120000 }
  );
  log("python: runtime ready, trace computed");
  /* at step 0 nothing has printed yet — the console replays per step */
  const out0 = await page.locator('[data-lab="python"] pre').first().textContent();
  log("python: console at step 0 =", JSON.stringify((out0 ?? "").trim().slice(0, 40)));
  /* memory panel: xyflow nodes present */
  const memNodes = await page.locator(".react-flow__node").count();
  log("python: xyflow nodes (memory + structure) =", memNodes);
  if (memNodes < 5) errors.push("[python] too few xyflow nodes: " + memNodes);
  /* step forward through the trace and verify real output appears */
  const stepper = page.locator('[data-lab="python"] input[type="range"]').first();
  await stepper.fill("3");
  await page.waitForTimeout(400);
  log("python: stepped to index 3");
  /* the variables program prints 15 on line 5 — step to the end */
  const maxStr = await stepper.getAttribute("max");
  if (maxStr) {
    await stepper.fill(maxStr);
    await page.waitForTimeout(400);
  }
  const outFinal = await page.locator('[data-lab="python"] pre').first().textContent();
  log("python: console at final step =", JSON.stringify((outFinal ?? "").trim().slice(0, 60)));
  if (!/15/.test(outFinal ?? "")) errors.push("[python] console at final step missing 15: " + outFinal);
  await ctx.close();
}

/* ---------- 4) tutor API (provider or honest offline) ---------- */
{
  const res = await fetch(`${BASE}/api/explain`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      conceptId: "py-variables",
      stepIndex: 0,
      mode: "guided",
      question: "ما هو المتغير؟",
      lang: "ar",
      history: [],
    }),
  });
  log("tutor: HTTP", res.status);
  if (res.status === 200) {
    const data = await res.json();
    log("tutor: provider =", data.provider, "· offline =", data.offline);
    log("tutor: answer head =", JSON.stringify((data.answer ?? "").slice(0, 90)));
    if (!data.answer || data.answer.length < 20) errors.push("[tutor] answer too short");
  } else {
    errors.push("[tutor] HTTP " + res.status);
  }
}

/* ---------- 5) tutor panel in the overlay ---------- */
{
  const { ctx, page } = await newPage("tutor");
  await page.goto(`${BASE}/?m=python&c=py-variables`, { waitUntil: "domcontentloaded", timeout: 60000 });
  /* wait for the overlay (mounts the keyboard listener) — generous under
     concurrent audit load */
  await page.waitForSelector('[aria-modal="true"]', { timeout: 30000 });
  await page.waitForTimeout(2500);
  /* press T to open the tutor */
  await page.keyboard.press("t");
  await page.waitForSelector('[data-tutor-open="true"]', { timeout: 20000 });
  log("tutor: panel opened via T key");
  const chip = await page.locator('[data-tutor-open="true"] span.truncate').first().textContent().catch(() => null);
  log("tutor: context chip =", chip);
  if (!chip) errors.push("[tutor] context chip not found");
  /* ask a question through the panel (Enter sends; the Next.js dev
     overlay indicator would intercept a button click in dev mode) */
  await page.locator('[data-tutor-open="true"] textarea').fill("لماذا نستخدم المتغيرات؟");
  await page.locator('[data-tutor-open="true"] textarea').press("Enter");
  await page.waitForTimeout(4000);
  const replies = await page.locator('[data-tutor-open="true"] p').count();
  log("tutor: message paragraphs after ask =", replies);
  await ctx.close();
}

await browser.close();

console.log("\n════════════════════════════════════════");
if (errors.length) {
  console.log("SMOKE TEST — FAILURES:");
  for (const e of errors) console.log("  ✗", e);
  process.exit(1);
} else {
  console.log("SMOKE TEST — ALL PASS ✓");
}
