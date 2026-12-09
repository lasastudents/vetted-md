/*
  Seed demo content into Sanity and demo rows into Supabase.

    npm run seed              # both
    npm run seed -- sanity    # Sanity only
    npm run seed -- supabase  # Supabase only

  Safe to re-run: Sanity documents use fixed IDs (createOrReplace) and
  Supabase demo rows are replaced. Demo rows are marked so they're easy to
  delete later: form_submissions.data->>'demo' = 'true', and sample offers
  whose product_name ends in "(Demo)".

  Needs in .env.local:
    Sanity:   NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_WRITE_TOKEN
    Supabase: SUPABASE_URL, SUPABASE_SECRET_KEY
*/
import { createClient as createSanity } from "@sanity/client";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
// @ts-expect-error -- Node runs this file directly and needs the .ts extension
import * as seed from "../src/content/seed.ts";

const only = process.argv[2];
const key = () => randomUUID().replace(/-/g, "").slice(0, 12);
const withKeys = <T extends object>(items: T[] = []) => items.map((i) => ({ _key: key(), ...i }));
const slugify = (s: string) =>
  s.toLowerCase().replace(/^dr\.?\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const ref = (id: string) => ({ _type: "reference", _ref: id, _key: key() });

// --------------------------------------------------------------- Sanity
async function seedSanity() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !token) {
    console.log("· Sanity skipped: set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN");
    return;
  }
  const client = createSanity({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2025-10-01",
    token,
    useCdn: false,
  });

  const docs: Record<string, unknown>[] = [];

  // People: authors + team, de-duplicated by name
  const people = new Map<string, Record<string, unknown>>();
  const personId = (name: string) => `person-${slugify(name)}`;
  seed.team.forEach((m, i) =>
    people.set(m.name, {
      _id: personId(m.name),
      _type: "person",
      name: m.name,
      credentials: m.credentials,
      role: m.role,
      bio: m.bio,
      group: m.group,
      order: i + 1,
    }),
  );
  for (const a of Object.values(seed.authors)) {
    if (!people.has(a.name))
      people.set(a.name, { _id: personId(a.name), _type: "person", name: a.name, credentials: a.credentials, role: a.role, bio: a.bio });
  }
  docs.push(...people.values());

  for (const b of seed.badges) {
    docs.push({
      _id: `badge-${b.slug}`,
      _type: "badge",
      name: b.name,
      slug: { _type: "slug", current: b.slug },
      shortName: b.shortName,
      tone: b.tone,
      category: b.category,
      appliesTo: b.appliesTo,
      summary: b.summary,
      description: b.description,
      criteria: b.criteria,
      disqualifiers: b.disqualifiers,
      renewal: b.renewal,
      order: b.order,
    });
  }

  for (const c of seed.categories) {
    docs.push({ _id: `category-${c.slug}`, _type: "category", title: c.title, slug: { _type: "slug", current: c.slug }, description: c.description });
  }

  for (const p of seed.posts) {
    docs.push({
      _id: `post-${p.slug}`,
      _type: "post",
      title: p.title,
      slug: { _type: "slug", current: p.slug },
      excerpt: p.excerpt,
      publishedAt: p.publishedAt,
      readingMinutes: p.readingMinutes,
      category: { _type: "reference", _ref: `category-${p.category.slug}` },
      author: { _type: "reference", _ref: personId(p.author.name) },
      body: p.body.map((block) => ({
        _key: key(),
        markDefs: [],
        ...block,
        children: ((block.children as Record<string, unknown>[]) ?? []).map((ch) => ({ _key: key(), marks: [], ...ch })),
      })),
    });
  }

  for (const r of seed.reviews) {
    docs.push({
      _id: `review-${r.slug}`,
      _type: "productReview",
      productName: r.productName,
      slug: { _type: "slug", current: r.slug },
      brand: r.brand,
      species: r.species,
      category: r.category,
      verdict: r.verdict,
      verdictSummary: r.verdictSummary,
      reviewedAt: r.reviewedAt,
      reviewer: { _type: "reference", _ref: personId(r.reviewer.name) },
      badges: r.badges.map((s) => ref(`badge-${s}`)),
      keyFindings: r.keyFindings,
      ingredients: withKeys(r.ingredients.map((i) => ({ _type: "ingredient", ...i, citations: withKeys(i.citations.map((c) => ({ _type: "citation", ...c }))) }))),
      claims: withKeys(r.claims.map((c) => ({ _type: "claimRating", ...c }))),
      ...(r.testing
        ? { testing: { ...r.testing, results: withKeys(r.testing.results.map((x) => ({ _type: "result", ...x }))) } }
        : {}),
    });
  }

  for (const [k, copy] of Object.entries(seed.pageCopy)) {
    docs.push({ _id: `pageCopy-${k}`, _type: "pageCopy", key: k, ...copy });
  }

  // Remove documents from earlier runs that used dotted IDs (dotted IDs are private in Sanity).
  const legacy: string[] = await client.fetch(
    `*[_id in path("person.*") || _id in path("badge.*") || _id in path("category.*") || _id in path("post.*") || _id in path("review.*") || _id in path("pageCopy.*")]._id`,
  );

  const tx = client.transaction();
  legacy.forEach((id) => tx.delete(id));
  docs.forEach((d) => tx.createOrReplace(d as { _id: string; _type: string }));
  await tx.commit();
  const counts = docs.reduce<Record<string, number>>((acc, d) => ((acc[d._type as string] = (acc[d._type as string] ?? 0) + 1), acc), {});
  console.log("✓ Sanity seeded:", counts);
}

// --------------------------------------------------------------- Supabase
async function seedSupabase() {
  const url = process.env.SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) {
    console.log("· Supabase skipped: set SUPABASE_URL and SUPABASE_SECRET_KEY");
    return;
  }
  const sb = createSupabase(url, secret, { auth: { persistSession: false } });

  const del1 = await sb.from("form_submissions").delete().eq("data->>demo", "true");
  if (del1.error) throw del1.error;
  const submissions = [
    { kind: "brand_inquiry", status: "new", data: { demo: true, name: "Avery Demo", email: "avery@example.com", company: "Example Brand Co.", website: "https://example.com", productType: "Human supplements", skuCount: "12", services: ["Product Review", "Claim Review"], message: "Demo inquiry: interested in certifying our sleep line." } },
    { kind: "brand_inquiry", status: "contacted", data: { demo: true, name: "Riley Demo", email: "riley@example.com", company: "Example Pet Co.", website: "https://example.org", productType: "Pet supplements", skuCount: "5", services: ["Full Certification"], message: "Demo inquiry: joint chews for dogs." } },
    { kind: "clinician_interest", status: "new", data: { demo: true, name: "Dr. Casey Demo", email: "casey@example.com", credential: "MD", specialty: "Internal Medicine", state: "CA", npi: "", interests: ["Reviewing products (paid)", "Free product samples"], message: "", consent: "on" } },
    { kind: "clinician_interest", status: "approved", data: { demo: true, name: "Dr. Morgan Demo", email: "morgan@example.com", credential: "DVM / VMD", specialty: "Small Animal", state: "TX", npi: "", interests: ["Free product samples"], message: "", consent: "on" } },
  ];
  const ins1 = await sb.from("form_submissions").insert(submissions);
  if (ins1.error) throw ins1.error;

  const del2 = await sb.from("sample_offers").delete().like("product_name", "%(Demo)");
  if (del2.error) throw del2.error;
  const offers = [
    { product_name: "Evening Magnesium Blend (Demo)", brand: "Example Brand Co.", species: "Human", quantity_total: 50, description: "30-day supply. Sleep support with magnesium glycinate and L-theanine.", available_until: "2027-03-31" },
    { product_name: "Daily Omega-3 Softgels (Demo)", brand: "Example Brand Co.", species: "Human", quantity_total: 40, description: "60 softgels, third-party tested for heavy metals.", available_until: "2027-03-31" },
    { product_name: "Hip & Joint Chews for Dogs (Demo)", brand: "Example Pet Co.", species: "Pet", quantity_total: 30, description: "90 chews, dosing by weight band.", available_until: "2027-02-28" },
  ];
  const ins2 = await sb.from("sample_offers").insert(offers);
  if (ins2.error) throw ins2.error;

  console.log(`✓ Supabase seeded: ${submissions.length} form_submissions, ${offers.length} sample_offers`);
}

try {
  if (only !== "supabase") await seedSanity();
  if (only !== "sanity") await seedSupabase();
} catch (err) {
  console.error("✗ Seed failed:", err instanceof Error ? err.message : err);
  process.exit(1);
}
