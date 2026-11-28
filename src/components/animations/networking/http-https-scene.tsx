"use client";

/* ============================================================
   HTTP/HTTPS guided scene (960×540)
   1. the request — GET /weather + headers, browser LEFT,
      server right (per narration)
   2. the response — 200 OK, content-type, body streams
   3. the four verbs on the service window
   4. the status stamps + the 2xx/3xx/4xx/5xx family bar
   5. HTTPS — the same request inside the TLS tunnel: scrambled
      bytes on the wire (geometric blocks, no font gambles),
      padlock drawn with paths in the browser bar
   Below 640 px the authored phone composition renders instead
   (http-https-scene-mobile, L13 — ORDERS 17:11 phone scenes).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { HttpHttpsLabels } from "./http-https-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MHttpStage, MStepRequest, MStepResponse, MStepMethods, MStepCodes, MStepHttps } from "./http-https-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* deterministic scrambled-byte block pattern (no random at render) */
const BYTES: Array<[number, number, number]> = [
  [0, 0, 16], [18, 0, 9], [29, 0, 22], [53, 0, 13], [68, 0, 18],
  [0, 14, 24], [26, 14, 11], [39, 14, 19], [60, 14, 26],
  [0, 28, 12], [14, 28, 21], [37, 28, 14], [53, 28, 10], [65, 28, 21],
  [0, 42, 19], [21, 42, 12], [35, 42, 24], [61, 42, 14],
];

export function HttpHttpsScene({ step, labels }: GuidedSceneProps<HttpHttpsLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MHttpStage labels={L}>
        {step === 0 ? <MStepRequest labels={L} /> : null}
        {step === 1 ? <MStepResponse labels={L} /> : null}
        {step === 2 ? <MStepMethods labels={L} /> : null}
        {step === 3 ? <MStepCodes labels={L} /> : null}
        {step === 4 ? <MStepHttps labels={L} /> : null}
      </MHttpStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-12 · HTTP/HTTPS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepRequest labels={L} /> : null}
      {step === 1 ? <StepResponse labels={L} /> : null}
      {step === 2 ? <StepMethods labels={L} /> : null}
      {step === 3 ? <StepCodes labels={L} /> : null}
      {step === 4 ? <StepHttps labels={L} /> : null}
    </Scene>
  );
}

/* ---------- shared: browser window glyph ---------- */

function BrowserGlyph({ x, y, w = 190, h = 130, label, showWeather }: { x: number; y: number; w?: number; h?: number; label: string; showWeather?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <rect x={x} y={y} width={w} height={26} rx={12} fill="var(--panel)" />
      <rect x={x} y={y + 18} width={w} height={8} fill="var(--panel)" />
      <circle cx={x + 14} cy={y + 13} r={3.4} fill={DANGER} opacity={0.7} />
      <circle cx={x + 26} cy={y + 13} r={3.4} fill={AMBER} opacity={0.7} />
      <circle cx={x + 38} cy={y + 13} r={3.4} fill={GREEN} opacity={0.7} />
      {/* FL1 s5 addendum: anchor the URL after the bar chrome — the old
          middle-anchored box (x+w/2 ± 70) ran under the padlock (the
          shackle path crossed the glyphs at 1440, sw 2.4). Starts 5 u
          right of the lock's right edge; bar edge stays clear. */}
      <Lbl x={x + 54} y={y + 13} size={12} fill="var(--ink-2)" anchor="start">
        {`https://example.com`}
      </Lbl>
      {showWeather ? (
        <g>
          <circle cx={x + w / 2 - 14} cy={y + 68} r={13} fill={AMBER} opacity={0.85} />
          <path
            d={`M ${x + w / 2 - 22} ${y + 84} a 12 12 0 0 1 4 -23 a 15 15 0 0 1 29 -5 a 11 11 0 0 1 3 28 Z`}
            fill="var(--card)"
            stroke="var(--ink-2)"
            strokeWidth={1.8}
          />
        </g>
      ) : (
        <rect x={x + 16} y={y + 40} width={w - 32} height={h - 56} rx={6} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
      )}
      <Lbl x={x + w / 2} y={y + h + 20} size={12.5} fill="var(--ink-2)">
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- Step 1: the request ---------- */

function StepRequest({ labels }: { labels: HttpHttpsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.requestHint}
      </Lbl>

      <BrowserGlyph x={60} y={210} label={labels.browser} />
      <Device x={830} y={270} kind="server" label={labels.server} color={GREEN} scale={1.4} />
      <Wire d="M 262 275 L 762 275" color="var(--ink-3)" width={2} flow flowSpeed={3.4} glowClass="dw-glow-networking" />

      {/* the request message */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={330} y={150} width={300} height={160} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <Lbl x={352} y={188} size={19} weight={700} anchor="start" fill={CYAN}>
          {labels.requestLine}
        
            </Lbl>
        <line x1={352} y1={204} x2={608} y2={204} stroke="var(--hairline)" strokeWidth={1.2} />
        {[labels.hostRow, labels.agentRow, labels.langRow].map((row, i) => (
          <text key={row} x={352} y={228 + i * 36} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--ink-2)">
            {row}
          </text>
        ))}
      </motion.g>

      <Lbl x={480} y={356} size={12} fill="var(--ink-2)">
        {`${labels.requestLine} · →`}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: the response ---------- */

function StepResponse({ labels }: { labels: HttpHttpsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.responseHint}
      </Lbl>

      <BrowserGlyph x={60} y={210} label={labels.browser} showWeather />
      <Device x={830} y={270} kind="server" label={labels.server} color={GREEN} scale={1.4} />
      <Wire d="M 762 275 L 262 275" color={GREEN} width={2} flow flowSpeed={3} glowClass="dw-glow-green" />

      {/* the response message */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={330} y={150} width={300} height={170} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={352} y={186} size={17} weight={700} anchor="start" fill={GREEN}>
          {labels.statusOk}
        
            </Lbl>
        <Lbl x={352} y={216} size={12.5} anchor="start" fill="var(--ink-2)">
          {labels.contentTypeRow}
        
            </Lbl>
        <line x1={352} y1={232} x2={608} y2={232} stroke="var(--hairline)" strokeWidth={1.2} />
        {/* the body streaming as bars */}
        {[0, 1, 2].map((k) => (
          <motion.rect
            key={k}
            x={352}
            y={248 + k * 22}
            width={236 - k * 52}
            height={12}
            rx={4}
            fill={AMBER}
            opacity={0.55 - k * 0.12}
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={{ opacity: 0.55 - k * 0.12, scaleX: 1 }}
            transition={{ delay: 0.8 + k * 0.25, duration: 0.4 }}
            style={{ transformOrigin: "352px 0px" }}
          />
        ))}
        <Lbl x={352} y={312} size={11} fill="var(--ink-2)" anchor="start">
          {labels.bodyLabel}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the four verbs ---------- */

function StepMethods({ labels }: { labels: HttpHttpsLabels }) {
  const verbs = [
    { name: "GET", desc: labels.methodGet, color: CYAN, x: 250, y: 190, glyph: "down" },
    { name: "POST", desc: labels.methodPost, color: GREEN, x: 710, y: 190, glyph: "in" },
    { name: "PUT", desc: labels.methodPut, color: AMBER, x: 250, y: 390, glyph: "up" },
    { name: "DELETE", desc: labels.methodDelete, color: DANGER, x: 710, y: 390, glyph: "cross" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the hint rides clear ABOVE the server device (the scene-overlap-desktop
          finding, owner w4): at y=100 the box (halfH 0.62·14 EN / 0.68·14 AR)
          met the server's hhTop·0.9 box top at 97.05 — 38.7×11.6u (EN) /
          38.7×12.5u (AR) of intrusion; y=82 clears the title's box below-left
          (title y2 66.4 EN / 67.6 AR) by ≥ 4.9u and the server top by ≥ 5.5u
          in both locales. Never an ALLOWED entry. */}
      <Lbl x={480} y={82} size={14} fill="var(--ink-2)">
        {labels.methodsHint}
      </Lbl>

      {/* the service counter */}
      <line x1={100} y1={150} x2={860} y2={150} stroke="var(--hairline)" strokeWidth={2} />
      <Device x={480} y={120} kind="server" color={ACC} scale={0.9} />

      {verbs.map((v, i) => (
        <motion.g key={v.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.16, ...EASE }}>
          <rect x={v.x - 175} y={v.y - 20} width={350} height={120} rx={14} fill="var(--card)" stroke={v.color} strokeWidth={1.8} />
          <Lbl x={v.x - 140} y={v.y + 12} size={22} weight={700} anchor="start" fill={v.color}>
            {v.name}
          
            </Lbl>
          <Lbl x={v.x - 140} y={v.y + 46} size={13} anchor="start" fill="var(--ink-2)">
            {v.desc}
          
            </Lbl>
          {/* FL18 net3w label-crossing (owner w8b): the resource label's end
              anchor moves 120 -> 150 — at 120 its box (right-anchored, ~50 u
              wide) reached back over the GET/PUT action glyph's vertical path
              at x = v.x+82 (corridor top cap 192.05 u vs the label box bottom
              ~194.9 u — 0.55 u graze, the 4 frozen @1440 keys); at 150 the box
              (v.x+100.2 .. v.x+150) clears the glyph corridor (v.x+50 .. v.x+54)
              by >= 16 u horizontally, no font-metric dependence; POST/DELETE
              glyphs are y-disjoint from the box and stay byte-identical. */}
          <text x={v.x + 150} y={v.y - 2} className="svg-lbl" fontSize={11.5} dominantBaseline="middle" textAnchor="end" fill="var(--ink-2)">
            {"articles/7"}
          </text>
          {/* action glyphs on the resource box */}
          <g>
            <rect x={v.x + 60} y={v.y + 28} width={44} height={30} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
            {v.glyph === "down" ? (
              <path d={`M ${v.x + 82} ${v.y + 4} L ${v.x + 82} ${v.y + 22}`} stroke={v.color} strokeWidth={2.4} strokeLinecap="round" />
            ) : null}
            {v.glyph === "in" ? (
              <path d={`M ${v.x + 96} ${v.y + 12} L ${v.x + 78} ${v.y + 12}`} stroke={v.color} strokeWidth={2.4} strokeLinecap="round" />
            ) : null}
            {v.glyph === "up" ? (
              <path d={`M ${v.x + 82} ${v.y + 22} L ${v.x + 82} ${v.y + 4}`} stroke={v.color} strokeWidth={2.4} strokeLinecap="round" />
            ) : null}
            {v.glyph === "cross" ? (
              <g stroke={v.color} strokeWidth={2.2} strokeLinecap="round">
                <line x1={v.x + 70} y1={v.y + 8} x2={v.x + 94} y2={v.y + 20} />
                <line x1={v.x + 94} y1={v.y + 8} x2={v.x + 70} y2={v.y + 20} />
              </g>
            ) : null}
          </g>
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 4: the status stamps ---------- */

function StepCodes({ labels }: { labels: HttpHttpsLabels }) {
  const stamps = [
    { code: "200", label: labels.code200, family: labels.family2, color: GREEN },
    { code: "301", label: labels.code301, family: labels.family3, color: CYAN },
    { code: "404", label: labels.code404, family: labels.family4, color: AMBER },
    { code: "500", label: labels.code500, family: labels.family5, color: DANGER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.codesHint}
      </Lbl>

      {stamps.map((s, i) => {
        const cx = 165 + i * 210;
        return (
          <motion.g key={s.code} initial={{ opacity: 0, scale: 0.85, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.25 + i * 0.2, ...EASE }} style={{ transformOrigin: `${cx}px 230px` }}>
            <rect x={cx - 85} y={160} width={170} height={140} rx={16} fill="var(--card)" stroke={s.color} strokeWidth={2.2} />
            <Lbl x={cx} y={214} size={38} weight={700} anchor="middle" fill={s.color}>
              {s.code}
            
            </Lbl>
            <Lbl x={cx} y={252} size={12.5} fill="var(--ink-2)">
              {s.label}
            </Lbl>
            <rect x={cx - 62} y={268} width={124} height={24} rx={12} fill={`color-mix(in srgb, ${s.color} 12%, var(--card))`} />
            <Lbl x={cx} y={280} size={12} fill={s.color}>
              {s.family}
            </Lbl>
          </motion.g>
        );
      })}

      {/* the family legend bar */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, ...EASE }}>
        {stamps.map((s, i) => (
          <rect key={s.code} x={165 + i * 210 - 85} y={350} width={170} height={10} rx={5} fill={s.color} opacity={0.75} />
        ))}
      </motion.g>

      <Chip x={480} y={420} label={labels.codesHint} color={ACC} fontSize={13} h={30} w={380} />
    </motion.g>
  );
}

/* ---------- Step 5: HTTPS — the sealed envelope ---------- */

function Padlock({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x - 8} y={y} width={16} height={13} rx={3} fill={color} />
      <path d={`M ${x - 5.5} ${y} L ${x - 5.5} ${y - 5} a 5.5 5.5 0 0 1 11 0 L ${x + 5.5} ${y - 5} L ${x + 5.5} ${y}`} fill="none" stroke={color} strokeWidth={2.4} />
      <circle cx={x} cy={y + 6.5} r={2} fill="var(--card)" />
    </g>
  );
}

function StepHttps({ labels }: { labels: HttpHttpsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.httpsHint}
      </Lbl>

      <BrowserGlyph x={52} y={220} label={labels.browser} showWeather />
      <Device x={850} y={280} kind="server" label={labels.server} color={GREEN} scale={1.35} />

      {/* the TLS tunnel */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.4 }}>
        <rect x={300} y={210} width={360} height={150} rx={20} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="9 7" />
        <Chip x={480} y={192} label={labels.tunnelLabel} color={VIOLET} fontSize={12} h={26} />
        {/* scrambled bytes — deterministic geometric blocks */}
        {BYTES.map(([bx, by, bw], i) => (
          <motion.rect
            key={i}
            x={330 + bx}
            y={244 + by}
            width={bw}
            height={9}
            rx={2}
            fill={i % 3 === 0 ? VIOLET : i % 3 === 1 ? "var(--ink-3)" : CYAN}
            opacity={0.65}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 0.6 + i * 0.02, duration: 0.2 }}
          />
        ))}
        <Lbl x={480} y={392} size={11.5} fill="var(--ink-2)">
          {labels.scrambled}
        </Lbl>
      </motion.g>

      {/* plain request enters, scrambled travels, plain arrives */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <Chip x={205} y={285} label={labels.requestLine} color={CYAN} fontSize={11.5} h={26} w={170} glow />
      </motion.g>
      <path d="M 262 285 L 300 285" stroke={CYAN} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M 660 285 L 776 285" stroke={GREEN} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M 768 278 L 780 285 L 768 292" fill="none" stroke={GREEN} strokeWidth={2.2} strokeLinecap="round" />

      {/* the padlock in the browser bar — left of the URL text */}
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: "93px 229px" }}>
        <Padlock x={93} y={228} color={GREEN} />
      </motion.g>

      <Chip x={480} y={448} label={labels.sameDialogue} color={GREEN} fontSize={13} h={30} w={320} />
    </motion.g>
  );
}
