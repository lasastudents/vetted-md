import type { MetadataRoute } from "next";
import { getCategories, getPosts, getReviews } from "@/lib/content";
import { site } from "@/lib/site";

const staticRoutes = [
  "",
  "/how-it-works/product-review",
  "/how-it-works/claim-review",
  "/how-it-works/product-testing",
  "/badges",
  "/reviews",
  "/about",
  "/resources",
  "/clinicians",
  "/consumers",
  "/book-a-demo",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, reviews] = await Promise.all([getPosts(), getCategories(), getReviews()]);
  return [
    ...staticRoutes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${site.url}/resources/${p.slug}`, lastModified: p.publishedAt, priority: 0.6 })),
    ...categories.map((c) => ({ url: `${site.url}/resources/category/${c.slug}`, priority: 0.4 })),
    ...reviews.map((r) => ({ url: `${site.url}/reviews/${r.slug}`, lastModified: r.reviewedAt, priority: 0.6 })),
  ];
}
