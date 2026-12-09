import { groq } from "next-sanity";

const author = `{ name, credentials, role, bio, "image": image.asset->url }`;
const category = `{ "slug": slug.current, title, description }`;

export const badgesQuery = groq`*[_type == "badge"] | order(order asc){
  "slug": slug.current, name, shortName, tone, category, summary, description,
  criteria, disqualifiers, renewal, appliesTo, order
}`;

export const categoriesQuery = groq`*[_type == "category"] | order(title asc)${category}`;

const postFields = `
  "slug": slug.current, title, excerpt, publishedAt, readingMinutes,
  "coverImage": coverImage.asset->url,
  "category": category->${category},
  "author": author->${author},
  seoTitle, seoDescription`;

export const postsQuery = groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc){${postFields}}`;
export const postQuery = groq`*[_type == "post" && slug.current == $slug][0]{${postFields}, body[]{..., _type == "image" => {..., "url": asset->url}}}`;

export const reviewsQuery = groq`*[_type == "productReview"] | order(reviewedAt desc){
  "slug": slug.current, productName, brand, species, category, verdict, verdictSummary,
  reviewedAt, "reviewer": reviewer->${author}, "badges": badges[]->slug.current,
  keyFindings, ingredients, claims, testing
}`;

export const teamQuery = groq`*[_type == "person" && defined(group)] | order(order asc)${author.replace("}", ", group }")}`;

export const pageCopyQuery = groq`*[_type == "pageCopy" && key == $key][0]{ eyebrow, title, intro, seoTitle, seoDescription }`;
