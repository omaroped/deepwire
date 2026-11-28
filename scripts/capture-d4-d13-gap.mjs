import { chromium } from "playwright";
import { mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE || "http://localhost:3102";
const ROOT = resolve(process.cwd());
const GAP_DIR = resolve(ROOT, "docs/evidence/D/agy/rb/gap");

const CONCEPTS = [
  { slug: "rb-ik", step: 5, spec: "3 live mini-plots of joint angles vs time in motion" },
  { slug: "rb-kinematics", step: 3, spec: "Relative angle convention, joint badges, angles card, tool position in metres with triad" },
  { slug: "rb-frames", step: 2, spec: "Point P expressed in world and camera frames with colored triads" },
  { slug: "rb-localization", step: 5, spec: "Particle filter convergence plot of position error dropping" },
  { slug: "rb-slam", step: 5, spec: "Clean map plus 3-column table (localization vs mapping vs SLAM)" },
  { slug: "rb-planning", step: 2, spec: "A* frontier open vs closed cells with distinct fill and in-stage legend" },
  { slug: "rb-sensors", step: 5, spec: "20-sample noise scatter plot with true line and mean line" },
  { slug: "rb-actuators", step: 3, spec: "Servo setting arm angle with synced oscilloscope signal trace" },
  { slug: "rb-pid", step: 4, spec: "Real plant simulation with error vs time plot and P/I/D stacked traces" },
  { slug: "rb-fsm", step: 4, spec: "MobileRobotGlyph detouring around obstacle box" },
  { slug: "rb-ros", step: 2, spec: "Nodes as boxes, topics as pipes, packets traveling at real Hz rates" },
  { slug: "rb-see-think-act", step: 3, spec: "Sense/think/act cycle with MobileRobotGlyph and ActMotorIcon" },
  { slug: "rb-ai", step: 4, spec: "ArmGlyph timeline comparison of scripted vs RL vs VLA" },
  { slug: "rb-vision", step: 4, spec: "10x7 image with Sobel edges, detection box, and phone MPanel visible" },
  { slug: "rb-safety", step: 4, spec: "Protective zone rings around arm and mobile robot cart with >=8px air" },
];

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  // Mobile AR context (390x844, 2x DPR)
  const ctxAr = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await ctxAr.addInitScript(SEED);

  // Desktop EN context (1440x900, 2x DPR)
  const ctxEn = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    isMobile: false,
    hasTouch: false,
  });
  await ctxEn.addInitScript(SEED);

  for (const c of CONCEPTS) {
    const dir = resolve(GAP_DIR, c.slug);
    mkdirSync(dir, { recursive: true });

    // 1. Mobile AR (390x844, 2x DPR)
    const pageAr = await ctxAr.newPage();
    const urlAr = `${BASE}/ar/robotics/${c.slug}?step=${c.step}`;
    await pageAr.goto(urlAr, { waitUntil: "domcontentloaded", timeout: 45000 });
    await pageAr.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
    // Wait for step animation to settle to end state
    await pageAr.waitForTimeout(3000);
    const pathAr = resolve(dir, `${c.slug}-390x844-ar-s${c.step}.png`);
    await pageAr.screenshot({ path: pathAr, fullPage: false });
    console.log(`[DONE] ${c.slug} AR 390x844 -> ${pathAr}`);
    await pageAr.close();

    // 2. Desktop EN (1440x900, 2x DPR)
    const pageEn = await ctxEn.newPage();
    const urlEn = `${BASE}/en/robotics/${c.slug}?step=${c.step}`;
    await pageEn.goto(urlEn, { waitUntil: "domcontentloaded", timeout: 45000 });
    await pageEn.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
    // Wait for step animation to settle to end state
    await pageEn.waitForTimeout(3000);
    const pathEn = resolve(dir, `${c.slug}-1440x900-en-s${c.step}.png`);
    await pageEn.screenshot({ path: pathEn, fullPage: false });
    console.log(`[DONE] ${c.slug} EN 1440x900 -> ${pathEn}`);
    await pageEn.close();
  }

  await ctxAr.close();
  await ctxEn.close();
} finally {
  await browser.close();
}
