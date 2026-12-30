import type { Metadata } from "next";

export const SITE_URL = "https://wordpressorg-news-site.cosmic.site";
export const SITE_NAME = "WordPress News";
export const SITE_DESCRIPTION = "The latest WordPress news, migrated from WordPress.org News to Cosmic.";

export type OgKind = "post" | "author" | "category" | "index";

interface SocialInput {
  title: string;
  description: string;
  /** Path relative to the site root, starting with "/". */
  path: string;
  /** Absolute URL of a 1200x630 image. */
  imageUrl: string;
  imageAlt?: string;
  /** When present, the page is described as an article. */
  article?: {
    publishedTime?: string;
    authors?: string[];
  };
}

export const HOME_OG_IMAGE = `${SITE_URL}/opengraph-image`;

/** Absolute URL of a generated image served by app/og/[kind]/[slug]/route.tsx. */
export function ogImageUrl(kind: OgKind, slug: string): string {
  return `${SITE_URL}/og/${kind}/${encodeURIComponent(slug)}`;
}

/** Social-card crop of an imgix image. */
export function featuredOgImageUrl(url: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}w=1200&h=630&fit=crop&auto=format`;
}

export function truncate(text: string, max = 160): string {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  return s.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

/**
 * Builds complete openGraph and twitter objects. Next.js replaces (rather than
 * merges) these nested objects, so every page needs all of the fields.
 */
export function buildSocial(input: SocialInput): Pick<Metadata, "openGraph" | "twitter"> {
  const { title, description, path, imageUrl, imageAlt, article } = input;
  const images = [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt || title }];
  const base = {
    title,
    description,
    url: `${SITE_URL}${path}`,
    siteName: SITE_NAME,
    locale: "en_US",
    images,
  };

  return {
    openGraph: article
      ? {
          ...base,
          type: "article",
          publishedTime: article.publishedTime,
          authors: article.authors,
        }
      : { ...base, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}