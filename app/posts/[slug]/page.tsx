// app/posts/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  authorBio,
  excerptText,
  formatDate,
  getPost,
  getPosts,
  imgUrl,
  postImage,
} from "@/lib/cosmic";
import { buildSocial, featuredOgImageUrl, ogImageUrl, SITE_NAME } from "@/lib/seo";
import { CategoryChips } from "@/components/PostCard";
import Avatar from "@/components/Avatar";
import PostCard from "@/components/PostCard";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

// Changed: Added article Open Graph and Twitter card metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };

  const description = excerptText(post, 160) || `${post.title} on ${SITE_NAME}`;
  const featured = postImage(post);
  const authorName = post.metadata?.author?.title;

  return {
    title: post.title,
    description,
    ...buildSocial({
      title: post.title,
      description,
      path: `/posts/${post.slug}`,
      imageUrl: featured ? featuredOgImageUrl(featured) : ogImageUrl("post", post.slug),
      imageAlt: post.title,
      article: {
        publishedTime: post.metadata?.published_at || undefined,
        authors: authorName ? [authorName] : undefined,
      },
    }),
  };
}

function prepareHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\sdata-recalc-dims="1"/g, "");
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const author = post.metadata?.author;
  const bio = authorBio(author);
  const featured = postImage(post);
  const content = post.metadata?.content || "";
  // Avoid repeating the featured image when the content opens with the same image.
  const featuredInContent = featured && content.slice(0, 1500).includes(featured.split("?")[0]);
  const all = await getPosts();
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <Link href="/" className="text-sm font-medium text-blue-700 hover:underline">
        ← All news
      </Link>
      <div className="mt-6">
        <CategoryChips post={post} />
      </div>
      <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
        {post.title}
      </h1>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6 text-sm text-slate-500">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-2.5">
            <Avatar author={author} size={40} />
            <span className="font-medium text-slate-800 hover:text-blue-700">{author.title}</span>
          </Link>
        )}
        {author && <span aria-hidden>·</span>}
        <time>{formatDate(post)}</time>
        {post.metadata?.original_url && (
          <>
            <span aria-hidden>·</span>
            <a
              href={post.metadata.original_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700"
            >
              View original on WordPress.org ↗
            </a>
          </>
        )}
      </div>

      {featured && !featuredInContent && (
        <div className="mt-8 overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgUrl(featured, 1600)}
            alt={post.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <div className="wp-content mt-8" dangerouslySetInnerHTML={{ __html: prepareHtml(content) }} />

      {author && (
        <aside className="mt-14 flex gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <Link href={`/authors/${author.slug}`} className="shrink-0">
            <Avatar author={author} size={64} />
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Written by</p>
            <Link href={`/authors/${author.slug}`} className="mt-1 block text-lg font-semibold text-slate-900 hover:text-blue-700">
              {author.title}
            </Link>
            {bio && <p className="mt-2 text-sm leading-relaxed text-slate-600">{bio}</p>}
          </div>
        </aside>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">More news</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}