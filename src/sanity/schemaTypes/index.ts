import { defineArrayMember, defineField, defineType } from "sanity";

/*
  CMS content model. Field names match src/content/types.ts so the site can
  render CMS content and the built-in sample content the same way.
*/

const seoFields = [
  defineField({ name: "seoTitle", title: "SEO title", type: "string", group: "seo", description: "Shown in Google results and browser tabs. ~60 characters.", validation: (r) => r.max(70) }),
  defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 3, group: "seo", description: "Shown under the title in Google. ~155 characters.", validation: (r) => r.max(170) }),
];

export const pageCopy = defineType({
  name: "pageCopy",
  title: "Page text",
  type: "document",
  groups: [{ name: "content", default: true }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({
      name: "key",
      title: "Page",
      type: "string",
      group: "content",
      validation: (r) => r.required(),
      options: {
        list: [
          { title: "Homepage", value: "home" },
          { title: "Product Review", value: "product-review" },
          { title: "Claim Review", value: "claim-review" },
          { title: "Product Testing", value: "product-testing" },
          { title: "Badges", value: "badges" },
          { title: "About", value: "about" },
          { title: "Clinicians", value: "clinicians" },
          { title: "Consumers", value: "consumers" },
          { title: "Resources", value: "resources" },
          { title: "Book a Demo", value: "book-a-demo" },
        ],
      },
    }),
    defineField({ name: "eyebrow", title: "Small label above the heading", type: "string", group: "content" }),
    defineField({ name: "title", title: "Main heading", type: "string", group: "content" }),
    defineField({ name: "intro", title: "Intro paragraph", type: "text", rows: 4, group: "content" }),
    ...seoFields,
  ],
  preview: { select: { title: "key", subtitle: "title" } },
});

export const badge = defineType({
  name: "badge",
  title: "Badge",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "shortName", title: "Short name", type: "string" }),
    defineField({
      name: "tone",
      title: "Color",
      type: "string",
      initialValue: "verify",
      options: { list: [{ title: "Green", value: "verify" }, { title: "Navy", value: "ink" }, { title: "Brass", value: "brass" }, { title: "Blue (pet)", value: "pet" }], layout: "radio" },
    }),
    defineField({ name: "category", type: "string", options: { list: ["Review", "Claims", "Testing", "Certification"] } }),
    defineField({ name: "appliesTo", title: "Applies to", type: "array", of: [{ type: "string" }], options: { list: ["Human", "Pet"] } }),
    defineField({ name: "summary", type: "text", rows: 2, description: "One-sentence summary shown on cards." }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "criteria", title: "Required criteria", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "disqualifiers", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "renewal", title: "Renewal policy", type: "string" }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "category" } },
});

export const person = defineType({
  name: "person",
  title: "Person",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "credentials", type: "string", description: 'e.g. "MD, Board-certified Internal Medicine"' }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "bio", type: "text", rows: 4 }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "group",
      title: "Show on About page as",
      type: "string",
      description: "Leave empty to use this person only as an author/reviewer.",
      options: { list: ["Leadership", "Medical Review Board"] },
    }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 10 }),
  ],
  preview: { select: { title: "name", subtitle: "credentials", media: "image" } },
});

export const category = defineType({
  name: "category",
  title: "Blog category",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 2 }),
  ],
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  groups: [{ name: "content", default: true }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "title", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", group: "content", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", type: "text", rows: 3, group: "content", validation: (r) => r.required().max(240) }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }], group: "content", validation: (r) => r.required() }),
    defineField({ name: "author", type: "reference", to: [{ type: "person" }], group: "content", validation: (r) => r.required() }),
    defineField({ name: "publishedAt", title: "Publish date", type: "date", group: "content", initialValue: () => new Date().toISOString().slice(0, 10), validation: (r) => r.required() }),
    defineField({ name: "readingMinutes", title: "Reading time (minutes)", type: "number", group: "content", initialValue: 5 }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", group: "content", options: { hotspot: true } }),
    defineField({
      name: "body",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({ type: "image", fields: [defineField({ name: "alt", title: "Alt text", type: "string" }), defineField({ name: "caption", type: "string" })] }),
        defineArrayMember({ name: "callout", title: "Callout box", type: "object", fields: [defineField({ name: "text", type: "text" })] }),
      ],
    }),
    ...seoFields,
  ],
  orderings: [{ title: "Newest", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "coverImage" } },
});

export const productReview = defineType({
  name: "productReview",
  title: "Product review",
  type: "document",
  groups: [
    { name: "overview", default: true },
    { name: "ingredients" },
    { name: "claims" },
    { name: "testing", title: "Lab testing" },
  ],
  fields: [
    defineField({ name: "productName", title: "Product name", type: "string", group: "overview", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", group: "overview", options: { source: "productName" }, validation: (r) => r.required() }),
    defineField({ name: "brand", type: "string", group: "overview", validation: (r) => r.required() }),
    defineField({ name: "species", type: "string", group: "overview", options: { list: ["Human", "Pet"], layout: "radio" }, initialValue: "Human" }),
    defineField({ name: "category", title: "Product category", type: "string", group: "overview" }),
    defineField({ name: "verdict", title: "Verdict headline", type: "string", group: "overview" }),
    defineField({ name: "verdictSummary", title: "Verdict summary", type: "text", rows: 4, group: "overview" }),
    defineField({ name: "reviewedAt", title: "Review date", type: "date", group: "overview" }),
    defineField({ name: "reviewer", type: "reference", to: [{ type: "person" }], group: "overview" }),
    defineField({ name: "badges", title: "Badges earned", type: "array", of: [{ type: "reference", to: [{ type: "badge" }] }], group: "overview" }),
    defineField({ name: "keyFindings", title: "Key findings", type: "array", of: [{ type: "string" }], group: "overview" }),
    defineField({
      name: "ingredients",
      type: "array",
      group: "ingredients",
      of: [
        defineArrayMember({
          type: "object",
          name: "ingredient",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({ name: "form", type: "string" }),
            defineField({ name: "amount", type: "string" }),
            defineField({ name: "studiedRange", title: "Studied range", type: "string" }),
            defineField({ name: "doseVerdict", title: "Dose check", type: "string", options: { list: ["Within studied range", "Below studied range", "Above studied range", "No established range"] } }),
            defineField({ name: "evidence", title: "Evidence level", type: "string", options: { list: ["Strong", "Moderate", "Emerging", "Limited"] } }),
            defineField({ name: "role", type: "string", options: { list: ["Primary", "Supporting"] } }),
            defineField({ name: "summary", type: "text", rows: 3 }),
            defineField({
              name: "citations",
              type: "array",
              of: [defineArrayMember({ type: "object", name: "citation", fields: [defineField({ name: "label", type: "string" }), defineField({ name: "pmid", title: "PubMed ID", type: "string" }), defineField({ name: "url", type: "url" })] })],
            }),
          ],
          preview: { select: { title: "name", subtitle: "amount" } },
        }),
      ],
    }),
    defineField({
      name: "claims",
      type: "array",
      group: "claims",
      of: [
        defineArrayMember({
          type: "object",
          name: "claimRating",
          fields: [
            defineField({ name: "claim", type: "string" }),
            defineField({ name: "rating", type: "string", options: { list: ["Supported", "Partially supported", "Insufficient evidence", "Not supported"] } }),
            defineField({ name: "rationale", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "claim", subtitle: "rating" } },
        }),
      ],
    }),
    defineField({
      name: "testing",
      type: "object",
      group: "testing",
      fields: [
        defineField({ name: "lab", type: "string" }),
        defineField({ name: "date", type: "date" }),
        defineField({ name: "lot", title: "Lot number", type: "string" }),
        defineField({
          name: "results",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "result",
              fields: [
                defineField({ name: "analyte", title: "Contaminant", type: "string" }),
                defineField({ name: "result", type: "string" }),
                defineField({ name: "limit", type: "string" }),
                defineField({ name: "pass", type: "boolean", initialValue: true }),
              ],
              preview: { select: { title: "analyte", subtitle: "result" } },
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { select: { title: "productName", subtitle: "brand" } },
});

export const schemaTypes = [pageCopy, badge, productReview, post, category, person];
