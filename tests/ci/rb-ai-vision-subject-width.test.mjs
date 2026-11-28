/*
 * RB-AI and RB-VISION subject width law (Round 2 Item 2).
 *
 * Verifies that the phone subjects in rb-ai and rb-vision meet or exceed
 * the 80% stage-width target at 390 (DIRECTOR.md §6 L2):
 * - rb-vision phone stage (viewBox 390×228):
 *   - s1/s2/s4 grid span (PIX_COLS * M_PITCH - M_GAP) >= 312 px (80% of 390)
 *   - s5 chain cards width >= 312 px (80% of 390)
 * - rb-ai phone stage (viewBox 960×540):
 *   - s1 conveyor belt span >= 768 u (80% of 960)
 *   - s2 sim card width >= 768 u (80% of 960)
 *   - s3 sim-to-real total span >= 768 u (80% of 960)
 *   - s4 eye-to-arm total span >= 768 u (80% of 960)
 *   - s5 timeline axis span >= 768 u (80% of 960)
 */

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ROBOTICS = join(ROOT, "src/components/animations/robotics");

// 1. rb-vision
const visMobileSrc = readFileSync(join(ROBOTICS, "rb-vision-scene-mobile.tsx"), "utf8");
const mCellMatch = visMobileSrc.match(/const M_CELL = (\d+);/);
const mCell = mCellMatch ? Number(mCellMatch[1]) : 0;
const mGapMatch = visMobileSrc.match(/const M_GAP = (\d+);/);
const mGap = mGapMatch ? Number(mGapMatch[1]) : 2;
const mPitchMatch = visMobileSrc.match(/export const M_PITCH = ([^;]+);/);
let mPitch = mCell + mGap;
if (mPitchMatch && /^\d+$/.test(mPitchMatch[1].trim())) {
  mPitch = Number(mPitchMatch[1].trim());
}
const gridSpan = 10 * mPitch - mGap;

ok(`rb-vision: phone grid span (${gridSpan} px) >= 80 % of 390 (312 px)`, gridSpan >= 312);

// Check s5 decide chain box width
const decideSection = visMobileSrc.slice(visMobileSrc.indexOf("function MVStepDecide"));
const decideWidthMatch = decideSection.match(/width=\{([0-9A-Za-z_]+)\}/);
let decideW = 0;
if (decideWidthMatch) {
  const val = decideWidthMatch[1];
  if (/^\d+$/.test(val)) decideW = Number(val);
  else {
    const constMatch = visMobileSrc.match(new RegExp(`const ${val} = (\\d+);`));
    if (constMatch) decideW = Number(constMatch[1]);
  }
}
ok(`rb-vision: s5 chain card width (${decideW} px) >= 80 % of 390 (312 px)`, decideW >= 312);

// 2. rb-ai
const aiPanelsSrc = readFileSync(join(ROBOTICS, "rb-ai-mobile-panels.tsx"), "utf8");

// s1 conveyor line span: line x1={...} y1={...} x2={...} y2={...}
const s1LineMatch = aiPanelsSrc.match(/<line\s+x1=\{(\d+)\}\s+y1=\{\d+\}\s+x2=\{(\d+)\}/);
const s1Span = s1LineMatch ? Number(s1LineMatch[2]) - Number(s1LineMatch[1]) : 0;
ok(`rb-ai: s1 conveyor belt span (${s1Span} u) >= 80 % of 960 (768 u)`, s1Span >= 768);

// s2 sim card width: rect x={...} y={...} width={...}
const s2Section = aiPanelsSrc.slice(aiPanelsSrc.indexOf("function MStepRl"), aiPanelsSrc.indexOf("function MStepSim2Real"));
const s2RectMatch = s2Section.match(/<rect\s+x=\{\d+\}\s+y=\{\d+\}\s+width=\{(\d+)\}/);
const s2Width = s2RectMatch ? Number(s2RectMatch[1]) : 0;
ok(`rb-ai: s2 sim card width (${s2Width} u) >= 80 % of 960 (768 u)`, s2Width >= 768);

// s3 sim2real span: from sim rect left to real rect right
const s3Section = aiPanelsSrc.slice(aiPanelsSrc.indexOf("function MStepSim2Real"), aiPanelsSrc.indexOf("function MStepVla"));
const s3Rects = [...s3Section.matchAll(/<rect\s+x=\{(\d+)\}\s+y=\{\d+\}\s+width=\{(\d+)\}/g)];
let s3Span = 0;
if (s3Rects.length >= 2) {
  const simLeft = Number(s3Rects[0][1]);
  const realRight = Number(s3Rects[1][1]) + Number(s3Rects[1][2]);
  s3Span = realRight - simLeft;
}
ok(`rb-ai: s3 sim-to-real total span (${s3Span} u) >= 80 % of 960 (768 u)`, s3Span >= 768);

// s4 eye-to-arm span: from eye to arm base + reach
const s4Section = aiPanelsSrc.slice(aiPanelsSrc.indexOf("function MStepVla"), aiPanelsSrc.indexOf("function MStepToday"));
const eyeMatch = s4Section.match(/<EyeGlyph\s+x=\{(\d+)\}/);
const armMatch = aiPanelsSrc.match(/M_VLA_VIEW.*?makeView\(\{\s*x:\s*(\d+)/);
let s4Span = 0;
if (eyeMatch && armMatch) {
  s4Span = (Number(armMatch[1]) + 70) - (Number(eyeMatch[1]) - 30);
}
ok(`rb-ai: s4 eye-to-arm span (${s4Span} u) >= 80 % of 960 (768 u)`, s4Span >= 768);

// s5 timeline axis span: path d="M 130 290 L 870 290"
const s5PathMatch = aiPanelsSrc.match(/d="M\s+(\d+)\s+\d+\s+L\s+(\d+)\s+\d+"/);
const s5Span = s5PathMatch ? Number(s5PathMatch[2]) - Number(s5PathMatch[1]) : 0;
ok(`rb-ai: s5 timeline axis span (${s5Span} u) >= 80 % of 960 (768 u)`, s5Span >= 768);

process.exit(failures() === 0 ? 0 : 1);
