import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileSearch, FlaskConical, MessageSquareQuote, PawPrint, User } from "lucide-react";
import { getBadges, getPageCopy, getReviews, homeFaqs } from "@/lib/content";
import { Button, Check, Section, SectionHeader } from "@/components/ui";
import { CtaBand, Faq, Stat, Steps } from "@/components/blocks";
import { BadgeSeal } from "@/components/BadgeSeal";
import { ProductPreviewCard } from "@/components/ProductPreviewCard";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const services = [
  {
    icon: FileSearch,
    title: "Product Review",
    href: "/how-it-works/product-review",
    body: "A licensed physician reviews each ingredient's form and dose against peer-reviewed research and writes a cited review.",
  },
  {
    icon: MessageSquareQuote,
    title: "Claim Review",
    href: "/how-it-works/claim-review",
    body: "Every claim on your label, site, and ads gets an evidence rating, so you know exactly what you can say.",
  },
  {
    icon: FlaskConical,
    title: "Product Testing",
    href: "/how-it-works/product-testing",
    body: "Independent lab testing for lead and heavy metals, or expert review of the certificates you already have.",
  },
];

const trust = [
  "Licensed MDs, DOs & DVMs",
  "Every ingredient cited to research",
  "ISO 17025-accredited labs",
  "Flat fee, never pay-for-results",
];

export default async function HomePage() {
  const [copy, badges, reviews] = await Promise.all([getPageCopy("home"), getBadges(), getReviews()]);
  const featured = badges.slice(0, 4);
  const sample = reviews[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-10 hidden size-[40rem] rounded-full bg-verify-tint/70 blur-3xl lg:block"
        />
        <div className="container-x relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-verify" aria-hidden />
              {copy.eyebrow}
            </p>
            <h1 className="h-display mt-6">{copy.title}</h1>
            <p className="lead mt-6 max-w-xl">{copy.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/book-a-demo" size="lg">
                Book a Demo
              </Button>
              <Button href={sample ? `/reviews/${sample.slug}` : "/badges"} variant="secondary" size="lg">
                See a Sample Review
              </Button>
            </div>
            <ul className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-ink-soft">
                  <Check /> {t}
                </li>
              ))}
            </ul>
          </div>
          {sample ? <ProductPreviewCard review={sample} badges={badges} /> : null}
        </div>
      </section>

      {/* Audience strip */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-px py-2 sm:grid-cols-2">
          <div className="flex items-center gap-4 py-6">
            <span className="grid size-12 place-items-center rounded-full bg-verify-tint text-verify">
              <User className="size-5" aria-hidden />
            </span>
            <p className="text-ink-soft">
              <strong className="font-semibold text-ink">Human supplements</strong> reviewed by licensed physicians
            </p>
          </div>
          <div className="flex items-center gap-4 py-6">
            <span className="grid size-12 place-items-center rounded-full bg-[#e6edf5] text-[#3d5a80]">
              <PawPrint className="size-5" aria-hidden />
            </span>
            <p className="text-ink-soft">
              <strong className="font-semibold text-ink">Pet supplements</strong> reviewed by licensed veterinarians
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="What we do"
            title="Three independent checks. One trusted badge."
            intro="Each service stands on its own. Together they earn our highest mark, Fully Certified."
          />
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="card group flex flex-col p-8 transition-all hover:-translate-y-0.5 hover:border-verify/40 hover:shadow-lg hover:shadow-ink/5"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-paper text-verify">
                <s.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-6 text-2xl">{s.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{s.body}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-verify">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="ink">
        <SectionHeader
          invert
          eyebrow="How it works"
          title="From formula to badge in about three weeks."
          intro="A clear, fixed process. You always know what's being checked, who is checking it, and what happens next."
        />
        <div className="mt-14">
          <Steps
            invert
            steps={[
              { title: "Submit your product", body: "Share your label, product page, marketing claims, and any existing lab results through a simple intake form." },
              { title: "Clinician review", body: "A licensed physician or veterinarian reviews every ingredient and claim against the published research." },
              { title: "Independent testing", body: "We coordinate accredited lab testing, or verify the third-party results you already have." },
              { title: "Publish your badges", body: "Get badge artwork and a public review page to link from your product pages, packaging, and ads." },
            ]}
          />
        </div>
      </Section>

      {/* Featured badges */}
      <Section tone="paper">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Badges"
            title="Badges with published criteria behind them."
            intro="Every badge links to a public review, so shoppers can see exactly what was checked and when."
          />
          <Button href="/badges" variant="secondary">
            All badges & criteria <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((b) => (
            <Link
              key={b.slug}
              href={`/badges#${b.slug}`}
              className="card group flex flex-col items-center p-8 text-center transition-shadow hover:shadow-lg hover:shadow-ink/5"
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <BadgeSeal name={b.name} tone={b.tone} size={140} idSuffix={`home-${b.slug}`} />
              </div>
              <h3 className="mt-6 text-xl">{b.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Trust / standards */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            eyebrow="Why it works"
            title="Shoppers already ask their doctor. Now your product page can answer."
            intro="A named clinician, cited research, and lab results in plain language turn a skeptical visitor into a confident buyer, and give your brand a defensible standard to point to."
          />
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 self-center">
            <Stat value="100%" label="of active ingredients cited to published research" />
            <Stat value="4" label="heavy metals screened on every tested lot" />
            <Stat value="12 mo" label="maximum time before every badge is re-reviewed" />
            <Stat value="$0" label="difference in price whether a product passes or fails" />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="paper">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <SectionHeader eyebrow="FAQ" title="Questions brands ask." />
          <Faq items={homeFaqs} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
