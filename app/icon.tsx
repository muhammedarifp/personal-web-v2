import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#232016",
          fontSize: 38,
          fontWeight: 800,
          color: "#f2ead9",
        }}
      >
        A
        <span style={{ display: "flex", color: "#c1401f", marginLeft: 1 }}>*</span>
      </div>
    ),
    { ...size }
  );
}
