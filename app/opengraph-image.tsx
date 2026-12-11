import { ImageResponse } from "next/og";

export const alt = "Image Editor Pro - Free Online Photo Editor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0f766e 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "26px",
            fontWeight: 600,
            color: "#5eead4",
          }}
        >
          <span>ImageCompress.in</span>
          <span style={{ color: "#64748b" }}>•</span>
          <span style={{ color: "#cbd5e1" }}>100% Client-Side</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Image Editor Pro
          </div>
          <div style={{ fontSize: "30px", color: "#cbd5e1", lineHeight: 1.35, maxWidth: "920px" }}>
            Adjust colors, apply filter presets, crop, rotate, draw, add text &amp; frames directly in your browser.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "22px",
            color: "#e2e8f0",
          }}
        >
          {["Adjust", "Presets", "Transform", "Draw", "Text", "Crop", "Frame"].map((tool) => (
            <div
              key={tool}
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
              }}
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
