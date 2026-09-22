/*
 * Q1.4 — Touch-aware camera hint + two-finger pan/pinch.
 * Done-when: hint matches device (coarse → touch strings, fine → mouse
 * strings); two-finger drag pans and pinch zooms (behavioral); 390 px sheet.
 * Run: node tests/qa/q14-touch-hint.test.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.4");
mkdirSync(EVIDENCE, { recursive: true });

const AR_TOUCH = "اسحب بإصبعين للتحريك · قرّب بإصبعين";
const AR_MOUSE = "اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب";

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();

/* coarse pointer (touch phone) */
const touch = await browser.newPage({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
});
await touch.goto(BASE + "/?m=networking&c=ip-address&mode=guided", { waitUntil: "networkidle" });
await touch.waitForTimeout(1800); // hint delay is 700 ms + entrance
const hintText = (await touch.locator("button", { hasText: /اسحب|سحب/ }).first().textContent().catch(() => "")) ?? "";
check("coarse pointer shows the touch hint", hintText.includes("بإصبعين"), `"${hintText}"`);
check("touch hint has no mouse language", !hintText.includes("الفأرة"), `"${hintText}"`);
await touch.screenshot({ path: resolve(EVIDENCE, "hint-touch-ar-390.png") });

/* behavioral: synthetic two-finger drag pans + pinch zooms */
const camBefore = await touch.evaluate(() => {
  const el = document.querySelector('[style*="touch-action"]');
  const inner = el?.querySelector("div > div > div:nth-child(1) > div");
  const t = [...(inner ? [inner] : []), ...Array.from(el?.querySelectorAll("div") ?? [])]
    .map((n) => n.style.transform)
    .find((s) => s && s.includes("translate"));
  return t ?? "none";
});
await touch.evaluate(() => {
  const el = document.querySelector('[style*="touch-action"]');
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const mk = (id, x, y) => new Touch({ identifier: id, target: el, clientX: x, clientY: y });
  const y1 = rect.top + rect.height / 2;
  const opts = (t0, t1) => ({ touches: [t0, t1], targetTouches: [t0, t1], changedTouches: [t0, t1], bubbles: true, cancelable: true });
  // two fingers land 120 px apart, then move right 60 px and spread to 200 px
  const a0 = mk(1, rect.left + 90, y1), b0 = mk(2, rect.left + 210, y1);
  el.dispatchEvent(new TouchEvent("touchstart", opts(a0, b0)));
  const a1 = mk(1, rect.left + 150, y1), b1 = mk(2, rect.left + 350, y1);
  el.dispatchEvent(new TouchEvent("touchmove", opts(a1, b1)));
  el.dispatchEvent(new TouchEvent("touchend", opts(a1, b1)));
});
await touch.waitForTimeout(300);
const camAfter = await touch.evaluate(() => {
  const el = document.querySelector('[style*="touch-action"]');
  const t = Array.from(el?.querySelectorAll("div") ?? [])
    .map((n) => n.style.transform)
    .find((s) => s && s.includes("translate"));
  return t ?? "none";
});
check(
  "two-finger gesture moves the camera (pan + zoom)",
  camBefore !== camAfter && camAfter !== "none",
  `${camBefore} → ${camAfter}`
);

/* fine pointer (desktop) — mouse hint unchanged */
const fine = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await fine.goto(BASE + "/?m=networking&c=ip-address&mode=guided", { waitUntil: "networkidle" });
await fine.waitForTimeout(1800);
const fineHint = (await fine.locator("button", { hasText: /اسحب|سحب/ }).first().textContent().catch(() => "")) ?? "";
check("fine pointer keeps the mouse hint", fineHint.includes("الفأرة"), `"${fineHint}"`);

await browser.close();
console.log(failures === 0 ? "\nALL Q1.4 CHECKS GREEN" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
