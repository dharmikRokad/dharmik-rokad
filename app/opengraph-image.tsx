import { ImageResponse } from "next/og";
import { HERO_CONTENT, SITE_META } from "@/content/site";

export const alt = SITE_META.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F4EFE6",
          color: "#1B2A4A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          borderLeft: "28px solid #1B2A4A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 22,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: "#E8A317",
              border: "2px solid #1B2A4A",
            }}
          />
          <span>{SITE_META.name} · Flutter Developer</span>
        </div>

        <div
          style={{
            fontSize: 72,
            lineHeight: 1.06,
            fontFamily: "Georgia, serif",
            maxWidth: 960,
          }}
        >
          {HERO_CONTENT.tagline}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px dashed #1B2A4A",
            paddingTop: 24,
            fontSize: 22,
          }}
        >
          <span>Surat, India</span>
          <span>dharmikrokad.dev</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
