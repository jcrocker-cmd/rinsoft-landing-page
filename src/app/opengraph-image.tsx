import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — Cloud ERP for Philippine Businesses`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(900px 600px at 10% -10%, rgba(47,107,255,0.35), transparent), radial-gradient(800px 600px at 100% 0%, rgba(124,58,237,0.35), transparent), linear-gradient(180deg, #070718, #04040e)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 800 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "linear-gradient(135deg, #2f6bff, #22d3ee)",
              fontSize: 30,
            }}
          >
            R
          </div>
          <span>
            RinSoft <span style={{ color: "#facc15" }}>ERP</span>
          </span>
        </div>

        <div style={{ marginTop: 40, fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>
          All-in-One Cloud ERP Software for the Philippines
        </div>

        <div style={{ marginTop: 28, fontSize: 30, color: "#b9c2e6", maxWidth: 900 }}>
          Inventory · Accounting · POS · HR &amp; Payroll · Purchasing — in one system.
        </div>

        <div style={{ marginTop: 44, display: "flex", gap: 14 }}>
          {["BIR-ready", "Multi-branch", "Cloud-based"].map((t) => (
            <div
              key={t}
              style={{
                fontSize: 24,
                padding: "10px 22px",
                borderRadius: 9999,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
