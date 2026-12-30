// app/og/[kind]/[slug]/route.tsx
import { authorBio, categoryDescription, getAuthor, getCategory, getPost } from "@/lib/cosmic";
import { loadOgAvatar, renderOgImage } from "@/lib/og";
import { SITE_NAME } from "@/lib/seo";

export const revalidate = 3600;

// Generate images on first request, then cache them.
export function generateStaticParams(): { kind: string; slug: string }[] {
  return [];
}

function notFoundResponse(): Response {
  return new Response("Not found", { status: 404 });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; slug: string }> }
): Promise<Response> {
  const { kind, slug } = await params;

  switch (kind) {
    case "post": {
      const post = await getPost(slug);
      if (!post) return notFoundResponse();
      return renderOgImage({
        eyebrow: post.metadata?.categories?.[0]?.title || "News",
        title: post.title,
      });
    }
    case "author": {
      const author = await getAuthor(slug);
      if (!author) return notFoundResponse();
      return renderOgImage({
        eyebrow: "Author",
        title: author.title,
        description: authorBio(author) || `Posts by ${author.title} on ${SITE_NAME}`,
        avatar: await loadOgAvatar(author),
      });
    }
    case "category": {
      const category = await getCategory(slug);
      if (!category) return notFoundResponse();
      return renderOgImage({
        eyebrow: "Category",
        title: category.title,
        description: categoryDescription(category) || `Latest ${category.title} news from ${SITE_NAME}`,
      });
    }
    case "index": {
      if (slug === "authors") {
        return renderOgImage({
          eyebrow: SITE_NAME,
          title: "Authors",
          description: "Meet the authors behind the latest WordPress news.",
        });
      }
      if (slug === "categories") {
        return renderOgImage({
          eyebrow: SITE_NAME,
          title: "Categories",
          description: "Browse the latest WordPress news by category.",
        });
      }
      return notFoundResponse();
    }
    default:
      return notFoundResponse();
  }
}