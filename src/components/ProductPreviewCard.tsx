import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Badge, ProductReview } from "@/content/types";
import { BadgeSeal } from "./BadgeSeal";
import { Check } from "./ui";

/** Hero visual: how a review + badge appears when embedded on a brand's product page. */
export function ProductPreviewCard({ review, badges }: { review: ProductReview; badges: Badge[] }) {
  const earned = badges.filter((b) => review.badges.includes(b.slug));
  const top = earned.find((b) => b.slug === "fully-certified") ?? earned[0];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="card relative overflow-hidden p-6 shadow-2xl shadow-ink/10 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{review.brand}</p>
            <p className="mt-1 font-display text-2xl leading-tight text-ink">{review.productName}</p>
            <span className="mt-3 inline-block rounded-full bg-verify-tint px-3 py-1 text-xs font-semibold text-verify">
              {review.species}
            </span>
          </div>
          {top ? (
            <div className="-mr-2 -mt-2 shrink-0 drop-shadow-md">
              <BadgeSeal name={top.name} tone={top.tone} size={96} idSuffix="hero" />
            </div>
          ) : null}
        </div>

        <div className="mt-6 rounded-2xl bg-paper p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-verify">Physician verdict</p>
          <p className="mt-2 font-display text-lg leading-snug text-ink">{review.verdict}</p>
          <ul className="mt-4 space-y-2.5">
            {review.keyFindings.slice(0, 3).map((f) => (
              <li key={f} className="flex gap-2.5 text-sm leading-snug text-ink-soft">
                <Check className="mt-px size-4" /> {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-ink font-display text-sm text-white">
            {review.reviewer.name.replace(/^Dr\.\s*/, "").charAt(0)}
          </span>
          <div className="text-sm">
            <p className="font-semibold text-ink">{review.reviewer.name}</p>
            <p className="text-muted">{review.reviewer.credentials}</p>
          </div>
        </div>

        <Link
          href={`/reviews/${review.slug}`}
          className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm font-semibold text-ink hover:text-verify"
        >
          Read the full review
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
