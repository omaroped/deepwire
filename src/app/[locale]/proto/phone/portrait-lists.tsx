"use client";

/* ============================================================
   Q4.1 PROTOTYPE A — Portrait phone composition (390×844).

   The phone-first composition strategy: on narrow screens the
   scene is RE-COMPOSED as a portrait stage whose stage units are
   1:1 with CSS pixels at 390×844 — role tokens therefore render
   at their nominal effective size (body 13 px ≥ 12 px law, R7.5)
   with NO camera zoom. The step narration moves to HTML below
   the stage (per the Q4.1 plan); the in-scene caption strip
   carries only a status line.

   Built entirely from the Q4.2 layout primitives (Slot zones,
   Box/BoxText, Row/Column/Grid, Anchor) over the py-lists
   teaching content, so Omar reviews strategy AND primitives at
   once. A composition prototype — deliberately leaner visuals
   than the flagship 960×540 scene.
   ============================================================ */

import React from "react";
import { Scene } from "@/components/animations/shared";
import {
  SlotHost,
  Slot,
  Box,
  BoxText,
  Row,
  Grid,
  Anchor,
  type StackItem,
  type Rect,
} from "@/components/animations/layout";
import { PY_LISTS_SCENE_LABELS, type PyListsLabels } from "@/components/animations/python/py-lists-labels";
import { FRUITS, PORTRAIT_LISTS_X1, PORTRAIT_LISTS_T2, PORTRAIT_LISTS_T3, PORTRAIT_LISTS_T4, PORTRAIT_LISTS_X5, PORTRAIT_LISTS_T6 } from "./portrait-lists-texts";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

/* portrait stage = 390×844 stage units → 1:1 effective px on the phone */
export const PORTRAIT_W = 390;
export const PORTRAIT_H = 844;

/* ---------- helpers ---------- */

function PCell({
  x,
  y,
  text,
  hot = false,
  index,
  w = 78,
  h = 52,
}: {
  x: number;
  y: number;
  text: string;
  hot?: boolean;
  index?: number;
  w?: number;
  h?: number;
}) {
  return (
    <Box
      x={x}
      y={y}
      w={w}
      h={h}
      frame={{
        fill: hot ? "var(--accent-tint)" : "var(--card)",
        stroke: hot ? ACC : "var(--ink-3)",
        strokeWidth: hot ? 2.2 : 1.6,
        radius: 10,
      }}
    >
      {() => (
        <g>
          <BoxText text={text} role="heading" align="center" vAlign="center" fill={hot ? ACC : "var(--ink-2)"} />
          {index != null ? (
            <text x={x + w / 2} y={y + h + 16} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={hot ? ACC : "var(--ink-3)"}>
              {index}
            </text>
          ) : null}
        </g>
      )}
    </Box>
  );
}

function PCodePanel({ x, y, w, children }: { x: number; y: number; w: number; children: React.ReactNode }) {
  return (
    <Box x={x} y={y} w={w} h={44} pad={{ inline: 12, block: 0 }} frame={{ fill: "var(--panel)", radius: 10 }}>
      {() => (
        <g data-dw-code="true">
          {children}
        </g>
      )}
    </Box>
  );
}

/* A row of shelf cells in READING order (rtl → first fruit rightmost) */
function ShelfRow({
  x,
  y,
  items,
  highlight = -1,
  showIndexes = true,
  cellW = 78,
}: {
  x: number;
  y: number;
  items: string[];
  highlight?: number;
  showIndexes?: boolean;
  cellW?: number;
}) {
  const cells: StackItem[] = items.map((it, i) => ({
    key: `${it}-${i}`,
    size: { w: cellW, h: 68 },
    node: (r) => <PCell x={r.x} y={r.y} text={it} hot={i === highlight} index={showIndexes ? i : undefined} w={cellW} h={52} />,
  }));
  return <Row x={x} y={y} items={cells} gap={10} dir="rtl" alignCross="start" />;
}

/* ---------- the portrait scene ---------- */

export function PortraitListsScene({ step, lang }: { step: number; lang: "ar" | "en" }) {
  const L: PyListsLabels = PY_LISTS_SCENE_LABELS[lang];
  return (
    <Scene title={L.title} dwg="DWG PY-07P · LISTS" accentVar={ACC} w={PORTRAIT_W} h={PORTRAIT_H}>
      <SlotHost w={PORTRAIT_W} h={PORTRAIT_H} layout="portrait">
        {/* title block — up to 2 lines (Q4.6 law: wrap, never truncate) */}
        <Slot name="title">
          {(z) => (
            <Box x={z.x} y={z.y} w={z.w} h={z.h} pad={{ block: 8 }}>
              {() => <BoxText text={L.title} role="sceneTitle" align="center" vAlign="center" />}
            </Box>
          )}
        </Slot>

        {/* the free stage — one step composition per step */}
        <Slot name="stage">
          {(z) => (
            <g>
              {step === 0 ? <PShelf z={z} L={L} /> : null}
              {step === 1 ? <PAddressing z={z} L={L} /> : null}
              {step === 2 ? <PGrowShrink z={z} L={L} /> : null}
              {step === 3 ? <PSlice z={z} L={L} /> : null}
              {step === 4 ? <PComprehension z={z} L={L} /> : null}
            </g>
          )}
        </Slot>

        {/* caption strip — status line only; narration is HTML below */}
        <Slot name="caption">
          {(z) => (
            <Box x={z.x} y={z.y} w={z.w} h={z.h}>
              {() => <BoxText text={`PY-07P · ${step + 1}/5`} role="caption" align="start" vAlign="center" fill="var(--ink-3)" />}
            </Box>
          )}
        </Slot>
      </SlotHost>
    </Scene>
  );
}

/* ---------- step 1: the shelf numbered from zero ---------- */

function PShelf({ z, L }: { z: Rect; L: PyListsLabels }) {
  return (
    <g>
      <Box x={z.x} y={z.y + 6} w={z.w} pad={12} frame={{ fill: "var(--card)", stroke: "var(--hairline)", radius: 12, lift: true }}>
        {() => <BoxText text={L.s1Hint} role="body" align="start" fill="var(--ink-2)" />}
      </Box>
      <ShelfRow x={z.x + 8} y={z.y + 130} items={FRUITS} highlight={0} />
      <Box x={z.x + 8} y={z.y + 250} w={120} h={40} frame={{ fill: "var(--panel)", stroke: CYAN, radius: 10 }}>
        {() => <BoxText text="len = 3" role="numeric" align="center" vAlign="center" fill={CYAN} />}
      </Box>
      <PCodePanel x={z.x + 8} y={z.y + 320} w={z.w - 16}>
        <text x={z.x + 20} y={z.y + 343} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          {PORTRAIT_LISTS_X1}</text>
      </PCodePanel>
      <Anchor
        shape={{ x: z.x + 8, y: z.y + 130, w: 246, h: 52 }}
        label={L.indexFromZero}
        dir="rtl"
        role="chip"
        prefer={["bottom"]}
        bounds={{ x: z.x, y: z.y, w: z.w, h: z.h }}
        gap={10}
        fill={CYAN}
        weight={700}
      />
    </g>
  );
}

/* ---------- step 2: direct & negative addressing ---------- */

function PAddressing({ z, L }: { z: Rect; L: PyListsLabels }) {
  return (
    <g>
      <Box x={z.x} y={z.y + 6} w={z.w} pad={12} frame={{ fill: "var(--card)", stroke: "var(--hairline)", radius: 12, lift: true }}>
        {() => <BoxText text={L.s2Hint} role="body" align="start" fill="var(--ink-2)" />}
      </Box>
      {/* positive rail */}
      <Grid
        x={z.x + 8}
        y={z.y + 110}
        items={FRUITS.map((f, i) => ({
          key: `p${i}`,
          size: { w: 78, h: 22 },
          node: (r) => (
            <text x={r.x + 39} y={r.y + 11} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={i === 0 ? CYAN : "var(--ink-3)"}>
              [{i}]
            </text>
          ),
        }))}
        cols={3}
        cellW={78}
        cellH={22}
        gapH={10}
        dir="rtl"
      />
      <ShelfRow x={z.x + 8} y={z.y + 150} items={FRUITS} showIndexes={false} highlight={0} />
      {/* negative rail */}
      <Grid
        x={z.x + 8}
        y={z.y + 240}
        items={FRUITS.map((f, i) => ({
          key: `n${i}`,
          size: { w: 78, h: 22 },
          node: (r) => (
            <text x={r.x + 39} y={r.y + 11} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={i === 2 ? AMBER : "var(--ink-3)"}>
              [{i - 3}]
            </text>
          ),
        }))}
        cols={3}
        cellW={78}
        cellH={22}
        gapH={10}
        dir="rtl"
      />
      {/* the two results as labeled pills */}
      <Box x={z.x + 8} y={z.y + 310} w={180} h={40} frame={{ fill: "var(--card)", stroke: CYAN, radius: 999 }}>
        {() => <BoxText text={PORTRAIT_LISTS_T2} role="code" align="center" vAlign="center" fill={CYAN} />}
      </Box>
      <Box x={z.x + 8} y={z.y + 362} w={180} h={40} frame={{ fill: "var(--card)", stroke: AMBER, radius: 999 }}>
        {() => <BoxText text={PORTRAIT_LISTS_T3} role="code" align="center" vAlign="center" fill={AMBER} />}
      </Box>
      <Anchor shape={{ x: z.x + 8, y: z.y + 362, w: 180, h: 40 }} label={L.reverseJump} dir="rtl" role="caption" prefer={["end"]} avoid={[{ x: z.x + 8, y: z.y + 310, w: 180, h: 40 }]} bounds={{ x: z.x, y: z.y, w: z.w, h: z.h }} gap={10} fill={AMBER} />
    </g>
  );
}

/* ---------- step 3: growing & shrinking ---------- */

function PGrowShrink({ z, L }: { z: Rect; L: PyListsLabels }) {
  /* three states, stacked; rtl reading: تمر rightmost, appended سكر
   * lands at the physical LEFT end of row 2 */
  const y1 = z.y + 120;
  const y2 = y1 + 96;
  const y3 = y2 + 96;
  return (
    <g>
      <Box x={z.x} y={z.y + 6} w={z.w} pad={12} frame={{ fill: "var(--card)", stroke: "var(--hairline)", radius: 12, lift: true }}>
        {() => <BoxText text={L.s3Hint} role="body" align="start" fill="var(--ink-2)" />}
      </Box>
      <ShelfRow x={z.x + 8} y={y1} items={FRUITS} showIndexes={false} />
      <ShelfRow x={z.x + 8} y={y2} items={[...FRUITS, PORTRAIT_LISTS_T6]} showIndexes={false} highlight={3} />
      <ShelfRow x={z.x + 8} y={y3} items={FRUITS} showIndexes={false} />
      <Box x={z.x + 8} y={z.y + 420} w={150} h={38} frame={{ fill: "var(--card)", stroke: GREEN, radius: 999 }}>
        {() => <BoxText text={PORTRAIT_LISTS_T4} role="code" align="center" vAlign="center" fill={GREEN} />}
      </Box>
      <Box x={z.x + 170} y={z.y + 420} w={100} h={38} frame={{ fill: "var(--card)", stroke: AMBER, radius: 999 }}>
        {() => <BoxText text="pop()" role="code" align="center" vAlign="center" fill={AMBER} />}
      </Box>
      {/* the appended cell labels itself from below (bottom is clear) */}
      <Anchor shape={{ x: z.x + 8, y: y2, w: 78, h: 52 }} label={L.appendChip} dir="rtl" role="caption" prefer={["bottom"]} avoid={[{ x: z.x + 8, y: y3, w: 334, h: 52 }, { x: z.x + 8, y: z.y + 420, w: 262, h: 38 }]} bounds={{ x: z.x, y: z.y, w: z.w, h: z.h }} gap={10} fill={GREEN} weight={700} leader />
    </g>
  );
}

/* ---------- step 4: a slice with an excluded bound ---------- */

function PSlice({ z, L }: { z: Rect; L: PyListsLabels }) {
  const items = [...FRUITS, PORTRAIT_LISTS_T6];
  /* rtl row from z.x+8: cell i occupies x = z.x+8 + (3-i)*(72+10);
     window over indexes 1..2 → cells 2,1 */
  const winX = z.x + 8 + (72 + 10) * 2 - 0;
  return (
    <g>
      <Box x={z.x} y={z.y + 6} w={z.w} pad={12} frame={{ fill: "var(--card)", stroke: "var(--hairline)", radius: 12, lift: true }}>
        {() => <BoxText text={L.s4Hint} role="body" align="start" fill="var(--ink-2)" />}
      </Box>
      <ShelfRow x={z.x + 8} y={z.y + 150} items={items} showIndexes={false} cellW={72} />
      {/* included window: indexes 1..2 */}
      <rect x={winX - 72 - 10 - 72} y={z.y + 126} width={72 * 2 + 10} height={50} rx={10} fill={GREEN} opacity={0.14} />
      <rect x={winX - 72 - 10 - 72} y={z.y + 126} width={72 * 2 + 10} height={50} rx={10} fill="none" stroke={GREEN} strokeWidth={2} />
      {/* index rail */}
      <Grid
        x={z.x + 8}
        y={z.y + 224}
        items={items.map((_, i) => ({
          key: `i${i}`,
          size: { w: 72, h: 20 },
          node: (r) => (
            <text x={r.x + 36} y={r.y + 10} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={i === 1 || i === 2 ? GREEN : "var(--ink-3)"}>
              {i}
            </text>
          ),
        }))}
        cols={4}
        cellW={72}
        cellH={20}
        gapH={10}
        dir="rtl"
      />
      <PCodePanel x={z.x + 8} y={z.y + 290} w={z.w - 16}>
        <text x={z.x + 20} y={z.y + 313} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          {PORTRAIT_LISTS_X5}</text>
      </PCodePanel>
      {/* excluded gate label rides the boundary */}
      <Anchor
        shape={{ x: z.x + 8, y: z.y + 126, w: 72, h: 50 }}
        label={L.excluded}
        dir="rtl"
        role="caption"
        prefer={["bottom", "end"]}
        avoid={[{ x: z.x + 8, y: z.y + 290, w: z.w - 16, h: 44 }]}
        bounds={{ x: z.x, y: z.y, w: z.w, h: z.h }}
        gap={12}
        fill={DANGER}
        weight={700}
      />
    </g>
  );
}

/* ---------- step 5: a list born in one line ---------- */

function PComprehension({ z, L }: { z: Rect; L: PyListsLabels }) {
  return (
    <g>
      <Box x={z.x} y={z.y + 6} w={z.w} pad={12} frame={{ fill: "var(--card)", stroke: "var(--hairline)", radius: 12, lift: true }}>
        {() => <BoxText text={L.s5Hint} role="body" align="start" fill="var(--ink-2)" />}
      </Box>
      <PCodePanel x={z.x + 8} y={z.y + 120} w={z.w - 16}>
        <text x={z.x + 20} y={z.y + 143} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          squares = [n**2 for n in (1,2,3)]
        </text>
      </PCodePanel>
      {/* source beads in reading order */}
      <Row
        x={z.x + 8}
        y={z.y + 210}
        dir="rtl"
        gap={16}
        items={[1, 2, 3].map((n) => ({
          key: `b${n}`,
          size: { w: 40, h: 40 },
          node: (r) => (
            <g>
              <circle cx={r.x + 20} cy={r.y + 20} r={19} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
              <text x={r.x + 20} y={r.y + 21} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
                {n}
              </text>
            </g>
          ),
        }))}
      />
      {/* the squaring machine */}
      <Box x={z.x + 40} y={z.y + 290} w={140} h={70} pad={8} frame={{ fill: "var(--card)", stroke: ACC, strokeWidth: 2, radius: 12 }}>
        {() => <BoxText text="n**2" role="code" align="center" vAlign="center" fill={ACC} />}
      </Box>
      {/* result shelf */}
      <ShelfRow x={z.x + 8} y={z.y + 410} items={["1", "4", "9"]} showIndexes={false} />
      <Box x={z.x + 8} y={z.y + 500} w={170} h={38} frame={{ fill: "var(--card)", stroke: ACC, radius: 999 }}>
        {() => <BoxText text={L.comprehension} role="chip" align="center" vAlign="center" fill={ACC} />}
      </Box>
    </g>
  );
}
