/* ============================================================
   LegalPage — Impressum + privacy renderer (server component).

   Renders the page-locale text (AR/EN) and, below it, the German
   text in a <details> block (the binding version for a site run
   from Germany). Copy lives in src/lib/legal/texts.ts; this file
   holds layout only. The site header is deliberately NOT used:
   a slim back-link bar keeps these pages light and independent.
   Missing operator fields render as dashed placeholders so an
   unfinished Impressum is visible, never silently blank.
   ============================================================ */

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n/locale-path";
import {
  DE_UI,
  LEGAL_UI,
  LEGAL_UPDATED,
  operatorField,
  type LegalDoc,
  type LegalLocale,
} from "@/lib/legal/texts";
import { DeepWireMark } from "./deepwire-mark";
import { Footer } from "./footer";

function OperatorBlock({ locale, country, emailLabel }: { locale: LegalLocale; country: string; emailLabel: string }) {
  const rows = (["name", "street", "city"] as const).map((k) => ({ k, ...operatorField(k, locale) }));
  const email = operatorField("email", locale);
  return (
    <address className="not-italic leading-loose text-[var(--ink)]">
      {rows.map((r) => (
        <span key={r.k} className={`block ${r.missing ? "w-fit rounded border border-dashed border-[var(--ink-2)] px-1.5 text-[var(--ink-2)]" : ""}`} data-legal-placeholder={r.missing ? "" : undefined}>
          {r.text}
        </span>
      ))}
      <span className="block">{country}</span>
      <span className="mt-2 block">
        {emailLabel}:{" "}
        {email.missing ? (
          <span className="rounded border border-dashed border-[var(--ink-2)] px-1.5 text-[var(--ink-2)]" data-legal-placeholder="">
            {email.text}
          </span>
        ) : (
          <a className="text-[var(--ink)] underline underline-offset-4" href={`mailto:${email.text}`}>
            {email.text}
          </a>
        )}
      </span>
    </address>
  );
}

function DocBody({ doc, locale, country, emailLabel }: { doc: LegalDoc; locale: LegalLocale; country: string; emailLabel: string }) {
  return (
    <div className="grid gap-7">
      {doc.sections.map((s) => (
        <section key={s.heading} className="grid gap-2.5">
          <h2 className="font-serif text-lg font-bold text-[var(--ink)]">{s.heading}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p.slice(0, 40)} className="text-[15px] leading-loose text-[var(--ink-2)]">
              {p}
            </p>
          ))}
          {s.operator ? <OperatorBlock locale={locale} country={country} emailLabel={emailLabel} /> : null}
          {s.links?.length ? (
            <ul className="flex flex-wrap gap-x-4">
              {s.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-sm text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

export function LegalPage({ locale, docs }: { locale: Locale; docs: Record<LegalLocale, LegalDoc> }) {
  const ui = LEGAL_UI[locale];
  const doc = docs[locale];
  const de = docs.de;
  const Back = locale === "ar" ? ArrowRight : ArrowLeft;
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <div className="border-b border-[var(--hairline)]">
        <div className="mx-auto flex w-full max-w-3xl items-center px-4 sm:px-6">
          <Link
            href={localePath(locale, "/")}
            className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Back className="h-4 w-4" aria-hidden="true" />
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--ink)] text-[var(--bg)]">
              <DeepWireMark className="h-5 w-5" />
            </span>
            {ui.backHome}
          </Link>
        </div>
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <article className="grid gap-8">
          <header className="grid gap-3">
            <h1 className="font-serif text-3xl font-bold text-[var(--ink)]">{doc.title}</h1>
            <p className="text-base leading-loose text-[var(--ink-2)]">{doc.lead}</p>
            <p className="text-xs text-[var(--ink-2)]">
              {ui.updated}: <bdi>{LEGAL_UPDATED}</bdi>
            </p>
          </header>

          <DocBody doc={doc} locale={locale} country={ui.country} emailLabel={ui.emailLabel} />

          <details lang="de" dir="ltr" className="group rounded-xl border border-[var(--hairline)] bg-[var(--panel)] text-start">
            <summary className="flex min-h-12 cursor-pointer items-center px-4 text-sm font-semibold text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
              {ui.germanVersion}
            </summary>
            <div className="grid gap-6 border-t border-[var(--hairline)] px-4 py-6">
              <p className="text-sm text-[var(--ink-2)]" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
                {ui.germanNote}
              </p>
              <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">{de.title}</h2>
              <p className="text-[15px] leading-loose text-[var(--ink-2)]">{de.lead}</p>
              <DocBody doc={de} locale="de" country={DE_UI.country} emailLabel={DE_UI.emailLabel} />
              <p className="text-xs text-[var(--ink-2)]">
                {DE_UI.updated}: {LEGAL_UPDATED}
              </p>
            </div>
          </details>
        </article>
      </main>

      <Footer />
    </div>
  );
}
