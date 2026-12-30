import { createBucketClient } from "@cosmicjs/sdk";

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG || "wordpressorg-news-migration-demo",
  readKey: process.env.COSMIC_READ_KEY || "",
});

export interface CosmicFile {
  url?: string;
  imgix_url?: string;
}

export interface Author {
  id: string;
  slug: string;
  title: string;
  thumbnail?: string | null;
  metadata?: {
    bio?: string | null;
    avatar?: CosmicFile | null;
    profile_url?: string | null;
  };
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  metadata?: {
    description?: string | null;
  };
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  thumbnail?: string | null;
  metadata?: {
    content?: string | null;
    excerpt?: string | null;
    published_date?: string | null;
    published_at?: string | null;
    featured_image?: CosmicFile | null;
    author?: Author | null;
    categories?: Category[] | null;
    original_url?: string | null;
  };
}

const POST_PROPS = [
  "id",
  "slug",
  "title",
  "thumbnail",
  "metadata.content",
  "metadata.excerpt",
  "metadata.published_date",
  "metadata.published_at",
  "metadata.featured_image",
  "metadata.author",
  "metadata.categories",
  "metadata.original_url",
];

function clean(v?: string | null): string {
  if (!v) return "";
  const s = String(v).trim();
  return s === "None" || s === "null" ? "" : s;
}

export function postTime(p: Post): number {
  const t = p.metadata?.published_at || p.metadata?.published_date || "";
  const n = Date.parse(t);
  return Number.isNaN(n) ? 0 : n;
}

export function sortNewest(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => postTime(b) - postTime(a));
}

export function postImage(p: Post): string {
  return p.metadata?.featured_image?.imgix_url || p.thumbnail || "";
}

export function authorAvatar(a?: Author | null): string {
  if (!a) return "";
  return a.metadata?.avatar?.imgix_url || a.thumbnail || "";
}

export function authorBio(a?: Author | null): string {
  return clean(a?.metadata?.bio);
}

export function categoryDescription(c?: Category | null): string {
  return clean(c?.metadata?.description);
}

export function imgUrl(url: string, w: number, h?: number): string {
  if (!url) return "";
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}w=${w}${h ? `&h=${h}&fit=crop` : ""}&auto=format,compress`;
}

export function formatDate(p: Post): string {
  const t = postTime(p);
  if (!t) return "";
  return new Date(t).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function excerptText(p: Post, max = 180): string {
  let s = clean(p.metadata?.excerpt);
  if (!s) {
    s = clean(p.metadata?.content).replace(/<[^>]+>/g, " ");
  }
  s = s
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&amp;/g, "&")
    .replace(/\[…\]|\[&hellip;\]/g, "…")
    .replace(/\s+/g, " ")
    .trim();
  if (s.length > max) s = s.slice(0, max).replace(/\s+\S*$/, "") + "…";
  return s;
}

export async function getPosts(): Promise<Post[]> {
  try {
    const res = await cosmic.objects
      .find({ type: "posts" })
      .props(POST_PROPS)
      .depth(1)
      .limit(100);
    return sortNewest((res.objects || []) as Post[]);
  } catch (e) {
    console.error("Failed to load posts", e);
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    const res = await cosmic.objects
      .findOne({ type: "posts", slug })
      .props(POST_PROPS)
      .depth(1);
    return (res.object as Post) || null;
  } catch {
    return null;
  }
}

export async function getAuthors(): Promise<Author[]> {
  try {
    const res = await cosmic.objects
      .find({ type: "authors" })
      .props(["id", "slug", "title", "thumbnail", "metadata"])
      .limit(100);
    return ((res.objects || []) as Author[]).sort((a, b) => a.title.localeCompare(b.title));
  } catch {
    return [];
  }
}

export async function getAuthor(slug: string): Promise<Author | null> {
  try {
    const res = await cosmic.objects
      .findOne({ type: "authors", slug })
      .props(["id", "slug", "title", "thumbnail", "metadata"]);
    return (res.object as Author) || null;
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await cosmic.objects
      .find({ type: "categories" })
      .props(["id", "slug", "title", "metadata"])
      .limit(100);
    return ((res.objects || []) as Category[]).sort((a, b) => a.title.localeCompare(b.title));
  } catch {
    return [];
  }
}

export async function getCategory(slug: string): Promise<Category | null> {
  try {
    const res = await cosmic.objects
      .findOne({ type: "categories", slug })
      .props(["id", "slug", "title", "metadata"]);
    return (res.object as Category) || null;
  } catch {
    return null;
  }
}