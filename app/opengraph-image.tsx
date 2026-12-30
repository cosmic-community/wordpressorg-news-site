import { renderOgImage } from "@/lib/og";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export const alt = "WordPress News";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Latest news",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  });
}