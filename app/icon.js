import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          background: "linear-gradient(135deg, #6366F1 0%, #22D3EE 100%)",
          color: "#FFFFFF",
          fontSize: "14px",
          fontWeight: 700,
        }}
      >
        SS
      </div>
    ),
    { ...size }
  );
}
