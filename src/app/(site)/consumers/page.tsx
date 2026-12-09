import { Ban, BookOpenCheck, Eye, FlaskConical, RefreshCw, UserCheck } from "lucide-react";
import { consumerFaqs, getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Button, Check, Section, SectionHeader } from "@/components/ui";
import { Faq, PageHero } from "@/components/blocks";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("consumers"), "/consumers");
}

const pillars = [
  { icon: UserCheck, title: "Real, named clinicians", body: "Every review is written by a licensed physician or veterinarian whose name and credentials are published with it." },
  { icon: BookOpenCheck, title: "Evidence you can check", body: "Ingredient findings link to the research they're based on, so you can read the studies yourself." },
  { icon: FlaskConical, title: "Independent labs", body: "Contaminant results come from accredited labs that are independent of the brand, tied to a specific production lot." },
  { icon: Ban, title: "No pay-for-results", body: "Brands pay the same flat fee whether their product passes or fails. Reviewers are never paid based on outcomes." },
  { icon: RefreshCw, title: "Badges expire", body: "Every badge is re-reviewed at least every 12 months and whenever a formula changes. Lapsed badges are shown as lapsed." },
  { icon: Eye, title: "Published standards", body: "The criteria for every badge are public and identical for every brand. No private deals, no custom standards." },
];

export default async function ConsumersPage() {
  const copy = await getPageCopy("consumers");
  return (
    <>
      <PageHero copy={copy}>
        <Button href="/badges" size="lg">What each badge means</Button>
        <Button href="/reviews" variant="secondary" size="lg">Browse reviews</Button>
      </PageHero>

      <Section>
        <SectionHeader eyebrow="Our standards" title="Six commitments behind every badge." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="card p-8">
              <p.icon className="size-7 text-verify" aria-hidden />
              <h3 className="mt-5 text-xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeader
            invert
            eyebrow="How to use a badge"
            title="Click it. Every badge leads to the proof."
            intro="When you see one of our badges on a product page, click it. You'll land on a public review showing exactly what was checked."
          />
          <ul className="space-y-4 self-center">
            {[
              "Who reviewed it, and their credentials",
              "Each ingredient's dose compared to the research",
              "How each marketing claim was rated",
              "Lab results for lead and heavy metals",
              "The review date and current status",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white/90">
                <Check /> {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionHeader eyebrow="Fine print, in plain English" title="What a badge is, and isn't." />
          </div>
          <div className="space-y-10">
            <Faq items={consumerFaqs} />
            <p className="text-sm leading-relaxed text-muted">
              Our reviews are educational and not a substitute for advice from your own clinician. Supplements are not
              reviewed by the FDA for safety or effectiveness before they are sold. Always talk to your doctor, or your
              veterinarian for pets, before starting something new, especially if you are pregnant, nursing, taking
              medication, or managing a health condition.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
