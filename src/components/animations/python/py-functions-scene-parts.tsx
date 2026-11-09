"use client";
/* Py-functions guided scene — PARTS module (the ≤400-line split).
   The D15 §8 variables tables for steps 3 and 4 live here; the desktop
   scene file imports them. One importer: py-functions-scene.tsx. */

import React from "react";
import { CodeTspan } from "../scene-text";
import { PyVarsTable } from "./py-code-panel";
import type { PyFunctionsLabels } from "./py-functions-labels";
import { PY_FUNCTIONS_SCENE_X5 } from "./py-functions-scene-texts";

/* Python's repr quotes a str with single quotes */
const RESULT_REPR = `'${PY_FUNCTIONS_SCENE_X5.trim().slice(1, -1)}'`;

/* Step 3 — the call site binds result once the ribbon docks.
   python3: greeting = "أهلًا " + "سارة"; result = greeting
   → result == 'أهلًا سارة' */
export function ReturnVars({ labels: L, docked, x = 30, y = 250, w = 220, size, titleSize, rowH }: { labels: PyFunctionsLabels; docked: boolean; x?: number; y?: number; w?: number; size?: number; titleSize?: number; rowH?: number }) {
  return (
    <PyVarsTable x={x} y={y} w={w} size={size} titleSize={titleSize} rowH={rowH} title={L.varsTitle} rows={docked ? [{
      name: "result", value: RESULT_REPR, fresh: true,
      valueNode: <CodeTspan text={RESULT_REPR} />,
    }] : []} />
  );
}

/* Step 4 — the local frame of tea(2): count is bound by the call,
   cups by the default (lands 2.75 s), total by the body (2.9 s).
   python3: def tea(count, cups=3): total = count + cups → tea(2): 2, 3, 5 */
export function ScopeVars({ labels: L, x = 584, y = 326, w = 232, size = 12.5, titleSize = 13, rowH }: { labels: PyFunctionsLabels; x?: number; y?: number; w?: number; size?: number; titleSize?: number; rowH?: number }) {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const a = setTimeout(() => setPhase(1), 2750);
    const b = setTimeout(() => setPhase(2), 2900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  return (
    <PyVarsTable x={x} y={y} w={w} size={size} titleSize={titleSize} rowH={rowH} title={L.varsTitle} rows={[
      { name: "count", value: "2", fresh: phase === 0 },
      ...(phase >= 1 ? [{ name: "cups", value: "3", fresh: phase === 1 }] : []),
      ...(phase >= 2 ? [{ name: "total", value: "5", fresh: true }] : []),
    ]} />
  );
}
