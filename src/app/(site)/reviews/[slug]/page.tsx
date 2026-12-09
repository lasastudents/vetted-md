import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";
import { getBadges, getReview, getReviews } from "@/lib/content";
import { Check, Cross, formatDate } from "@/components/ui";
import { CtaBand } from "@/components/blocks";
import { BadgeSeal } from "@/components/BadgeSeal";
import { ClaimPill, DoseTag, EvidencePill } from "@/components/review";
import { site } from "@/lib/site";

// Pages are pre-rendered from cached CMS content; a short blocking render
// for slugs published after the build is fine.
export const instant = false;

export async function generateStaticParams() {
  return (await getReviews()).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/reviews/[slug]">): Promise<Metadata> {
  const review = await getReview((await params).slug);
  if (!review) return {};
  const title = `${review.productName} by ${review.brand}: Physician Review`;
  return {
    title,
    description: review.verdictSummary,
    alternates: { canonical: `/reviews/${review.slug}` },
    openGraph: { title, description: review.verdictSummary, type: "article" },
  };
}

const sections = [
  ["verdict", "The verdict"],
  ["formula", "The formula"],
  ["claims", "The claims"],
  ["testing", "Lab results"],
  ["reviewer", "Reviewer"],
] as const;

export default async function ReviewPage({ params }: PageProps<"/reviews/[slug]">) {
  const { slug } = await params;
  const [review, allBadges] = await Promise.all([getReview(slug), getBadges()]);
  if (!review) notFound();

  const earned = allBadges.filter((b) => review.badges.includes(b.slug));
  const studiesCount = review.ingredients.reduce((n, i) => n + i.citations.length, 0);
  const inRange = review.ingredients.filter((i) => i.doseVerdict === "Within studied range").length;
  const nav = sections.filter(([id]) => id !== "testing" || review.testing);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@type": "Product", name: review.productName, brand: { "@type": "Brand", name: review.brand } },
    author: { "@type": "Person", name: review.reviewer.name },
    datePublished: review.reviewedAt,
    reviewBody: review.verdictSummary,
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <section className="bg-paper">
        <div className="container-x pb-12 pt-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link href="/reviews" className="hover:text-verify">Reviews</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span>{review.brand}</span>
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-ink">{review.productName}</span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">{review.species}</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">{review.category}</span>
                <span className="rounded-full bg-verify-tint px-3 py-1 text-xs font-semibold text-verify-dark">
                  Reviewed {formatDate(review.reviewedAt)}
                </span>
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-muted">{review.brand}</p>
              <h1 className="mt-2 text-4xl leading-tight sm:text-5xl">{review.productName}</h1>
              <div id="verdict" className="mt-8 scroll-mt-32 border-l-2 border-verify pl-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-verify">The verdict</p>
                <p className="mt-2 font-display text-2xl leading-snug text-ink sm:text-3xl">{review.verdict}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{review.verdictSummary}</p>
              </div>
            </div>

            <aside className="card self-start p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Badges earned</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {earned.length ? (
                  earned.map((b) => (
                    <Link key={b.slug} href={`/badges#${b.slug}`} title={b.name}>
                      <BadgeSeal name={b.name} tone={b.tone} size={88} idSuffix={`rv-${b.slug}`} />
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-muted">No badges currently active.</p>
                )}
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-6 text-center">
                <div>
                  <dt className="text-xs text-muted">Ingredients</dt>
                  <dd className="font-display text-3xl text-ink">{review.ingredients.length}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">At studied dose</dt>
                  <dd className="font-display text-3xl text-ink">{inRange}/{review.ingredients.length}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Sources</dt>
                  <dd className="font-display text-3xl text-ink">{studiesCount}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* In-page nav */}
      <div className="sticky top-18 z-30 border-y border-line bg-white/95 backdrop-blur">
        <nav aria-label="Review sections" className="container-x flex gap-6 overflow-x-auto py-3.5 text-sm font-medium">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap text-ink-soft hover:text-verify">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container-x grid grid-cols-1 gap-16 py-16 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-20">
          {/* Key findings */}
          <section>
            <h2 className="text-3xl">Key findings</h2>
            <ol className="mt-8 space-y-4">
              {review.keyFindings.map((f, i) => (
                <li key={f} className="flex gap-4">
                  <span className="font-display text-lg text-verify">{String(i + 1).padStart(2, "0")}</span>
                  <p className="leading-relaxed text-ink-soft">{f}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Formula */}
          <section id="formula" className="scroll-mt-36">
            <h2 className="text-3xl">The formula</h2>
            <p className="mt-3 text-ink-soft">Each active ingredient, its form and dose, and the strength of the research behind it.</p>
            <div className="mt-8 space-y-5">
              {review.ingredients.map((ing) => (
                <article key={ing.name} className="card p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl">{ing.name}</h3>
                        <span className="rounded-md bg-paper px-2 py-0.5 text-xs font-semibold text-muted">{ing.role}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{ing.form}</p>
                    </div>
                    <EvidencePill level={ing.evidence} />
                  </div>
                  <dl className="mt-5 grid gap-4 rounded-xl bg-paper p-4 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-muted">Amount per serving</dt>
                      <dd className="mt-1 font-semibold text-ink">{ing.amount}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Studied range</dt>
                      <dd className="mt-1 font-semibold text-ink">{ing.studiedRange}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Dose check</dt>
                      <dd className="mt-1"><DoseTag verdict={ing.doseVerdict} /></dd>
                    </div>
                  </dl>
                  <p className="mt-5 leading-relaxed text-ink-soft">{ing.summary}</p>
                  {ing.citations.length ? (
                    <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                      {ing.citations.map((c) => {
                        const href = c.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${c.pmid}/` : c.url;
                        return (
                          <li key={c.label} className="text-sm">
                            <a href={href} target="_blank" rel="noopener noreferrer" className="text-verify hover:underline">
                              {c.label}{c.pmid ? ` (PMID ${c.pmid})` : ""}
                              <ExternalLink className="ml-1 inline size-3.5 align-[-2px]" aria-hidden />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          {/* Claims */}
          <section id="claims" className="scroll-mt-36">
            <h2 className="text-3xl">The claims</h2>
            <p className="mt-3 text-ink-soft">Marketing and health claims made for this product, each rated by our physician team.</p>
            <div className="card mt-8 divide-y divide-line">
              {review.claims.map((c) => (
                <div key={c.claim} className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-display text-lg text-ink">&ldquo;{c.claim}&rdquo;</p>
                    <ClaimPill rating={c.rating} />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.rationale}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Testing */}
          {review.testing ? (
            <section id="testing" className="scroll-mt-36">
              <h2 className="text-3xl">Lab results</h2>
              <p className="mt-3 text-ink-soft">
                Lot {review.testing.lot} · tested {formatDate(review.testing.date)} · {review.testing.lab}
              </p>
              <div className="card mt-8 overflow-x-auto">
                <table className="w-full text-left text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
                      <th className="px-3 py-4 sm:px-6 font-semibold">Contaminant</th>
                      <th className="px-3 py-4 sm:px-6 font-semibold">Result</th>
                      <th className="px-3 py-4 sm:px-6 font-semibold">Our limit</th>
                      <th className="px-3 py-4 sm:px-6 font-semibold"><span className="sr-only">Pass</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {review.testing.results.map((r) => (
                      <tr key={r.analyte}>
                        <td className="px-3 py-4 sm:px-6 font-semibold text-ink">{r.analyte}</td>
                        <td className="px-3 py-4 sm:px-6 text-ink-soft">{r.result}</td>
                        <td className="px-3 py-4 sm:px-6 text-ink-soft">{r.limit}</td>
                        <td className="px-3 py-4 sm:px-6">
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            {r.pass ? <><Check /> <span className="sr-only text-verify sm:not-sr-only">Pass</span></> : <><Cross /> <span className="sr-only text-alert sm:not-sr-only">Over limit</span></>}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {/* Reviewer */}
          <section id="reviewer" className="scroll-mt-36">
            <h2 className="text-3xl">Reviewed by</h2>
            <div className="card mt-8 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-ink font-display text-2xl text-white">
                {review.reviewer.name.replace(/^Dr\.\s*/, "").charAt(0)}
              </span>
              <div>
                <p className="font-display text-xl text-ink">{review.reviewer.name}</p>
                <p className="text-sm text-muted">{review.reviewer.credentials}</p>
                {review.reviewer.bio ? <p className="mt-3 leading-relaxed text-ink-soft">{review.reviewer.bio}</p> : null}
              </div>
            </div>
          </section>

          <p className="rounded-xl bg-paper p-5 text-xs leading-relaxed text-muted">
            This review assesses the formula, claims, and test results provided at the time of review against our
            published criteria. It is not medical advice and these statements have not been evaluated by the FDA. This
            product is not intended to diagnose, treat, cure, or prevent any disease. Consult your clinician
            {review.species === "Pet" ? " or veterinarian" : ""} before use.
          </p>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-40 space-y-4">
            <div className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Status</p>
              <p className="mt-2 flex items-center gap-2 font-semibold text-verify">
                <span className="size-2 rounded-full bg-verify" aria-hidden /> Active
              </p>
              <p className="mt-1 text-sm text-muted">Next re-review within 12 months of {formatDate(review.reviewedAt)}</p>
            </div>
            <PrintButton />
          </div>
        </aside>
      </div>

      <CtaBand title="Want a review page like this for your product?" />
    </>
  );
}
