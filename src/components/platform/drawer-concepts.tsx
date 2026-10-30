"use client";

/* ============================================================
   NAV-w8 §4.2 — the mobile drawer's concept quick-list.
   FINISH-LINE §4: "From the home page, any concept takes at
   most 2 taps." On a phone the header tabs live in the drawer,
   and a drawer module tab closes the sheet before the learner
   can tap a journey card — 3 taps. These rows navigate STRAIGHT
   to the canonical concept route, so the phone path is:
   open drawer (tap 1) → concept row (tap 2). Every concept,
   phone and desktop.

   P1 phone-only laws kept: every row server-renders and a
   phone-hidden concept leaves the PHONE list via max-md:hidden
   (no JS viewport sniffing); at md+ the full sequence is listed.
   Rows are real <a href> links — deep-linkable, keyboard- and
   crawler-reachable — and ≥ 44 px tall for thumbs.
   ============================================================ */

import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { isPhoneHidden, moduleSequence } from "@/content/modules";
import type { ModuleId } from "@/content/types";
import { CONCEPT_SEEDS } from "@/content/seeds";
import { localeConceptPath, type Locale } from "@/lib/i18n/locale-path";

export function DrawerConcepts({
  moduleId,
  lang,
  phoneGone,
  onNavigate,
}: {
  moduleId: ModuleId;
  lang: Locale;
  /** fully phone-hidden course → the whole list leaves the phone view only */
  phoneGone?: boolean;
  onNavigate: () => void;
}) {
  /* NAV-w8: navigation is EXPLICIT (router.push), never the anchor's default
     action — the onClick closes the drawer, and an unmounted <a> can cancel
     a default navigation mid-dispatch. The href stays for crawlers, the
     keyboard and no-JS deep links. */
  const router = useRouter();
  return (
    <div className={`mt-1 space-y-1 ${phoneGone ? "max-md:hidden" : ""}`}>
      {moduleSequence(moduleId).map((id) => {
        const seed = CONCEPT_SEEDS[id];
        if (!seed) return null;
        const hidden = isPhoneHidden(id);
        return (
          <a
            key={id}
            href={localeConceptPath(lang, id)}
            onClick={(e) => {
              e.preventDefault();
              router.push(localeConceptPath(lang, id));
              onNavigate();
            }}
            className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-start text-[13px] font-semibold text-[var(--ink-2)] transition-colors hover:bg-[var(--panel)] hover:text-[var(--ink)] ${
              hidden ? "max-md:hidden" : ""
            }`}
          >
            <span className="truncate">{lang === "ar" ? seed.title : seed.titleEn}</span>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 text-[var(--ink-3)] rtl:-scale-x-100"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  );
}
