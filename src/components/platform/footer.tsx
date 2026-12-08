"use client";

/* ============================================================
   Footer — editorial sign-off with the house motto.
   (inventory #41 / VLM centering finding): the block is
   centered on an explicit GRID (justify-items-center) instead of a
   flex column — same visual result, but the centering is now
   declarative grid truth, not axis behavior, and survives future
   row additions. Measured dead-center (720/720 @1440, AR+EN).

   Open-source + legal rows (Dec 2026): the "contributions welcome"
   line with the GitHub + contribute actions, then one wrapping row
   of plain links (Impressum, privacy, licence, notices, issues).
   Links ride --ink-2 (AA-ink law); every target is ≥ 44 px tall on
   touch (py-2.5 + 12–14 px text). The footer still carries NO dir
   attribute of its own — direction comes from the document.
   External links open in a new tab with rel=noopener noreferrer.
   Phone: pb-24 keeps the last row clear of the bottom-start feedback
   FAB at scroll end (FAB zoning law); sm+ returns to py-8.
   ============================================================ */

import React from "react";
import Link from "next/link";
import { Github, HeartHandshake } from "lucide-react";
import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
import { useLangStore } from "@/stores/platform";
import { localePath } from "@/lib/i18n/locale-path";
import { CONTRIBUTING_URL, ISSUES_URL, LICENSE_URL, NOTICES_URL, REPO_URL } from "@/lib/legal/texts";
import { DeepWireMark } from "./deepwire-mark";

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;
const LINK =
  "inline-flex min-h-11 items-center rounded-md px-2 text-[13px] text-[var(--ink-2)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
const PILL =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--hairline)] px-4 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export function Footer() {
  /* UI strings from the provider context instead of the
     eager dict(lang) shim (keeps en.ts off the /ar initial graph).
     lang stays subscribed only for parity with the pre-split chrome. */
  useLangStore((s) => s.lang);
  const d = useCatalog().ui;
  const locale = useCatalogLocale();
  const f = d.footer;
  return (
    <footer className="mt-auto border-t border-[var(--hairline)] bg-[var(--panel)]">
      <div className="mx-auto grid w-full max-w-6xl justify-items-center gap-3 px-4 pt-8 pb-24 text-center sm:px-6 sm:pb-8">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--ink)] text-[var(--bg)]">
          <DeepWireMark className="h-6 w-6" />
        </span>
        <p className="font-serif text-lg font-bold text-[var(--ink)]">{f.tagline}</p>

        <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-2)]">{f.openSource}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <a href={REPO_URL} {...EXT} className={PILL}>
            <Github className="h-4 w-4" aria-hidden="true" />
            {f.github}
          </a>
          <a href={CONTRIBUTING_URL} {...EXT} className={PILL}>
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            {f.contribute}
          </a>
        </div>

        <nav aria-label={f.linksAria} className="flex flex-wrap justify-center gap-x-1">
          <Link href={localePath(locale, "/impressum")} className={LINK}>
            {f.impressum}
          </Link>
          <Link href={localePath(locale, "/privacy")} className={LINK}>
            {f.privacy}
          </Link>
          <a href={LICENSE_URL} {...EXT} className={LINK}>
            {f.license}
          </a>
          <a href={NOTICES_URL} {...EXT} className={LINK}>
            {f.notices}
          </a>
          <a href={ISSUES_URL} {...EXT} className={LINK}>
            {f.reportIssue}
          </a>
        </nav>

        <p className="text-xs text-[var(--ink-3)]">
          {f.rights} · {f.madeWith} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
