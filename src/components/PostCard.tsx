import Link from "next/link";
import type { Post } from "@/content/types";
import { formatDate } from "./ui";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article
      className={`group relative flex flex-col ${featured ? "card overflow-hidden lg:grid lg:grid-cols-2" : ""}`}
    >
      <div
        className={`overflow-hidden bg-cream ${featured ? "aspect-[16/10] lg:aspect-auto" : "aspect-[16/10] rounded-[var(--radius-card)]"}`}
      >
        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-end bg-[radial-gradient(circle_at_80%_20%,var(--color-verify-tint),transparent_60%)] p-6">
            <span className="font-display text-2xl leading-tight text-ink/30">{post.category.title}</span>
          </div>
        )}
      </div>
      <div className={featured ? "flex flex-col justify-center p-8 sm:p-12" : "pt-6"}>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <Link href={`/resources/category/${post.category.slug}`} className="relative z-10 text-verify hover:underline">
            {post.category.title}
          </Link>
          <span className="text-muted">·</span>
          <span className="text-muted">{post.readingMinutes} min read</span>
        </div>
        <h3 className={`mt-3 ${featured ? "text-3xl sm:text-4xl" : "text-xl"} leading-snug`}>
          <Link href={`/resources/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-verify">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-ink-soft">{post.excerpt}</p>
        <p className="mt-4 text-sm text-muted">
          {post.author.name} · {formatDate(post.publishedAt)}
        </p>
      </div>
    </article>
  );
}
