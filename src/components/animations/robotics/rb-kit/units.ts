/* ============================================================
   RB-KIT units — the ONE world↔screen conversion (R4).
   Math convention (Director R4): y up, angles CCW from +x,
   SI units (m, rad). The stage is 960×540 SVG units, y down.
   Conversion happens here and ONLY here.

   Formatting rule (picked once, documented): sub-metre lengths
   render in centimetres (integers when clean), metre-and-above
   in metres with 2 decimals. AR uses Arabic-Indic digits with
   the Arabic unit word (سم / م); EN uses Latin digits with the
   SI symbol (cm / m). Angles render in degrees, 0 decimals,
   with the ° sign — same digit rule. Technical Latin tokens
   stay Latin inside Arabic sentences (R6).
   Every trig-derived export passes through q2 — the
   Node/browser last-ULP hydration law (see rb-kinematics-kit).
   ============================================================ */

export interface WorldPt { x: number; y: number } /* metres, y-up */
export interface ScreenPt { x: number; y: number } /* stage px, y-down */

import { RB_KIT_UNITS } from "./rb-kit-texts";

/** quantize to 2 decimals — hydration law */
export const q2 = (v: number): number => Math.round(v * 100) / 100;

export interface View {
  /** world (m, y-up) → screen (px, y-down) */
  toScreen(p: WorldPt): ScreenPt;
  /** screen (px, y-down) → world (m, y-up) */
  toWorld(p: ScreenPt): WorldPt;
  pxPerM: number;
  origin: ScreenPt;
}

/** A view pins the metres→pixels scale and where the world origin
 *  lands on the stage. Every glyph takes one via props. */
export function makeView(origin: ScreenPt, pxPerM: number): View {
  return {
    pxPerM,
    origin,
    toScreen: (p) => ({ x: q2(origin.x + p.x * pxPerM), y: q2(origin.y - p.y * pxPerM) }),
    toWorld: (p) => ({ x: (p.x - origin.x) / pxPerM, y: (origin.y - p.y) / pxPerM }),
  };
}

export interface Bounds { minX: number; minY: number; maxX: number; maxY: number }

/** Derive a view from world bounds + an even margin (D2b: no
 *  hand-placed origins). The bounds centre lands at the cell centre;
 *  the scale is the largest px/m that fits the bounds with ≥ pad px
 *  margin on every side (exactly pad on the binding axis). */
export function fitView(b: Bounds, w: number, h: number, pad: number): View {
  const bw = Math.max(1e-9, b.maxX - b.minX);
  const bh = Math.max(1e-9, b.maxY - b.minY);
  const pxPerM = q2(Math.min((w - 2 * pad) / bw, (h - 2 * pad) / bh));
  const cx = (b.minX + b.maxX) / 2;
  const cy = (b.minY + b.maxY) / 2;
  return makeView({ x: q2(w / 2 - cx * pxPerM), y: q2(h / 2 + cy * pxPerM) }, pxPerM);
}

/** Rotate {x,y} by th (rad, CCW) — y-up convention. */
export function rot(p: WorldPt, th: number): WorldPt {
  const c = Math.cos(th);
  const s = Math.sin(th);
  return { x: q2(p.x * c - p.y * s), y: q2(p.x * s + p.y * c) };
}

const AR_DIGITS = Array.from({ length: 10 }, (_, i) => String.fromCharCode(0x0660 + i));

/** Latin digits → Arabic-Indic (R6: never mix digit systems in one label). */
export function arDigits(s: string, lang: "ar" | "en" = "ar"): string {
  /* the `= "ar"` default is a TRAP for lang-blind call sites (RB5-w5
     ORDERS 16:00: the rb-kinematics counters read ٣/٦ in EN through it).
     It stays only because the guarded-ternary idiom calls this with one
     arg inside `lang === "ar" ?` branches across the scenes — the
     ar-digits-boundary law (tests/ci/ar-digits-boundary.test.mjs) pins
     every call site to a lang guard instead. Raw calls belong in the
     boundary formatters (deg/fmtNum/fmtM/fmtPt/intNum in *-kit.tsx). */
  if (lang === "en") return s; /* L6 (TEAM §11a): EN renders Latin digits */
  return s.replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]);
}

function fmtCm(cm: number, lang: "ar" | "en"): string {
  const v = Math.abs(cm - Math.round(cm)) < 0.05 ? String(Math.round(cm)) : cm.toFixed(1);
  return lang === "ar" ? `${arDigits(v)} ${RB_KIT_UNITS.cm.ar}` : `${v} ${RB_KIT_UNITS.cm.en}`;
}

function fmtM(m: number, lang: "ar" | "en"): string {
  const v = m.toFixed(2);
  return lang === "ar" ? `${arDigits(v)} ${RB_KIT_UNITS.m.ar}` : `${v} ${RB_KIT_UNITS.m.en}`;
}

/** Length: < 1 m → cm, ≥ 1 m → m with 2 decimals (the documented rule). */
export function fmtLen(m: number, lang: "ar" | "en"): string {
  if (!Number.isFinite(m)) return "—";
  const abs = Math.abs(m);
  return abs < 1 ? fmtCm(abs * 100, lang) : fmtM(m, lang);
}

/** Angle: degrees, 0 decimals, ° sign (rad → deg at this boundary only).
 *  U+2212 for the minus sign (D4 law 01:36 — never an ASCII hyphen). */
export function fmtAngle(rad: number, lang: "ar" | "en"): string {
  const deg = Math.round((rad * 180) / Math.PI);
  const s = `${deg < 0 ? "−" : ""}${Math.abs(deg)}°`;
  return lang === "ar" ? arDigits(s) : s;
}
