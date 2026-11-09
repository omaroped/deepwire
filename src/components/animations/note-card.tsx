"use client";

/* ============================================================
   Note + Card: the grow-aware callout/card pair — exact SVG-metric
   wrapping, pure-geometry height laws, useDeclareSize reporting.
   Q8.2: split from shared.tsx, code verbatim; shared.tsx is the barrel.
   ============================================================ */

import React, { useLayoutEffect, useRef, useState } from "react";
import { MixedLbl, SceneParagraph, codeAwareChildren, useSvgWrap } from "./scene-text";
import { textDir, SCENE_TYPOGRAPHY } from "./typography";
import { cardHeight, noteHeight, type LayerName } from "./layout/geometry";
import { useDeclareSize } from "./layout/Box";
import { useFontsTick } from "./layout/measure";

/* ---------- Note: callout box ---------- */

/**
 * Wrap one text line to maxWidth using EXACT SVG metrics:
 * the measuring element is temporarily mutated and read via
 * getComputedTextLength() — no character-count guessing.
 * (Word-boundary wrapping; long single words stay on one row.)
 */
function wrapSvgText(el: SVGTextElement, maxWidth: number): string[] {
  const original = el.textContent ?? "";
  const text = original.trim();
  if (!text) return [original];
  /* D19 (d19fix): when the line has no edge whitespace the element ALREADY
     holds `text` — read it in place. Mutating textContent just to read the
     same string back dirtied layout per line (one forced layout each); the
     in-place read batches every fitting line of every card into one. */
  if (text === original) {
    if (el.getComputedTextLength() <= maxWidth) return [text];
  } else {
    el.textContent = text;
    const fits = el.getComputedTextLength() <= maxWidth;
    el.textContent = original;
    if (fits) return [text];
  }
  const words = text.split(/\s+/);
  const rows: string[] = [];
  let cur = "";
  for (const word of words) {
    const cand = cur ? `${cur} ${word}` : word;
    el.textContent = cand;
    const w = el.getComputedTextLength();
    if (w <= maxWidth || !cur) {
      cur = cand;
    } else {
      rows.push(cur);
      cur = word;
    }
  }
  el.textContent = original;
  if (cur) rows.push(cur);
  return rows;
}

export function Note({
  x,
  y,
  w,
  title,
  lines,
  color = "var(--accent)",
  lineH = 22,
  lift = true,
  onMeasuredHeight,
  layer = "mid",
  size = 13,
}: {
  x: number;
  y: number;
  w: number;
  title?: string;
  lines: string[];
  color?: string;
  lineH?: number;
  /** Step 8 — soft card elevation (rect only — never the text) */
  lift?: boolean;
  /** Q4.3 grow-aware escape hatch: fires with the measured height
   * whenever wrapping changes it — position siblings from THIS,
   * never a fixed y guess. */
  onMeasuredHeight?: (h: number) => void;
  /** Q4.4 layer taxonomy (ADR-0014) — note cards are structure */
  layer?: LayerName;
  /** Q4.7a — line text size (default 13 unchanged). Camera-framed
   * scenes pass 13.5 so every row keeps ≥12 px effective under the
   * k=2.6 phone cap. Wrapping and the height law re-measure. */
  size?: number;
}) {
  /* sentence lines wrap to the note width with exact SVG
     metrics; the note grows downward. Measured in a layout
     effect (after DOM commit, before paint) and re-measured
     once webfonts finish loading — so wrapped geometry is
     deterministic for both SSR paint and the audit runner. */
  const [wrapped, setWrapped] = useState<string[][] | null>(null);
  const measureRefs = useRef<Array<SVGTextElement | null>>([]);
  const [fontsTick, setFontsTick] = useState(0);

  React.useEffect(() => {
    let alive = true;
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        if (alive) setFontsTick((n) => n + 1);
      });
    }
    return () => {
      alive = false;
    };
  }, []);

  useLayoutEffect(() => {
    const usable = Math.max(60, w - 32);
    const out = lines.map((l, i) => {
      const el = measureRefs.current[i];
      return el ? wrapSvgText(el, usable) : [l];
    });
    setWrapped((prev) => {
      const same =
        prev !== null &&
        prev.length === out.length &&
        prev.every((rows, i) => rows.length === out[i].length && rows.every((r, j) => r === out[i][j]));
      return same ? prev : out;
    });
  }, [w, lines, fontsTick]);

  const rows = wrapped ?? lines.map((l) => [l]);
  const totalRows = rows.reduce((n, r) => n + r.length, 0);
  const padY = 14;
  /* Q4.3 — height composed by the pure geometry law (unit-tested);
     declared to an enclosing Box and reported to the scene. */
  const h = noteHeight({ titled: Boolean(title), rows: totalRows, lineH, padY });
  useDeclareSize({ h }, [h, fontsTick, wrapped !== null]);
  useLayoutEffect(() => {
    onMeasuredHeight?.(h);
  }, [h, onMeasuredHeight]);
  /* Q3.6 — RTL-aware note: the note's dominant direction (title, else
     first line) decides the READING edge. Padding is logical: 16 px from
     the reading start, and the accent bar rides that same edge. Rows
     share the block anchor so mixed-language rows stay coherent. */
  const noteDir = textDir(title ?? lines[0] ?? "");
  const padX = 16;
  /* textX is the READING-START edge: right edge for rtl notes (rows
     anchored "start" grow leftward into the card), left edge for ltr */
  const textX = noteDir === "rtl" ? x + w - padX : x + padX;
  const barX = noteDir === "rtl" ? x + w - 3.5 : x;
  return (
    <g data-dw-layer={layer}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke={color} strokeWidth={1.4} className={lift ? "dw-elev" : undefined} />
      <rect x={barX} y={y} width={3.5} height={h} rx={2} fill={color} />
      {/* D18 (w7): the title rode a hardcoded 14u — 11.1px rendered @360, under the phone text floor; the body already tracks the caller size. */}
      {title ? (
        <MixedLbl x={textX} y={y + 24} size={16} weight={700} baseline="alphabetic" anchor="start" text={title} />
      ) : null}
      {rows.map((lineRows, i) =>
        lineRows.map((row, j) => {
          /* Q3.7d fix: rows whose direction differs from the note block
             (a Latin row inside an rtl note) must still hang from the
             SAME physical block edge — reading-start anchoring for the
             row's own direction pushes the glyph run OUT of the card
             (py-dicts step 2 overflowed the 960px stage by 34px).
             Same-direction rows keep "start"; opposite rows pin their
             block edge with "end". */
          const rowDir = textDir(row);
          const phys = rowDir === noteDir ? "start" : "end";
          return (
          <MixedLbl
            key={`${i}-${j}`}
            x={textX}
            y={y + (title ? 46 : 26) + (i === 0 ? j : j + rowOffset(rows, i)) * lineH}
            size={size}
            fill="var(--ink-2)"
            anchor="start"
            phys={phys}
            text={row}
          />
          );
        })
      )}
      {/* hidden measurement layer: opacity 0, never painted, never audited */}
      <g opacity={0} aria-hidden="true" style={{ pointerEvents: "none" }}>
        {lines.map((l, i) => (
          <text
            key={i}
            ref={(el) => {
              measureRefs.current[i] = el;
            }}
            x={-2000}
            y={-2000}
            className="svg-lbl"
            fontSize={size}
          >
            {codeAwareChildren(l)}
          </text>
        ))}
      </g>
    </g>
  );
}

/** cumulative row count of the lines before index i (for y positions) */
function rowOffset(rows: string[][], i: number): number {
  let n = 0;
  for (let k = 0; k < i; k++) n += rows[k].length;
  return n;
}

/* ============================================================
   Q4.3 — Card: the GROW-AWARE scene card.

   A framed card that sizes its HEIGHT from measured content
   (title band + wrapped body rows) instead of a caller-guessed
   h — the rb-origins pillar pattern, generalized:
   - height composed by the pure `cardHeight` law (geometry.ts,
     unit-tested) from the SAME wrap metrics SceneParagraph
     uses — deterministic for SSR paint and webfont settle;
   - declared to an enclosing Box via useDeclareSize (auto-h
     Box grows around it) and reported via onMeasuredHeight so
     scenes position SIBLINGS from the real height — never a
     fixed y guess;
   - reading direction from the dominant string (title, else
     body — the Note law): accent bar rides the reading-start
     edge, body budget is symmetric so no mirroring is needed.
   ============================================================ */

export function Card({
  x,
  y,
  w,
  title,
  text,
  color = "var(--accent)",
  titleAlign = "start",
  bodyAlign = "start",
  minH = 0,
  padX = 14,
  padTop = 14,
  padBottom = 14,
  radius = 12,
  strokeWidth = 1.4,
  lift = false,
  onMeasuredHeight,
  layer = "mid",
}: {
  x: number;
  y: number;
  /** frame width — the card hugs this; height is MEASURED */
  w: number;
  title?: string;
  /** body paragraph — wraps to w − 2·padX, grows the card */
  text?: string;
  /** stroke + accent bar + title fill (pillar DNA) */
  color?: string;
  titleAlign?: "start" | "center";
  bodyAlign?: "start" | "center" | "end";
  /** height floor (e.g. to keep a row of cards uniform) */
  minH?: number;
  padX?: number;
  padTop?: number;
  padBottom?: number;
  radius?: number;
  strokeWidth?: number;
  /** soft card elevation (rect only — never the text) */
  lift?: boolean;
  /** Q4.3 grow-aware escape hatch: fires with the measured
   * height whenever wrapping changes it. */
  onMeasuredHeight?: (h: number) => void;
  /** Q4.4 layer taxonomy (ADR-0014) — cards are structure */
  layer?: LayerName;
}) {
  const bodySpec = SCENE_TYPOGRAPHY.body;
  const titleSpec = SCENE_TYPOGRAPHY.heading;
  const fontsTick = useFontsTick();
  /* the SAME wrap law SceneParagraph applies — measured in a
     hidden layer, re-ticked when webfonts settle */
  const budget = Math.max(60, w - padX * 2);
  const { rows: wrapped, measureEl } = useSvgWrap(text ?? "", budget, bodySpec.size, bodySpec.weight, text ? "wrap" : undefined);
  const rows = wrapped ?? (text ? [text] : []);
  const lineH = bodySpec.size * bodySpec.lineHeight;
  const h = cardHeight({
    titled: Boolean(title),
    rows: rows.length,
    lineH,
    padTop,
    padBottom,
    titleH: titleSpec.size * titleSpec.lineHeight,
    gap: 8,
    minH,
  });
  useDeclareSize({ h }, [h, fontsTick, wrapped !== null]);
  useLayoutEffect(() => {
    onMeasuredHeight?.(h);
  }, [h, onMeasuredHeight]);

  /* reading edge from the dominant string (the Note law) */
  const dir = textDir(title ?? text ?? "");
  const barX = dir === "rtl" ? x + w - 3.5 : x;
  const bodyTop = y + padTop + (title ? titleSpec.size * titleSpec.lineHeight + 8 : 0);
  const bodyX = x + padX;
  const bodyW = w - padX * 2;
  const titleY = y + padTop + 10; /* alphabetic baseline inside the title band */
  return (
    <g data-dw-layer={layer}>
      <rect x={x} y={y} width={w} height={h} rx={radius} fill="var(--card)" stroke={color} strokeWidth={strokeWidth} className={lift ? "dw-elev" : undefined} />
      <rect x={barX} y={y} width={3.5} height={h} rx={2} fill={color} />
      {title ? (
        <MixedLbl
          x={titleAlign === "center" ? x + w / 2 : dir === "rtl" ? x + w - padX : x + padX}
          y={titleY}
          size={titleSpec.size}
          weight={titleSpec.weight}
          fill={color}
          baseline="alphabetic"
          anchor={titleAlign === "center" ? "middle" : "start"}
          text={title}
        />
      ) : null}
      {text ? <SceneParagraph x={bodyX} y={bodyTop} w={bodyW} align={bodyAlign} fill="var(--ink-2)" text={text} /> : null}
      {measureEl}
    </g>
  );
}
