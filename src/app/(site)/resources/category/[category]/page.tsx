import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getPosts } from "@/lib/content";
import { BlogIndex } from "@/components/BlogIndex";

// Pages are pre-rendered from cached CMS content; a short blocking render
// for slugs published after the build is fine.
export const instant = false;

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/category/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = (await getCategories()).find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.title} Articles`,
    description: cat.description,
    alternates: { canonical: `/resources/category/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/resources/category/[category]">) {
  const { category } = await params;
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);
  const cat = categories.find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <>
      <section className="bg-paper">
        <div className="container-x py-16 sm:py-20">
          <p className="eyebrow">Resources</p>
          <h1 className="h-display mt-5 max-w-3xl">{cat.title}</h1>
          {cat.description ? <p className="lead mt-6 max-w-2xl">{cat.description}</p> : null}
        </div>
      </section>
      <BlogIndex posts={posts.filter((p) => p.category?.slug === cat.slug)} categories={categories} activeCategory={cat.slug} />
    </>
  );
}
