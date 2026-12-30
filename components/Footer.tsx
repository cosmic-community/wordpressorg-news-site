import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          Migrated from{" "}
          <a href="https://wordpress.org/news/" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-800">
            WordPress.org News
          </a>{" "}
          to{" "}
          <a href="https://www.cosmicjs.com" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-800">
            Cosmic
          </a>
          . Demo site; content belongs to its original authors.
        </p>
        <div className="flex gap-4">
          <Link href="/agent.txt" className="hover:text-slate-800">agent.txt</Link>
          <Link href="/llms.txt" className="hover:text-slate-800">llms.txt</Link>
        </div>
      </div>
    </footer>
  );
}