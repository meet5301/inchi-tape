import { ImageResponse } from "next/og";

export const alt =
  "Inchi Tape — One Universal Clothing Size Profile for 28 Indian & Global Brands";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#F8F7F2",
          color: "#20211E",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "16px",
                background: "#F5C518",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              IT
            </div>
            <span style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-0.03em" }}>
              inchi tape.
            </span>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              border: "2px solid #E5E5E0",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            28 INDIAN &amp; GLOBAL BRANDS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            One body. Every brand decoded.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#52524E",
              lineHeight: 1.4,
              maxWidth: "920px",
            }}
          >
            Enter your chest, waist &amp; shoulder measurements once—get your exact size for
            Zara, H&amp;M, Snitch, Bewakoof, Fabindia, Manyavar, Uniqlo &amp; more.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#20211E",
            color: "#FFFFFF",
            borderRadius: "24px",
            padding: "24px 36px",
          }}
        >
          <div style={{ display: "flex", gap: "48px" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "14px", color: "#A3A39E", fontWeight: 700 }}>ZARA</span>
              <span style={{ fontSize: "32px", color: "#F5C518", fontWeight: 900 }}>L (EU Slim)</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "14px", color: "#A3A39E", fontWeight: 700 }}>H&amp;M</span>
              <span style={{ fontSize: "32px", color: "#F5C518", fontWeight: 900 }}>M (Regular)</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "14px", color: "#A3A39E", fontWeight: 700 }}>BEWAKOOF</span>
              <span style={{ fontSize: "32px", color: "#F5C518", fontWeight: 900 }}>S (Boxy)</span>
            </div>
          </div>
          <div style={{ fontSize: "20px", fontWeight: 700, color: "#F5C518" }}>
            100% Free · Zero Login
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
