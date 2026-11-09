"use client";
/* py-functions MOBILE scene — shared PARTS (the ≤400-line split, D15b).
   The hint lane, the note card and the note text live here; the
   running-code row is the SHARED PyCodePanel (bar on the running
   statement) and the §8 variables table is the SHARED PyVarsTable,
   both at phone scale (size 16). One importer:
   py-functions-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { PyCodePanel, type PyCodeTok } from "./py-code-panel";
import { ACC } from "./py-functions-kit";
import { SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)";

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
export const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

/* note-card foot row y: below the wrapped prose lines */
export const noteFootY = (text: string): number => 508 + wrapLines(text).slice(0, 3).length * 24;

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* the note card: y 446..662 (the variables table sits inside it) */
export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={216} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

export function MNote({ title, text, color = ACC, foot }: { title: string; text: string; color?: string; foot?: React.ReactNode }) {
  const lines = wrapLines(text).slice(0, 3);
  return (
    <>
      <Lbl x={195} y={478} size={16} weight={700} fill={color}>{title}</Lbl>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
      ))}
      {foot ? <g>{foot}</g> : null}
    </>
  );
}

/* the running code, top lane: the SHARED panel, bar on `active` */
export function MCode({ lines, active }: { lines: Array<PyCodeTok[] | React.ReactNode>; active: number }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <PyCodePanel x={16} y={118} w={358} lineNumbers={false} size={16} active={active} lines={lines} />
    </motion.g>
  );
}
