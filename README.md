# Vetted MD: marketing site (MVP)

Marketing site for a physician-led supplement review and certification business covering human and pet D2C products.

> **"Vetted MD" is a working name.** Change it in one place, `src/lib/site.ts`, along with the contact email, Calendly link and footer copy.
> All people, products and lab results in `src/content/seed.ts` are **illustrative placeholders**. Replace them before launch.

## What's included

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero with a live review preview, services, how it works, featured badges, trust stats, FAQ, demo CTA |
| `/how-it-works/product-review` | Ingredient-level physician review, evidence scale |
| `/how-it-works/claim-review` | Claim rating scale and sample claim report |
| `/how-it-works/product-testing` | Coordinate testing or submit existing COAs; per-serving limits table |
| `/badges` | Badge gallery plus full criteria, disqualifiers and renewal for each badge (anchor-linked, e.g. `/badges#claims-verified`) |
| `/reviews`, `/reviews/[slug]` | Public product review pages: verdict, formula, claims, lab results, reviewer, JSON-LD |
| `/resources`, `/resources/[slug]`, `/resources/category/[category]` | Blog with categories |
| `/clinicians` | Network benefits (incl. free samples) and the **clinician interest form** |
| `/consumers` | Why to trust the badges: process, independence, standards |
| `/about` | Story, values, team (leadership + medical review board) |
| `/book-a-demo` | Embedded **Calendly** plus a **brand inquiry form** |
| `/privacy`, `/terms` | Placeholder legal pages |
| `/studio` | **Sanity CMS** editor (after connecting a project) |
| `/sitemap.xml`, `/robots.txt` | Generated automatically, including every blog post and review |

**Functional requirements**
- Responsive from 375px phones to wide desktop, with a mobile menu and an accessible dropdown (keyboard, Esc, skip link).
- Forms are validated on the server, protected with a honeypot, **stored** in Supabase and **emailed** to you via Resend.
- Calendly embed is lazy-loaded and has a fallback link.
- SEO: per-page titles and descriptions (editable in the CMS), canonical URLs, Open Graph tags, sitemap, robots, and JSON-LD for articles and reviews. Clean URLs.
- Performance: nearly every page is pre-rendered as static HTML and served from the CDN, fonts are self-hosted via `next/font`, and badge artwork is inline SVG (no image requests).
- Google Analytics 4 loads when `NEXT_PUBLIC_GA_ID` is set.

## Stack and why it fits

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 16 (App Router) + TypeScript** | Static-fast marketing pages and secure server-side code (auth, database, APIs) in one codebase. The clinician portal becomes new routes in this app, not a rebuild. |
| CMS | **Sanity** (embedded at `/studio`) | A friendly editor for non-developers: page text, blog posts with categories, badges, reviews and team. Free tier is generous, and publishing goes live in seconds via webhook. |
| Database + Auth | **Supabase** (Postgres) | Stores form submissions today. For phase 2 it already provides user accounts (email, magic link, SSO), **Row-Level Security** for role-based access, and a real relational database. |
| Email | **Resend** | Simple transactional email for form notifications, and later portal emails. |
| Hosting | **Vercel** (recommended) | Zero-config Next.js hosting, a global CDN, and preview deployments for every change. |
| Styling | Tailwind CSS 4 | Design tokens live in `src/app/globals.css`. |

### Phase 2: clinician portal (planned, not built)
The groundwork is already in place:
- `supabase/migrations/0001_init.sql` already defines `profiles` (role: `clinician` / `admin` / `brand`, verification status), `sample_offers` and `sample_claims`, **with RLS policies**: only *verified* clinicians can see active offers and claim samples, clinicians see only their own claims, and admins manage everything.
- To build it: add `@supabase/ssr`, a `/portal` route group protected by a Next.js proxy (middleware) check, sign-in pages, and an admin view to verify clinicians (approved entries from the existing `form_submissions` table can be invited directly).

## Run locally

```bash
npm install
cp .env.example .env.local   # all values optional for local dev
npm run dev                  # http://localhost:3000
```

With no keys set, the site runs on the sample content, and form submissions are written to `.data/submissions.jsonl` and logged to the console.

## Going live: setup checklist

1. **Sanity (CMS)**
   - Create a project at <https://www.sanity.io/manage>, then set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
   - In the project's **API → CORS origins**, add `http://localhost:3000` and your production domain (tick *Allow credentials*).
   - Open `/studio`, sign in, and add content. Anything you publish replaces the sample content of that type.
   - **API → Webhooks**: URL `https://YOUR-DOMAIN/api/revalidate`, triggers create/update/delete, with a secret that matches `SANITY_REVALIDATE_SECRET`. Without the webhook, changes still appear within about an hour.
2. **Supabase (form storage)**: create a project and run `supabase/migrations/0001_init.sql` in the SQL editor. Then set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (the `sb_secret_…` key; server-only, never prefix it with `NEXT_PUBLIC_`). Submissions appear under **Table editor → form_submissions**.
3. **Resend (email)**: verify your sending domain, then set `RESEND_API_KEY`, `NOTIFY_EMAIL_TO` (comma-separate multiple addresses) and `NOTIFY_EMAIL_FROM`.
4. **Calendly**: set `NEXT_PUBLIC_CALENDLY_URL` to your event link.
5. **Google Analytics**: set `NEXT_PUBLIC_GA_ID` (`G-…`).
6. **Domain**: set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (used for the sitemap, canonical URLs and Open Graph).
7. Deploy to Vercel: import the repo and add the same environment variables.

## Demo data

```bash
npm run seed              # Sanity + Supabase
npm run seed -- sanity    # Sanity only (needs SANITY_API_WRITE_TOKEN)
npm run seed -- supabase  # Supabase only
```

This loads the sample content from `src/content/seed.ts` into Sanity (badges, reviews, posts, categories, people, page text) and adds demo rows to Supabase (form submissions and sample offers). It is safe to re-run. Demo Supabase rows are marked (`data->>'demo' = 'true'`, or a product name ending in "(Demo)") so you can delete them before launch.

## Editing content (no developer needed)

In `/studio`:
- **Page text**: create one entry per page (pick the page from the list) to override its heading, intro and SEO title/description. Blank fields keep the default copy.
- **Blog posts / Blog categories**: write posts with headings, lists, links, images and callout boxes, and set a category, author, cover image and SEO fields.
- **Badges**: name, color, criteria, disqualifiers, renewal and display order. The seal artwork is generated automatically.
- **Product reviews**: ingredients (with evidence level, dose check and PubMed IDs), claim ratings, lab results and badges earned.
- **People & reviewers**: authors and reviewers. Set *Show on About page as* to list someone on the team page.

Hard-coded copy that is less likely to change (service page body sections, FAQs, the badge limits table) lives in the page files under `src/app/(site)/`. Any of it can be moved into the CMS the same way if needed.

## Project map

```
src/
  app/(site)/…        pages (see the table above)
  app/actions.ts      form server actions (validation)
  app/api/revalidate  Sanity publish webhook
  app/studio          embedded Sanity Studio
  components/         Header, Footer, BadgeSeal, forms, review UI, blocks
  content/seed.ts     sample content and default page copy
  content/types.ts    shared content types
  lib/content.ts      CMS access with cached fallback to seed content
  lib/submissions.ts  store + email form submissions
  lib/site.ts         brand name, nav, contact, Calendly
  sanity/             CMS schema, client, queries
supabase/migrations/  database schema (forms now, portal later)
```

## Before launch
- [ ] Replace placeholder team, reviews and lab results in the CMS (or `seed.ts`)
- [ ] Write the real About story
- [ ] Have counsel review the privacy policy, terms, the disclaimer language and the contaminant limits
- [ ] Replace the placeholder favicon (`src/app/icon.svg`) and add an Open Graph image (`src/app/opengraph-image.png`)
- [ ] Connect Sanity, Supabase, Resend, Calendly and GA as described above
