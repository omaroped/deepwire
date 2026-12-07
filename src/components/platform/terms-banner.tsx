"use client";

/* ============================================================
   The terms-acceptance flow (compact single-language bar).

   A slim consent-by-continuing notice: one line in the CURRENT
   language (never bilingual —), accepted ONCE per version.
   The accepted terms HASH is stored locally (deepwire-terms-v1);
   a changed hash → the banner returns (re-acceptance on material change, the clause). No server call — acceptance is a LOCAL
   fact, matching the local-first law.

   While visible it sets <html data-terms="1">; globals.css hides
   the floating FABs so nothing floats over the notice or the
   controls (— audit 4.8: the banner used to block controls).
   ============================================================ */

import { useEffect, useRef, useState } from "react";

import { useCatalog, useCatalogLocale } from "@/components/platform/catalog-provider";
/* P0 (ORDERS 18:15): the constants live in `src/lib/terms.ts` (no
 * directive). They used to be exported HERE — a server module (the
 * locale layout) imported them from this "use client" file and every
 * page was served the client-reference poison. Do not re-export them
 * from a client module again. */
import { TERMS_VERSION, TERMS_HASH } from "@/lib/terms";
import Link from "next/link";
import { localePath } from "@/lib/i18n/locale-path";

const TERMS_KEY = "deepwire-terms-v1";

type TermsStore = { version: string; hash: string; acceptedAt: string };

export function TermsBanner() {
  /* D19: visible defaults TRUE so the bar (its text is the observed LCP
     element on home + lessons at 390) paints in the SSR pass at FCP instead
     of first appearing from a post-hydration effect — which pinned the
     simulated LCP to ~TTI (5.2–5.7 s vs the 2.5 s budget). Returning users
     who already accepted never see the bar at all: the pre-paint
     bootstrapScript (layout.tsx) reads the same TERMS_KEY and sets
     html[data-terms-accepted], and globals.css hides the bar from the very
     first frame — no flash, same pattern as the theme pre-paint check. */
  const [visible, setVisible] = useState(true);
  /* D18 LOCALE LEAK (lead): the banner dir follows the PAGE locale
     (provider) — kept from the 3c3cb3f fix during the D19 rebase. */
  const lang = useCatalogLocale();
  /* UI strings from the provider context instead of the
     eager dict(lang) shim (keeps en.ts off the layout's initial graph);
     `lang` still drives the banner's dir (kept for SSR parity). */
  const d = useCatalog().ui;
  /* Measured reserve (inventory #133): the fixed bar used to
     paint OVER whatever sat at the viewport bottom (VLM labs-en-full: it covered the first content card; on the landing it covers the footer). The bar's height is measured (it wraps on phones) and
     published as --terms-h; globals.css turns that into body
     padding-bottom while data-terms="1", so content can never slide
     under it. */
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let show = true;
    try {
      const raw = window.localStorage.getItem(TERMS_KEY);
      const saved = raw ? (JSON.parse(raw) as TermsStore) : null;
      show = !saved || saved.version !== TERMS_VERSION || saved.hash !== TERMS_HASH;
    } catch {
      show = true; // storage blocked: show the banner, stay silent on decline
    }
    setVisible(show);
  }, []);

  /* signal for CSS: hide floating FABs while the notice is up + reserve
     the bar's measured height so it never overlaps content */
  useEffect(() => {
    document.documentElement.dataset.terms = visible ? "1" : "0";
    const root = document.documentElement;
    const bar = barRef.current;
    if (!visible || !bar) {
      root.style.removeProperty("--terms-h");
      return;
    }
    const publish = () => root.style.setProperty("--terms-h", `${bar.offsetHeight}px`);
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(bar);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--terms-h");
    };
  }, [visible]);

  const accept = () => {
    const record: TermsStore = { version: TERMS_VERSION, hash: TERMS_HASH, acceptedAt: new Date().toISOString() };
    try {
      window.localStorage.setItem(TERMS_KEY, JSON.stringify(record));
    } catch {
      /* storage blocked — remember in-session only */
      (window as unknown as { __termsAcceptedSession?: boolean }).__termsAcceptedSession = true;
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={barRef}
      role="region"
      aria-label={d.common.termsNoticeAria}
      data-terms-bar=""
      dir={lang === "ar" ? "rtl" : "ltr"}
      style={{
        position: "fixed",
        /* D18 (w7): on phone the player bar docks at bottom-0 (z-30) — the
           banner (z-65) must sit ABOVE it, not cover it. */
        bottom: "var(--d18-bar-clearance, 0px)",
        insetInline: 0,
        zIndex: 65,
        /* w7 (A11Y lane): --surface was never a defined token — the #fff
           fallback held in BOTH themes, so terminal read light ink on white
           at 1.23:1. --card is the themed surface (paper #fff, terminal
           #26221e); ink clears 4.5:1 on it in both themes. */
        background: "var(--card, #fff)",
        borderTop: "1px solid var(--hairline, #ddd)",
        padding: "8px 14px",
        display: "flex",
        gap: 10,
        alignItems: "center",
        justifyContent: "center",
        font: "inherit",
      }}
    >
      <span style={{ color: "var(--ink, #222)", fontSize: 12, lineHeight: 1.6 }}>
        {d.common.termsNotice}
        {" · "}
        {/* the notice names the privacy policy — link it (Dec 2026 legal pages) */}
        <Link href={localePath(lang, "/privacy")} style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}>
          {d.common.termsDetails}
        </Link>
      </span>
      {/* P04-B1 — the accept action gets the hover/focus affordance the
          inventory flags (row #133); styles live in globals.css (.terms-accept)
          so :hover/:focus-visible work — inline styles can't express them. */}
      <button onClick={accept} className="terms-accept" style={{ flexShrink: 0 }}>
        {d.common.termsAccept}
      </button>
    </div>
  );
}
