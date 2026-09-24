"use client";

/* ============================================================
   M32 — dns guided scene (960×540)
   The recursive resolution chain with causal truth:
   a response departs exactly when its request arrives.
   Named elements: Browser, Resolver, RootServer, TldServer,
   AuthServer, QueryPkt, ResponsePkt, RecordCard.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check, Aura, MixedLbl } from "../shared";
import type { GuidedSceneProps } from "../registry";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

/* shared layout: resolver center-left, chain on right */
const R_BROWSER = { x: 150, y: 420 };
const R_RESOLVER = { x: 420, y: 420 };
const R_ROOT = { x: 790, y: 140 };
const R_TLD = { x: 790, y: 300 };
const R_AUTH = { x: 790, y: 460 };

export function DnsScene({ step, labels }: GuidedSceneProps) {
  return (
    <Scene title={labels.title} dwg="DWG NET-02 · DNS RESOLUTION" accentVar="var(--mod-networking)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {step === 0 ? <StepName labels={labels} /> : null}
      {step === 1 ? <StepChain labels={labels} /> : null}
      {step === 2 ? <StepRoot labels={labels} /> : null}
      {step === 3 ? <StepAuth labels={labels} /> : null}
      {step === 4 ? <StepCache labels={labels} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: name → address ---------- */

function StepName({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={300} y={330} kind="laptop" label={labels.browser} color="var(--mod-networking)" scale={1.6} keyGlyph />
      <Device x={650} y={330} kind="server" label={labels.host} color="var(--mod-robotics)" scale={1.6} />
      {/* domain chip above browser */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "300px 200px" }}>
        <Chip x={300} y={200} label="example.com" color="var(--net-violet)" fontSize={16} h={34} />
      </motion.g>
      {/* question mark between the chip and the server */}
      <Lbl x={480} y={200} size={22} fill="var(--ink-2)">
        ?
      </Lbl>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <Chip x={650} y={200} label="93.184.216.34" color="var(--mod-networking)" fontSize={15} h={32} />
      </motion.g>
      <Lbl x={480} y={140} size={15} fill="var(--ink-2)">
        {labels.nameHint}
      </Lbl>
      <Note x={330} y={424} w={300} title={labels.why} lines={[labels.whyText]} color="var(--net-violet)" />
    </motion.g>
  );
}

/* ---------- Step 2: the query chain ---------- */

function StepChain({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* Step 8 — active hub aura behind the resolver */}
      <Aura x={R_RESOLVER.x} y={R_RESOLVER.y} r={56} color="var(--net-cyan)" />
      <Device x={R_BROWSER.x} y={R_BROWSER.y} kind="laptop" label={labels.browser} color="var(--mod-networking)" />
      <Device x={R_RESOLVER.x} y={R_RESOLVER.y} kind="server" label={labels.resolver} color="var(--net-cyan)" />
      <Wire d={`M ${R_BROWSER.x + 40} ${R_BROWSER.y} L ${R_RESOLVER.x - 46} ${R_RESOLVER.y}`} color="var(--ink-3)" flow flowSpeed={4} glowClass="dw-glow-net" />
      {/* three-question card */}
      <Note x={190} y={230} w={260} title={labels.questions} lines={[labels.q1, labels.q2, labels.q3]} color="var(--net-cyan)" />
      {/* chain arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <path d="M 500 300 C 600 280 680 240 740 200" fill="none" stroke="var(--net-violet)" strokeWidth={2} strokeDasharray="6 6" />
        <path d="M 732 196 L 744 192 L 738 204" fill="none" stroke="var(--net-violet)" strokeWidth={2} />
        <Lbl x={600} y={250} size={14} fill="var(--net-violet)">
          {labels.recursion}
        </Lbl>
      </motion.g>
      <Lbl x={480} y={130} size={15} fill="var(--ink-2)">
        {labels.chainHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: root & TLD ---------- */

function StepRoot({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={R_RESOLVER.x - 100} y={300} kind="server" label={labels.resolver} color="var(--net-cyan)" />
      <Device x={R_ROOT.x} y={R_ROOT.y} kind="server" label={labels.root} color="var(--net-amber)" />
      <Device x={R_TLD.x} y={R_TLD.y} kind="server" label={labels.tld} color="var(--net-violet)" />
      {/* query to root */}
      <Wire d={`M ${R_RESOLVER.x - 60} 280 C 650 220 700 180 ${R_ROOT.x - 44} ${R_ROOT.y}`} color="var(--net-amber)" flow flowSpeed={5} glowClass="dw-glow-amber" />
      {/* root answers: "ask .com" */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Chip x={620} y={180} label=".com ?" color="var(--net-amber)" fontSize={14} lift />
      </motion.g>
      {/* root → TLD referral */}
      <motion.path
        d={`M ${R_ROOT.x} ${R_ROOT.y + 40} L ${R_TLD.x} ${R_TLD.y - 44}`}
        stroke="var(--net-violet)"
        strokeWidth={2}
        fill="none"
        strokeDasharray="6 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.4 }}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.3 }}>
        {/* Q3.5: MixedLbl isolates ".com" as an LTR mono island — the
            dot can no longer glue to the Arabic word (R7.1/R7.2) */}
        <MixedLbl x={700} y={218} size={14} fill="var(--net-violet)" text={labels.referral} />
      </motion.g>
      <Note x={140} y={140} w={280} title={labels.rootNote} lines={[labels.rootNoteText]} color="var(--net-amber)" />
      <Lbl x={480} y={520} size={15} fill="var(--ink-2)">
        {labels.rootHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: authoritative answer ---------- */

function StepAuth({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={200} y={300} kind="server" label={labels.resolver} color="var(--net-cyan)" />
      <Device x={700} y={300} kind="db" label={labels.auth} color="var(--net-green)" scale={1.5} />
      {/* query → */}
      <Wire d="M 260 300 L 640 300" color="var(--net-green)" flow flowSpeed={3.5} glowClass="dw-glow-green" />
      <Chip x={450} y={264} label="example.com ?" color="var(--net-green)" fontSize={14} />
      {/* A record card on the server — Step 8: payoff aura + lift */}
      <Aura x={700} y={212} r={72} color="var(--net-green)" pulse={false} />
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={560} y={170} width={280} height={84} rx={12} fill="var(--card)" stroke="var(--net-green)" strokeWidth={1.6} className="dw-elev" />
        <Lbl x={700} y={198} size={13} fill="var(--ink-2)">
          {labels.recordType}
        </Lbl>
        <text x={700} y={230} className="svg-lbl" fontSize={17} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--net-green)">
          example.com → 93.184.216.34
        </text>
      </motion.g>
      {/* answer ← */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.4 }}>
        <Chip x={450} y={336} label="93.184.216.34" color="var(--net-cyan)" fontSize={14} lift />
        <path d="M 620 336 L 290 336" stroke="var(--net-cyan)" strokeWidth={2} fill="none" markerEnd="none" strokeDasharray="6 6" />
        <path d="M 298 330 L 284 336 L 298 342" fill="none" stroke="var(--net-cyan)" strokeWidth={2} />
      </motion.g>
      <Check x={870} y={300} size={22} color="var(--net-green)" />
      <Lbl x={480} y={430} size={15} fill="var(--ink-2)">
        {labels.authHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: cache ---------- */

function StepCache({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={220} y={300} kind="laptop" label={labels.browser} color="var(--mod-networking)" scale={1.4} />
      <Device x={520} y={300} kind="server" label={labels.resolver} color="var(--net-cyan)" />
      {/* cache drawer — Step 8: payoff aura + lift */}
      <Aura x={520} y={183} r={70} color="var(--net-amber)" pulse={false} />
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "520px 180px" }}>
        <rect x={380} y={140} width={280} height={86} rx={12} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.6} className="dw-elev" />
        <Lbl x={520} y={168} size={13} fill="var(--ink-2)">
          {labels.cache}
        </Lbl>
        <text x={520} y={200} className="svg-lbl" fontSize={16} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--net-amber)">
          example.com · 93.184.216.34
        </text>
      </motion.g>
      <line x1={520} y1={226} x2={520} y2={262} stroke="var(--net-amber)" strokeWidth={1.4} strokeDasharray="3 5" />
      {/* instant answer path (short, bold) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <Chip x={370} y={400} label="TTL 3600s" color="var(--net-amber)" fontSize={14} />
        <Lbl x={480} y={440} size={15} fill="var(--ink-2)">
          {labels.cacheHint}
        </Lbl>
      </motion.g>
      <Check x={760} y={180} size={22} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- labels ---------- */

export interface DNSLabels {
  title: string;
  browser: string;
  host: string;
  nameHint: string;
  why: string;
  whyText: string;
  resolver: string;
  questions: string;
  q1: string;
  q2: string;
  q3: string;
  chainHint: string;
  recursion: string;
  root: string;
  tld: string;
  referral: string;
  rootNote: string;
  rootNoteText: string;
  rootHint: string;
  auth: string;
  recordType: string;
  authHint: string;
  cache: string;
  cacheHint: string;
}

export const DNS_SCENE_LABELS: Record<"ar" | "en", DNSLabels> = {
  ar: {
    title: "نظام أسماء النطاقات DNS",
    browser: "المتصفح",
    host: "الخادم",
    nameHint: "نتصفح بالأسماء، لكن الشبكة تعمل بالعناوين",
    why: "لماذا؟",
    whyText: "البشر يحفظون الأسماء، والموجِّهات تفهم الأرقام فقط — DNS هو المترجم بينهما.",
    resolver: "المحلِّل (Resolver)",
    questions: "ثلاثة أسئلة متتالية",
    q1: "من يعرف نطاق .com ؟",
    q2: "من يعرف example.com ؟",
    q3: "ما عنوانه؟",
    chainHint: "سلسلة كاملة من الاستعلامات تجري خلف زيارةٍ واحدة لموقع",
    recursion: "استعلام تِكراري",
    root: "الخادم الجذري",
    tld: "خادم .com",
    referral: "إحالة إلى خادم .com",
    rootNote: "الخادم الجذري",
    rootNoteText: "لا يعرف العنوان النهائي — لكنه يعرف من يسأل عنه دائمًا.",
    rootHint: "الجذر يُحيل، والخادم المرجعي هو من يجيب",
    auth: "الخادم المرجعي",
    recordType: "سجل نوع A",
    authHint: "الخادم المرجعي هو المالك الرسمي للسجل — إجابته نهائية",
    cache: "الذاكرة المؤقتة (Cache)",
    cacheHint: "الاستعلام الثاني عن الاسم نفسه يُجاب فورًا من الذاكرة قبل انتهاء مدة TTL",
  },
  en: {
    title: "The Domain Name System (DNS)",
    browser: "Browser",
    host: "Server",
    nameHint: "We browse by names, but the network speaks addresses",
    why: "Why?",
    whyText: "Humans remember names while routers understand numbers — DNS translates between them.",
    resolver: "Resolver",
    questions: "Three questions in sequence",
    q1: "Who knows the .com domain?",
    q2: "Who knows example.com?",
    q3: "What is its address?",
    chainHint: "A whole chain of queries runs behind a single site visit",
    recursion: "Recursive query",
    root: "Root server",
    tld: ".com server",
    referral: "Referral to the .com server",
    rootNote: "The root server",
    rootNoteText: "It never knows the final address — but it always knows who to ask.",
    rootHint: "The root refers; the authoritative server answers",
    auth: "Authoritative server",
    recordType: "A-type record",
    authHint: "The authoritative server owns the record — its answer is final",
    cache: "Cache",
    cacheHint: "A second lookup for the same name is answered instantly from cache until TTL expires",
  },
};
