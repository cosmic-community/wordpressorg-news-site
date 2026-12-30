// app/authors/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { authorBio, getAuthor, getAuthors, getPosts } from "@/lib/cosmic";
import { buildSocial, ogImageUrl, SITE_NAME, truncate } from "@/lib/seo";
import Avatar from "@/components/Avatar";
import PostCard from "@/components/PostCard";

export async function generateStaticParams() {
  const authors = await getAuthors();
  return authors.map((a) => ({ slug: a.slug }));
}

// Changed: Added description, Open Graph and Twitter card metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getAuthor(slug);
  if (!a) return { title: "Author not found" };

  const description = truncate(authorBio(a)) || `Posts by ${a.title} on ${SITE_NAME}`;
  return {
    title: a.title,
    description,
    ...buildSocial({
      title: a.title,
      description,
      path: `/authors/${a.slug}`,
      imageUrl: ogImageUrl("author", a.slug),
    }),
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = await getAuthor(slug);
  if (!author) notFound();
  const posts = (await getPosts()).filter((p) => p.metadata?.author?.slug === slug);
  const bio = authorBio(author);
  const profile = author.metadata?.profile_url;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <section className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/60 p-6 sm:flex-row sm:items-center sm:p-10">
        <Avatar author={author} size={112} />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Author</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{author.title}</h1>
          {bio && <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{bio}</p>}
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
            <span>
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </span>
            {profile && (
              <a href={profile} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                WordPress.org profile ↗
              </a>
            )}
          </div>
        </div>
      </section>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}