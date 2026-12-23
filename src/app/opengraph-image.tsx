import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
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
          background: "#101A2C",
          color: "#FFFFFF",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, letterSpacing: 8, fontWeight: 700 }}>
          <div style={{ width: 28, height: 28, background: "#3B82F6", marginRight: 20, borderRadius: 4 }} />
          {site.name}
        </div>
        <div style={{ marginTop: 40, fontSize: 72, fontWeight: 600, lineHeight: 1.15, maxWidth: 900 }}>
          {site.tagline}
        </div>
        <div style={{ marginTop: 40, width: 120, height: 8, background: "#16A085" }} />
      </div>
    ),
    size,
  );
}
