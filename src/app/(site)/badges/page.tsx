import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { getBadges, getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Button, Check, Cross, Section, SectionHeader } from "@/components/ui";
import { CtaBand, PageHero } from "@/components/blocks";
import { BadgeSeal } from "@/components/BadgeSeal";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("badges"), "/badges");
}

export default async function BadgesPage() {
  const [copy, badges] = await Promise.all([getPageCopy("badges"), getBadges()]);

  return (
    <>
      <PageHero copy={copy}>
        <Button href="/book-a-demo" size="lg">Book a Demo</Button>
        <Button href="/reviews" variant="secondary" size="lg">See badges on a review</Button>
      </PageHero>

      {/* Gallery */}
      <section className="border-b border-line bg-white py-14">
        <div className="container-x">
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-8 sm:justify-between">
            {badges.map((b) => (
              <li key={b.slug}>
                <a href={`#${b.slug}`} className="group flex flex-col items-center gap-3 text-center">
                  <span className="transition-transform duration-300 group-hover:-translate-y-1">
                    <BadgeSeal name={b.name} tone={b.tone} size={128} idSuffix={`gal-${b.slug}`} />
                  </span>
                  <span className="text-sm font-semibold text-ink group-hover:text-verify">{b.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Detail per badge */}
      <Section tone="paper">
        <SectionHeader
          eyebrow="Criteria"
          title="Exactly what each badge requires."
          intro="Criteria are the same for every brand and are published here in full. A badge lapses automatically if it is not renewed."
        />
        <div className="mt-14 space-y-6">
          {badges.map((b) => (
            <article
              key={b.slug}
              id={b.slug}
              className="card scroll-mt-28 grid gap-10 p-8 sm:p-10 lg:grid-cols-[13rem_1fr_1fr]"
            >
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <BadgeSeal name={b.name} tone={b.tone} size={168} idSuffix={`det-${b.slug}`} />
                <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                  <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink-soft">{b.category}</span>
                  {b.appliesTo.map((a) => (
                    <span key={a} className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink-soft">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl">{b.name}</h2>
                <p className="mt-4 leading-relaxed text-ink-soft">{b.description}</p>
                <p className="mt-6 flex gap-3 rounded-xl bg-paper p-4 text-sm leading-relaxed text-ink-soft">
                  <RefreshCw className="mt-0.5 size-4 shrink-0 text-verify" aria-hidden />
                  <span><strong className="font-semibold text-ink">Renewal: </strong>{b.renewal}</span>
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Required</h3>
                <ul className="mt-4 space-y-3">
                  {b.criteria.map((c) => (
                    <li key={c} className="flex gap-3 leading-snug text-ink">
                      <Check /> <span>{c}</span>
                    </li>
                  ))}
                </ul>
                {b.disqualifiers.length ? (
                  <>
                    <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Disqualifies</h3>
                    <ul className="mt-4 space-y-3">
                      {b.disqualifiers.map((c) => (
                        <li key={c} className="flex gap-3 leading-snug text-ink-soft">
                          <Cross /> <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeader
            eyebrow="Every badge is verifiable"
            title="One click from badge to proof."
            intro="Badges link to a public review page showing the reviewer, the date, the evidence, and any test results. If a badge lapses, the page says so."
          />
          <div className="flex justify-center">
            <Link href="/reviews" className="card flex items-center gap-5 p-5 pr-8 shadow-lg shadow-ink/5 transition-shadow hover:shadow-xl">
              <BadgeSeal name="Fully Certified" tone="verify" size={84} idSuffix="verify" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-verify">Verified · Active</span>
                <span className="mt-1 block font-display text-xl text-ink">View the public review</span>
                <span className="text-sm text-muted">Reviewer, date, evidence & lab results</span>
              </span>
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand title="Find out which badges your product can earn." />
    </>
  );
}
