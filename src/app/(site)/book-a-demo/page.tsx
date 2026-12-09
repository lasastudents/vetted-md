import { CalendarDays } from "lucide-react";
import { getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Check, Section } from "@/components/ui";
import { CalendlyEmbed } from "@/components/CalendlyEmbed";
import { BrandInquiryForm } from "@/components/forms";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("book-a-demo"), "/book-a-demo");
}

export default async function BookDemoPage() {
  const copy = await getPageCopy("book-a-demo");
  return (
    <>
      <section className="bg-paper">
        <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">{copy.title}</h1>
            <p className="lead mt-6">{copy.intro}</p>
            <ul className="mt-8 space-y-3">
              {[
                "How physician review, claim review, and testing work",
                "Which badges your products could earn",
                "Timeline and pricing for your catalog",
                "A live look at one of your products",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft"><Check /> {t}</li>
              ))}
            </ul>
            <p className="mt-10 flex items-center gap-2 text-sm text-muted">
              <CalendarDays className="size-4" aria-hidden />
              Scheduler not loading?{" "}
              <a href={site.calendlyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-verify underline underline-offset-4">
                Open it in a new tab
              </a>
            </p>
          </div>
          <div className="card overflow-hidden">
            <CalendlyEmbed url={site.calendlyUrl} />
          </div>
        </div>
      </section>

      <Section id="inquiry">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow">Prefer email?</p>
            <h2 className="h-section mt-4">Send us a note instead.</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Tell us about your brand and we&apos;ll reply within one business day.
            </p>
          </div>
          <div className="card p-6 sm:p-10">
            <BrandInquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
