/*
  Content access layer. Each getter reads from Sanity when it is configured
  and falls back to the sample content in src/content/seed.ts otherwise (or
  when the CMS has nothing published yet for that type).

  Results are cached and tagged "cms"; the Sanity webhook at
  /api/revalidate expires that tag so edits go live within seconds.
*/
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/client";
import * as q from "@/sanity/queries";
import * as seed from "@/content/seed";
import type {
  Badge,
  Category,
  PageCopy,
  Post,
  ProductReview,
  TeamMember,
} from "@/content/types";

async function fetchCms<T>(query: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params);
  } catch (err) {
    console.error("[cms] query failed, using sample content", err);
    return null;
  }
}

const nonEmpty = <T,>(v: T[] | null | undefined): v is T[] => Array.isArray(v) && v.length > 0;

export async function getBadges(): Promise<Badge[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const data = await fetchCms<Badge[]>(q.badgesQuery);
  return nonEmpty(data) ? data : seed.badges;
}

export async function getBadge(slug: string) {
  return (await getBadges()).find((b) => b.slug === slug) ?? null;
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const data = await fetchCms<Category[]>(q.categoriesQuery);
  return nonEmpty(data) ? data : seed.categories;
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const data = await fetchCms<Post[]>(q.postsQuery);
  return nonEmpty(data) ? data : seed.posts;
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const data = await fetchCms<Post>(q.postQuery, { slug });
  return data ?? seed.posts.find((p) => p.slug === slug) ?? null;
}

export async function getReviews(): Promise<ProductReview[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const data = await fetchCms<ProductReview[]>(q.reviewsQuery);
  return nonEmpty(data) ? data : seed.reviews;
}

export async function getReview(slug: string) {
  return (await getReviews()).find((r) => r.slug === slug) ?? null;
}

export async function getTeam(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const data = await fetchCms<TeamMember[]>(q.teamQuery);
  return nonEmpty(data) ? data : seed.team;
}

/** Editable hero/SEO copy for a page; blank CMS fields fall back to defaults. */
export async function getPageCopy(key: string): Promise<PageCopy> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms");
  const fallback = seed.pageCopy[key] ?? { title: "", intro: "" };
  const data = await fetchCms<Partial<PageCopy>>(q.pageCopyQuery, { key });
  if (!data) return fallback;
  return {
    eyebrow: data.eyebrow || fallback.eyebrow,
    title: data.title || fallback.title,
    intro: data.intro || fallback.intro,
    seoTitle: data.seoTitle || fallback.seoTitle,
    seoDescription: data.seoDescription || fallback.seoDescription,
  };
}

export const homeFaqs = seed.homeFaqs;
export const consumerFaqs = seed.consumerFaqs;
