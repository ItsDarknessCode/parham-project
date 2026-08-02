import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Social share card, generated at build time.
 *
 * Previously a shared link showed a bare title and no image; this gives
 * Telegram/WhatsApp/X a proper 1200×630 preview matching the site's theme.
 */

export const alt = `${site.name} — ${site.role}`;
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(140deg, #04060e 0%, #0a1022 45%, #14203f 100%)",
          position: "relative",
        }}
      >
        {/* Aurora wash, mirroring the live page backdrop. */}
        <div
          style={{
            position: "absolute",
            top: -220,
            left: 240,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.55), rgba(59,130,246,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            right: 120,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(99,102,241,0.4), rgba(99,102,241,0) 65%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px 26px",
              borderRadius: 999,
              border: "1px solid rgba(147,197,253,0.35)",
              background: "rgba(20,32,63,0.6)",
              color: "#c7ddff",
              fontSize: 26,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            {site.role}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 116,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: -3,
            }}
          >
            {site.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#9fb0cd",
            }}
          >
            {site.tagline}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 26,
              color: "#60a5fa",
            }}
          >
            {site.city}, {site.country}
          </div>
        </div>
      </div>
    ),
    size
  );
}
