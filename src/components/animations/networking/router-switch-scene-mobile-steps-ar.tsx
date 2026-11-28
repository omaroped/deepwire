"use client";

/* ============================================================
   Router vs Switch scene — MOBILE step views, AR MIRROR (w6d,
   FL63 — the L4 census rows router-switch@2: the s2 MAC table
   read LTR in AR: header «العنوان → المنفذ» + rows «→ 1 … → 5»,
   arrows pointing BACK at the RTL reader's start).

   The tcp-udp/dhcp mirror shape: every coordinate is 960 − x of
   the EN file (MStepLearn only — the other four steps are
   shared re-exports; s4's routing rows read from the same
   labels and centre symmetrically, so the ←-flipped AR strings
   in router-switch-labels.ts fix them without a variant). The
   row reading order mirrors: source-MAC on the RIGHT (the RTL
   start side) → arrow ← → port on the LEFT, under the mirrored
   header «العنوان ← المنفذ» (anchor end at the mirrored x).
   Row rects mirror to x 50..510 and keep the Law 12 row
   centres (273 + 50i, y-identical). Labels come from the same
   router-switch-labels keys; glyph sizes unchanged (38 u ≥
   12.7 px at 390). data-dw-rtl start/end markers ride every
   row's mac/port labels — the rtl-arrows L3 pin
   (markerRightOfMarker@2) locks the order. The EN-side label
   sites keep their exact source shape (the router-switch-scene
   law models anchor start/middle sites); the AR anchor="end"
   sites are the L3 pin's job.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl } from "../shared";
import { MStage, StageBg, MPanel, MHint } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { RouterSwitchLabels } from "./router-switch-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const ACC = "var(--mod-networking)";

const MAC_ROWS = [
  { mac: "3C:5A:B4", port: 1, color: CYAN },
  { mac: "A4:E9:1C", port: 2, color: "var(--net-violet)" },
  { mac: "9F:22:0D", port: 3, color: GREEN },
  { mac: "68:11:7B", port: 4, color: AMBER },
  { mac: "E2:8F:44", port: 5, color: "var(--ink-2)" },
];

/* ---------- Step 2: the learning MAC table (mirrored) ---------- */

export function MStepLearn({ labels: L }: { labels: RouterSwitchLabels }) {
  const devs = [
    { x: 890, y: 160, kind: "laptop" as const, color: CYAN },
    { x: 890, y: 440, kind: "pc" as const, color: "var(--net-violet)" },
    { x: 730, y: 90, kind: "phone" as const, color: GREEN },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {devs.map((d, i) => (
          <g key={i}>
            <Wire d={`M ${d.x} ${d.y} L 730 300`} color="var(--ink-3)" width={1.5} opacity={0.5} />
            <Device x={d.x} y={d.y} kind={d.kind} color={d.color} scale={0.95} />
          </g>
        ))}
        <Device x={730} y={300} kind="switch" color={ACC} scale={1.35} />
        {/* the MAC table mirrored into the left half (rects 50..510,
            card 30..530): the row reads MAC (right, the RTL start) →
            ← → port (left); the row CENTRES stay 273 + 50i (Law 12) */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={30} y={130} width={500} height={370} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Lbl x={280} y={162} size={38} weight={700} fill="var(--ink)" anchor="middle">
            {L.macTable}
          </Lbl>
          <Lbl x={505} y={210} size={38} anchor="end" fill="var(--ink-2)">
            {L.tableHeader}
          </Lbl>
          {MAC_ROWS.map((r, i) => (
            <motion.g key={r.mac} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.3, ...EASE }}>
              <rect x={50} y={252 + i * 50} width={460} height={42} rx={9} fill="var(--panel)" />
              <g data-dw-rtl="end">
                <Lbl x={130} y={273 + i * 50} size={38} weight={700} anchor="end" fill="var(--ink-2)">
                  {r.port}
                </Lbl>
              </g>
              {/* FL121 15:25 nit: x 310 -> 300 — the «←» ink (half-width
                  19 u at 38 u) grazed the widest MAC ink «3C:5A:B4»
                  (anchor end 490, measured left edge 325.3 u): air
                  −3.7 u = −1.4 px at both phone widths. −10 u gives
                  5.8 u ≈ 2 px of real air (Law 13 pins it). */}
              <Lbl x={300} y={273 + i * 50} size={38} fill="var(--ink-2)" anchor="middle">←</Lbl>
              <g data-dw-rtl="start">
                <Lbl x={490} y={273 + i * 50} size={38} weight={700} anchor="end" fill={r.color}>
                  {r.mac}
                </Lbl>
              </g>
            </motion.g>
          ))}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.learnHint} />
        <MHint text={L.startedEmpty} />
      </MPanel>
    </motion.div>
  );
}
