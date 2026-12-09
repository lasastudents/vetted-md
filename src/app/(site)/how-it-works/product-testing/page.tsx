import { FileCheck2, FlaskConical } from "lucide-react";
import { getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Button, Check, Section, SectionHeader } from "@/components/ui";
import { CtaBand, PageHero, Steps } from "@/components/blocks";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("product-testing"), "/how-it-works/product-testing");
}

const limits = [
  { analyte: "Lead (Pb)", limit: "0.5 µg", note: "Most common concern in botanicals, minerals, and protein powders." },
  { analyte: "Cadmium (Cd)", limit: "4.1 µg", note: "Often found in cacao, rice, and some plant proteins." },
  { analyte: "Arsenic, inorganic (As)", limit: "10 µg", note: "Associated with rice-derived and marine ingredients." },
  { analyte: "Mercury (Hg)", limit: "0.3 µg", note: "Relevant for fish oils and marine-sourced ingredients." },
];

export default async function ProductTestingPage() {
  const copy = await getPageCopy("product-testing");
  return (
    <>
      <PageHero copy={copy}>
        <Button href="/book-a-demo" size="lg">Book a Demo</Button>
        <Button href="/badges#contaminant-tested" variant="secondary" size="lg">Contaminant Tested criteria</Button>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Two ways to get tested"
          title="Use our lab network, or bring your own results."
          intro="Either path leads to the same badge and the same published standard."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="card p-8 sm:p-10">
            <FlaskConical className="size-8 text-verify" aria-hidden />
            <h3 className="mt-6 text-2xl">We coordinate testing</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              We arrange testing at an independent, ISO/IEC 17025-accredited lab. You ship samples from a current
              production lot; we handle chain of custody, the panel, and interpretation.
            </p>
            <ul className="mt-6 space-y-3">
              {["Accredited lab, independent of your manufacturer", "Sample tied to a lot number on shelf", "Results converted to per-serving amounts", "Typical turnaround: 1–2 weeks"].map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft"><Check /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="card p-8 sm:p-10">
            <FileCheck2 className="size-8 text-verify" aria-hidden />
            <h3 className="mt-6 text-2xl">We review your existing results</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Already test with a third-party lab? Send us your certificates of analysis. We verify the lab, the
              lot, the methods, and the results against our limits.
            </p>
            <ul className="mt-6 space-y-3">
              {["Lab accreditation and independence confirmed", "COA dated within the last 12 months", "Method and detection limits checked", "Faster: typically under one week"].map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft"><Check /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            eyebrow="Our limits"
            title="Measured per daily serving, not per gram."
            intro="We convert every lab result into the amount you would take in a day, following the label's directions, then compare it to the limits below."
          />
          <div className="card overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
                  <th className="px-6 py-4 font-semibold">Contaminant</th>
                  <th className="px-6 py-4 font-semibold">Max per daily serving</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {limits.map((l) => (
                  <tr key={l.analyte}>
                    <td className="px-6 py-5 align-top">
                      <p className="font-semibold text-ink">{l.analyte}</p>
                      <p className="mt-1 text-sm text-muted">{l.note}</p>
                    </td>
                    <td className="px-6 py-5 align-top font-display text-xl text-ink">{l.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-line px-6 py-4 text-xs leading-relaxed text-muted">
              Limits are based on California Proposition 65 maximum allowable dose levels. Additional panels
              (pesticides, microbials, solvents) are available on request.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="The process" title="From sample to badge." />
        <div className="mt-14">
          <Steps
            steps={[
              { title: "Choose a path", body: "Coordinate new testing with us, or upload your existing certificates of analysis." },
              { title: "Lab analysis", body: "An accredited lab runs the heavy metals panel by ICP-MS on a current production lot." },
              { title: "Physician interpretation", body: "We convert results to per-serving amounts and compare them to our published limits." },
              { title: "Publish results", body: "Lot, lab, date, and results appear on your public review page with the Contaminant Tested badge." },
            ]}
          />
        </div>
      </Section>

      <CtaBand title="Show shoppers what's actually in the bottle." />
    </>
  );
}
