"use client";

/* ============================================================
   Footer — editorial sign-off with the house motto.
   (inventory #41 / VLM centering finding): the block is
   centered on an explicit GRID (justify-items-center) instead of a
   flex column — same visual result, but the centering is now
   declarative grid truth, not axis behavior, and survives future
   row additions. Measured dead-center (720/720 @1440, AR+EN).
   ============================================================ */

import React from "react";
import { useCatalog } from "@/components/platform/catalog-provider";
import { useLangStore } from "@/stores/platform";
import { DeepWireMark } from "./deepwire-mark";

export function Footer() {
  /* UI strings from the provider context instead of the
     eager dict(lang) shim (keeps en.ts off the /ar initial graph).
     lang stays subscribed only for parity with the pre-split chrome. */
  const lang = useLangStore((s) => s.lang);
  const d = useCatalog().ui;
  return (
    <footer className="mt-auto border-t border-[var(--hairline)] bg-[var(--panel)]">
      <div className="mx-auto grid w-full max-w-6xl justify-items-center gap-3 px-4 py-8 text-center sm:px-6">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--ink)] text-[var(--bg)]">
          <DeepWireMark className="h-6 w-6" />
        </span>
        <p className="font-serif text-lg font-bold text-[var(--ink)]">{d.footer.tagline}</p>
        <p className="text-xs text-[var(--ink-3)]">
          {d.footer.rights} · {d.footer.madeWith} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
