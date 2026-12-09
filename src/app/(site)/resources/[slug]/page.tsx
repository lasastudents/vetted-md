import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts } from "@/lib/content";
import { formatDate } from "@/components/ui";
import { RichText } from "@/components/RichText";
import { PostCard } from "@/components/PostCard";
import { CtaBand } from "@/components/blocks";
import { site } from "@/lib/site";

// Pages are pre-rendered from cached CMS content; a short blocking render
// for slugs published after the build is fine.
export const instant = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/resources/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: site.name },
    image: post.coverImage,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="bg-paper">
          <div className="container-x max-w-4xl py-14 sm:py-20">
            <Link href="/resources" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-verify">
              <ArrowLeft className="size-4" aria-hidden /> All resources
            </Link>
            <p className="mt-8">
              <Link href={`/resources/category/${post.category.slug}`} className="eyebrow hover:underline">
                {post.category.title}
              </Link>
            </p>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{post.title}</h1>
            <p className="lead mt-6">{post.excerpt}</p>
            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <span className="grid size-11 place-items-center rounded-full bg-ink font-display text-white">
                {post.author.name.replace(/^Dr\.\s*/, "").charAt(0)}
              </span>
              <div className="text-sm">
                <p className="font-semibold text-ink">{post.author.name}</p>
                <p className="text-muted">
                  {formatDate(post.publishedAt)} · {post.readingMinutes} min read
                </p>
              </div>
            </div>
          </div>
        </header>

        {post.coverImage ? (
          <div className="container-x max-w-5xl -mb-6 pt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverImage} alt="" className="w-full rounded-[var(--radius-card)]" />
          </div>
        ) : null}

        <div className="container-x max-w-3xl py-14">
          <RichText value={post.body} />
        </div>
      </article>

      {related.length ? (
        <section className="border-t border-line bg-white py-16">
          <div className="container-x">
            <h2 className="text-3xl">Keep reading</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <CtaBand />
    </>
  );
}
