import { Author, authorAvatar, imgUrl } from "@/lib/cosmic";

export default function Avatar({ author, size = 40 }: { author?: Author | null; size?: number }) {
  const src = authorAvatar(author);
  const initials = (author?.title || "?")
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imgUrl(src, size * 2, size * 2)}
        alt={author?.title || "Author"}
        width={size}
        height={size}
        className="rounded-full object-cover ring-2 ring-white"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="flex items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700"
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}