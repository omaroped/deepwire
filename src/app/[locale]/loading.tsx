/* S268 — route-level loading skeleton: the platform's calm pulse, not a
 * spinner storm. Pure CSS animation (the .dw-* motion system's restraint). */
export default function Loading() {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center" }} aria-busy="true">
      <div
        aria-hidden
        style={{
          width: 48, height: 48, borderRadius: "50%",
          border: "3px solid var(--line, #ddd)",
          borderTopColor: "var(--accent, #3E7CB1)",
          animation: "dw-spin 0.9s linear infinite",
        }}
      />
      <style>{`@keyframes dw-spin { to { transform: rotate(360deg); } }`}</style>
    </main>
  );
}
