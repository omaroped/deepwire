import Link from "next/link";
import { PAGE_X1, PAGE_X2, PAGE_X3, PAGE_X4 } from "./page-texts";
import { DEFAULT_LOCALE, isLocale, localePath } from "@/lib/i18n/locale-path";

/* ============================================================
   P04-B1 — theme-token fix (inventory #149, worst-10 #2): this page
   was the one fully hard-coded surface (`#F7F3EC`/`#17140F`/`#5A5347`
   + system-ui). It now renders the platform tokens (--bg/--ink/--ink-2)
   and the shared font stack (body font-sans = --font-arabic + --font-latin
   from layout; the DW tile keeps its mono slot). The bootstrap script in
   layout.tsx sets data-theme pre-paint, so both themes hold here too.
   The retry link gains the hover/focus affordance the inventory flags.
   Copy stays in page-texts.ts (no-prose-literal law).
   Q5.5: the page lives under [locale]; the retry link is prefixed
   with the URL's locale so the learner never leaves their language.
   ============================================================ */

interface OfflinePageProps {
  params: Promise<{ locale: string }>;
}

export default async function OfflinePage({ params }: OfflinePageProps) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return (
    <main
      className="grid min-h-screen place-items-center bg-[var(--bg)] px-6 py-12 text-center font-sans text-[var(--ink)]"
      dir="rtl"
    >
      <div className="w-full max-w-[560px]">
        <div
          aria-hidden="true"
          className="mx-auto mb-7 grid h-[88px] w-[88px] place-items-center rounded-3xl bg-[var(--ink)] font-mono text-[32px] font-bold text-[var(--bg)]"
        >
          DW
        </div>
        <h1 className="mb-3.5 text-[30px] font-bold leading-[1.4]">{PAGE_X1}</h1>
        <p className="mb-2.5 text-[17px] leading-[1.9] text-[var(--ink-2)]">
          {PAGE_X2}</p>
        <p className="mb-7 text-[14px] leading-[1.9] text-[var(--ink-2)]">
          {PAGE_X3}</p>
        <Link
          href={localePath(locale, "/")}
          className="inline-block rounded-full bg-[var(--ink)] px-[34px] py-3.5 text-[16px] font-bold text-[var(--bg)] no-underline transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-on)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {PAGE_X4}</Link>
      </div>
    </main>
  );
}
