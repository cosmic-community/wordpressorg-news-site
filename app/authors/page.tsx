import Link from "next/link";
import type { Metadata } from "next";
import { authorBio, getAuthors, getPosts } from "@/lib/cosmic";
import { buildSocial, ogImageUrl } from "@/lib/seo";
import Avatar from "@/components/Avatar";

// Changed: Added description, Open Graph and Twitter card metadata
const title = "Authors";
const description = "Meet the authors behind the latest WordPress news and browse their posts on WordPress News.";

export const metadata: Metadata = {
  title,
  description,
  ...buildSocial({
    title,
    description,
    path: "/authors",
    imageUrl: ogImageUrl("index", "authors"),
  }),
};

export default async function AuthorsPage() {
  const [authors, posts] = await Promise.all([getAuthors(), getPosts()]);
  const counts = new Map<string, number>();
  for (const p of posts) {
    const s = p.metadata?.author?.slug;
    if (s) counts.set(s, (counts.get(s) || 0) + 1);
  }
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Authors</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {authors.map((a) => (
          <Link
            key={a.id}
            href={`/authors/${a.slug}`}
            className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <Avatar author={a} size={56} />
            <div className="min-w-0">
              <h2 className="font-semibold text-slate-900">{a.title}</h2>
              <p className="text-xs text-slate-500">
                {counts.get(a.slug) || 0} {counts.get(a.slug) === 1 ? "post" : "posts"}
              </p>
              {authorBio(a) && <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{authorBio(a)}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}