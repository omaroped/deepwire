#!/usr/bin/env node
/* P1 phone-only evidence shots (Omar 2026-10-25 17:13, the 4439f549 order):
   every spec surface captured — phone lists without the 27 phone-hidden
   concepts, the fully phone-hidden python module leaving the phone view,
   desktop keeping ALL concepts, and the phone note in place of a guided
   scene. Output: docs/evidence/D/P1/ (VIEWED.md alongside). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = "docs/evidence/D/P1";
mkdirSync(OUT, { recursive: true });

const SHOTS = [
  /* 390 AR home — the networking journey lists ONLY the 3 phone-composition
     concepts (ports/tcp-udp/tls); the recap shows the phone count */
  { file: "p1-home-ar-390.png", url: "/ar", vp: { width: 390, height: 844 }, full: true },
  /* 390 AR drawer — python (fully phone-hidden) is ABSENT from the module list */
  { file: "p1-drawer-ar-390.png", url: "/ar", vp: { width: 390, height: 844 }, drawer: true },
  /* 390 AR python module list (?m=python) — the journey grid leaves the
     phone view (max-md:hidden); hero stays, no empty grid */
  { file: "p1-python-ar-390.png", url: "/ar?m=python", vp: { width: 390, height: 844 }, full: true },
  /* 1280 EN home — ALL 15 networking concepts are listed again at md+
     (fullPage so every phase + card is in the shot) */
  { file: "p1-home-en-1280.png", url: "/en", vp: { width: 1280, height: 800 }, full: true },
  /* 1280 EN python module list — the "hidden" course is BACK on desktop:
     all 15 python cards listed at md+ */
  { file: "p1-python-en-1280.png", url: "/en?m=python", vp: { width: 1280, height: 800 }, full: true },
  /* 390 EN deep link to a phone-hidden concept — the guided scene is
     replaced by the ≥14px phone note + the next-phone-visible link */
  { file: "p1-note-en-390.png", url: "/en/networking/dns", vp: { width: 390, height: 844 } },
];

const browser = await chromium.launch();
for (const s of SHOTS) {
  const ctx = await browser.newContext({ viewport: s.vp, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(`${BASE}${s.url}`, { waitUntil: "networkidle", timeout: 90_000 });
  await page.evaluate(() => document.fonts.ready);
  /* dismiss the cookie banner before capturing (d18 idiom) */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      /^(موافق|OK|Accept)/i.test((x.textContent || "").trim())
    );
    if (b) b.click();
  });
  await page.waitForTimeout(600);
  if (s.drawer) {
    /* open the module drawer — the hamburger is the LAST home-labelled
       button in DOM order (the logo carries the same aria-label) */
    await page.getByRole("button", { name: /الرئيسية|Home/i }).last().click();
    await page.waitForTimeout(900);
  }
  /* journey cards live below the fold — walk to the journey section */
  if (s.full) {
    await page.evaluate(() => {
      document.getElementById("journey")?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    await page.waitForTimeout(700);
  }
  await page.evaluate(() => {
    document.getAnimations().forEach((a) => { try { a.pause(); } catch {} });
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${s.file}`, fullPage: Boolean(s.full) });
  console.log("shot", s.file);
  await ctx.close();
}
await browser.close();
console.log("done");
