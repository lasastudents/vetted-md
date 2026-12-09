import { BookOpen, Microscope, Scale, ShieldAlert, Stethoscope, UserCheck } from "lucide-react";
import { getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Button, Check, Section, SectionHeader } from "@/components/ui";
import { CtaBand, PageHero, Steps } from "@/components/blocks";
import { EvidencePill } from "@/components/review";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("product-review"), "/how-it-works/product-review");
}

const checks = [
  { icon: Microscope, title: "Ingredient form", body: "Is the ingredient in the chemical form used in the research? Forms can differ widely in absorption and effect." },
  { icon: Scale, title: "Dose vs. studied range", body: "We compare each amount to the doses used in published human (or animal) studies and flag anything under or over." },
  { icon: BookOpen, title: "Strength of evidence", body: "Each ingredient gets an evidence level based on the quality and consistency of the research: Strong, Moderate, Emerging, or Limited." },
  { icon: ShieldAlert, title: "Safety & interactions", body: "Known side effects, drug interactions, and populations who should avoid an ingredient are noted plainly." },
  { icon: Stethoscope, title: "Species-specific review", body: "Pet products are reviewed by licensed veterinarians for the labeled species, including dose-by-weight and species toxins." },
  { icon: UserCheck, title: "Named, accountable reviewer", body: "Every published review carries the reviewing clinician's name, credentials, and the review date." },
];

export default async function ProductReviewPage() {
  const copy = await getPageCopy("product-review");
  return (
    <>
      <PageHero
        copy={copy}
        aside={
          <div className="card p-6 shadow-xl shadow-ink/5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Example ingredient entry</p>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-2xl text-ink">L-Theanine</p>
                <p className="text-sm text-muted">200 mg · studied range 100–400 mg/day</p>
              </div>
              <EvidencePill level="Moderate" />
            </div>
            <p className="mt-4 leading-relaxed text-ink-soft">
              An amino acid from tea, studied for relaxation and sleep onset. Human trials show modest effects with
              good tolerability at this dose.
            </p>
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-verify-tint px-4 py-3 text-sm font-medium text-verify-dark">
              <Check className="size-4" /> Within studied range
            </div>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted">Sources: peer-reviewed trials indexed in PubMed</p>
          </div>
        }
      >
        <Button href="/book-a-demo" size="lg">Book a Demo</Button>
        <Button href="/reviews" variant="secondary" size="lg">See a Sample Review</Button>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="What the physician checks"
          title="Not a star rating. An ingredient-by-ingredient read."
          intro="Our reviewers work from your Supplement Facts panel, not your marketing. Here is what goes into every review."
        />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {checks.map((c) => (
            <div key={c.title}>
              <c.icon className="size-7 text-verify" aria-hidden />
              <h3 className="mt-5 text-xl">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeader eyebrow="The process" title="What happens after you submit." />
        <div className="mt-14">
          <Steps
            steps={[
              { title: "Intake", body: "Share your label, full ingredient list with forms and amounts, and target audience." },
              { title: "Literature review", body: "A licensed clinician searches PubMed and similar databases for human (or animal) studies on each ingredient." },
              { title: "Written review", body: "The clinician writes a plain-language, cited review with an evidence level and dose verdict per ingredient." },
              { title: "Publish", body: "You get a public review page and the Physician Reviewed badge if the product meets our criteria." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeader
            eyebrow="Evidence scale"
            title="Four evidence levels, used the same way every time."
            intro="Consistent definitions mean a 'Moderate' on one product means the same thing on every other."
          />
          <dl className="divide-y divide-line border-y border-line">
            {[
              ["Strong", "Multiple well-designed randomized trials or meta-analyses with consistent results."],
              ["Moderate", "Some randomized trials with generally positive results, but limited in size or number."],
              ["Emerging", "Early or mixed human data, or strong animal and mechanistic data."],
              ["Limited", "Little or no human evidence for the intended use at this dose."],
            ].map(([level, def]) => (
              <div key={level} className="grid gap-3 py-5 sm:grid-cols-[9rem_1fr]">
                <dt><EvidencePill level={level as "Strong"} /></dt>
                <dd className="leading-relaxed text-ink-soft">{def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand title="Get a physician's eyes on your formula." />
    </>
  );
}
