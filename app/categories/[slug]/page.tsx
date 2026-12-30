// app/categories/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categoryDescription, getCategories, getCategory, getPosts } from "@/lib/cosmic";
import PostCard from "@/components/PostCard";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCategory(slug);
  return { title: c ? c.title : "Category not found" };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();
  const posts = (await getPosts()).filter((p) => (p.metadata?.categories || []).some((c) => c.slug === slug));
  const desc = categoryDescription(category);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <Link href="/categories" className="text-sm font-medium text-blue-700 hover:underline">
        ← All categories
      </Link>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Category</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{category.title}</h1>
      {desc && <p className="mt-3 max-w-2xl text-slate-600">{desc}</p>}
      <p className="mt-2 text-sm text-slate-500">
        {posts.length} {posts.length === 1 ? "post" : "posts"}
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}