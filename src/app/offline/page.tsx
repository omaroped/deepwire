import type { Metadata } from "next";
import Link from "next/link";

/* ============================================================
   M83 — offline fallback page (served by the service worker
   when a navigation misses both network and cache). Fully
   static, zero client JS, honest Arabic-first copy.
   ============================================================ */

export const metadata: Metadata = {
  title: "غير متصل — ديب وير",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <main
      style={{
        margin: 0,
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#F7F3EC",
        color: "#17140F",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
        textAlign: "center",
        padding: "48px 24px",
      }}
      dir="rtl"
    >
      <div style={{ maxWidth: 560 }}>
        <div
          aria-hidden="true"
          style={{
            width: 88,
            height: 88,
            margin: "0 auto 28px",
            borderRadius: 24,
            background: "#17140F",
            display: "grid",
            placeItems: "center",
            color: "#F7F3EC",
            fontFamily: "ui-monospace, monospace",
            fontWeight: 700,
            fontSize: 32,
          }}
        >
          DW
        </div>
        <h1 style={{ fontSize: 30, margin: "0 0 14px", lineHeight: 1.4 }}>أنت غير متصل بالإنترنت</h1>
        <p style={{ fontSize: 17, lineHeight: 1.9, color: "#5A5347", margin: "0 0 10px" }}>
          لا بأس — الدروس التي فتحتها سابقًا محفوظة على جهازك وتعمل دون اتصال.
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.9, color: "#5A5347", margin: "0 0 28px" }}>
          المختبرات التي استخدمتها مرة (بايثون، الشبكات، الروبوتات) تعمل كذلك دون اتصال — لأن
          منصة ديب وير تحتفظ بنسخة كاملة من محرّكها داخل متصفحك.
        </p>
        <Link
          href="/"
          style={{
            display: "inline-block",
            background: "#17140F",
            color: "#F7F3EC",
            padding: "14px 34px",
            borderRadius: 999,
            textDecoration: "none",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          أعد المحاولة
        </Link>
      </div>
    </main>
  );
}
