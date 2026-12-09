import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBadges, getReviews } from "@/lib/content";
import { Section } from "@/components/ui";
import { BadgeSeal } from "@/components/BadgeSeal";
import { CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Product Reviews",
  description: "Public physician and veterinarian reviews of certified supplements, with ingredient evidence, claim ratings, and lab results.",
  alternates: { canonical: "/reviews" },
};

export default async function ReviewsIndex() {
  const [reviews, badges] = await Promise.all([getReviews(), getBadges()]);
  return (
    <>
      <section className="bg-paper">
        <div className="container-x py-16 sm:py-24">
          <p className="eyebrow">Reviews</p>
          <h1 className="h-display mt-5 max-w-3xl">Public reviews of certified products.</h1>
          <p className="lead mt-6 max-w-2xl">
            Every badge links to one of these pages: who reviewed it, what the evidence says, how the claims were rated,
            and what the lab found.
          </p>
        </div>
      </section>
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <Link
              key={r.slug}
              href={`/reviews/${r.slug}`}
              className="card group flex flex-col p-8 transition-shadow hover:shadow-lg hover:shadow-ink/5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-paper px-3 py-1 text-ink-soft">{r.species}</span>
                <span className="rounded-full bg-paper px-3 py-1 text-ink-soft">{r.category}</span>
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-muted">{r.brand}</p>
              <h2 className="mt-1 text-2xl">{r.productName}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{r.verdict}</p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                <div className="flex -space-x-3">
                  {badges
                    .filter((b) => r.badges.includes(b.slug))
                    .map((b) => (
                      <BadgeSeal key={b.slug} name={b.name} tone={b.tone} size={48} idSuffix={`idx-${r.slug}-${b.slug}`} />
                    ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-verify">
                  Read review <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
