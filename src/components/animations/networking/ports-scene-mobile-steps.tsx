"use client";

/* ============================================================
   Ports scene — MOBILE step views (L13; see ports-scene-mobile.tsx
   for the contract). Five authored vertical compositions in the
   desktop 960×540 viewBox (rendered ≈ 340 px wide at 390, scale
   ≈ 0.354): every in-SVG label is ≥ 36 u → ≥ 12.7 px rendered; the
   teaching panel is HTML at 12–16 CSS px (MPanel/MHint/MRow/
   MSwatch from robotics/rb-mobile-stage — the shared, label-
   agnostic primitives).

   Step 5 keeps the desktop's interactivity: the port selector is
   three real HTML buttons (≥ 44 px tap targets) wired to the SAME
   sel/onSelect state the desktop SVG chips use.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow, MSwatch } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PortsLabels } from "./ports-labels";

const GREEN = "var(--net-green)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";

/* dispatch sandbox programs — the desktop's real assignments
   (51234 ephemeral browser, 5004 registered RTC, 27015 registered game) */
export const PROGRAMS = [
  { port: 51234, key: "browser", color: GREEN },
  { port: 5004, key: "videoCall", color: CYAN },
  { port: 27015, key: "game", color: AMBER },
] as const;

type ProgKey = (typeof PROGRAMS)[number]["key"];

/* ---------- Step 1: one device, many programs ---------- */

export function MStepWhy({ labels: L }: { labels: PortsLabels }) {
  const programs: Array<{ key: ProgKey; color: string }> = [
    { key: "browser", color: GREEN },
    { key: "videoCall", color: CYAN },
    { key: "game", color: AMBER },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* internet cloud → the one device */}
        <Device x={170} y={150} kind="cloud" color="var(--ink-2)" scale={1.8} />
        <Wire d="M 280 150 C 360 130 420 130 490 140" color={GREEN} width={2.4} flow flowSpeed={3.2} glowClass="dw-glow-networking" />
        <Wire d="M 280 165 C 360 165 420 165 490 172" color={CYAN} width={2.4} flow flowSpeed={3.2} glowClass="dw-glow-networking" />
        <Wire d="M 280 180 C 360 200 420 200 490 204" color={AMBER} width={2.4} flow flowSpeed={3.2} glowClass="dw-glow-networking" />
        {/* pc 170 -> 163: the art's stand lines (local y 17..24) and base
            (local y=24) end at svg y=222.8 at scale 2.2 — exactly on the
            «your device» box top (222 at label y=252), a < 1 px graze the
            FL1 law caught as 3 label-crosses-line rows. 7 u up leaves
            6.2 u ≈ 2 px of air; wires end at x=490 (61 u short of the
            art) and the cloud is x-disjoint — nothing else moves. */}
        <Device x={600} y={163} kind="pc" color="var(--mod-networking)" scale={2.2} />
        <Lbl x={600} y={252} size={38} weight={700} fill="var(--ink)">
          {L.device}
        </Lbl>
        {/* ONE IP for everything */}
        <Chip x={600} y={310} label="192.168.1.10" color="var(--mod-networking)" fontSize={38} h={64} w={420} />
        <Lbl x={600} y={372} size={40} fill="var(--ink-2)">
          {L.oneIp}
        </Lbl>
        {/* delivery arrows fan out to three colour anchors */}
        {[
          { x: 200, c: GREEN },
          { x: 480, c: CYAN },
          { x: 760, c: AMBER },
        ].map((a, i) => (
          <g key={i}>
            <path d={`M ${600} 400 C ${600} 450 ${a.x} 430 ${a.x} 462`} fill="none" stroke={a.c} strokeWidth={2.4} strokeDasharray="6 8" />
            {/* ORDERS 13:00 fix 2: the packet dots ARE packets — >= 16 px
                rendered at 390 (r = 23 u -> 46 u -> 16.3 px at scale 0.354) */}
            <circle cx={a.x} cy={486} r={23} fill={a.c} />
          </g>
        ))}
      </MStage>
      <MPanel>
        <MHint text={L.note0Lines.join(" ")} />
        <div className="flex flex-col gap-1.5">
          {programs.map((p) => (
            <MSwatch key={p.key} color={p.color} label={L[p.key]} />
          ))}
        </div>
        {programs.map((p, i) => (
          <MRow key={p.key} label={L[p.key]} value={L.dstSockets[i]} color={p.color} />
        ))}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the 16-bit scale (player-clock counter) ---------- */

export function MStepScale({ labels: L, stepT = 0 }: { labels: PortsLabels; stepT?: number }) {
  const t = Math.max(0, Math.min(1, stepT));
  const value = Math.min(65535, Math.round(65535 * t));
  const bits: boolean[] = [];
  for (let i = 15; i >= 0; i--) bits.push(((value >> i) & 1) === 1);
  /* ORDERS 13:00 fix 3: two rows of 8 — each cell 96 u with 72 u
     digits (ink ~ 25 u -> 8.9 px... no: 72 u font renders 25.4 px,
     digit ink ~ 18 px at 390) so every digit clears 12 px rendered */
  const cell = 96;
  const gap = 14;
  const rowW = 8 * cell + 7 * gap; /* 886 */
  const startX = (960 - rowW) / 2; /* 37 */
  const rowY = [96, 208];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={62} size={40} fill="var(--ink-2)">
          {L.bitsNote}
        </Lbl>
        {bits.map((on, i) => {
          const row = i < 8 ? 0 : 1; /* MSB first: row 1 = bits 15..8 */
          const k = i % 8;
          const x = startX + k * (cell + gap);
          const y = rowY[row];
          return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={cell}
              height={cell}
              rx={12}
              fill={on ? "var(--mod-networking)" : "var(--card)"}
              stroke="var(--mod-networking)"
              strokeWidth={2}
              opacity={on ? 0.92 : 0.55}
            />
            <text
              x={x + cell / 2}
              y={y + cell / 2}
              className="svg-lbl"
              fontSize={72}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={on ? "var(--card)" : "var(--mod-networking)"}
            >
              {on ? 1 : 0}
            </text>
          </g>
          );
        })}
        {/* the climbing counter — deterministic in stepT */}
        <text
          x={480}
          y={372}
          className="svg-lbl"
          fontSize={104}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--stage-ink)"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {value}
        </text>
        {/* the range rail */}
        <line x1={140} y1={452} x2={820} y2={452} stroke="var(--hairline)" strokeWidth={5} strokeLinecap="round" />
        <line x1={140} y1={452} x2={140 + 680 * t} y2={452} stroke="var(--mod-networking)" strokeWidth={5} strokeLinecap="round" />
        <line x1={140} y1={436} x2={140} y2={468} stroke="var(--ink-3)" strokeWidth={3} />
        <line x1={820} y1={436} x2={820} y2={468} stroke="var(--ink-3)" strokeWidth={3} />
        <Lbl x={140} y={504} size={40} fill="var(--ink-2)" weight={600}>
          0
        </Lbl>
        <Lbl x={820} y={504} size={40} fill="var(--ink-2)" weight={600}>
          65535
        </Lbl>
        
      </MStage>
      <MPanel>
        <MRow label="2^16" value="65,536" color="var(--mod-networking)" />
        <MHint text={L.note1Lines.join(" ")} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the well-known doors (stacked rows) ---------- */

export function MStepWellKnown({ labels: L }: { labels: PortsLabels }) {
  const famous = [
    { port: "80", svc: "HTTP", color: GREEN },
    { port: "443", svc: "HTTPS", color: VIOLET },
    { port: "53", svc: "DNS", color: CYAN },
    { port: "22", svc: "SSH", color: AMBER },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={64} label={L.wellKnown} color="var(--mod-networking)" fontSize={38} h={66} w={620} />
        {/* four famous doors, one full-width row each. The old right-edge
            color dots are gone (P0b-unroll: law 6 flags a glyph on a card;
            the row already carries its color in the port number + border) */}
        {famous.map((f, i) => {
          const y = 124 + i * 100;
          return (
            <g key={f.port}>
              <rect x={60} y={y} width={840} height={84} rx={14} fill={`color-mix(in srgb, ${f.color} 10%, var(--card))`} stroke={f.color} strokeWidth={2.4} />
              <text x={130} y={y + 44} className="svg-lbl" fontSize={48} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={f.color}>
                {f.port}
              </text>
              <text x={220} y={y + 44} className="svg-lbl" fontSize={40} fontWeight={600} textAnchor="start" dominantBaseline="middle" fill="var(--ink)">
                {f.svc}
              </text>
            </g>
          );
        })}
      </MStage>
      <MPanel>
        <MHint text={L.memorized} />
        <MRow label="well-known" value="0–1023" color="var(--mod-networking)" />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the full socket (stacked) ---------- */

export function MStepSocket({ labels: L }: { labels: PortsLabels }) {
  const card = (y: number, name: string, ip: string, port: string, portColor: string, tag: string) => (
    <g>
      <rect x={60} y={y} width={840} height={128} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={2} />
      {/* P0b-unroll: the name sat at x=100 middle — its box hung ~19u past
          the card's left edge (60); x=140 keeps the top-left placement
          inside at AR and EN */}
      <Lbl x={140} y={y + 40} size={38} weight={700} fill="var(--ink)">
        {name}
      </Lbl>
      <Lbl x={860} y={y + 40} size={40} fill="var(--ink-2)" anchor="end">
        {tag}
      </Lbl>
      <Chip x={300} y={y + 92} label={ip} color="var(--ink-2)" fontSize={38} h={56} w={460} />
      <Chip x={720} y={y + 92} label={port} color={portColor} fontSize={40} h={56} w={190} />
    </g>
  );
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={56} size={40} fill="var(--ink-2)">
          {L.socketHint}
        </Lbl>
        {card(84, L.server, "93.184.216.34", ":443", GREEN, L.fixed)}
        {/* the wire + the two socket halves */}
        <Wire d="M 130 300 C 320 300 640 300 830 300" color="var(--ink-3)" width={2.6} flow flowSpeed={4} glowClass="dw-glow-networking" />
        <Chip x={480} y={244} label="93.184.216.34:443" color={GREEN} fontSize={38} h={56} w={560} />
        <Chip x={480} y={356} label="192.168.1.10:51234" color={AMBER} fontSize={38} h={56} w={560} />
        {card(396, L.client, "192.168.1.10", ":51234", AMBER, L.ephemeral)}
      </MStage>
      <MPanel>
        <MRow label={L.socketFormula} value={L.sourceDest} color="var(--mod-networking)" />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: dispatch sandbox (interactive, HTML taps) ---------- */

export function MStepDispatch({
  labels: L,
  sel,
  onSelect,
}: {
  labels: PortsLabels;
  sel: number;
  onSelect: (i: number) => void;
}) {
  const active = PROGRAMS[sel];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the incoming packet, retargeted by the selection (the tryPorts
            hint moved to the panel — the EN string clips the stage at
            the 40 u floor; L10 eyeball catch) */}
        <rect x={180} y={100} width={600} height={150} rx={20} fill="var(--card)" stroke={active.color} strokeWidth={3} />
        <Lbl x={480} y={146} size={40} fill="var(--ink-2)">
          {L.incoming}
        </Lbl>
        <text x={480} y={214} className="svg-lbl" fontSize={64} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={active.color}>
          {`:${active.port}`}
        </text>
        {/* the three delivery lanes — STATIC UNROLL (P0b-unroll: ports).
            Was [0,1,2].map with computed coords and a nameOf(L[k]) lookup
            the static extractor could not model (3 lbl-label skips);
            unrolled to the SAME geometry at literal coords (170/480/790),
            direct L.* labels, sel ternaries kept (runtime state). */}
        {/* the three delivery lanes — FL1 s5 addendum: the departures drop
            250 → 268 (first control follows) — the lanes' first samples
            ran through the big port text's descender band (box ≈
            169..259 at size 64) at 360; the card's bottom edge (250) is
            the old departure. Landings unchanged. */}
        <g opacity={sel === 0 ? 1 : 0.3}>
          <path d="M 480 268 C 480 310 170 292 170 330" fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
          <circle cx={170} cy={360} r={16} fill={GREEN} />
          <Lbl x={170} y={412} size={40} weight={600} fill="var(--ink)">
            {L.browser}
          </Lbl>
          {sel === 0 ? (
            <Lbl x={170} y={474} size={40} fill={GREEN}>
              {L.handedTo}
            </Lbl>
          ) : null}
        </g>
        <g opacity={sel === 1 ? 1 : 0.3}>
          <path d="M 480 268 C 480 310 480 296 480 330" fill="none" stroke={CYAN} strokeWidth={3} strokeLinecap="round" />
          <circle cx={480} cy={360} r={16} fill={CYAN} />
          <Lbl x={480} y={412} size={40} weight={600} fill="var(--ink)">
            {L.videoCall}
          </Lbl>
          {sel === 1 ? (
            <Lbl x={480} y={474} size={40} fill={CYAN}>
              {L.handedTo}
            </Lbl>
          ) : null}
        </g>
        <g opacity={sel === 2 ? 1 : 0.3}>
          <path d="M 480 268 C 480 310 790 292 790 330" fill="none" stroke={AMBER} strokeWidth={3} strokeLinecap="round" />
          <circle cx={790} cy={360} r={16} fill={AMBER} />
          <Lbl x={790} y={412} size={40} weight={600} fill="var(--ink)">
            {L.game}
          </Lbl>
          {sel === 2 ? (
            <Lbl x={790} y={474} size={40} fill={AMBER}>
              {L.handedTo}
            </Lbl>
          ) : null}
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.tryPorts} />
        <MHint text={L.osRegistry} />
        {/* the port selector — real HTML buttons (≥ 44 px taps) */}
        <div className="mb-3 flex flex-wrap gap-2">
          {PROGRAMS.map((p, i) => (
            <button
              key={p.port}
              type="button"
              onClick={() => onSelect(i)}
              className="min-h-[44px] rounded-full border px-4 py-2 font-mono text-[14px] font-bold transition-colors"
              style={{
                borderColor: p.color,
                color: i === sel ? "var(--card)" : p.color,
                background: i === sel ? p.color : "transparent",
              }}
              aria-pressed={i === sel}
            >
              {`:${p.port}`}
            </button>
          ))}
        </div>
        {/* the OS registry rows — the selected one lights */}
        <div className="flex flex-col">
          {PROGRAMS.map((p, i) => (
            <div key={p.port} className={i === sel ? "" : "opacity-55"}>
              <MRow label={String(p.port)} value={L[p.key]} color={i === sel ? p.color : "var(--ink-2)"} />
            </div>
          ))}
        </div>
      </MPanel>
    </motion.div>
  );
}
