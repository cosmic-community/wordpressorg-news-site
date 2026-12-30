import { ImageResponse } from "next/og";
import { authorAvatar, type Author } from "@/lib/cosmic";
import { truncate } from "@/lib/seo";

export const OG_SIZE = { width: 1200, height: 630 };

const BRAND_TEXT = "WordPress.org News on Cosmic";

interface OgAvatar {
  /** Data URL, or null to show initials. */
  src: string | null;
  initials: string;
}

interface OgImageInput {
  eyebrow: string;
  title: string;
  description?: string;
  avatar?: OgAvatar;
}

function titleFontSize(title: string): number {
  const n = title.length;
  if (n <= 24) return 76;
  if (n <= 45) return 64;
  if (n <= 80) return 56;
  if (n <= 120) return 48;
  return 42;
}

function getInitials(name: string): string {
  return (
    name
      .split(/\s+/)
      .map((w) => w[0] ?? "")
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}

/** Loads the avatar up front so a failed request falls back to initials. */
export async function loadOgAvatar(author: Author): Promise<OgAvatar> {
  const initials = getInitials(author.title);
  const url = authorAvatar(author);
  if (!url) return { src: null, initials };

  try {
    const base = url.split("?")[0] ?? url;
    const res = await fetch(`${base}?w=240&h=240&fit=crop&fm=png`, {
      signal: AbortSignal.timeout(5000),
    });
    const type = (res.headers.get("content-type") || "").split(";")[0] ?? "";
    // Satori cannot decode every format, so only accept ones it supports.
    if (!res.ok || !["image/png", "image/jpeg"].includes(type)) {
      return { src: null, initials };
    }
    const data = Buffer.from(await res.arrayBuffer()).toString("base64");
    return { src: `data:${type};base64,${data}`, initials };
  } catch {
    return { src: null, initials };
  }
}

export function renderOgImage({ eyebrow, title, description, avatar }: OgImageInput): ImageResponse {
  const safeTitle = truncate(title, 170);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#ffffff",
          backgroundColor: "#0b1733",
          backgroundImage: "linear-gradient(135deg, #0b1733 0%, #12306b 60%, #1d4ed8 100%)",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: 999,
              fontSize: 26,
              color: "#dbeafe",
              backgroundColor: "rgba(255, 255, 255, 0.14)",
            }}
          >
            {truncate(eyebrow, 50)}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
          {avatar ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                width: 240,
                height: 240,
                marginRight: 56,
                borderRadius: 120,
                overflow: "hidden",
                fontSize: 88,
                color: "#1d4ed8",
                backgroundColor: "#dbeafe",
              }}
            >
              {avatar.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar.src} alt="" width={240} height={240} style={{ borderRadius: 120 }} />
              ) : (
                avatar.initials
              )}
            </div>
          ) : null}
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                fontSize: titleFontSize(safeTitle),
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                wordBreak: "break-word",
              }}
            >
              {safeTitle}
            </div>
            {description ? (
              <div
                style={{
                  display: "flex",
                  marginTop: 24,
                  fontSize: 28,
                  lineHeight: 1.4,
                  color: "#bfdbfe",
                }}
              >
                {truncate(description, 110)}
              </div>
            ) : null}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              width: 48,
              height: 6,
              marginRight: 20,
              borderRadius: 3,
              backgroundColor: "#60a5fa",
            }}
          />
          <div style={{ display: "flex", fontSize: 28, color: "#dbeafe" }}>{BRAND_TEXT}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}