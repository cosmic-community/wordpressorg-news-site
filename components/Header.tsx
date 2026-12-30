import Link from "next/link";
import { getCategories } from "@/lib/cosmic";
import WordPressMark from "./WordPressMark";

export default async function Header() {
  const categories = await getCategories();
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1d2327] text-white">
            <WordPressMark className="h-6 w-6" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">WordPress News</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-blue-700">Latest</Link>
          <Link href="/categories" className="hover:text-blue-700">Categories</Link>
          <Link href="/authors" className="hover:text-blue-700">Authors</Link>
        </nav>
      </div>
      {categories.length > 0 && (
        <div className="border-t border-slate-100">
          <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className="whitespace-nowrap rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}