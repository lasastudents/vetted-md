import { getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Button, Section, SectionHeader } from "@/components/ui";
import { CtaBand, PageHero, Steps } from "@/components/blocks";
import { ClaimPill, claimStyles } from "@/components/review";
import type { ClaimRating } from "@/content/types";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("claim-review"), "/how-it-works/claim-review");
}

const example: { claim: string; rating: ClaimRating; note: string }[] = [
  { claim: "Supports restful sleep", rating: "Supported", note: "Matches the evidence for the primary ingredients at these doses." },
  { claim: "Melts away stress instantly", rating: "Partially supported", note: "Some evidence for calm; \"instantly\" is not supported. Suggested rewording provided." },
  { claim: "Clinically proven formula", rating: "Insufficient evidence", note: "Ingredients are studied; this exact formula has not been tested." },
  { claim: "Cures insomnia", rating: "Not supported", note: "A disease claim supplements cannot make. Must be removed to earn Claims Verified." },
];

export default async function ClaimReviewPage() {
  const copy = await getPageCopy("claim-review");
  return (
    <>
      <PageHero copy={copy}>
        <Button href="/book-a-demo" size="lg">Book a Demo</Button>
        <Button href="/badges#claims-verified" variant="secondary" size="lg">Claims Verified criteria</Button>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Rating scale"
          title="Four ratings. Every claim gets one."
          intro="Claims are rated individually, against the evidence for your formula at your dose, not against the category in general."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(claimStyles) as ClaimRating[]).map((r) => (
            <div key={r} className="card p-6">
              <ClaimPill rating={r} />
              <p className="mt-4 leading-relaxed text-ink-soft">{claimStyles[r].desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            eyebrow="Example"
            title="What a claim report looks like."
            intro="You receive every rating with the reasoning behind it and, where possible, compliant alternative wording you can use instead."
          />
          <div className="card divide-y divide-line overflow-hidden">
            {example.map((c) => (
              <div key={c.claim} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-lg text-ink">&ldquo;{c.claim}&rdquo;</p>
                  <ClaimPill rating={c.rating} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.note}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="The process" title="Where we look for claims." />
        <div className="mt-14">
          <Steps
            steps={[
              { title: "Collect", body: "We gather claims from your label, product pages, Amazon listings, emails, and active ads." },
              { title: "Rate", body: "A physician rates each claim against the published research and current FTC and FDA guidance." },
              { title: "Revise", body: "You get suggested rewording for anything rated below Supported, and can resubmit at no extra cost." },
              { title: "Publish", body: "Final ratings appear on your public review page. Claims Verified is awarded if no claim is Not Supported." },
            ]}
          />
        </div>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted">
          Claim review is an evidence assessment by licensed clinicians. It is not legal advice and does not replace
          review by your regulatory counsel.
        </p>
      </Section>

      <CtaBand title="Know which claims you can stand behind." />
    </>
  );
}
