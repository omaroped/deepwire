"use client";

/* ============================================================
   Python module ambient — a tiny program actually runs.
   Left: the source, syntax-coloured, with an execution bar that
   steps line by line exactly as CPython would visit them:
     1 → 2 → 3 → 4 → 3 → 4 → 3 → 4 → 5
   Right: the live variable boxes. Every box changes on the step
   that writes it (total 0 → 3 → 4 → 6, n 3 → 1 → 2) and the
   item `n` currently points at is underlined inside `nums`.
   At the end print(total) writes 6 to the output strip.
   One step = 10 % of a 12 s cycle; the last 20 % holds the
   finished state. Discrete SMIL only, zero JS per frame.
   ============================================================ */

import React from "react";
import { Amb, ALbl } from "./shared";

const DUR = "12s";
const PY = "var(--mod-python)";
const NUM = "var(--net-amber)";
const INK = "var(--stage-ink)";
const DIM = "var(--ink-3)";
const MONO = "var(--font-mono-latin), ui-monospace, monospace";

const LINE_Y = [66, 92, 118, 144, 170];
/* line visited at each step (0-based line index) */
const STEPS = [0, 1, 2, 3, 2, 3, 2, 3, 4];

/** visible on [on, off) — discrete, so values swap like a real debugger */
function Win({ on, off = 1, children }: { on: number; off?: number; children: React.ReactNode }) {
  let values: string;
  let keyTimes: string;
  if (on <= 0) {
    values = "1;0";
    keyTimes = `0;${off}`;
  } else if (off >= 1) {
    values = "0;1";
    keyTimes = `0;${on}`;
  } else {
    values = "0;1;0";
    keyTimes = `0;${on};${off}`;
  }
  return (
    <g opacity={on <= 0 ? 1 : 0}>
      <animate attributeName="opacity" values={values} keyTimes={keyTimes} calcMode="discrete" dur={DUR} repeatCount="indefinite" />
      {children}
    </g>
  );
}

type Tok = [string, string];
const CODE: Tok[][] = [
  [["nums", INK], [" = [", DIM], ["3", NUM], [", ", DIM], ["1", NUM], [", ", DIM], ["2", NUM], ["]", DIM]],
  [["total", INK], [" = ", DIM], ["0", NUM]],
  [["for", PY], [" n ", INK], ["in", PY], [" nums", INK], [":", DIM]],
  [["    total", INK], [" += ", DIM], ["n", INK]],
  [["print", PY], ["(", DIM], ["total", INK], [")", DIM]],
];

function CodeLine({ i }: { i: number }) {
  return (
    <g>
      <ALbl x={46} y={LINE_Y[i]} size={11} fill={DIM} anchor="end" code>
        {String(i + 1)}
      </ALbl>
      <text x={58} y={LINE_Y[i]} fontSize={13} dominantBaseline="middle" style={{ fontFamily: MONO, direction: "ltr", unicodeBidi: "isolate", whiteSpace: "pre" }}>
        {CODE[i].map(([t, c], k) => (
          <tspan key={k} fill={c}>
            {t}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function ExecBar() {
  const kt = STEPS.map((_, k) => (k / 10).toFixed(1)).join(";");
  const ys = STEPS.map((l) => `0 ${LINE_Y[l] - LINE_Y[0]}`).join(";");
  return (
    <g>
      <animateTransform attributeName="transform" type="translate" values={ys} keyTimes={kt} calcMode="discrete" dur={DUR} repeatCount="indefinite" />
      <rect x={28} y={LINE_Y[0] - 11} width={236} height={22} rx={5} fill={PY} opacity={0.16} />
      <path d={`M 22 ${LINE_Y[0] - 5} L 29 ${LINE_Y[0]} L 22 ${LINE_Y[0] + 5} Z`} fill={PY} />
    </g>
  );
}

function VarBox({ x, y, w, name }: { x: number; y: number; w: number; name: string }) {
  return (
    <g>
      <ALbl x={x - 8} y={y} size={12} fill={DIM} anchor="end" code>
        {name}
      </ALbl>
      <rect x={x} y={y - 13} width={w} height={26} rx={6} fill="var(--card)" stroke={PY} strokeWidth={1.4} />
    </g>
  );
}

/** a value that lives in a box during [on, off), with a flash ring on the write */
function Val({ x, y, v, on, off = 0.8, flash = true, w = 60 }: { x: number; y: number; v: string; on: number; off?: number; flash?: boolean; w?: number }) {
  return (
    <Win on={on} off={off}>
      {flash ? (
        <Win on={on} off={Math.min(on + 0.04, off)}>
          <rect x={x - w / 2 + 2} y={y - 11} width={w - 4} height={22} rx={5} fill={NUM} opacity={0.22} />
        </Win>
      ) : null}
      <ALbl x={x} y={y} size={14} fill={NUM} weight={600} code>
        {v}
      </ALbl>
    </Win>
  );
}

function PythonAmbientScene({ title }: { title: string }) {
  const NX = [344, 374, 404];
  return (
    <Amb title={title}>
      {/* editor */}
      <rect x={14} y={30} width={262} height={168} rx={10} fill="var(--card)" stroke={PY} strokeWidth={1.4} opacity={0.95} />
      <circle cx={30} cy={43} r={3.5} fill={DIM} opacity={0.5} />
      <circle cx={42} cy={43} r={3.5} fill={DIM} opacity={0.5} />
      <circle cx={54} cy={43} r={3.5} fill={DIM} opacity={0.5} />
      <ALbl x={262} y={43} size={11} fill={DIM} anchor="end" code>
        sum.py
      </ALbl>
      <ExecBar />
      {CODE.map((_, i) => (
        <CodeLine key={i} i={i} />
      ))}

      {/* variables */}
      <ALbl x={290} y={43} size={11} fill={DIM} anchor="start" code>
        variables
      </ALbl>
      <VarBox x={326} y={74} w={96} name="nums" />
      {NX.map((x, k) => (
        <ALbl key={k} x={x} y={74} size={14} fill={NUM} weight={600} code>
          {["3", "1", "2"][k]}
        </ALbl>
      ))}
      {/* cursor under the item n is bound to */}
      {NX.map((x, k) => (
        <Win key={k} on={0.2 + k * 0.2} off={0.4 + k * 0.2}>
          <rect x={x - 7} y={83} width={14} height={2.5} rx={1.2} fill={PY} />
        </Win>
      ))}
      <VarBox x={326} y={118} w={60} name="total" />
      <Val x={356} y={118} v="0" on={0.1} off={0.3} />
      <Val x={356} y={118} v="3" on={0.3} off={0.5} />
      <Val x={356} y={118} v="4" on={0.5} off={0.7} />
      <Val x={356} y={118} v="6" on={0.7} off={0.98} />
      <VarBox x={326} y={160} w={60} name="n" />
      <Val x={356} y={160} v="3" on={0.2} off={0.4} />
      <Val x={356} y={160} v="1" on={0.4} off={0.6} />
      <Val x={356} y={160} v="2" on={0.6} off={0.98} />

      {/* output */}
      <rect x={14} y={206} width={452} height={18} rx={5} fill="var(--card)" stroke={DIM} strokeWidth={1} opacity={0.8} />
      <ALbl x={24} y={215} size={11} fill={DIM} anchor="start" code>
        &gt;&gt;&gt;
      </ALbl>
      <Win on={0.8} off={0.98}>
        <ALbl x={52} y={215} size={13} fill={NUM} weight={700} anchor="start" code>
          6
        </ALbl>
      </Win>
    </Amb>
  );
}

export { PythonAmbientScene };
