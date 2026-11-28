"use client";

/* ============================================================
   OSI scene — MOBILE step views (L13; ORDERS 17:11 phone-scenes
   lane, w2 slice — claim D14-net-phone-w2). See
   osi-scene-mobile.tsx for the contract. Five authored vertical
   compositions in the desktop 960×540 viewBox (rendered ≈ 340 px
   wide at 390 → in-SVG text ≥ 38 u ≥ 12.7 px at 390 / ≥ 12.3 px
   at 360). All prose from osi-labels.ts existing keys only
   (AR first); L-numbers and ranges are direction-neutral tokens.

   Step truths carried from the desktop scene unchanged: the
   seven-floor tower L7 summit → L1 base, the upper (software)
   and lower (wires) worlds, encapsulation (the onion: one
   wrapper per floor, core = the message) and decapsulation (the
   mirror tower peels it; the bare message arrives exactly as
   written). Phone omissions, documented: the desktop side
   callout CARDS — the EN annotation strings are 33–44 chars and
   cannot ride 38 u beside a tower, so on the phone the lit
   floors keep their colored edge dots and the annotations ride
   the HTML panel as prose, one line per floor.
   ============================================================ */

import { motion } from "framer-motion";
import { Check, Chip, Lbl, glowClassOf } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { OsiLabels } from "./osi-labels";

/* floor colors L7 → L1 (same scheme as the desktop scene) */
const FLOOR_COLORS = [
  "var(--net-violet)",
  "var(--net-pink)",
  "var(--net-cyan)",
  "var(--net-green)",
  "var(--net-amber)",
  "var(--mod-networking)",
  "var(--ink-2)",
];

const FLOOR_H = 56;
const FLOOR_GAP = 4;
const TOWER_TOP = 90;
const TOWER_H = 7 * FLOOR_H + 6 * FLOOR_GAP; /* 416 */

function floorY(i: number) {
  return TOWER_TOP + i * (FLOOR_H + FLOOR_GAP);
}

/* the phone tower: every floor 56 u tall, number + name at 38 u.
   Name column: centre offset +18 (ORDERS 03:05 debt — at +16 with the
   280 u row the EN «Presentation» measured 230.3 u and its left edge
   landed 4.6 u UNDER the digit: the row read «6Presentation»; +18 with
   the widened 320 u rows gives the digit a 17.4 u gap and the rect a
   26.8 u margin, widest AR «ربط البيانات» 210.6 u included) */
function MTower({ x, w, litFrom, litTo, labels }: { x: number; w: number; litFrom?: number; litTo?: number; labels: OsiLabels }) {
  return (
    <g>
      {labels.floors.map((name, i) => {
        const lit = litFrom !== undefined && litTo !== undefined && i >= litFrom && i <= litTo;
        const color = FLOOR_COLORS[i];
        const num = 7 - i;
        return (
          <motion.g key={name} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.09, ...EASE }}>
            <rect
              x={x}
              y={floorY(i)}
              width={w}
              height={FLOOR_H}
              rx={8}
              fill={lit ? `color-mix(in srgb, ${color} 16%, var(--card))` : "var(--card)"}
              stroke={lit ? color : "var(--hairline)"}
              strokeWidth={lit ? 2.4 : 1.4}
            />
            <Lbl x={x + 34} y={floorY(i) + FLOOR_H / 2} size={38} weight={700} fill={lit ? color : "var(--ink-3)"} anchor="middle">
              {num}
            </Lbl>
            <Lbl x={x + w / 2 + 18} y={floorY(i) + FLOOR_H / 2} size={38} weight={600} fill={lit ? "var(--ink)" : "var(--ink-2)"} anchor="middle">
              {name}
            </Lbl>
            {/* the callout anchor dot: marks the floors the panel prose describes */}
            {lit ? <circle cx={x + w - 16} cy={floorY(i) + FLOOR_H / 2} r={7} fill={color} /> : null}
          </motion.g>
        );
      })}
    </g>
  );
}

/* ---------- Step 1: the seven-floor tower ---------- */

export function MStepTower({ labels: L }: { labels: OsiLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <MTower x={300} w={360} labels={L} />
      </MStage>
      <MPanel>
        <MHint text={L.towerHint} />
        <MHint text={L.oneFunction} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the upper floors — the software world ---------- */

export function MStepUpper({ labels: L }: { labels: OsiLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={62} size={38} weight={700} fill="var(--ink-2)" anchor="middle">
          {L.softwareTitle}
        </Lbl>
        <MTower x={300} w={360} litFrom={0} litTo={2} labels={L} />
      </MStage>
      <MPanel>
        <MHint text={L.softwareHint} />
        <MHint text={L.annApp} />
        <MHint text={L.annPres} />
        <MHint text={L.annSess} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the lower floors — the wires world ---------- */

export function MStepLower({ labels: L }: { labels: OsiLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={62} size={38} weight={700} fill="var(--ink-2)" anchor="middle">
          {L.wiresTitle}
        </Lbl>
        <MTower x={300} w={360} litFrom={3} litTo={6} labels={L} />
      </MStage>
      <MPanel>
        <MHint text={L.wiresHint} />
        <MHint text={L.annTrans} />
        <MHint text={L.annNet} />
        <MHint text={L.annLink} />
        <MHint text={L.annPhys} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- the onion (shared by steps 4 & 5) ---------- */

/* nested rings: core = the L7 message; each outer ring = one wrapper.
   ring k (k=0 innermost core) … ring 6 outermost (L1). */
function onionRects(cx: number, cy: number) {
  const CORE_W = 240;
  const CORE_H = 56;
  /* STEP 27 (ORDERS 03:05 debt: enlarge the onion as far as the card
     allows): the outer ring grows to 564×380 — it ends 18 u short of the
     s5 tower edge (600), 8 u above the chips (470 vs 478), 18 u inside
     the s4 right margin (942 vs 960). STEP 28 would poke the chip. */
  const STEP = 27;
  const out: Array<{ k: number; x: number; y: number; w: number; h: number; color: string }> = [];
  for (let k = 0; k < 7; k++) {
    const w = CORE_W + 2 * k * STEP;
    const h = CORE_H + 2 * k * STEP;
    out.push({ k, x: cx - w / 2, y: cy - h / 2, w, h, color: FLOOR_COLORS[6 - k] });
  }
  return out;
}

/* ---------- Step 4: encapsulation — the onion thickens downward ---------- */

export function MStepDown({ labels: L }: { labels: OsiLabels }) {
  const rings = onionRects(660, 280);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* rows widen 280 → 320 (ORDERS 03:05 debt): the name slot needs
            w ≥ 308 for «Presentation» once the column moves to +18 */}
        <MTower x={40} w={320} labels={L} />
        {/* the descent arrow along the tower's left edge */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
          <path d={`M 20 ${floorY(0) + 24} L 20 ${floorY(6) + 24}`} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 6" />
          <path
            d={`M 12 ${floorY(6) + 12} L 20 ${floorY(6) + 26} L 28 ${floorY(6) + 12}`}
            fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeLinecap="round"
          />
        </motion.g>
        {/* the onion: wrappers land one floor at a time */}
        {rings.map((r, idx) => (
          <motion.rect
            key={r.k}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            rx={12}
            fill="none"
            stroke={r.color}
            strokeWidth={r.k === 0 ? 0 : 2.8}
            className={glowClassOf(r.color)}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + idx * 0.3, ...EASE }}
            style={{ transformOrigin: "660px 280px" }}
          />
        ))}
        {/* the core message */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.35 }}>
          <rect
            x={660 - 120} y={280 - 28} width={240} height={56} rx={10}
            fill={`color-mix(in srgb, ${FLOOR_COLORS[0]} 14%, var(--card))`} stroke={FLOOR_COLORS[0]} strokeWidth={2}
          />
          <Lbl x={660} y={280} size={38} weight={700} fill={FLOOR_COLORS[0]} anchor="middle">
            {L.message}
          </Lbl>
        </motion.g>
        {/* no ring tags on the phone: the rings sit 26 u apart and the 38 u
            text floor cannot ride them — the color match to the tower floors
            (same scheme, same L7→L1 order, right there beside the onion)
            carries the mapping. Documented in VIEWED. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.35 }}>
          <Chip x={660} y={505} label={L.encapsChip} color="var(--mod-networking)" fontSize={38} h={54} w={500} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.encapsHint} />
        {L.rowsDown.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: decapsulation — the peel, the bare message ---------- */

export function MStepUp({ labels: L }: { labels: OsiLabels }) {
  const rings = onionRects(300, 280);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the tower rides the right edge, widened 280 → 320 (ORDERS 03:05
            debt: the tower filled under half the scene width) — the card
            + check gutter floors its left edge at 600, the right edge
            leaves the climb arrow its s4-mirror 20 u offset */}
        <MTower x={600} w={320} labels={L} />
        {/* the climb arrow rides the tower's RIGHT edge — the exact mirror
            of the s4 descent arrow (20 u off the rect, 12 u off the
            viewBox edge). It used to climb at x=620, 20 u off the rows:
            at 390 px the dashes read glued to row 6's number+name (the
            «6Presentation» debt) — the far side keeps the metaphor and
            38.8 u of daylight past the widest name */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
          <path d={`M 940 ${floorY(6) + 24} L 940 ${floorY(0) + 24}`} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 6" />
          <path
            d={`M 932 ${floorY(0) + 36} L 940 ${floorY(0) + 22} L 948 ${floorY(0) + 36}`}
            fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeLinecap="round"
          />
        </motion.g>
        {/* the onion peels: outer rings fade first, inner last */}
        {rings.map((r, idx) => (
          <motion.rect
            key={r.k}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            rx={12}
            fill="none"
            stroke={r.color}
            strokeWidth={r.k === 0 ? 0 : 2.8}
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 2.6, times: [0, (6 - idx) * 0.13 + 0.1, (6 - idx) * 0.13 + 0.3, 1] }}
          />
        ))}
        {/* the bare message rises, exactly as written — the card is 452 u
            (un-hide audit 2026-10-30: the EN asWritten line measures 408.5 u,
            the old 340 u card poked it 35 u per side) and sits centred on the
            onion's own centre (300) — the check rides in its own right
            gutter, clear of the card edge by ~11 u (the vpn s4 law) */}
        <motion.g initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, ...EASE }}>
          {/* FL1 s5 addendum: the card grows 100 → 112 and the two lines
              space out (baselines 276/318 → 272/326) — the size-38 Arabic
              descender/ascender boxes overlapped ~3-8 u (the law's 2 px
              page tolerance fired at 390/360). Text size unchanged. */}
          <rect
            x={74} y={240} width={452} height={112} rx={12}
            fill={`color-mix(in srgb, ${FLOOR_COLORS[0]} 14%, var(--card))`} stroke={FLOOR_COLORS[0]} strokeWidth={2}
          />
          <Lbl x={300} y={272} size={38} weight={700} fill={FLOOR_COLORS[0]} anchor="middle">
            {L.bareMessage}
          </Lbl>
          <Lbl x={300} y={326} size={38} fill="var(--ink-2)" anchor="middle">
            {L.asWritten}
          </Lbl>
          <Check x={560} y={290} size={38} color={FLOOR_COLORS[0]} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.35 }}>
          <Chip x={300} y={505} label={L.decapsChip} color="var(--mod-networking)" fontSize={38} h={54} w={520} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.decapsHint} />
        {L.rowsUp.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}
