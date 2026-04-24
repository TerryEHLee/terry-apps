import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "terry. — Terry Lee";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const content =
    locale === "en"
      ? {
          headline: "From planning to operations — nothing left out.",
          subtitle: "Terry Lee — Full-stack development partner",
        }
      : {
          headline: "기획부터 운영까지, 빠진 곳 없이.",
          subtitle: "Terry Lee — 풀스택 개발 파트너",
        };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #0a0a0a 0%, #1e1b4b 50%, #312e81 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: -1.5,
          }}
        >
          <span>terry</span>
          <span style={{ color: "#818cf8" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: -2,
              maxWidth: 1040,
            }}
          >
            {content.headline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#a1a1aa",
              lineHeight: 1.4,
            }}
          >
            {content.subtitle}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
