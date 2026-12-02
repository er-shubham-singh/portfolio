import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const runtime = "edge";
export const alt = `${PROFILE.name} — ${PROFILE.role}`;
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
          padding: "64px",
          background: "#07090F",
          color: "#F1F5F9",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #6366F1 0%, #22D3EE 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            SS
          </div>
          <span style={{ fontSize: "24px", fontWeight: 600 }}>
            {PROFILE.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#22D3EE",
              fontWeight: 600,
            }}
          >
            {`${PROFILE.availability} · ${PROFILE.location}`}
          </div>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: "960px",
            }}
          >
            {PROFILE.title}
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#94A3B8",
              maxWidth: "880px",
            }}
          >
            {PROFILE.pitch}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94A3B8",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "24px",
          }}
        >
          <span>{PROFILE.email}</span>
          <span>Next.js · React · Node.js · MongoDB</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
