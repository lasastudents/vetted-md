import { getCategories, getPageCopy, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { BlogIndex } from "@/components/BlogIndex";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("resources"), "/resources");
}

export default async function ResourcesPage() {
  const [copy, posts, categories] = await Promise.all([getPageCopy("resources"), getPosts(), getCategories()]);
  return (
    <>
      <section className="bg-paper">
        <div className="container-x py-16 sm:py-20">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-3xl">{copy.title}</h1>
          <p className="lead mt-6 max-w-2xl">{copy.intro}</p>
        </div>
      </section>
      <BlogIndex posts={posts} categories={categories} />
    </>
  );
}
