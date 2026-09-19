"use client";

/* ============================================================
   M25 — Deep-dive content sections
   نظرة عامة / تشبيه / المصطلحات / في الواقع — rendered from
   the concept record in one start-aligned reading column.
   Latin tokens stay Latin (per-glyph chain); Arabic typography
   laws enforced (1.85–1.9 leading, zero letter-spacing).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Lightbulb, KeyRound, Globe2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ConceptContent } from "@/content/types";

export function DeepDive({ content, dict }: { content: ConceptContent; dict: Dictionary }) {
  const sections = [
    { id: "overview", icon: BookOpen, title: dict.concept.overview },
    { id: "analogy", icon: Lightbulb, title: dict.concept.analogy },
    { id: "terms", icon: KeyRound, title: dict.concept.keyTerms },
    { id: "real-world", icon: Globe2, title: dict.concept.realWorld },
  ];
  return (
    <div className="reading-column mx-auto w-full space-y-10">
      {sections.map((sec, i) => (
        <motion.section
          key={sec.id}
          id={sec.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="flex items-center gap-2.5 font-serif text-xl font-bold text-[var(--ink)] sm:text-2xl">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-deep)]">
              <sec.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            {sec.title}
          </h2>

          {sec.id === "overview" ? (
            <div className="mt-4 space-y-4 text-start">
              {content.overview.map((p, j) => (
                <p key={j} className="text-[16px] leading-[1.9] text-[var(--ink-2)]">
                  {p}
                </p>
              ))}
            </div>
          ) : null}

          {sec.id === "analogy" ? (
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent-tint)]/60 p-5 sm:p-6">
              <span className="absolute inset-y-0 start-0 w-[3px] bg-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-serif text-lg font-bold text-[var(--ink)]">{content.analogy.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.9] text-[var(--ink-2)]">{content.analogy.text}</p>
            </div>
          ) : null}

          {sec.id === "terms" ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {content.keyTerms.map((t) => (
                <div
                  key={t.term}
                  className="group rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--ink)]">{t.ar}</span>
                    <span dir="ltr" className="lat-token rounded-md bg-[var(--panel)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-2)]">
                      {t.term}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-[1.85] text-[var(--ink-2)]">{t.definition}</p>
                </div>
              ))}
            </div>
          ) : null}

          {sec.id === "real-world" ? (
            <ol className="mt-4 space-y-3">
              {content.realWorld.map((fact, j) => (
                <li key={j} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--accent-tint)] font-mono text-sm font-bold text-[var(--accent-deep)]"
                  >
                    {j + 1}
                  </span>
                  <span className="sr-only">{`${dict.concept.fact} ${j + 1}: `}</span>
                  <p className="pt-1 text-[15px] leading-[1.85] text-[var(--ink-2)]">{fact}</p>
                </li>
              ))}
            </ol>
          ) : null}
        </motion.section>
      ))}
    </div>
  );
}
