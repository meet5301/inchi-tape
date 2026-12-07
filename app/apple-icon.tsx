import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F5C518",
          borderRadius: "36px",
        }}
      >
        <div
          style={{
            width: "126px",
            height: "68px",
            background: "#20211E",
            borderRadius: "14px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-around",
            padding: "0 12px",
          }}
        >
          <div style={{ width: "6px", height: "28px", background: "#F5C518", borderRadius: "3px" }} />
          <div style={{ width: "6px", height: "18px", background: "#F5C518", borderRadius: "3px" }} />
          <div style={{ width: "6px", height: "34px", background: "#F5C518", borderRadius: "3px" }} />
          <div style={{ width: "6px", height: "18px", background: "#F5C518", borderRadius: "3px" }} />
          <div style={{ width: "6px", height: "28px", background: "#F5C518", borderRadius: "3px" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
