"use client";

/* ============================================================
   Concept route player island.
   The canonical /{locale}/{course}/{concept} page statically
   carries the crawler brief; this island bootstraps JS visitors
   straight into the interactive overlay player, replacing the
   ConceptBoot URL-rewrite (the SPA query router no longer hosts concepts, so there is nothing to normalize into).

   Deep links (?step=n, ?mode=loop) are read ONCE on mount and
   handed to the overlay as initial state. As the learner steps,
   the overlay reports back via onStepChange and the island
   mirrors ?step= with history.replaceState — back/forward and
   copy-the-URL deep links work with zero history spam (a write happens only when the value actually changes, and step 1 is never written when the URL carries no step yet).
   ============================================================ */

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { ModuleId } from "@/content/types";
import { localeConceptPath, localePath, type Locale } from "@/lib/i18n/locale-path";
import { parseStepParam } from "@/lib/deep-link";

const ConceptOverlay = dynamic(
  () => import("@/components/concept/concept-overlay").then((m) => m.ConceptOverlay),
  { ssr: false }
);

export function ConceptPlayer({
  conceptId,
  courseId,
  locale,
}: {
  conceptId: string;
  courseId: ModuleId;
  locale: Locale;
}) {
  const router = useRouter();

  /* ---- deep-link params: read once, client-side (SSG pages must
          not read searchParams server-side). The ?step= grammar is
          owned by src/lib/deep-link.ts (NAV-w8 §4.3). ---- */
  const [initial] = useState(() => {
    if (typeof window === "undefined") return { step: undefined as number | undefined, mode: undefined as "loop" | undefined };
    const p = new URLSearchParams(window.location.search);
    return {
      step: parseStepParam(p.get("step")),
      mode: p.get("mode") === "loop" ? ("loop" as const) : undefined,
    };
  });

  /* ---- step → URL sync (replaceState, only when changed) ---- */
  const writtenStep = useRef<number | undefined>(initial.step);
  const onStepChange = useCallback((step1Based: number) => {
    if (step1Based === writtenStep.current) return;
    /* the default state (no deep link, still on step 1) leaves the
       URL clean — the param appears the moment the learner moves */
    if (step1Based === 1 && writtenStep.current === undefined) return;
    const p = new URLSearchParams(window.location.search);
    p.set("step", String(step1Based));
    window.history.replaceState({}, "", `${window.location.pathname}?${p.toString()}`);
    writtenStep.current = step1Based;
  }, []);

  /* closing the overlay = leaving the learning surface for the
     module landing (same destination the SPA close produced) */
  const onClose = useCallback(() => {
    router.push(`${localePath(locale, "/")}?m=${courseId}`);
  }, [router, locale, courseId]);

  /* prev/next concept → the sibling's canonical course URL */
  const onNavigate = useCallback(
    (targetId: string) => {
      router.push(localeConceptPath(locale, targetId));
    },
    [router, locale]
  );

  return (
    <ConceptOverlay
      conceptId={conceptId}
      locale={locale}
      initialMode={initial.mode}
      initialStep={initial.step}
      onClose={onClose}
      onNavigate={onNavigate}
      onStepChange={onStepChange}
    />
  );
}
