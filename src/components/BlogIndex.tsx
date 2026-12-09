import Link from "next/link";
import type { Category, Post } from "@/content/types";
import { PostCard } from "./PostCard";

export function BlogIndex({
  posts,
  categories,
  activeCategory,
}: {
  posts: Post[];
  categories: Category[];
  activeCategory?: string;
}) {
  const [first, ...rest] = posts;
  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? "border-ink bg-ink text-white" : "border-line text-ink-soft hover:border-ink/40"
    }`;

  return (
    <div className="container-x py-14 sm:py-20">
      <nav aria-label="Categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        <Link href="/resources" className={chip(!activeCategory)}>
          All
        </Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/resources/category/${c.slug}`} className={chip(activeCategory === c.slug)}>
            {c.title}
          </Link>
        ))}
      </nav>

      {first ? (
        <>
          <div className="mt-10">
            <PostCard post={first} featured={!activeCategory} />
          </div>
          {rest.length ? (
            <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <p className="mt-14 text-ink-soft">No articles in this category yet.</p>
      )}
    </div>
  );
}
