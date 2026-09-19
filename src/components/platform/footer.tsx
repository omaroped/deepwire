"use client";

/* ============================================================
   Footer — editorial sign-off with the house motto.
   ============================================================ */

import React from "react";
import { dict as getDict } from "@/lib/i18n/dictionaries";
import { useLangStore } from "@/stores/platform";

export function Footer() {
  const lang = useLangStore((s) => s.lang);
  const d = getDict(lang);
  return (
    <footer className="mt-auto border-t border-[var(--hairline)] bg-[var(--panel)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:px-6">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--ink)] text-[var(--bg)]">
          <span className="font-mono text-sm font-bold">DW</span>
        </span>
        <p className="font-serif text-lg font-bold text-[var(--ink)]">{d.footer.tagline}</p>
        <p className="text-xs text-[var(--ink-3)]">
          {d.footer.rights} · {d.footer.madeWith} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
