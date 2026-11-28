"use client";

/* ============================================================
   Dns scene — MOBILE step views (L13; ORDERS 17:11 phone scenes
   lane, w3). See dns-scene-mobile.tsx for the contract. Five
   authored vertical compositions in the desktop 960×540 viewBox
   (rendered ≈ 340 px wide at 390, scale ≈ 0.354): every in-SVG
   label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND ≥ 12.3 px at
   360 (the P1 row for dns failed in the shrunk-desktop 4.6 px
   class — this composition replaces the desktop stage below
   640). The teaching panel is HTML at 12–16 CSS px (MPanel/
   MHint/MRow from robotics/rb-mobile-stage — the shared, label-
   agnostic primitives). All prose comes from dns-labels.ts
   (existing keys only, AR first); mixed Arabic+Latin strings
   (".com", "example.com") ride MixedLbl — per-string direction
   + isolate, the Q3.5 contract.

   The desktop's five steps keep their causal truth here:
   s1 name→address, s2 the resolver's three questions,
   s3 root refers → TLD, s4 the authoritative answer,
   s5 the cache payoff (TTL). The steps are read-only (the
   stepper is app chrome): no interactive targets, so the
   44 px tap law has no surface — same as the robotics M-steps.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, MixedLbl } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { SCENE_EASE as EASE } from "../motion";
import type { DNSLabels } from "./dns-labels";

/* FL63 (w6d, ORDERS 23:45): the R6 display boundary, dns-local — AR prose
   numerals are Arabic-Indic (the nat arNum / w8b GAP-3 idiom), EN Latin.
   Built from code points (the no-arabic-literals law). IP:port tokens
   NEVER pass through here — one digit system per token. */
const qNum = (n: number, lang: "ar" | "en"): string => {
  const s = String(n);
  if (lang !== "ar") return s;
  return s.replace(/[0-9]/g, (d) => String.fromCharCode(0x0660 + Number(d)));
};

const NET = "var(--mod-networking)";
const RB = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";
const GREEN = "var(--net-green)";

/* ---------- Step 1: name → address ---------- */

export function MStepName({ labels: L }: { labels: DNSLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the name chip and the unknown address */}
        <Chip x={250} y={130} label="example.com" color={NET} fontSize={38} h={64} w={420} />
        <Lbl x={480} y={130} size={44} fill="var(--ink-2)">
          ?
        </Lbl>
        <Chip x={730} y={130} label="93.184.216.34" color={NET} fontSize={38} h={64} w={440} />
        {/* your device ↔ the server it wants to reach */}
        <Device x={250} y={300} kind="laptop" color={NET} scale={2.2} keyGlyph />
        <Wire d="M 370 300 C 470 300 540 300 610 300" color="var(--ink-3)" width={2.6} flow flowSpeed={4.5} glowClass="dw-glow-networking" />
        <Device x={730} y={300} kind="server" color={RB} scale={2.2} />
        <Lbl x={250} y={406} size={38} weight={700} fill="var(--ink)">
          {L.browser}
        </Lbl>
        <Lbl x={730} y={406} size={38} weight={700} fill="var(--ink)">
          {L.host}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.nameHint} />
        <MHint text={L.whyText} />
        <MRow label={L.browser} value="example.com" color={NET} />
        <MRow label={L.host} value="93.184.216.34" color={RB} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the resolver's three questions ---------- */

export function MStepChain({ labels: L }: { labels: DNSLabels }) {
  const qs = [L.q1, L.q2, L.q3];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* D20 phone fit (w6d, ORDERS IM 10:32): the stage line-up is
            re-tiered so the chain readout AND all THREE question rows fit
            the 390 stage band — the D20 frames (b47b423a) showed row 3
            (EN also row 2) cut by the stage card's bottom edge, and the
            shot-list's «٣ ← ٢ ← ١» readout drawn on NO 390 frame (the
            panel row docks below the narration card's visible band).
            Tiers: readout y=30 → hub y=132 (scale 2.2→1.8, the s4/s5
            pattern) → labels y=204 → rows y=236 pitch 62 band 56 (the
            dns-scene law's band pin moves 70→56 with the ordered fit;
            the 840 u span + number-column pins unchanged); the recursion
            label + its outward arrow move to the top-right (x 780, y 84)
            clear of the readout's x-run (128..592). */}
        {/* the chain readout drawn ON THE STAGE (the D20 shot-list S2
            acceptance line). Visual order: AR ٣ ← ٢ ← ١ — ١ RIGHTMOST,
            the RTL reading start, arrows pointing the reading direction
            (the r2-pinned bidi convention, questionsValue); EN 1 → 2 → 3
            leftmost-first. Digits ride the qNum boundary (code points);
            the arrows are PATHS so no text glyph rides the L4 census. */}
        <g data-dw-dns-readout="">
          {/* slot digits are lang-dependent: AR lays ٣ ٢ ١ (١ rightmost),
              EN lays 1 2 3 (1 leftmost) — the same three chain nodes in
              each locale's reading order */}
          <text x={140} y={30} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
            {qNum(L.lang === "ar" ? 3 : 1, L.lang)}
          </text>
          <text x={360} y={30} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
            {qNum(2, L.lang)}
          </text>
          <text x={580} y={30} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
            {qNum(L.lang === "ar" ? 1 : 3, L.lang)}
          </text>
          {(L.lang === "ar" ? [
            <path key="a1" d="M 288 30 L 226 30" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
            <path key="a2" d="M 232 22 L 220 30 L 232 38" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
            <path key="a3" d="M 508 30 L 446 30" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
            <path key="a4" d="M 452 22 L 440 30 L 452 38" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
          ] : [
            <path key="a1" d="M 212 30 L 274 30" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
            <path key="a2" d="M 268 22 L 280 30 L 268 38" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
            <path key="a3" d="M 432 30 L 494 30" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
            <path key="a4" d="M 488 22 L 500 30 L 488 38" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />,
          ])}
        </g>
        {/* the recursion: the resolver walks the chain for you — label
            rides under its outward arrow, right of the readout's x-run */}
        <path d="M 640 58 C 700 26 760 18 834 24" fill="none" stroke={VIOLET} strokeWidth={2.6} strokeDasharray="7 7" />
        <path d="M 820 16 L 836 24 L 820 34" fill="none" stroke={VIOLET} strokeWidth={2.6} strokeLinecap="round" />
        <MixedLbl x={780} y={84} size={38} fill={VIOLET} text={L.recursion} />
        {/* the resolver hub: browser asks, resolver works for you */}
        <Device x={150} y={132} kind="laptop" color={NET} scale={1.8} keyGlyph />
        <Wire d="M 270 132 C 350 132 420 132 460 132" color="var(--ink-3)" width={2.6} flow flowSpeed={4} glowClass="dw-glow-networking" />
        <Device x={570} y={132} kind="server" color={CYAN} scale={1.8} />
        <Lbl x={150} y={204} size={38} weight={700} fill="var(--ink)">
          {L.browser}
        </Lbl>
        <Lbl x={570} y={204} size={38} weight={700} fill="var(--ink)">
          {L.resolver}
        </Lbl>
        {/* the three questions, one row each (data-dw-dns-row: the
            dns-phone-fit law's probe surface — inert markers) */}
        {qs.map((q, i) => {
          const y = 236 + i * 62;
          return (
            <motion.g
              key={i}
              data-dw-dns-row={i + 1}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.14, ...EASE }}
            >
              <rect x={60} y={y} width={840} height={56} rx={14} fill={`color-mix(in srgb, ${CYAN} 8%, var(--card))`} stroke={CYAN} strokeWidth={2.2} />
              {/* the numbered badge circles are GONE (the w4 0310Z finding
                  3: Dot@115,{335,415,495} sat 55×55 u ON these row rects —
                  the mac-address s1 row-bullet class, removed there in the
                  18c769e8 era): the row's cyan stroke + the bare cyan number
                  + the question carry the chain-node identity */}
              <text x={115} y={y + 35} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
                {qNum(i + 1, L.lang)}
              </text>
              <MixedLbl x={545} y={y + 35} size={38} fill="var(--ink)" text={q} />
            </motion.g>
          );
        })}
      </MStage>
      <MPanel>
        <MHint text={L.chainHint} />
        <MRow label={L.questions} value={L.questionsValue} color={CYAN} />
        {L.rowsChain.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: root refers → TLD ---------- */

export function MStepRoot({ labels: L }: { labels: DNSLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the chain, top → bottom: resolver → root → .com — D20 phone
            fit (w6d): the chain compresses (100→68, 300→224, 490→388) so
            the referral target node fits the 390 stage band — the D20
            frames cut it at the stage card's bottom edge */}
        <Device x={200} y={68} kind="server" color={CYAN} scale={1.6} />
        <Lbl x={560} y={68} size={38} weight={700} fill="var(--ink)">
          {L.resolver}
        </Lbl>
        <Wire d="M 200 106 C 200 136 200 160 200 186" color={AMBER} width={2.6} flow flowSpeed={5} glowClass="dw-glow-amber" />
        <Device x={200} y={224} kind="server" color={AMBER} scale={1.6} />
        <Lbl x={560} y={224} size={38} weight={700} fill="var(--ink)">
          {L.root}
        </Lbl>
        <Chip x={830} y={224} label=".com ?" color={AMBER} fontSize={38} h={56} w={200} />
        {/* the referral: root never answers — it points */}
        <path d="M 200 262 L 200 340" fill="none" stroke={VIOLET} strokeWidth={2.6} strokeDasharray="7 7" />
        <path d="M 192 328 L 200 344 L 208 328" fill="none" stroke={VIOLET} strokeWidth={2.6} strokeLinecap="round" />
        <MixedLbl x={560} y={304} size={38} fill={VIOLET} text={L.referral} />
        {/* data-dw-dns-tld: the referral's target node — the dns-phone-fit
            law's probe surface (inert marker) */}
        <g data-dw-dns-tld="">
          <Device x={200} y={388} kind="server" color={VIOLET} scale={1.6} />
          <MixedLbl x={560} y={388} size={38} weight={700} fill="var(--ink)" text={L.tld} />
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.rootNoteText} />
        <MHint text={L.rootHint} />
        {L.rowsRoot.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the authoritative answer ---------- */

export function MStepAuth({ labels: L }: { labels: DNSLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* FL1 s4fit + the w6d follow-up (dns-phone-fit F4, Director IM
            16:20 carrying the disclosed finding back): the EN 390 band
            (424 px, 434.6 u) left the return pill 0.9 px of air — the
            whole stack lifts a further 12 u (chip 52→40, devices
            120→108, labels 196→184, card 232→220, rows 268/326→256/314,
            return row 404→392): every internal gap preserved (the 58 u
            row rhythm, the 16 u card→pill gap, the 16 u stroke
            setback), the pill bottoms at 420 u = 5.1 px air. */}
        <Chip x={455} y={40} label="example.com ?" color={GREEN} fontSize={38} h={60} w={420} />
        {/* the last query, and the server that owns the record */}
        <Device x={170} y={108} kind="server" color={CYAN} scale={1.8} />
        <Wire d="M 280 108 C 380 108 480 108 620 108" color={GREEN} width={2.6} flow flowSpeed={3.5} glowClass="dw-glow-green" />
        <Device x={740} y={108} kind="db" color={GREEN} scale={1.8} />
        <Lbl x={170} y={184} size={38} weight={700} fill="var(--ink)">
          {L.resolver}
        </Lbl>
        <Lbl x={740} y={184} size={38} weight={700} fill="var(--ink)">
          {L.auth}
        </Lbl>
        {/* the A record card — FL1 (§1 box 2): the two rows were 7 u
            apart centre-to-centre at 38/40 u text (the glyph boxes
            intruded ~2 px at 360); the card grows 8 u and the rows
            split to a 58 u rhythm. FL1 s4fit (ORDERS 08:18): the whole
            block lifted 48 u; the w6d F4 follow-up lifts it a further
            12 u (60 total) — the rows keep the 58 u rhythm. */}
        <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
          <rect x={60} y={220} width={840} height={128} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
          <MixedLbl x={480} y={256} size={38} fill="var(--ink-2)" text={L.recordType} />
          <MixedLbl x={480} y={314} size={40} weight={600} fill={GREEN} text={L.recordValue} />
        </motion.g>
        {/* the answer rides back — ORDERS 04:45 fix: the return stroke
            BREAKS behind the pill instead of striking through the label
            (§1 "No label crosses a line"): two segments stop 16 u short
            of the pill box on each side and paint before it. FL1 s4fit:
            the row lifted 470 → 404; the F4 follow-up: 404 → 392. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
          <path d="M 692 392 L 666 392" stroke={CYAN} strokeWidth={2.6} fill="none" strokeDasharray="7 7" />
          <path d="M 274 392 L 248 392" stroke={CYAN} strokeWidth={2.6} fill="none" strokeDasharray="7 7" />
          <path d="M 264 384 L 248 392 L 264 400" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />
          {/* data-dw-dns-return: the dns-phone-fit law's F4 probe surface
              (inert marker, the w6d follow-up slice) */}
          <g data-dw-dns-return="">
            <Chip x={470} y={392} label="93.184.216.34" color={CYAN} fontSize={38} h={56} w={360} lift />
          </g>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.authHint} />
        <MRow label={L.recordType} value={L.recordValue} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: the cache payoff ---------- */

export function MStepCache({ labels: L }: { labels: DNSLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the cache card the resolver keeps — FL1 s5 addendum: the card
            grows 100 → 124 and the two labels space out (baselines
            62/104 → 54/116): the size-38 boxes overlapped ~3 px page and
            the card→server stub (M 640 145 L 640 124, sw 2.2) grazed the
            record pill's bottom edge — the stub drops (the grown card
            closes the gap it bridged). Text and colors unchanged. */}
        <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }}
          style={{ transformOrigin: "570px 86px" }}>
          <rect x={260} y={24} width={620} height={124} rx={14} fill="var(--card)" stroke={AMBER} strokeWidth={2.4} />
          <Lbl x={570} y={54} size={38} fill="var(--ink-2)">
            {L.cache}
          </Lbl>
          <MixedLbl x={570} y={116} size={38} weight={600} fill={AMBER} text="example.com · 93.184.216.34" />
        </motion.g>
        {/* browser ↔ resolver, again — but this time it answers instantly */}
        <Device x={200} y={200} kind="laptop" color={NET} scale={1.8} keyGlyph />
        <Wire d="M 310 200 C 400 200 480 200 560 200" color="var(--ink-3)" width={2.6} flow flowSpeed={4} glowClass="dw-glow-networking" />
        <Device x={640} y={200} kind="server" color={CYAN} scale={1.8} />
        <Lbl x={200} y={310} size={38} weight={700} fill="var(--ink)">
          {L.browser}
        </Lbl>
        <Lbl x={640} y={310} size={38} weight={700} fill="var(--ink)">
          {L.resolver}
        </Lbl>
        {/* the TTL governs how long the memory holds — data-dw-dns-ttl:
            the dns-phone-fit law's F5 probe surface (inert marker).
            F5 (the w6d follow-up): the EN 390 band cut the chip's probe
            box by 5.4 px — the chip lifts 420→388 (the rest of the
            composition untouched; 29 u clear of the labels row):
            bottom 418 u = 5.8 px air. */}
        <g data-dw-dns-ttl="">
          <Chip x={480} y={388} label="TTL 3600s" color={AMBER} fontSize={38} h={60} w={420} />
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.cacheHint} />
        <MRow label={L.cache} value="example.com · 93.184.216.34" color={AMBER} />
      </MPanel>
    </motion.div>
  );
}
