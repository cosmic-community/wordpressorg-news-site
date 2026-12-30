import { Post, imgUrl, postImage } from "@/lib/cosmic";
import WordPressMark from "./WordPressMark";

const palettes = [
  ["#0b1f3a", "#1d4f91", "#3858e9"],
  ["#111827", "#1f3b63", "#2563eb"],
  ["#0f172a", "#134e4a", "#0d9488"],
  ["#1e1b4b", "#3730a3", "#6366f1"],
  ["#172554", "#1e3a8a", "#3b82f6"],
  ["#1c1917", "#44403c", "#78716c"],
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export default function PostImage({
  post,
  width = 800,
  height = 450,
  className = "",
  priority = false,
}: {
  post: Post;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}) {
  const src = postImage(post);
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imgUrl(src, width * 2, height * 2)}
        alt={post.title}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  const cats = post.metadata?.categories || [];
  const label = cats[0]?.title || "WordPress News";
  const [a, b, c] = palettes[hash(post.slug) % palettes.length];
  const version = post.title.match(/\b(\d+\.\d+(?:\.\d+)?)\b/)?.[1];
  return (
    <div
      className={`relative flex h-full w-full items-end overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${a} 0%, ${b} 55%, ${c} 100%)` }}
      role="img"
      aria-label={`${post.title} (no image)`}
    >
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />
      <WordPressMark className="absolute -right-6 -top-6 h-40 w-40 text-white/10" />
      <div className="relative flex w-full items-end justify-between gap-3 p-5 text-white">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">{label}</div>
          {version && <div className="mt-1 text-3xl font-bold tracking-tight">WordPress {version}</div>}
        </div>
        <WordPressMark className="h-8 w-8 shrink-0 text-white/80" />
      </div>
    </div>
  );
}