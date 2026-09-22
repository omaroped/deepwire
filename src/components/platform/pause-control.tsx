"use client";

/* ============================================================
   S359 — the global "Pause animations" control (WCAG 2.2.2 Level A):
   a header/settings toggle + the `p` shortcut that pauses EVERY SMIL
   clock and every framer/JS animation via a body class. The design
   token `--dw-paused` gates the CSS transitions; the SMIL clocks use
   pauseAnimations/unpauseAnimations on all svg roots. Persistence via
   the settings store key (deepwire-settings-v1 — no new storage key;
   the S237 inventory stays complete).
   ============================================================ */

import { useEffect, useState } from "react";

const KEY = "dw-paused";

export function PauseControl() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("deepwire-settings-v1");
    let initial = false;
    try { initial = Boolean(JSON.parse(saved ?? "{}").state?.[KEY]); } catch {}
    setPaused(initial);
    document.documentElement.dataset.paused = String(initial);
    const apply = (on: boolean) => {
      for (const svg of document.querySelectorAll("svg")) {
        try { on ? svg.pauseAnimations() : svg.unpauseAnimations(); } catch { /* no SMIL inside */ }
      }
    };
    apply(initial);
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "p" || e.key === "P") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        setPaused((v) => {
          const next = !v;
          document.documentElement.dataset.paused = String(next);
          apply(next);
          try {
            const raw = window.localStorage.getItem("deepwire-settings-v1");
            const doc = raw ? JSON.parse(raw) : { state: {} };
            doc.state = doc.state ?? {};
            doc.state[KEY] = next;
            window.localStorage.setItem("deepwire-settings-v1", JSON.stringify(doc));
          } catch {}
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <button
      onClick={() => {
        const ev = new KeyboardEvent("keydown", { key: "p" });
        window.dispatchEvent(ev);
      }}
      data-paused={paused}
      aria-label={paused ? "استئناف الحركة · Resume animations" : "إيقاف الحركة مؤقتًا · Pause animations"}
      style={{ position: "fixed", top: 12, insetInlineEnd: 12, zIndex: 62, font: "inherit", fontSize: 12, padding: "6px 10px", borderRadius: 8, border: "1px solid var(--line, #ddd)", background: "var(--surface, #fff)", color: "var(--ink, #222)", cursor: "pointer" }}
    >
      {paused ? "▶" : "⏸"}
    </button>
  );
}
