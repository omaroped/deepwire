"use client";

/* ============================================================
   THE SHARED PYTHON CODE PANEL + VARIABLES TABLE (D15, §8)
   Built ONCE, adopted per concept (py-loops first — the §8
   model). Python-Tutor semantics:
     · the panel carries the REAL code, one row per line,
       token-coloured by the caller (same AMBER/VIOLET/CYAN
       semantics the kits already use);
     · the CURRENT line carries a highlight bar PAINTED
       BEFORE the text (paint order is the law — the bar
       must never cover a glyph);
     · the variables table advances with the step: one row
       per name, the value column riding the locale digits,
       a `fresh` row flagged with a green edge marker for
       the write that just happened.
   Everything is a pure function of the props — the panel
   has no clock of its own; the caller drives `active` and
   the table rows from the step/stepT it already owns.
   Direction: code rows render LTR by string content (the
   scene-text law — a Latin string decides ltr), titles ride
   the caller's locale through Lbl. No bilingual literals in
   this file (the AR-first law): every prose string comes in
   through props.
   Mobile note: on the phone compositions (390×680) pass
   size ≥ 17 u — the ambient ALbl floor does NOT govern this
   component (it renders through Lbl directly, not ALbl).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { CodeTspan } from "../scene-text";

/** one token: [text, css colour] — the kit colour semantics */
export type PyCodeTok = [string, string];

/** ORDERS 08:08 — the CODE-ORDER literal value for a vars cell.
 *  A list literal rendered as ONE plain string under Lbl flips the cell
 *  rtl (textDir), and UAX#9 N1 then merges the quoted items into one RTL
 *  run — the cell prints the mirror ([item2, item1] for code
 *  [item1, item2]; the reopened 07:20 defect, born RED in
 *  tests/ci/py-lists-cell-order.test.mjs). The fix rides the valueNode
 *  path: the cell is ONE LTR isolate (direction:ltr +
 *  unicode-bidi:isolate on the text element) and every quoted literal
 *  is its own CodeTspan island, so the UBA can never merge the items —
 *  each list reads `[` first, in code order, in BOTH locales.
 *  The plain `value` string stays the row's machine-readable truth
 *  (aria-label + the py-code-line oracle). */
export function PyLitValue({ open, close, items, sep = ", " }: {
  open: string;
  close: string;
  /** the quoted literals IN CODE ORDER ("item1" / 'item2' / ("item3")) */
  items: string[];
  sep?: string;
}) {
  return (
    <>
      {open}
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 ? sep : null}
          <CodeTspan text={it} />
        </React.Fragment>
      ))}
      {close}
    </>
  );
}

const PAD_X = 16;
const ROW_H = 26;
const BAR_PAD_Y = 3;

/* ---------- the panel: bg + optional line numbers + rows ---------- */

export function PyCodePanel({
  x,
  y,
  w,
  lines,
  active = -1,
  size = 13.5,
  lineNumbers = true,
  title,
  stroke,
  contFrom,
  rowH = ROW_H,
  padX = PAD_X,
  numSize,
}: {
  x: number;
  y: number;
  /** panel width — rows are inset by padX, the highlight bar
      spans w − 2·padX (never wider than the panel) */
  w: number;
  /** the code, one entry per line: either a token list rendered
      left-to-right from x + padX, or a ready ReactNode for the
      special-island rows (a Q3.5 CodeTspan Arabic argument, e.g.
      py-loops' else print line) */
  lines: Array<PyCodeTok[] | React.ReactNode>;
  /** the running line index (0-based); −1 paints no bar */
  active?: number;
  size?: number;
  lineNumbers?: boolean;
  /** optional panel title (caller's locale — usually the
      filename, e.g. loop.py) */
  title?: string;
  /** optional panel border colour override — the default is
      var(--ink-3); a caller may carry a semantic edge (D15
      py-tuples: the danger-red rejected-write panels) */
  stroke?: string;
  /** D15-line round 10 — the WRAPPED-STATEMENT idiom: the running
      statement at index `contFrom` does not fit one physical row,
      so the panel's FOLLOWING rows continue it (py-dicts s4 phone:
      the 3-pair dict literal cannot fit one 358 u row at size 16).
      The continuation rows carry data-dw-cont (the py-code-line
      census joins them onto the bar's logical line — the oracle
      still demands the FULL statement, so a wrong fragment still
      fails). ZERO pixel change: an attribute on the row wrapper
      only. One wrapped statement per panel group. */
  contFrom?: number;
  /** optional row height override (default 26) */
  rowH?: number;
  /** optional horizontal text inset override (default 16) */
  padX?: number;
  /** optional line-number size override (default size × 0.8, which
      renders under the 12 px phone floor at size 16) */
  numSize?: number;
}) {
  const h = lines.length * rowH + 2 * BAR_PAD_Y + (title ? 24 : 0);
  const rowsY = y + (title ? 24 : 0);
  const numW = lineNumbers ? 26 : 0;
  const inRange = active >= 0 && active < lines.length;
  return (
    <g data-dw-code="true">
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" stroke={stroke ?? "var(--ink-3)"} strokeWidth={stroke ? 1.6 : 1} opacity={0.98} />
      {title ? (
        <Lbl x={x + padX} y={y + 14} size={size * 0.78} anchor="start" fill="var(--ink-3)">
          {title}
        </Lbl>
      ) : null}
      {/* THE HIGHLIGHT BAR — painted BEFORE the rows (paint order
          is the contract: the bar sits under the glyphs) */}
      {inRange ? (
        <motion.rect
          x={x + 6}
          y={rowsY + active * rowH + BAR_PAD_Y}
          width={w - 12}
          height={rowH - 2 * BAR_PAD_Y}
          rx={6}
          fill="var(--mod-python)"
          opacity={0.16}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.16 }}
          transition={{ duration: 0.35 }}
        />
      ) : null}
      {lines.map((line, i) => {
        const ry = rowsY + i * rowH + rowH / 2 + 1;
        const isTokens = Array.isArray(line);
        const cont = contFrom !== undefined && i > contFrom;
        return (
          <g key={i} data-dw-cont={cont ? String(contFrom) : undefined}>
            {isTokens ? (
              <Lbl x={x + padX + numW} y={ry} size={size} anchor="start" fill="var(--stage-ink)">
                {(line as PyCodeTok[]).map((t, k) => (
                  <tspan key={k} fill={t[1]}>
                    {t[0]}
                  </tspan>
                ))}
              </Lbl>
            ) : (
              <g transform={`translate(${x + padX + numW} ${ry})`}>{line as React.ReactNode}</g>
            )}
            {/* the gutter number paints AFTER the code (the code text stays the
                row's first text node for the line probes) */}
            {lineNumbers ? (
              <Lbl x={x + padX} y={ry} size={numSize ?? size * 0.8} anchor="start" fill="var(--ink-3)">
                {String(i + 1)}
              </Lbl>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

/* ---------- the variables table: name → live value ---------- */

export function PyVarsTable({
  x,
  y,
  w,
  title,
  rows,
  size = 13.5,
  rowH = 26,
  titleSize,
}: {
  x: number;
  y: number;
  w: number;
  /** the table's caption in the caller's locale (AR-first: the AR
      string is the source of truth; see py-loops-labels varsTitle) */
  title: string;
  /** one row per variable; `fresh` marks the write that just
      happened (green edge marker) */
  rows: Array<{ name: string; value: string; fresh?: boolean; valueNode?: React.ReactNode }>;
  size?: number;
  rowH?: number;
  /** optional override for the caption size — the default rides
      size × 0.82, which drops under the 12 px floor when a caller
      shrinks `size` for a long value (D15 py-lists) */
  titleSize?: number;
}) {
  const h = rows.length * rowH + 40;
  return (
    <g data-dw-vars="true">
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} opacity={0.98} />
      <Lbl x={x + PAD_X} y={y + 16} size={titleSize ?? size * 0.82} weight={700} anchor="start" fill="var(--ink-2)">
        {title}
      </Lbl>
      {rows.map((r, i) => {
        const ry = y + 40 + i * rowH + rowH / 2;
        return (
          <g key={`${r.name}-${i}`}>
            {r.fresh ? <rect x={x + 4} y={ry - rowH / 2 + 3} width={3} height={rowH - 6} rx={1.5} fill="var(--net-green)" /> : null}
            <Lbl x={x + PAD_X} y={ry} size={size} anchor="start" fill="var(--stage-ink)">
              {r.name}
            </Lbl>
            {r.valueNode ? (
              /* a mixed value (e.g. a dict with Arabic keys): the caller
                 hands token tspans; the row is one LTR run so its
                 braces, colons and commas keep code order — `value`
                 stays the plain-text truth of the same row */
              <text x={x + w - PAD_X} y={ry} className="svg-lbl" fontSize={size} textAnchor="end" dominantBaseline="middle"
                fill={r.fresh ? "var(--net-green)" : "var(--ink-2)"} style={{ whiteSpace: "pre", direction: "ltr", unicodeBidi: "isolate" }}
                data-dw-code="true" aria-label={r.value}>
                {r.valueNode}
              </text>
            ) : (
              <Lbl x={x + w - PAD_X} y={ry} size={size} anchor="end" fill={r.fresh ? "var(--net-green)" : "var(--ink-2)"}>
                {r.value}
              </Lbl>
            )}
          </g>
        );
      })}
    </g>
  );
}
