import type { Metadata } from "next";
import Link from "next/link";
import { metadata, PAGE_X1, PAGE_X2, PAGE_X3, PAGE_X4 } from "./page-texts";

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
        <h1 style={{ fontSize: 30, margin: "0 0 14px", lineHeight: 1.4 }}>{PAGE_X1}</h1>
        <p style={{ fontSize: 17, lineHeight: 1.9, color: "#5A5347", margin: "0 0 10px" }}>
          {PAGE_X2}</p>
        <p style={{ fontSize: 14, lineHeight: 1.9, color: "#5A5347", margin: "0 0 28px" }}>
          {PAGE_X3}</p>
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
          {PAGE_X4}</Link>
      </div>
    </main>
  );
}
