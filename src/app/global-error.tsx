"use client";

import { GLOBAL_ERROR_X1, GLOBAL_ERROR_X2 } from "./global-error-texts";


/* S268 — the LAST boundary: the whole app shell failed. Minimal HTML so it
 * renders even when the framework stylesheet is gone. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ fontFamily: "inherit", display: "grid", placeItems: "center", minHeight: 100, margin: 0 }}>
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <h1 style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>{GLOBAL_ERROR_X1}</h1>
          <p style={{ opacity: 0.7, marginBottom: "1rem" }}>The app failed to start. Reload to try again.</p>
          <button onClick={reset} style={{ font: "inherit", padding: "0.6rem 1.2rem", borderRadius: 10, border: "1px solid #999", cursor: "pointer", background: "transparent" }}>
            {GLOBAL_ERROR_X2}</button>
          {error.digest ? <p style={{ marginTop: "1rem", fontSize: 12, opacity: 0.5 }}>ref: {error.digest}</p> : null}
        </div>
      </body>
    </html>
  );
}
