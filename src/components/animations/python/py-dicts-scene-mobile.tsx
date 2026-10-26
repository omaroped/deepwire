"use client";

/* ============================================================
   Py-dicts scene — MOBILE composition (D14-py phone lane).
   Authored AT the phone width (the 960×540 stage scaled labels
   to ~4.6 px below 640 px — the P1 reject): Scene 390×680 =
   title, ≤3-line hint lane, geometry y 110..430, note card
   y 446..636; nothing under 16 u. Same truth, zero copied data
   (TEAM §12): desktop steps re-stacked, the SAME typed labels
   + Arabic literals by reference; the D14 story stays intact —
   the scanner sweeps while the key chip takes the DIRECT jump
   in ONE beat; code lines stay LTR islands under data-dw-code
   (Q3.5 — card readouts too). One importer: py-dicts-scene.tsx
   (useNarrowViewport(640), SSR-safe D4l).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { SlotDashed, Fade, Pop, ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, lerp, win, flyerAt } from "./py-dicts-kit";
import type { PyDictsLabels } from "./py-dicts-labels";
import { PY_DICTS_SCENE_T1, PY_DICTS_SCENE_T2, PY_DICTS_SCENE_T3, PY_DICTS_SCENE_X4, PY_DICTS_SCENE_T5, PY_DICTS_SCENE_X6, PY_DICTS_SCENE_T7, PY_DICTS_SCENE_T8, PY_DICTS_SCENE_T9, PY_DICTS_SCENE_T10, PY_DICTS_SCENE_T11 } from "./py-dicts-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { CodeTspan } from "../scene-text"; /* Arabic code tokens ride LTR islands — plain tspans let the bidi run merge key:colon:value into ONE rtl run */

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";

const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

function MCode({ h = 48, children }: { h?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={h} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

const tok = (s: string, pad = 26) => Math.round(0.52 * 16 * s.length) + pad;

/* a labeled drawer: violet key plate straddles the top edge */
function MDrawer({ x, y, w = 240, h = 34, k, v, hot = false, platePop }: {
  x: number; y: number; w?: number; h?: number; k: string; v: string; hot?: boolean; platePop?: number;
}) {
  const pw = Math.max(52, tok(k, 20));
  const plate = (<g>
    <rect x={x + 10} width={pw} height={26} rx={8} fill={VIOLET} y={y - 13} />
    <Lbl x={x + 10 + pw / 2} y={y + 0.5} size={16} weight={700} fill="var(--card)">{k}</Lbl>
  </g>);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
      <rect x={x} y={y} width={w} height={h} rx={9} fill="none" stroke={hot ? ACC : "var(--hairline)"} strokeWidth={hot ? 2.4 : 1.6} />
      {platePop === undefined ? plate : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: platePop, ...EASE }} style={{ transformOrigin: `${x + 10 + pw / 2}px ${y}px` }}>{plate}</motion.g>
      )}
      <Lbl x={x + w / 2 + 24} y={y + h / 2 + 5} size={16} weight={600} fill={hot ? ACC : INK2}>{v}</Lbl>
      <line x1={x + w - 26} y1={y + h / 2} x2={x + w - 10} y2={y + h / 2} stroke={INK3} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/* the MISSING drawer: danger-dashed outline + danger key plate */
function MMissing({ x, y, w = 240, h = 32, k }: { x: number; y: number; w?: number; h?: number; k: string }) {
  const pw = Math.max(52, tok(k, 20));
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={9} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
    <rect x={x + 10} width={pw} height={26} rx={8} fill={DANGER} opacity={0.92} y={y - 13} />
    <Lbl x={x + 10 + pw / 2} y={y + 0.5} size={16} weight={700} fill="var(--card)">{k}</Lbl>
  </g>);
}

/* amber queue stamp (insertion order 1,2,3) */
function MStamp({ x, y, n }: { x: number; y: number; n: number }) {
  return (<g>
    <circle cx={x} cy={y} r={15} fill={AMBER} opacity={0.9} />
    <Lbl x={x} y={y + 1} size={16} weight={800} fill="var(--card)">{n}</Lbl>
  </g>);
}

/* flying key chip — origin-centered; the literal is a code island (Q3.5) */
function MKeyChip({ w, label, color }: { w: number; label: string; color: string }) {
  return (
    <g data-dw-code="true">
      <rect x={-w / 2} width={w} height={32} rx={16} y={-32 / 2} fill="var(--card)" stroke={color} strokeWidth={1.6} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={16} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

export function PyDictsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyDictsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepCabinet labels={L} /> : null}
      {step === 1 ? <StepJump labels={L} /> : null}
      {step === 2 ? <StepGet labels={L} /> : null}
      {step === 3 ? <StepOrder labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

const CAB_Y = [196, 264, 332];

function StepCabinet({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <MCode>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan><CodeTspan text={PY_DICTS_SCENE_T1} fill={GREEN} />
          <tspan fill={INK2}>{": "}</tspan><CodeTspan text={PY_DICTS_SCENE_T2} fill={CYAN} /><tspan fill={INK2}>{", …}"}</tspan>
        </Lbl>
      </MCode>
      <motion.rect x={45} y={178} width={300} height={216} rx={14} fill="var(--panel)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      {PY_DICTS_SCENE_T3.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <MDrawer x={65} y={CAB_Y[i]} w={260} h={52} k={d.k} v={d.v} hot={i === 0} platePop={1.25 + i * 0.25} />
        </motion.g>
      ))}
      <Pop x={330} y={186} delay={2.6}><Check x={330} y={186} size={17} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={VIOLET}>{L.pairs}</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.key} → {L.value}</Lbl>
      </MCard>
    </motion.g>
  );
}

const CELL_X = [21, 109, 197, 285];
const RACE_Y = [312, 352, 392];
const SCAN_T = [1.0, 1.69, 2.43]; /* scanner arrivals (linear) */
const JUMP_W = tok(PY_DICTS_SCENE_X4);

function StepJump({ labels: L }: { labels: PyDictsLabels }) {
  const cells = [PY_DICTS_SCENE_T1, PY_DICTS_SCENE_T7, PY_DICTS_SCENE_T11, PY_DICTS_SCENE_T10];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <MCode>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><CodeTspan text={PY_DICTS_SCENE_X4} fill={CYAN} />
        </Lbl>
      </MCode>
      <Fade delay={0.3}><Lbl x={195} y={190} size={16} weight={700} fill={CYAN}>list</Lbl></Fade>
      {cells.map((c, i) => (
        <Fade key={c} delay={0.5 + i * 0.1}>
          <rect x={CELL_X[i]} y={206} width={84} height={48} rx={10} fill="var(--card)" stroke={INK3} strokeWidth={1.8} />
          <Lbl x={CELL_X[i] + 42} y={231} size={16} weight={600} fill={INK2}>{c}</Lbl>
        </Fade>
      ))}
      <motion.rect x={17} y={202} width={92} height={56} rx={10} fill="none" stroke={AMBER} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, 88, 176, 264] }}
        transition={{ delay: 1.0, duration: 2.3, times: [0, 0.3, 0.62, 0.9], ease: "linear", opacity: { delay: 1.0, duration: 0.2 } }} />
      {[0, 1, 2].map((i) => (
        <motion.rect key={`miss-${i}`} x={CELL_X[i]} y={206} width={84} height={48} rx={10} fill={AMBER}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: SCAN_T[i], duration: 0.5, times: [0, 0.35, 1] }} />
      ))}
      <motion.rect x={CELL_X[3]} y={206} width={84} height={48} rx={10} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.16] }} transition={{ delay: 3.07, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={327} y={192} delay={3.35}><Check x={327} y={192} size={17} color={GREEN} /></Pop>
      <Fade delay={0.5}><Lbl x={195} y={272} size={16} fill={INK2}>4 scans</Lbl></Fade>
      <Fade delay={0.35}><Lbl x={195} y={294} size={16} weight={700} fill={GREEN}>dict</Lbl></Fade>
      {PY_DICTS_SCENE_T5.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.18, duration: 0.4 }}>
          <MDrawer x={75} y={RACE_Y[i]} k={d.k} v={d.v} hot={d.hot} />
        </motion.g>
      ))}
      <motion.path d="M 110 180 L 150 329 L 195 369" fill="none" stroke={GREEN} strokeWidth={2} opacity={0.7}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.6, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 110, y: 180 }} animate={{ opacity: [0, 1, 1, 0], x: [110, 150, 195], y: [180, 329, 369] }}
        transition={{ delay: 1.0, duration: 0.85, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 1.0, duration: 0.85, times: [0, 0.08, 0.9, 1] } }}>
        <MKeyChip w={JUMP_W} label={PY_DICTS_SCENE_X4} color={GREEN} />
      </motion.g>
      <motion.rect x={75} y={352} width={240} height={34} rx={9} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.78, duration: 0.6, times: [0, 0.3, 1] }} />
      <Pop x={335} y={369} delay={1.95}><Check x={335} y={369} size={17} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.directJump}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan><CodeTspan text={PY_DICTS_SCENE_X4} fill={CYAN} />
          </Lbl>
        </g>
        <Lbl x={195} y={546} size={16} fill={INK2}>{L.hashJump}</Lbl>
      </MCard>
    </motion.g>
  );
}

const GET_Y = [184, 222, 260];
const MISS_Y = 306;
const POCKET_Y = 354;
const GET_W = tok(PY_DICTS_SCENE_X6);

function StepGet({ labels: L }: { labels: PyDictsLabels }) {
  const phone = PY_DICTS_SCENE_T7.slice(1, -1);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      <MCode>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><tspan fill={CYAN}>{".get("}</tspan><CodeTspan text={PY_DICTS_SCENE_T7} fill={GREEN} />
          <tspan fill={CYAN}>{", "}</tspan><tspan fill={GREEN}>{'"—"'}</tspan><tspan fill={CYAN}>{")"}</tspan>
        </Lbl>
      </MCode>
      {PY_DICTS_SCENE_T3.map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 + i * 0.25, duration: 0.4 }}>
          <MDrawer x={75} y={GET_Y[i]} h={32} k={d.k} v={d.v} />
        </motion.g>
      ))}
      <Fade delay={1.0}><MMissing x={75} y={MISS_Y} k={phone} /></Fade>
      <Fade delay={0.7}>
        <rect x={75} y={POCKET_Y} width={240} height={44} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.6} />
        <line x1={245} y1={358} x2={245} y2={394} stroke={INK3} strokeWidth={1.4} strokeDasharray="4 4" />
        <Lbl x={140} y={376} size={16} weight={700} fill={INK2}>{L.getSafe}</Lbl>
      </Fade>
      <motion.path d="M 330 166 L 334 230 L 334 322 L 310 322" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.5}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 1.2, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 330, y: 166 }} animate={{ opacity: [0, 1, 1, 0], x: [330, 334, 334, 310], y: [166, 230, 322, 322] }}
        transition={{ delay: 1.3, duration: 1.3, times: [0, 0.25, 0.6, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.3, times: [0, 0.06, 0.93, 1] } }}>
        <MKeyChip w={GET_W} label={PY_DICTS_SCENE_X6} color={CYAN} />
      </motion.g>
      <motion.rect x={75} y={MISS_Y} width={240} height={32} rx={9} fill={DANGER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.55, duration: 0.5, times: [0, 0.35, 1] }} />
      <Pop x={352} y={296} delay={2.65}><Cross x={352} y={296} size={17} color={DANGER} /></Pop>
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 1] }}
        transition={{ delay: 2.8, duration: 0.5, times: [0, 0.2, 0.7, 1] }} style={{ transformOrigin: "285px 376px" }}>
        <g transform="translate(285 376)"><MKeyChip w={46} label={'"—"'} color={GREEN} /></g>
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 285, y: 376 }} animate={{ opacity: [0, 0, 1, 1], x: [285, 285, 268, 250], y: [376, 376, 349, 322] }}
        transition={{ delay: 3.2, duration: 0.6, times: [0, 0.1, 0.55, 1], ease: "linear", opacity: { delay: 3.2, duration: 0.2 } }}>
        <MKeyChip w={46} label={'"—"'} color={GREEN} />
      </motion.g>
      <Pop x={290} y={322} delay={3.85}><Check x={290} y={322} size={17} color={GREEN} /></Pop>
      <Fade delay={2.8}><Chip x={100} y={414} label={L.notFound} color={DANGER} fontSize={16} h={28} /></Fade>
      <Fade delay={3.9}><Chip x={290} y={414} label={L.noCrash} color={GREEN} fontSize={16} h={28} /></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.noCrash}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>user</tspan><tspan fill={CYAN}>{".get("}</tspan><CodeTspan text={PY_DICTS_SCENE_T7} fill={GREEN} />
            <tspan fill={CYAN}>{", "}</tspan><tspan fill={GREEN}>{'"—"'}</tspan><tspan fill={CYAN}>{")"}</tspan>
          </Lbl>
        </g>
        <Lbl x={195} y={546} size={16} fill={INK2}>{L.notFound}</Lbl>
      </MCard>
    </motion.g>
  );
}

const ORDER_Y = [204, 244, 284];
const ORDER_ORIGIN: Array<[number, number]> = [[135, 146], [78, 176], [186, 176]];

function StepOrder({ labels: L, stepT }: { labels: PyDictsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const pairs = PY_DICTS_SCENE_T8;
  const keys = [PY_DICTS_SCENE_T9, PY_DICTS_SCENE_T10, PY_DICTS_SCENE_T11];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      <MCode h={72}>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan><CodeTspan text={PY_DICTS_SCENE_T9} fill={GREEN} /><tspan fill={INK2}>{": …,"}</tspan>
        </Lbl>
        <Lbl x={40} y={176} size={16} anchor="start" fill="var(--stage-ink)">
          <CodeTspan text={PY_DICTS_SCENE_T10} fill={GREEN} /><tspan fill={INK2}>{": …, "}</tspan><CodeTspan text={PY_DICTS_SCENE_T11} fill={GREEN} /><tspan fill={INK2}>{": … }"}</tspan>
        </Lbl>
      </MCode>
      <Fade delay={0.4}>
        {ORDER_Y.map((y) => (<SlotDashed key={y} x={75} y={y} w={240} h={34} />))}
      </Fade>
      {pairs.map((p, i) => {
        const y = ORDER_Y[i];
        const op = win(u, i * 0.25 + 0.1, 0.08);
        const st = win(u, i * 0.25 + 0.16, 0.08);
        const fl = flyerAt(u, i);
        const fx = lerp(ORDER_ORIGIN[i][0], 195, fl.f);
        const fy = lerp(ORDER_ORIGIN[i][1], y + 17, fl.f);
        return (
          <g key={p.k}>
            <g opacity={op} transform={`translate(${-18 * (1 - op)} 0)`}>
              <MDrawer x={75} y={y} k={p.k} v={p.v} />
            </g>
            <g opacity={st} transform={`translate(330 ${y + 17}) scale(${0.5 + 0.5 * st})`}>
              <MStamp x={0} y={0} n={p.n} />
            </g>
            {fl.op > 0 ? (
              <g opacity={fl.op} transform={`translate(${fx} ${fy})`}>
                <MKeyChip w={tok(keys[i])} label={keys[i]} color={GREEN} />
              </g>
            ) : null}
          </g>
        );
      })}
      <Fade delay={0.55}>
        <rect x={75} y={324} width={240} height={106} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <g data-dw-code="true">
          <Lbl x={88} y={342} size={16} weight={700} anchor="start" fill={AMBER}>print(user)</Lbl>
        </g>
        {pairs.map((p, i) => {
          const vis = win(u, 0.78 + i * 0.07, 0.05);
          return (
            <g key={`row-${i}`}>
              <rect x={84} y={358 + i * 24} width={222} height={20} rx={6} fill={GREEN} opacity={0.14 * vis} />
              <g data-dw-code="true" opacity={0.35 + 0.65 * vis}>
                <Lbl x={92} y={368 + i * 24} size={16} anchor="start" fill="var(--stage-ink)">
                  <CodeTspan text={keys[i]} fill={GREEN} /><tspan fill={INK2}>{": "}</tspan><CodeTspan text={p.v} fill={CYAN} />
                </Lbl>
              </g>
            </g>
          );
        })}
        <g opacity={win(u, 0.86, 0.06)}><Check x={338} y={342} size={17} color={GREEN} /></g>
      </Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={AMBER}>{L.insertionOrder}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} weight={700} fill={AMBER}>print(user)</Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)">
            <CodeTspan text={PY_DICTS_SCENE_T9} fill={GREEN} /><tspan fill={INK2}>{" → "}</tspan><CodeTspan text={PY_DICTS_SCENE_T10} fill={GREEN} />
            <tspan fill={INK2}>{" → "}</tspan><CodeTspan text={PY_DICTS_SCENE_T11} fill={GREEN} />
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

const COMP_Y = [196, 250, 304];

function StepComprehension({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      <MCode>
        <Lbl x={40} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>squares</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={INK2}>{": "}</tspan>
          <tspan fill={CYAN}>n**2</tspan><tspan fill={AMBER}>{" for "}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={AMBER}>{" in "}</tspan>
          <tspan fill={CYAN}>{"(1, 2, 3)"}</tspan><tspan fill={INK2}>{"}"}</tspan>
        </Lbl>
      </MCode>
      <motion.rect x={24} y={122} width={90} height={40} rx={8} fill={ACC}
        initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.16, 0.1], x: [0, 130, 260] }}
        transition={{ delay: 0.5, duration: 2.0, times: [0, 0.5, 1], ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.6 }}>
        <Aura x={195} y={267} r={88} color={ACC} />
      </motion.g>
      {["1", "2", "3"].map((k, i) => (
        <motion.g key={k} initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.95 + i * 0.25, ...EASE }} style={{ transformOrigin: `195px ${COMP_Y[i] + 17}px` }}>
          <MDrawer x={75} y={COMP_Y[i]} k={k} v={["1", "4", "9"][i]} platePop={1.2 + i * 0.25} />
        </motion.g>
      ))}
      <Fade delay={2.55}><Chip x={195} y={386} label={L.comprehension} color={ACC} fontSize={16} h={28} /></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.comprehension}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={INK2}>{": "}</tspan>
            <tspan fill={CYAN}>n**2</tspan><tspan fill={AMBER}>{" for "}</tspan><tspan fill={VIOLET}>n</tspan><tspan fill={AMBER}>{" in "}</tspan>
            <tspan fill={CYAN}>{"(1, 2, 3)"}</tspan><tspan fill={INK2}>{"}"}</tspan>
          </Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)">
            <tspan fill={INK2}>{"{ "}</tspan><tspan fill={CYAN}>{"1: 1,  2: 4,  3: 9"}</tspan><tspan fill={INK2}>{" }"}</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}
