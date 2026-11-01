"use client";

/* ============================================================
   HTTP/HTTPS scene — MOBILE step views, AR MIRROR (D18-rtl w4e;
   FL47 commit 3/3, the published ratchet growth). The dhcp/ports/
   tcp-udp/vpn/firewall precedent: AR renders a mirrored
   composition so the sequence's START side (the learner's
   browser, «المتصفح») sits on the RTL start side — the RIGHT,
   and the request flows right→left toward the server on the
   LEFT. The verb (s3) and status-code (s4) 2×2 grids read in
   Arabic column order: the first card (GET / 200) top-RIGHT.
   Every horizontal coordinate is 960 − x of the EN file (rects
   mirror by their right edge: x → 960 − (x + w)); text boxes
   mirror their anchor (a left-anchored token becomes
   right-anchored at 960 − x — reading order inside every
   string is untouched); glyph geometry is never flipped (the
   browser card's window chrome mirrors with the bar, the
   padlock/weather glyphs only move); the centred cards, hints
   and chips are horizontal-symmetric and stay. Latin tokens
   (GET /weather, Host: example.com, articles/7, 200 …) stay
   LTR islands. Labels come from the same http-https-labels
   keys — sizes unchanged (38 u ≥ 12.3 px at 360). Measured
   defect: «المتصفح» cx 99.9 LEFT of «الخادم» 307.7 (s1), GET
   63.1 LEFT of POST 231.1 (s3), 200 71.6 LEFT of 301 233.6
   (s4) at 390 on the pre-fix tree
   (law-red-rtl-http-https.txt).
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { HttpHttpsLabels } from "./http-https-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* deterministic scrambled-byte block pattern — the desktop table,
   no random at render (the tunnel truth: bytes read as noise);
   blocks mirror by their right edge: x → 584 − 1.5·(bx+bw) */
const BYTES: Array<[number, number, number]> = [
  [0, 0, 16], [18, 0, 9], [29, 0, 22], [53, 0, 13], [68, 0, 18],
  [0, 14, 24], [26, 14, 11], [39, 14, 19], [60, 14, 26],
  [0, 28, 12], [14, 28, 21], [37, 28, 14], [53, 28, 10], [65, 28, 21],
  [0, 42, 19], [21, 42, 12], [35, 42, 24], [61, 42, 14],
];

/* the browser card at phone scale, MIRRORED bar: the window dots
   ride the card's RIGHT edge and the URL anchors at its LEFT (the
   point-mirror of the EN bar) — the weather/content glyph group is
   one glyph and keeps the EN offsets from the card's centre */
function MBrowserAr({
  x, y, w = 340, h = 162, url = "example.com", weather = false, showDots = true,
}: {
  x: number; y: number; w?: number; h?: number; url?: string; weather?: boolean; showDots?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      <rect x={x} y={y} width={w} height={44} rx={16} fill="var(--panel)" />
      <rect x={x} y={y + 30} width={w} height={14} fill="var(--panel)" />
      {showDots ? (
        <g>
          <circle cx={x + w - 22} cy={y + 22} r={5.5} fill={DANGER} opacity={0.7} />
          <circle cx={x + w - 40} cy={y + 22} r={5.5} fill={AMBER} opacity={0.7} />
          <circle cx={x + w - 58} cy={y + 22} r={5.5} fill={GREEN} opacity={0.7} />
        </g>
      ) : null}
      <text x={x + 16} y={y + 22} className="svg-lbl" fontSize={38} dominantBaseline="middle" fill="var(--ink-2)">
        {url}
      </text>
      {weather ? (
        <g>
          <circle cx={x + w / 2 - 24} cy={y + 96} r={20} fill={AMBER} opacity={0.85} />
          <path
            d={`M ${x + w / 2 - 38} ${y + 124} a 20 20 0 0 1 7 -39 a 25 25 0 0 1 48 -8 a 18 18 0 0 1 5 47 Z`}
            fill="var(--card)"
            stroke="var(--ink-2)"
            strokeWidth={2.6}
          />
        </g>
      ) : (
        <rect x={x + 20} y={y + 56} width={w - 40} height={h - 74} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      )}
    </g>
  );
}

/* the padlock, phone scale (paths only — no font gambles); the GLYPH
   is the EN drawing — only its position mirrors (960 − x) */
function MPadlockAr({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(2)`}>
      <rect x={-8} y={0} width={16} height={13} rx={3} fill={color} />
      <path d={`M ${-5.5} ${0} L ${-5.5} ${-5} a 5.5 5.5 0 0 1 11 0 L ${5.5} ${-5} L ${5.5} ${0}`} fill="none" stroke={color} strokeWidth={2.4} />
      <circle cx={0} cy={6.5} r={2} fill="var(--card)" />
    </g>
  );
}

/* ---------- Step 1: the request — browser (RIGHT) → server (LEFT) ---------- */

export function MStepRequest({ labels: L }: { labels: HttpHttpsLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={46} size={38} fill="var(--ink-2)">
          {L.requestHint}
        </Lbl>
        <MBrowserAr x={580} y={88} w={340} h={162} />
        <Lbl x={750} y={282} size={38} weight={700} fill="var(--ink)">
          {L.browser}
        </Lbl>
        {/* the request wire: browser (right) → server (left) — the
            dashes travel right→left (the path runs 568 → 232) */}
        <Wire d="M 568 170 L 232 170" color="var(--ink-3)" width={2.6} flow flowSpeed={3.4} glowClass="dw-glow-networking" />
        <Device x={160} y={170} kind="server" color={GREEN} scale={2} />
        <Lbl x={160} y={282} size={38} weight={700} fill="var(--ink)">
          {L.server}
        </Lbl>
        {/* the request card: symmetric frame; the rows mirror to the
            card's RIGHT edge (each token keeps its LTR reading) */}
        <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
          <rect x={150} y={316} width={660} height={214} rx={16} fill="var(--card)" stroke={CYAN} strokeWidth={2.4} />
          <text x={774} y={354} className="svg-lbl" fontSize={44} fontWeight={700} textAnchor="end" dominantBaseline="middle" fill={CYAN}>
            {L.requestLine}
          </text>
          <line x1={186} y1={382} x2={774} y2={382} stroke="var(--hairline)" strokeWidth={1.6} />
          {[L.hostRow, L.agentRow, L.langRow].map((row, i) => (
            <text key={row} x={774} y={414 + i * 48} className="svg-lbl" fontSize={38} textAnchor="end" dominantBaseline="middle" fill="var(--ink-2)">
              {row}
            </text>
          ))}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.requestHint} />
        <MRow label={L.requestLine} value="GET /weather" color={CYAN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the response — status, type, body ---------- */

export function MStepResponse({ labels: L }: { labels: HttpHttpsLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={46} size={38} fill="var(--ink-2)">
          {L.responseHint}
        </Lbl>
        <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={130} y={84} width={700} height={216} rx={16} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
          <text x={794} y={118} className="svg-lbl" fontSize={44} fontWeight={700} textAnchor="end" dominantBaseline="middle" fill={GREEN}>
            {L.statusOk}
          </text>
          <text x={794} y={178} className="svg-lbl" fontSize={38} textAnchor="end" dominantBaseline="middle" fill="var(--ink-2)">
            {L.contentTypeRow}
          </text>
          <line x1={166} y1={206} x2={794} y2={206} stroke="var(--hairline)" strokeWidth={1.6} />
          {/* the body streams right→left (bars anchored to the RIGHT
              edge, the mirrored transformOrigin) */}
          {[0, 1, 2].map((k) => (
            <motion.rect
              key={k}
              x={314 + k * 120}
              y={214 + k * 30}
              width={480 - k * 120}
              height={20}
              rx={6}
              fill={AMBER}
              opacity={0.6 - k * 0.13}
              initial={{ opacity: 0, scaleX: 0.2 }}
              animate={{ opacity: 0.6 - k * 0.13, scaleX: 1 }}
              transition={{ delay: 0.7 + k * 0.22, duration: 0.4 }}
              style={{ transformOrigin: "794px 0px" }}
            />
          ))}
        </motion.g>
        {/* the page lands in the browser: the weather card */}
        <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, ...EASE }}>
          <MBrowserAr x={310} y={320} w={340} h={150} weather />
          <Lbl x={480} y={504} size={38} weight={700} fill="var(--ink)">
            {L.bodyLabel}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MRow label="200" value={L.code200} color={GREEN} />
        <MRow label="Content-Type" value="text/html" color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the four verbs, 2×2 (Arabic column order) ---------- */

export function MStepMethods({ labels: L }: { labels: HttpHttpsLabels }) {
  /* the mirror of the EN grid: GET/PUT ride the RIGHT column, POST/
     DELETE the LEFT — the first card sits where Arabic starts */
  const verbs = [
    { name: "GET", desc: L.methodGet, color: CYAN, x: 710, y: 130, glyph: "down" },
    { name: "POST", desc: L.methodPost, color: GREEN, x: 250, y: 130, glyph: "in" },
    { name: "PUT", desc: L.methodPut, color: AMBER, x: 710, y: 340, glyph: "up" },
    { name: "DELETE", desc: L.methodDelete, color: DANGER, x: 250, y: 340, glyph: "cross" },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the two-line hint — the EN string clips one line at 38 u */}
        <Lbl x={480} y={34} size={38} fill="var(--ink-2)">
          {L.verbsLine1}
        </Lbl>
        {/* FL1 s1-s4 addendum (w2c5): the two-line hint rides the s5
            precedent — 40/82 → 34/90 — the size-38 line boxes overlapped
            ~3 px page (the law fired at 390, ar+en). Text unchanged. */}
        <Lbl x={480} y={90} size={38} fill="var(--ink-2)">
          {L.verbsLine2}
        </Lbl>
        {verbs.map((v, i) => (
          <motion.g key={v.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.16, ...EASE }}>
            <rect x={v.x - 215} y={v.y - 20} width={430} height={180} rx={16} fill="var(--card)" stroke={v.color} strokeWidth={2.4} />
            {/* the verb name mirrors to the card's RIGHT edge (LTR
                token, leftward extent); the Arabic desc reads RTL from
                the same edge */}
            <text x={v.x + 190} y={v.y + 18} className="svg-lbl" fontSize={48} fontWeight={700} textAnchor="end" dominantBaseline="middle" fill={v.color}>
              {v.name}
            </text>
            <Lbl x={v.x + 190} y={v.y + 70} size={38} anchor="end" fill="var(--ink-2)">
              {v.desc}
            </Lbl>
            <text x={v.x - 190} y={v.y + 18} className="svg-lbl" fontSize={38} dominantBaseline="middle" fill="var(--ink-3)">
              articles/7
            </text>
            <g>
              <rect x={v.x - 180} y={v.y + 104} width={84} height={44} rx={8} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
              {v.glyph === "down" ? (
                <path d={`M ${v.x - 138} ${v.y + 112} L ${v.x - 138} ${v.y + 140}`} stroke={v.color} strokeWidth={4} strokeLinecap="round" />
              ) : null}
              {v.glyph === "in" ? (
                <path d={`M ${v.x - 162} ${v.y + 126} L ${v.x - 116} ${v.y + 126}`} stroke={v.color} strokeWidth={4} strokeLinecap="round" />
              ) : null}
              {v.glyph === "up" ? (
                <path d={`M ${v.x - 138} ${v.y + 140} L ${v.x - 138} ${v.y + 112}`} stroke={v.color} strokeWidth={4} strokeLinecap="round" />
              ) : null}
              {v.glyph === "cross" ? (
                <g stroke={v.color} strokeWidth={3.6} strokeLinecap="round">
                  <line x1={v.x - 122} y1={v.y + 114} x2={v.x - 154} y2={v.y + 138} />
                  <line x1={v.x - 154} y1={v.y + 114} x2={v.x - 122} y2={v.y + 138} />
                </g>
              ) : null}
            </g>
          </motion.g>
        ))}
      </MStage>
      <MPanel>
        <MHint text={L.methodsHint} />
        <MRow label={L.resource} value="/articles/7" color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the status stamps, 2×2 (Arabic column order) ---------- */

export function MStepCodes({ labels: L }: { labels: HttpHttpsLabels }) {
  /* the mirror of the EN grid: 200/404 ride the RIGHT column */
  const stamps = [
    { code: "200", label: L.code200, family: L.family2, color: GREEN, x: 710, y: 140 },
    { code: "301", label: L.code301, family: L.family3, color: CYAN, x: 250, y: 140 },
    { code: "404", label: L.code404, family: L.family4, color: AMBER, x: 710, y: 350 },
    { code: "500", label: L.code500, family: L.family5, color: DANGER, x: 250, y: 350 },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={48} size={38} fill="var(--ink-2)">
          {L.codesHint}
        </Lbl>
        {stamps.map((s, i) => (
          <motion.g
            key={s.code}
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.25 + i * 0.2, ...EASE }}
            style={{ transformOrigin: `${s.x}px ${s.y}px` }}
          >
            {/* stacked: the code on its own row, the label under it —
                both anchored to the card's RIGHT edge (the EN labels
                (permanent redirect) clip beside the code) */}
            <rect x={s.x - 215} y={s.y - 70} width={430} height={200} rx={16} fill="var(--card)" stroke={s.color} strokeWidth={2.4} />
            <text x={s.x + 180} y={s.y - 26} className="svg-lbl" fontSize={56} fontWeight={700} textAnchor="end" dominantBaseline="middle" fill={s.color}>
              {s.code}
            </text>
            <Lbl x={s.x + 180} y={s.y + 34} size={38} anchor="end" fill="var(--ink-2)">
              {s.label}
            </Lbl>
            <rect x={s.x - 190} y={s.y + 72} width={380} height={50} rx={12} fill={`color-mix(in srgb, ${s.color} 12%, var(--card))`} />
            <Lbl x={s.x} y={s.y + 97} size={38} anchor="middle" fill={s.color}>
              {s.family}
            </Lbl>
          </motion.g>
        ))}
      </MStage>
      <MPanel>
        <MHint text={L.codesHint} />
        <MRow label="200 / 301" value="2xx · 3xx" color={GREEN} />
        <MRow label="404 / 500" value="4xx · 5xx" color={DANGER} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: HTTPS — the same dialogue in the tunnel ---------- */

export function MStepHttps({ labels: L }: { labels: HttpHttpsLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the two-line hint — FL1 s5 addendum: the baselines space out
            (40/82 → 34/90) — the size-38 line boxes overlapped ~3 px page
            (the law's tolerance fired at 390/360, ar+en). Text unchanged. */}
        <Lbl x={480} y={34} size={38} fill="var(--ink-2)">
          {L.tunnelLine1}
        </Lbl>
        <Lbl x={480} y={90} size={38} fill="var(--ink-2)">
          {L.tunnelLine2}
        </Lbl>
        <MBrowserAr x={624} y={120} w={300} h={154} weather showDots={false} />
        {/* the padlock rides the URL bar at its RTL start side — the
            mirror of the EN 64 → 896, clear of the URL's left-anchored
            run (640 …) */}
        <motion.g
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, ...EASE }}
          style={{ transformOrigin: "864px 142px" }}
        >
          <MPadlockAr x={896} y={134} color={GREEN} />
        </motion.g>
        <Device x={110} y={240} kind="server" color={GREEN} scale={1.8} />
        {/* the TLS tunnel with the deterministic scrambled bytes */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.4 }}>
          <rect x={300} y={150} width={300} height={180} rx={20} fill="var(--card)" stroke={VIOLET} strokeWidth={2.4} strokeDasharray="9 7" />
          {BYTES.map(([bx, by, bw], i) => (
            <motion.rect
              key={i}
              x={584 - (bx + bw) * 1.5}
              y={190 + by * 1.5}
              width={bw * 1.5}
              height={12}
              rx={3}
              fill={i % 3 === 0 ? VIOLET : i % 3 === 1 ? "var(--ink-3)" : CYAN}
              opacity={0.65}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 0.6 + i * 0.02, duration: 0.2 }}
            />
          ))}
          <Lbl x={450} y={294} size={38} anchor="middle" fill="var(--ink-2)">
            {L.scrambled}
          </Lbl>
          <Chip x={450} y={150} label={L.tunnelLabel} color={VIOLET} fontSize={38} h={58} w={300} />
        </motion.g>
        {/* plain request enters, scrambled travels, plain arrives —
            browser (right) → tunnel → server (left); the exit arrowhead
            flips with the flow (points LEFT at the server) */}
        <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, ...EASE }}>
          <Chip x={774} y={322} label={L.requestLine} color={CYAN} fontSize={38} h={56} w={260} glow />
        </motion.g>
        <path d="M 640 322 L 606 275" stroke={CYAN} strokeWidth={3} strokeLinecap="round" />
        <path d="M 294 240 L 218 240" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
        <path d="M 230 230 L 212 240 L 230 250" fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
        <Chip x={480} y={432} label={L.sameDialogue} color={GREEN} fontSize={38} h={58} w={640} />
      </MStage>
      <MPanel>
        <MHint text={L.httpsHint} />
        <MRow label={L.tunnelLabel} value={L.scrambled} color={VIOLET} />
        <MRow label={L.padlockLabel} value="HTTPS" color={GREEN} />
      </MPanel>
    </motion.div>
  );
}
