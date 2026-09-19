#!/usr/bin/env node
/* Precise crops — explicit scale factor per shot (guided=2x of 960x540, loop=2x of 480x270) */
import sharp from "sharp";

// scale: physical px per logical unit (all shots are 2x)
const jobs = [
  { src: "tests/visual/shots/rb-localization-ar-s4.png", out: "tests/visual/shots/_z-loc-chip.png", x: 150, y: 160, w: 400, h: 100 },
  { src: "tests/visual/shots/rb-localization-ar-s4.png", out: "tests/visual/shots/_z-loc-bottom.png", x: 380, y: 380, w: 420, h: 130 },
  { src: "tests/visual/shots/rb-localization-ar-s4.png", out: "tests/visual/shots/_z-loc-card.png", x: 120, y: 150, w: 740, h: 330 },
  { src: "tests/visual/shots/py-lists-en-s2.png", out: "tests/visual/shots/_z-lists-en.png", x: 60, y: 60, w: 840, h: 460 },
  { src: "tests/visual/shots/py-oop-ar-loop@2s.png", out: "tests/visual/shots/_z-oop-loop.png", x: 0, y: 0, w: 480, h: 270 },
];

for (const j of jobs) {
  const meta = await sharp(j.src).metadata();
  const s = 2; // all screenshots are 2x device scale
  const left = Math.round(j.x * s), top = Math.round(j.y * s);
  const width = Math.min(Math.round(j.w * s), meta.width - left);
  const height = Math.min(Math.round(j.h * s), meta.height - top);
  if (width <= 0 || height <= 0) { console.log("SKIP (out of range):", j.out); continue; }
  await sharp(j.src).extract({ left, top, width, height }).png().toFile(j.out);
  console.log("ok:", j.out, width + "x" + height);
}
