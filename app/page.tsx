import Link from "next/link";
import type { Metadata } from "next";
import { excerptText, formatDate, getPosts } from "@/lib/cosmic";
import { buildSocial, HOME_OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";
import PostCard, { CategoryChips } from "@/components/PostCard";
import PostImage from "@/components/PostImage";
import Avatar from "@/components/Avatar";

// Changed: Added home page metadata
export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
  description: SITE_DESCRIPTION,
  ...buildSocial({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    path: "/",
    imageUrl: HOME_OG_IMAGE,
  }),
};

export default async function HomePage() {
  const posts = await getPosts();
  const [hero, ...rest] = posts;

  if (!hero) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center text-slate-600">
        No posts found.
      </div>
    );
  }
  const author = hero.metadata?.author;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="pt-10 sm:pt-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Latest news</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          News from the WordPress community
        </h1>
      </section>

      <section className="mt-8 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
        <Link href={`/posts/${hero.slug}`} className="block aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
          <PostImage post={hero} width={900} height={600} priority />
        </Link>
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
          <CategoryChips post={hero} />
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
            <Link href={`/posts/${hero.slug}`} className="hover:text-blue-700">
              {hero.title}
            </Link>
          </h2>
          <p className="text-base leading-relaxed text-slate-600">{excerptText(hero, 220)}</p>
          <div className="flex items-center gap-3 pt-2 text-sm text-slate-500">
            {author && (
              <>
                <Avatar author={author} size={36} />
                <Link href={`/authors/${author.slug}`} className="font-medium text-slate-800 hover:text-blue-700">
                  {author.title}
                </Link>
                <span aria-hidden>·</span>
              </>
            )}
            <time>{formatDate(hero)}</time>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">More stories</h2>
          <span className="text-sm text-slate-500">{posts.length} posts</span>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}