"use client";

/* ============================================================
   Q4.2 — Layout primitives SPECIMEN scene.

   Acceptance scene for the Q4.2 deliverable: renders every
   primitive — SlotHost/Slot (named safe zones), Box + BoxText
   (measured content + logical padding), Row / Column / Grid
   (gap + logical alignment, rtl = reading order), Anchor
   (automatic side choice with obstacles + bounds) — in Arabic
   and English. One step per primitive family:

   0. Slot zones + Box hugging / growing
   1. Row of measured chips (rtl flows right→left) + Column
   2. Grid of cards (2×2, reading-order cells)
   3. Anchor side choice: obstacles flip the label, bounds clamp

   Rendered by the gated /proto/phone route (NOT part of the
   content catalog — no registry entry, no sync-law surface).
   ============================================================ */

import React from "react";
import { Scene } from "../shared";
import {
  SlotHost,
  Slot,
  Box,
  BoxText,
  Row,
  Column,
  Grid,
  Anchor,
  type StackItem,
  type Rect,
} from "./index";
import { useMeasuredWidths } from "../scene-text";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";

const L = {
  ar: {
    dwg: "DWG Q4-02 · LAYOUT",
    title: "عائلة التخطيط — العينة",
    s0Cap: "المناطق: العنوان · المسرح · الشريط · شريط الأدوات",
    s0Para:
      "صندوق بعرض ثابت ينمو عموديًا مع النص المقيس: الحشوة منطقية من جهة القراءة، والإطار يحمل شريط التمييز على ذات الحافة. النص يقاس بعد تحميل الخطوط ثم يعاد قياسه.",
    s0Pill: "حبة تتضغط على النص",
    s1Cap: "صف: الترتيب يتبع القراءة — الأول يمينًا في العربية",
    s1Chips: ["قوائم", "rows", "دوال"],
    s1Stack: ["عمود أول", "عمود ثان", "عمود ثالث"],
    s2Cap: "شبكة ٢×٢ بخلايا بترتيب القراءة",
    s2Cards: ["البطاقة أ", "البطاقة ب", "البطاقة ج", "البطاقة د"],
    s2Body: "نص متدفق داخل البطاقة",
    s3Cap: "مرساة: اختيار الجهة تلقائيًا حسب الازدحام",
    shapeA: "الشكل أ",
    shapeB: "الشكل ب",
    blocker: "حاجز",
  },
  en: {
    dwg: "DWG Q4-02 · LAYOUT",
    title: "Layout family — specimen",
    s0Cap: "zones: title · stage · caption · toolbar",
    s0Para:
      "A fixed-width box grows downward with measured text: padding is logical from the reading start, and the frame carries the accent bar on that same edge. Text is measured after fonts load, then re-measured once the webfonts swap in.",
    s0Pill: "a pill hugging its text",
    s1Cap: "row: order follows reading — first item left in English",
    s1Chips: ["lists", "rows", "fns"],
    s1Stack: ["first bar", "second bar", "third bar"],
    s2Cap: "a 2×2 grid with reading-order cells",
    s2Cards: ["Card A", "Card B", "Card C", "Card D"],
    s2Body: "flowing body text inside the card",
    s3Cap: "anchor: automatic side choice against crowding",
    shapeA: "shape A",
    shapeB: "shape B",
    blocker: "blocker",
  },
} as const;

type SpecLabels = (typeof L)["ar" | "en"];

export function LayoutSpecimenScene({ step, lang }: { step: number; lang: "ar" | "en" }) {
  const t: SpecLabels = L[lang];
  return (
    <Scene title={t.title} dwg={t.dwg} accentVar={ACC}>
      <SlotHost w={960} h={540} layout="landscape">
        <Slot name="title">
          {(z) => (
            <Box x={z.x + (z.w - 620) / 2} y={z.y + 2} w={620} h={44} pad={{ inline: 18, block: 6 }} frame={{ fill: "var(--card)", stroke: "var(--hairline)", accent: ACC, radius: 12 }}>
              {() => <BoxText text={t.title} role="sceneTitle" align="center" vAlign="center" />}
            </Box>
          )}
        </Slot>
        <Slot name="stage">
          {(z) => (
            <g>
              {step === 0 ? <StepSlots t={t} z={z} /> : null}
              {step === 1 ? <StepStacks t={t} z={z} /> : null}
              {step === 2 ? <StepGrid t={t} z={z} /> : null}
              {step === 3 ? <StepAnchor t={t} z={z} /> : null}
            </g>
          )}
        </Slot>
        <Slot name="caption">
          {(z) => (
            <Box x={z.x} y={z.y} w={z.w} h={z.h}>
              {() => <BoxText text={captionOf(t, step)} role="caption" align="start" vAlign="center" fill="var(--ink-2)" />}
            </Box>
          )}
        </Slot>
      </SlotHost>
    </Scene>
  );
}

function captionOf(t: SpecLabels, step: number): string {
  return step === 0 ? t.s0Cap : step === 1 ? t.s1Cap : step === 2 ? t.s2Cap : t.s3Cap;
}

/* ---------- step 0: zones + Box hugging / growing ---------- */

function StepSlots({ t, z }: { t: SpecLabels; z: Rect }) {
  return (
    <g>
      {/* fixed width → wraps → grows downward (measured height) */}
      <Box x={z.x + 4} y={z.y + 8} w={520} pad={16} frame={{ fill: "var(--card)", stroke: "var(--hairline)", accent: ACC, radius: 12, lift: true }}>
        {() => <BoxText text={t.s0Para} role="body" align="start" fill="var(--ink-2)" />}
      </Box>
      {/* auto width → hugs the measured single line */}
      <Box x={z.x + 580} y={z.y + 8} pad={{ inline: 14, block: 10 }} frame={{ fill: "var(--panel)", stroke: CYAN, radius: 999 }}>
        {() => <BoxText text={t.s0Pill} role="chip" align="center" fill={CYAN} />}
      </Box>
      {/* the zone rects themselves, drawn faint (the Q4.5 overlay will formalize this) */}
      <rect x={z.x + 580} y={z.y + 90} width={340} height={200} fill="none" stroke={CYAN} strokeWidth={1} strokeDasharray="4 5" opacity={0.5} />
      <Box x={z.x + 592} y={z.y + 100} w={316} h={44}>
        {() => <BoxText text="Slot · stage — named safe zone" role="caption" align="start" vAlign="center" fill={CYAN} />}
      </Box>
      <Box x={z.x + 592} y={z.y + 150} w={316} h={110} pad={10} frame={{ fill: "var(--panel)", stroke: AMBER, radius: 10 }}>
        {() => <BoxText text="7 · 8 · 9" role="numeric" align="center" vAlign="center" fill={AMBER} />}
      </Box>
    </g>
  );
}

/* ---------- step 1: Row (reading order) + Column ---------- */

function StepStacks({ t, z }: { t: SpecLabels; z: Rect }) {
  const chips = t.s1Chips;
  const [widths, measureEl] = useMeasuredWidths([...chips], 12.5, 600);
  const items: StackItem[] = chips.map((c, i) => ({
    key: `chip-${i}`,
    size: { w: (widths[i] || 60) + 30, h: 34 },
    node: (r) => (
      <Box x={r.x} y={r.y} w={r.w} h={r.h} frame={{ fill: "var(--card)", stroke: GREEN, radius: 999 }}>
        {() => <BoxText text={c} role="chip" align="center" vAlign="center" fill={GREEN} />}
      </Box>
    ),
  }));
  const bars: StackItem[] = t.s1Stack.map((b, i) => ({
    key: `bar-${i}`,
    size: { w: 300 + i * 60, h: 36 },
    node: (r) => (
      <Box x={r.x} y={r.y} w={r.w} h={r.h} frame={{ fill: "var(--panel)", stroke: AMBER, radius: 8 }}>
        {() => <BoxText text={b} role="caption" align="start" vAlign="center" fill="var(--ink-2)" />}
      </Box>
    ),
  }));
  const dir = /[\u0600-\u06FF]/.test(t.s1Cap) ? ("rtl" as const) : ("ltr" as const);
  return (
    <g>
      {measureEl}
      <Row x={z.x + 4} y={z.y + 24} items={items} gap={14} dir={dir} />
      <Column x={z.x + 4} y={z.y + 100} items={bars} gap={12} dir={dir} alignCross={dir === "rtl" ? "end" : "start"} />
    </g>
  );
}

/* ---------- step 2: Grid (reading-order cells) ---------- */

function StepGrid({ t, z }: { t: SpecLabels; z: Rect }) {
  const cards: StackItem[] = t.s2Cards.map((c, i) => ({
    key: `card-${i}`,
    size: { w: 420, h: 132 },
    node: (r) => (
      <Box x={r.x} y={r.y} w={r.w} h={r.h} pad={14} frame={{ fill: "var(--card)", stroke: "var(--hairline)", accent: i === 0 ? ACC : i === 1 ? CYAN : i === 2 ? GREEN : AMBER, radius: 12, lift: true }}>
        {(inner) => (
          <g>
            <BoxText text={c} role="heading" align="start" />
            <Box x={inner.x} y={inner.y + 40} w={inner.w} h={inner.h - 40}>
              {() => (
                <BoxText
                  text={`${t.s2Body} ${i + 1} — w ${Math.round(inner.w)} · h ${Math.round(inner.h)}`}
                  role="caption"
                  align="start"
                  fill="var(--ink-3)"
                />
              )}
            </Box>
          </g>
        )}
      </Box>
    ),
  }));
  const dir = /[\u0600-\u06FF]/.test(t.s2Cap) ? ("rtl" as const) : ("ltr" as const);
  return (
    <Grid x={z.x + 20} y={z.y + 24} items={cards} cols={2} cellW={420} cellH={132} gapH={20} gapV={18} dir={dir} />
  );
}

/* ---------- step 3: Anchor with automatic side choice ---------- */

function StepAnchor({ t, z }: { t: SpecLabels; z: Rect }) {
  const dir = /[\u0600-\u06FF]/.test(t.s3Cap) ? ("rtl" as const) : ("ltr" as const);
  const shapeA: Rect = { x: z.x + 60, y: z.y + 60, w: 150, h: 90 };
  /* the blocker sits on the reading-start side of shape A → the
     anchor must flip to the opposite side automatically */
  const blocker: Rect = { x: z.x + 4, y: z.y + 40, w: 120, h: 200 };
  const shapeB: Rect = { x: z.x + 620, y: z.y + 210, w: 140, h: 80 };
  const topBlocker: Rect = { x: z.x + 560, y: z.y + 20, w: 260, h: 150 };
  return (
    <g>
      <rect x={blocker.x} y={blocker.y} width={blocker.w} height={blocker.h} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeDasharray="5 4" />
      <text x={blocker.x + blocker.w / 2} y={blocker.y + blocker.h / 2} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-3)">
        {t.blocker}
      </text>
      <rect x={shapeA.x} y={shapeA.y} width={shapeA.w} height={shapeA.h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-elev" />
      <Anchor shape={shapeA} label={t.shapeA} dir={dir} role="chip" avoid={[blocker]} bounds={z} gap={10} fill={ACC} weight={700} leader />
      <rect x={topBlocker.x} y={topBlocker.y} width={topBlocker.w} height={topBlocker.h} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeDasharray="5 4" />
      <text x={topBlocker.x + topBlocker.w / 2} y={topBlocker.y + topBlocker.h / 2} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-3)">
        {t.blocker}
      </text>
      <rect x={shapeB.x} y={shapeB.y} width={shapeB.w} height={shapeB.h} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} className="dw-elev" />
      <Anchor shape={shapeB} label={t.shapeB} dir={dir} role="chip" prefer={["top"]} avoid={[topBlocker]} bounds={z} gap={10} fill={CYAN} weight={700} leader />
    </g>
  );
}
