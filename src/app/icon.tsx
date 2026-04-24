import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: -1,
          color: "#ffffff",
          borderRadius: 10,
        }}
      >
        <span>T</span>
        <span style={{ color: "#818cf8" }}>L</span>
      </div>
    ),
    size,
  );
}
