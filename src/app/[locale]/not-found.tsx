import Link from "next/link";
import { NOT_FOUND_X1, NOT_FOUND_X2 } from "./not-found-texts";

/* S268 — the branded 404: Arabic-first, RTL, in the platform's voice —
 * a wrong URL must still feel like DeepWire, not like a server default. */

export default function NotFound() {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 56, marginBottom: "0.5rem" }} aria-hidden>🧭</div>
        <h1 lang="ar" style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>
          {NOT_FOUND_X1}</h1>
        <p lang="en" dir="ltr" style={{ opacity: 0.75, marginBottom: "1.25rem" }}>
          Page not found.
        </p>
        <Link
          href="/"
          style={{ display: "inline-block", padding: "0.6rem 1.2rem", borderRadius: 10, background: "var(--accent, #3E7CB1)", color: "#fff", textDecoration: "none" }}
        >
          {NOT_FOUND_X2}</Link>
      </div>
    </main>
  );
}
