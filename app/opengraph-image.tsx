import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";
import { loadKalamFonts } from "@/lib/og-fonts";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fonts = await loadKalamFonts();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          backgroundColor: "#f2ead9",
          padding: "36px",
          position: "relative",
          fontFamily: "Kalam",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 36,
            border: "6px solid #232016",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
            paddingLeft: 90,
            paddingRight: 110,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 2,
              color: "#c1401f",
              marginBottom: 22,
            }}
          >
            {siteConfig.name.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 700,
              color: "#232016",
              lineHeight: 1.15,
            }}
          >
            Backend Engineer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 700,
              color: "#232016",
              lineHeight: 1.15,
            }}
          >
            &amp; Options Trader
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 400,
              color: "#4a4335",
              marginTop: 26,
            }}
          >
            Books, atoms, code, and candlesticks.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            right: 100,
            bottom: 76,
            gap: 18,
          }}
        >
          <div style={{ width: 26, height: 26, borderRadius: 999, background: "#c1401f" }} />
          <div style={{ width: 26, height: 26, borderRadius: 999, background: "#2b5b73" }} />
          <div style={{ width: 26, height: 26, borderRadius: 999, background: "#e8b93d" }} />
          <div style={{ width: 26, height: 26, borderRadius: 999, background: "#4f6b3a" }} />
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
