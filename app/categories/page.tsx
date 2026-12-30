import Link from "next/link";
import type { Metadata } from "next";
import { getCategories, getPosts } from "@/lib/cosmic";
import { buildSocial, ogImageUrl } from "@/lib/seo";

// Changed: Added description, Open Graph and Twitter card metadata
const title = "Categories";
const description = "Browse the latest WordPress news by category, from releases to community updates.";

export const metadata: Metadata = {
  title,
  description,
  ...buildSocial({
    title,
    description,
    path: "/categories",
    imageUrl: ogImageUrl("index", "categories"),
  }),
};

export default async function CategoriesPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);
  const counts = new Map<string, number>();
  for (const p of posts) for (const c of p.metadata?.categories || []) counts.set(c.slug, (counts.get(c.slug) || 0) + 1);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Categories</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/categories/${c.slug}`}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
          >
            <span className="font-semibold text-slate-900">{c.title}</span>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
              {counts.get(c.slug) || 0}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}