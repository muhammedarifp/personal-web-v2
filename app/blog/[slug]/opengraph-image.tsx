import { ImageResponse } from "next/og";
import { getAllPosts, listSlugs } from "@/lib/blog";
import { siteConfig } from "@/lib/site-config";
import { loadKalamFonts } from "@/lib/og-fonts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return listSlugs().map((slug) => ({ slug }));
}

const LEVEL_HEX: Record<string, { bg: string; text: string }> = {
  Basic: { bg: "#4f6b3a", text: "#f2ead9" },
  Intermediate: { bg: "#e8b93d", text: "#232016" },
  Advanced: { bg: "#c1401f", text: "#f2ead9" },
};

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [posts, fonts] = await Promise.all([getAllPosts(), loadKalamFonts()]);
  const post = posts.find((p) => p.slug === slug);
  const level = post?.level ?? "Basic";
  const colors = LEVEL_HEX[level] ?? LEVEL_HEX.Basic;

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
            paddingRight: 100,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 30 }}>
            <div
              style={{
                display: "flex",
                padding: "8px 22px",
                background: colors.bg,
                color: colors.text,
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {level}
            </div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: "#4a4335" }}>
              {post?.tags?.[0] ?? "Blog"}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 700,
              color: "#232016",
              lineHeight: 1.2,
            }}
          >
            {post?.title ?? "A post"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 400,
              color: "#4a4335",
              marginTop: 34,
            }}
          >
            {siteConfig.name} — arif&apos;s blog
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
