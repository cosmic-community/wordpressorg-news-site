import Link from "next/link";
import { Post, excerptText, formatDate } from "@/lib/cosmic";
import PostImage from "./PostImage";

export function CategoryChips({ post, dark = false }: { post: Post; dark?: boolean }) {
  const cats = post.metadata?.categories || [];
  if (!cats.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {cats.map((c) => (
        <Link
          key={c.id || c.slug}
          href={`/categories/${c.slug}`}
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
            dark ? "bg-white/15 text-white hover:bg-white/25" : "bg-blue-50 text-blue-700 hover:bg-blue-100"
          }`}
        >
          {c.title}
        </Link>
      ))}
    </div>
  );
}

export default function PostCard({ post }: { post: Post }) {
  const author = post.metadata?.author;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/posts/${post.slug}`} className="block aspect-[16/9] overflow-hidden">
        <div className="h-full w-full transition duration-300 group-hover:scale-[1.02]">
          <PostImage post={post} width={640} height={360} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <CategoryChips post={post} />
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-slate-900">
          <Link href={`/posts/${post.slug}`} className="hover:text-blue-700">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">{excerptText(post, 150)}</p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-xs text-slate-500">
          {author && (
            <Link href={`/authors/${author.slug}`} className="font-medium text-slate-700 hover:text-blue-700">
              {author.title}
            </Link>
          )}
          {author && <span aria-hidden>·</span>}
          <time>{formatDate(post)}</time>
        </div>
      </div>
    </article>
  );
}