"use client";

import { ERROR_X1, ERROR_X2 } from "./error-texts";


/* S268 — the branded route-level error boundary: it offers recovery
 * (retry), not blame. The error MESSAGE is never shown to the learner
 * (it may contain server internals); the report goes to the local
 * ring buffer via the platform's own console. */

export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 56, marginBottom: "0.5rem" }} aria-hidden>⚡</div>
        <h1 lang="ar" style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>
          {ERROR_X1}</h1>
        <p lang="en" dir="ltr" style={{ opacity: 0.75, marginBottom: "1.25rem" }}>
          Something broke on our side. Your progress is safe on your device.
        </p>
        <button
          onClick={reset}
          style={{ font: "inherit", padding: "0.6rem 1.2rem", borderRadius: 10, border: "none", background: "var(--accent, #3E7CB1)", color: "#fff", cursor: "pointer" }}
        >
          {ERROR_X2}</button>
        {error.digest ? (
          <p lang="en" dir="ltr" style={{ marginTop: "1rem", fontSize: 12, opacity: 0.5 }}>ref: {error.digest}</p>
        ) : null}
      </div>
    </main>
  );
}
