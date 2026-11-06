"use client";

/* ============================================================
   Py-dicts scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size >= 16 u, labels by
   reference (PyDictsLabels + pyDictsTexts; zero inline bilingual),
   the SAME truth re-laid-out. Row pitch follows the proven densities:
   the hint's own 18 u two-line pitch and the old plate's 26 u
   bbox-in-26 box (1 u air) — the key chips ride h16 boxes (the same
   ratio the accepted MDrawer plate h26 carried at 16 u).

   Phone-local compact pieces (the accepted py-libraries VarsRow
   idiom — the shared PyVarsTable's 40 u chrome cannot fit the 230
   canvas; the row carries data-dw-vars so the §8 phone-vars probe
   still finds the cell): VarsRow (the one binding at h22, green
   fresh bar), KeyChipRow (the drawer INLINE in one cabinet rect,
   19 u pitch — the parts MDrawer's straddling chrome was
   decorative; the key->value pair is fully drawn), MissingRow
   (the danger-dashed absent-key row).

   Disclosed retires (never a hide — the narration card below the
   stage already carries the teaching VERBATIM, w7c precedent):
   - s1 MCard «أزواج مفتاح:قيمة» + «المفتاح→القيمة»: the cabinet
     narration carries «القاموس يخزّن أزواجًا، كل مفتاح يقود إلى
     قيمته»; s1's Pop check (the hot chip's accent carries it).
   - s3 notFound/noCrash chips + MCard: the get narration carries
     «فلا ينهار البرنامج» + «علامة الغياب» + the «—» badge to the
     pocket («تعود الشارة "—" إلى الجيب بدل الإنذار»); the missing
     row + pocket + both flights stay on stage.
   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census 4eccd8e):
   the REMAINING steps s2/s4/s5 re-authored compact 390x230 below — the
   390x680 canvas retires with its last step (ALL five steps now ride
   the bounded-fit redraws; the router is a pure 5-way switch; the
   parts barrel deleted with its last importer). The disclosed retires
   are quoted per Fit in the FL52 block below.
   File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Check, Cross } from "../shared";
import { ACC, AMBER, CYAN, GREEN, VIOLET, DANGER, Fade, Pop, clamp01, lerp, win } from "./py-dicts-kit";
import type { PyDictsLabels } from "./py-dicts-labels";
import { pyDictsTexts } from "./py-dicts-scene-texts";
import { PyCodePanel, PyLitValue, PyVarsTable } from "./py-code-panel";
import { CodeTspan } from "../scene-text";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)", CARD = "var(--card)";
const STAGE = "var(--stage-ink)";

/* greedy wrap at 40 chars — <= 2 hint lines */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [18, 36] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the one-binding §8 row (data-dw-vars; green fresh bar) — the NAME
   and the VALUE ride SEPARATE text nodes (the cell-order probe
   governs the value's brace carrier), the value an LTR island */
function VarsRow({ y, name, valueNode, value, title }: {
  y: number; name: string; valueNode?: React.ReactNode; value: string; title?: string;
}) {
  return (
    <g data-dw-vars="true">
      <rect x={36} y={y - 11} width={4} height={22} rx={2} fill={GREEN} />
      <g data-dw-code="true">
        <Lbl x={52} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{name}</Lbl>
      </g>
      {valueNode ? (
        <text x={300} y={y} className="svg-lbl" fontSize={16} textAnchor="end" dominantBaseline="middle" fill={INK2}
          style={{ whiteSpace: "pre", direction: "ltr", unicodeBidi: "isolate" }} data-dw-code="true" aria-label={value}>
          {valueNode}
        </text>
      ) : (
        <g data-dw-code="true">
          <Lbl x={300} y={y} size={16} anchor="end" fill={GREEN}>{value}</Lbl>
        </g>
      )}
      {title ? <Lbl x={374} y={y} size={16} anchor="end" fill={INK2}>{title}</Lbl> : null}
    </g>
  );
}

/* the cabinet: ONE container rect, the drawers as inline rows
   (violet key chip h16 + the value right-anchored, 19 u pitch) */
function Cabinet({ x, y, w, rows, hot = 0, delayBase = 0.9 }: {
  x: number; y: number; w: number; rows: Array<{ k: string; v: string }>; hot?: number; delayBase?: number;
}) {
  const h = 16 + rows.length * 18;
  return (
    <g>
      <motion.rect x={x} y={y} width={w} height={h} rx={12} fill="var(--panel)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.8, ease: "linear", opacity: { delay: 0.35, duration: 0.3 } }} />
      {rows.map((d, i) => {
        const cy = y + 16 + i * 18;
        const pw = Math.max(48, Math.round(0.52 * 16 * d.k.length) + 18);
        return (
          <motion.g key={d.k} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delayBase + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
            <rect x={x + 10} y={cy - 8} width={pw} height={16} rx={6} fill={VIOLET} opacity={i === hot ? 1 : 0.82} />
            <Lbl x={x + 10 + pw / 2} y={cy + 0.5} size={16} weight={700} fill={CARD}>{d.k}</Lbl>
            {i === hot ? <rect x={x + 6} y={cy - 10} width={w - 12} height={20} rx={7} fill={ACC} opacity={0.08} /> : null}
            <Lbl x={x + w - 12} y={cy + 0.5} size={16} weight={600} anchor="end" fill={i === hot ? ACC : INK2}>{d.v}</Lbl>
          </motion.g>
        );
      })}
    </g>
  );
}

/* the absent key: danger-dashed row + danger chip */
function MissingRow({ y, k }: { y: number; k: string }) {
  const pw = Math.max(48, Math.round(0.52 * 16 * k.length) + 18);
  return (
    <g>
      <rect x={216} y={y - 13} width={158} height={26} rx={9} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
      <rect x={226} y={y - 10} width={pw} height={20} rx={7} fill={DANGER} opacity={0.92} />
      <Lbl x={226 + pw / 2} y={y + 0.5} size={16} weight={700} fill={CARD}>{k}</Lbl>
    </g>
  );
}

/* ---------- s1 (census rows 1..4): the cabinet, redrawn ---------- */

export function PyDictsCabinetFit({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the dict-literal row RUNS (bar on it) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[<text key="dict-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan><CodeTspan text={T.T1} fill={GREEN} />
            <tspan fill={INK2}>{": "}</tspan><CodeTspan text={T.T2} fill={CYAN} /><tspan fill={INK2}>{", …}"}</tspan>
          </text>]} />
        {/* the §8 binding row (data-dw-vars): user = {T1: T2} */}
        <VarsRow y={100} name="user" title={L.varsTitle}
          valueNode={<PyLitValue open="{" close="}" items={[T.T1, T.T2]} sep=": " />}
          value={`{${T.T1}: ${T.T2}}`} />
        {/* the cabinet: one drawer row per pair, hot = the first */}
        <Cabinet x={16} y={112} w={358} rows={T.T3.map((d) => ({ k: d.k, v: d.v }))} hot={0} />
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): the safe .get, redrawn ---------- */

export function PyDictsGetFit({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  const phone = T.T7.slice(1, -1);
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the .get default row RUNS */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[<text key="get-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET}>phone</tspan><tspan fill={INK2}>{" = "}</tspan><tspan fill={VIOLET}>user</tspan>
            <tspan fill={CYAN}>{".get("}</tspan><CodeTspan text={T.T7} fill={GREEN} />
            <tspan fill={CYAN}>{", "}</tspan><tspan fill={GREEN}>{'"\u2014"'}</tspan><tspan fill={CYAN}>{")"}</tspan>
          </text>]} />
        {/* the §8 binding row: the fallback lands in phone */}
        <VarsRow y={100} name="phone" title={L.varsTitle} value={`\u2066"\u2014"\u2069`} />
        {/* the cabinet drawers (left column) */}
        <Cabinet x={16} y={112} w={188} rows={T.T3.map((d) => ({ k: d.k, v: d.v }))} hot={-1} />
        {/* the absent key + the safe pocket (right column) */}
        <Fade delay={1.0}><MissingRow y={125} k={phone} /></Fade>
        <motion.rect x={216} y={112} width={158} height={26} rx={9} fill={DANGER}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 2.55, duration: 0.5, times: [0, 0.35, 1] }} />
        <Fade delay={2.65}><Cross x={356} y={125} size={16} color={DANGER} /></Fade>
        <Fade delay={0.7}>
          <rect x={216} y={146} width={158} height={32} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.6} />
          <Lbl x={288} y={166} size={16} weight={700} fill={INK2}>{L.getSafe}</Lbl>
        </Fade>
        <Pop x={356} y={162} delay={3.85}><Check x={356} y={162} size={16} color={GREEN} /></Pop>
        {/* the key chip leaves the code row and lands on the missing row;
            the "—" badge returns from the pocket instead of the alarm */}
        <motion.path d="M 330 64 L 340 96 L 340 112 L 305 125" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.5}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 1.2, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, x: 330, y: 64 }} animate={{ opacity: [0, 1, 1, 0], x: [330, 340, 340, 305], y: [64, 96, 112, 125] }}
          transition={{ delay: 1.3, duration: 1.3, times: [0, 0.25, 0.6, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.3, times: [0, 0.06, 0.93, 1] } }}>
          <g transform="translate(0 0)"><MKeyChipFly w={Math.round(0.52 * 16 * T.X6.length) + 26} label={T.X6} /></g>
        </motion.g>
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 1] }}
          transition={{ delay: 2.8, duration: 0.5, times: [0, 0.2, 0.7, 1] }} style={{ transformOrigin: "288px 162px" }}>
          <g transform="translate(288 162)"><MKeyChipFly w={46} label={'"\u2014"'} color={GREEN} /></g>
        </motion.g>
        <motion.g initial={{ opacity: 0, x: 288, y: 162 }} animate={{ opacity: [0, 0, 1, 1], x: [288, 288, 266, 244], y: [162, 162, 138, 110] }}
          transition={{ delay: 3.2, duration: 0.6, times: [0, 0.1, 0.55, 1], ease: "linear", opacity: { delay: 3.2, duration: 0.2 } }}>
          <g transform="translate(0 0)"><MKeyChipFly w={46} label={'"\u2014"'} color={GREEN} /></g>
        </motion.g>
      </motion.g>
    </Scene>
  );
}

/* the flying key chip (the MKeyChip, local origin) */
function MKeyChipFly({ w, label, color = CYAN }: { w: number; label: string; color?: string }) {
  return (
    <g data-dw-code="true" transform="translate(0 -13)">
      <rect x={-w / 2} width={w} height={26} rx={13} y={13} fill={CARD} stroke={color} strokeWidth={1.6} className="dw-glow-python" />
      <Lbl x={0} y={13.5} size={16} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/* FL52-rows-w7c (Director 02:59): s2/s4/s5 re-authored compact
   390x230 — the 680 canvas retired; the disclosed retires ride the
   narration VERBATIM (quoted in the router header). */

const CELL_F = [21, 109, 197, 285], SCAN_T_F = [1.0, 1.69, 2.43]; /* the s2 scan geometry, compressed */

/* ---------- s2 (FL52-rows): the direct jump vs the list scan ---------- */

export function PyDictsJumpFit({ labels: L }: { labels: PyDictsLabels }) {
  const T = pyDictsTexts(L.lang);
  const cells = [T.T1, T.T7, T.T11, T.T10];
  const hot = T.T5.find((d) => d.hot) ?? T.T5[0];
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        {/* D15-line: the hash-lookup row RUNS (bar on it) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[<text key="hash-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET}>city</tspan><tspan fill={INK2}>{" = "}</tspan><tspan fill={VIOLET}>user</tspan>
            <CodeTspan text={T.X4} fill={CYAN} />
          </text>]} />
        {/* the §8 binding row: the jump lands the value (fresh) */}
        {/* the §8 title chrome retires here (disclosed): the census
            pairs a row by its baseline — the inline title read as the
            value slot; the name=value row IS the display */}
        <VarsRow y={100} name="city" value={hot.v}
          valueNode={<CodeTspan text={hot.v} fill={GREEN} />} />
        {/* the parallel list scan: 4 cells, the amber scanner, the misses */}
        {cells.map((c, i) => (
          <Fade key={c} delay={0.5 + i * 0.1}>
            <rect x={CELL_F[i]} y={118} width={84} height={34} rx={9} fill={CARD} stroke={INK3} strokeWidth={1.6} />
            <Lbl x={CELL_F[i] + 42} y={135} size={16} weight={600} fill={INK2}>{c}</Lbl>
          </Fade>
        ))}
        <motion.rect x={17} y={114} width={92} height={42} rx={9} fill="none" stroke={AMBER} strokeWidth={2.2}
          initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, 88, 176, 264] }}
          transition={{ delay: 1.0, duration: 2.3, times: [0, 0.3, 0.62, 0.9], ease: "linear", opacity: { delay: 1.0, duration: 0.2 } }} />
        {[0, 1, 2].map((i) => (
          <motion.rect key={`miss-${i}`} x={CELL_F[i]} y={118} width={84} height={34} rx={9} fill={AMBER}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: SCAN_T_F[i], duration: 0.5, times: [0, 0.35, 1] }} />
        ))}
        <motion.rect x={CELL_F[3]} y={118} width={84} height={34} rx={9} fill={GREEN}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.16] }} transition={{ delay: 3.07, duration: 0.5, times: [0, 0.35, 1] }} />
        <Pop x={344} y={170} delay={3.35}><Check x={344} y={170} size={16} color={GREEN} /></Pop>
        {/* the race counters: the list needed 4 scans, the dict one probe */}
        <Fade delay={0.5}><Lbl x={78} y={170} size={16} fill={INK2}>list</Lbl></Fade>
        <Fade delay={0.5}><Lbl x={170} y={170} size={16} fill={INK2}>4 scans</Lbl></Fade>
        <Fade delay={0.35}><Lbl x={280} y={170} size={16} weight={700} fill={GREEN}>dict</Lbl></Fade>
        {/* the key chip flies the DIRECT jump: code row -> the fresh value */}
        <motion.path d="M 258 64 L 284 82 L 300 96" fill="none" stroke={GREEN} strokeWidth={1.8} opacity={0.6}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.6, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, x: 258, y: 64 }} animate={{ opacity: [0, 1, 1, 0], x: [258, 284, 300, 300], y: [64, 82, 96, 96] }}
          transition={{ delay: 1.0, duration: 0.85, times: [0, 0.5, 1, 1], ease: "linear", opacity: { delay: 1.0, duration: 0.85, times: [0, 0.08, 0.9, 1] } }}>
          <MKeyChipFly w={Math.round(0.52 * 16 * T.X4.length) + 26} label={T.X4} color={GREEN} />
        </motion.g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s4 (FL52-rows): insertion order ---------- */

export function PyDictsOrderFit({ labels: L, stepT }: { labels: PyDictsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const T = pyDictsTexts(L.lang);
  const pairs = T.T8;
  const keys = [T.T9, T.T10, T.T11];
  const landed = pairs.filter((_, i) => u >= i * 0.25 + 0.16);
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        {/* D15-line: the rebuilt-cabinet lines RUN (bar on line 1, the
            wrapped statement continues on row 2) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} contFrom={0}
          lines={[<text key="rebuild-1" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <tspan fill={VIOLET}>user</tspan><tspan fill={INK2}>{" = {"}</tspan>
            <CodeTspan text={T.T9} fill={GREEN} /><tspan fill={INK2}>{": …,"}</tspan>
          </text>,
          <text key="rebuild-2" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
            <CodeTspan text={T.T10} fill={GREEN} /><tspan fill={INK2}>{": …, "}</tspan>
            <CodeTspan text={T.T11} fill={GREEN} /><tspan fill={INK2}>{": … }"}</tspan>
          </text>]} />
        {/* D15 §8: user grows pair by pair in insertion order — ONE
            growing row (the chips fly into it; the drawers + slots +
            per-pair stamps retire: the row IS the ordered state) */}
        <PyVarsTable x={16} y={118} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={landed.length ? [{
            name: "user",
            value: `{${landed.map((p, k) => `${keys[k]}: ${p.v}`).join(", ")}}`,
            valueNode: (
              <>
                {landed.map((p, k) => (
                  <React.Fragment key={p.k}>
                    {k === 0 ? "{" : ", "}
                    <CodeTspan text={keys[k]} fill={GREEN} />{": "}<CodeTspan text={p.v} fill={CYAN} />
                    {k === landed.length - 1 ? "}" : ""}
                  </React.Fragment>
                ))}
              </>
            ),
            fresh: u < 0.78,
          }] : []} />
        {/* every frame a pure function of stepT: pair k's chip flies from
            the code row into the growing row */}
        {pairs.map((p, i) => {
          const f = win(u, i * 0.25 + 0.1, 0.08);
          if (f <= 0 || f >= 1) return null;
          const fx = lerp(200, 195, f);
          const fy = lerp(88, 152, f);
          return (
            <g key={`fly-${p.k}`} opacity={1} transform={`translate(${fx} ${fy})`}>
              <g data-dw-code="true" transform="translate(-40 -13)">
                <rect x={0} width={80} height={26} rx={13} y={13} fill={CARD} stroke={GREEN} strokeWidth={1.6} className="dw-glow-python" />
                <Lbl x={0} y={13.5} size={16} weight={700} fill={GREEN}>{keys[i]}</Lbl>
              </g>
            </g>
          );
        })}
        <g opacity={win(u, 0.86, 0.06)}><Check x={76} y={169} size={16} color={GREEN} /></g>
      </motion.g>
    </Scene>
  );
}

/* ---------- s5 (FL52-rows): the dict comprehension ---------- */

/* the compact inline drawer cell (the MDrawer's truth: key + value) */
function CellPop({ x, y, k, v, delay }: { x: number; y: number; k: string; v: string; delay: number }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, ...EASE }} style={{ transformOrigin: `${x + 55}px ${y + 15}px` }}>
      <rect x={x} y={y} width={110} height={30} rx={9} fill={CARD} stroke="var(--hairline)" strokeWidth={1.6} />
      <rect x={x + 8} y={y + 7} width={40} height={16} rx={6} fill={VIOLET} />
      <Lbl x={x + 28} y={y + 15.5} size={16} weight={700} fill={CARD}>{k}</Lbl>
      <Lbl x={x + 98} y={y + 15.5} size={16} weight={600} anchor="end" fill={INK2}>{v}</Lbl>
    </motion.g>
  );
}

export function PyDictsComprehensionFit({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        {/* D15-line: the comprehension line RUNS (bar on it) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[[["squares", VIOLET], [" = {", INK2], ["n", VIOLET], [": ", INK2],
            ["n**2", CYAN], [" for ", AMBER], ["n", VIOLET], [" in ", AMBER],
            ["(1, 2, 3)", CYAN], ["}", INK2]]]} />
        {/* the code line sweeps its glow as it executes */}
        <motion.rect x={24} y={54} width={90} height={28} rx={8} fill={ACC}
          initial={{ opacity: 0.1, x: 0 }} animate={{ opacity: [0.1, 0.16, 0.1], x: [0, 130, 260] }}
          transition={{ delay: 0.5, duration: 2.0, times: [0, 0.5, 1], ease: "linear" }} />
        {/* D15 §8: squares binds once the expression finishes */}
        <Fade delay={2.3} y={8}>
          <PyVarsTable x={16} y={92} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
            rows={[{ name: "squares", value: "\u2066{1: 1, 2: 4, 3: 9}\u2069", fresh: true }]} />
        </Fade>
        {/* the drawers stamp in pass order (the compact inline cells) */}
        {["1", "2", "3"].map((k, i) => (
          <CellPop key={k} x={16 + i * 122} y={152} k={k} v={["1", "4", "9"][i]} delay={0.95 + i * 0.25} />
        ))}
      </motion.g>
    </Scene>
  );
}
