"use client";

/* ============================================================
   S102 — The glyph-ruler client (TEST-ONLY ROUTE; gated by page.tsx per Q1.8)

   A tiny fixed page that renders fixed strings at fixed sizes in
   every font the app ships, so the glyph-ruler harness
   (scripts/glyph-ruler.mjs) can bitmap-hash them. The renderer
   verifies its own determinism: two independent browser runs must
   produce identical hashes, and the committed expected-hash file
   must match — a font substitution, a system-font leak, a Chromium
   text-stack change or a next/font build change all FAIL here,
   before they can poison a single golden.

   Determinism requirements honored by this page:
     - zero client JS beyond the mount marker (no animation, no state)
     - fixed container width, fixed sizes, black-on-white
     - dir/isolation set per row (the RTL/LTR mix is part of the law)
     - fonts load ONLY through the app's self-hosted @font-face
       (next/font) — never the system
   ============================================================ */

import { useEffect, useRef, useState } from "react";

/* font-family stacks mirroring the app's utilities (font-sans etc.) */
const STYLES = `
  body { margin: 0; background: #ffffff; }
  #glyph-ruler-root { width: 900px; padding: 24px; background: #ffffff; color: #000000; }
  .gr-block { border: 1px solid #000; margin: 0 0 16px 0; padding: 12px; }
  .gr-row { white-space: nowrap; line-height: 1.6; margin: 0 0 8px 0; }
  .gr-ar  { font-family: var(--font-arabic), sans-serif; }
  .gr-arh { font-family: var(--font-arabic-serif), sans-serif; }
  .gr-lat { font-family: var(--font-latin), sans-serif; }
  .gr-mono { font-family: var(--font-mono-latin), monospace; }
`;

const BLOCKS: Array<{ id: string; label: string; rows: Array<{ cls: string; dir: string; size: number; text: string }> }> = [
  {
    id: "gr-body-arabic",
    label: "IBM Plex Sans Arabic (body)",
    rows: [
      { cls: "gr-ar", dir: "rtl", size: 16, text: "ش ج ب Latin 0123" },
      { cls: "gr-ar", dir: "rtl", size: 24, text: "تقنية تُرى، لا تُقرأ فحسب — ٠١٢٣٤٥٦٧٨٩" },
      { cls: "gr-ar", dir: "rtl", size: 32, text: "العنوان العربي ABC 123" },
    ],
  },
  {
    id: "gr-heading-tajawal",
    label: "Tajawal (headings)",
    rows: [
      { cls: "gr-arh", dir: "rtl", size: 16, text: "ش ج ب Latin 0123" },
      { cls: "gr-arh", dir: "rtl", size: 24, text: "تقنية تُرى، لا تُقرأ فحسب — ٠١٢٣٤٥٦٧٨٩" },
      { cls: "gr-arh", dir: "rtl", size: 32, text: "العنوان العربي ABC 123" },
    ],
  },
  {
    id: "gr-latin-plex",
    label: "IBM Plex Sans (latin)",
    rows: [
      { cls: "gr-lat", dir: "ltr", size: 16, text: "The quick brown fox 0123" },
      { cls: "gr-lat", dir: "ltr", size: 24, text: "PACK MY BOX WITH FIVE DOZEN 0123456789" },
      { cls: "gr-lat", dir: "ltr", size: 32, text: "Latin 0123 shield" },
    ],
  },
  {
    id: "gr-mono-jetbrains",
    label: "JetBrains Mono (code/latin tokens)",
    rows: [
      { cls: "gr-mono", dir: "ltr", size: 16, text: "deepwire://networking/ip-address 0123" },
      { cls: "gr-mono", dir: "ltr", size: 24, text: "KV × V = 520 × 14.8 = 7696" },
      { cls: "gr-mono", dir: "ltr", size: 32, text: "0O 1lI {}[] 0123" },
    ],
  },
];

export default function GlyphRulerPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  /* the harness waits for window.__GLYPH_RULER_READY */
  useEffect(() => {
    if (ready && rootRef.current) {
      (window as unknown as { __GLYPH_RULER_READY?: boolean }).__GLYPH_RULER_READY = true;
    }
  }, [ready]);

  return (
    <div ref={rootRef} id="glyph-ruler-root" data-glyph-ruler-root>
      <style>{STYLES}</style>
      {BLOCKS.map((b) => (
        <section key={b.id} className="gr-block" data-gr-block={b.id}>
          {b.rows.map((r, i) => (
            <p
              key={i}
              className={`gr-row ${r.cls}`}
              dir={r.dir as "rtl" | "ltr"}
              style={{ fontSize: r.size, isolation: "isolate" }}
            >
              {r.text}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
