import { CalendarClock, Gift, GraduationCap, Laptop, ShieldCheck, Wallet } from "lucide-react";
import { getPageCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Button, Section, SectionHeader } from "@/components/ui";
import { Faq, PageHero, Steps } from "@/components/blocks";
import { ClinicianForm } from "@/components/forms";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("clinicians"), "/clinicians");
}

const benefits = [
  { icon: Gift, title: "Free product samples", body: "Receive samples of the supplements you review and new products from brands in our program, to try yourself or evaluate with patients." },
  { icon: Wallet, title: "Paid per review", body: "Earn a set fee for every completed review. No minimums, no quotas." },
  { icon: CalendarClock, title: "Your schedule", body: "Accept reviews when it suits you. Most take 1–3 hours, done entirely online." },
  { icon: Laptop, title: "Fully remote", body: "Work from anywhere you're licensed. Our review tools handle the paperwork." },
  { icon: GraduationCap, title: "Stay current", body: "Keep up with the supplement research your patients ask about, with literature summaries prepared for you." },
  { icon: ShieldCheck, title: "Independence protected", body: "You never speak with brands about results, and your pay never depends on whether a product passes." },
];

export default async function CliniciansPage() {
  const copy = await getPageCopy("clinicians");
  return (
    <>
      <PageHero copy={copy}>
        <Button href="#join" size="lg">Join the network</Button>
        <Button href="/how-it-works/product-review" variant="secondary" size="lg">How reviews work</Button>
      </PageHero>

      <Section>
        <SectionHeader eyebrow="Benefits" title="Why clinicians join." />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title}>
              <span className="grid size-12 place-items-center rounded-xl bg-verify-tint text-verify">
                <b.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeader eyebrow="Getting started" title="How joining works." />
        <div className="mt-14">
          <Steps
            steps={[
              { title: "Apply", body: "Tell us about your training, specialty, and where you're licensed." },
              { title: "Verification", body: "We verify your license and NPI (or veterinary license) before activating your account." },
              { title: "Orientation", body: "A short walkthrough of our review standards, evidence scale, and conflict-of-interest policy." },
              { title: "Start reviewing", body: "Pick up reviews in your area of expertise and start receiving samples." },
            ]}
          />
        </div>
      </Section>

      <Section id="join">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeader
              eyebrow="Join the network"
              title="Tell us about yourself."
              intro="We're building our network of MDs, DOs, veterinarians, and pharmacists. Applications are reviewed in the order received."
            />
            <div className="mt-10 rounded-2xl bg-paper p-6 text-sm leading-relaxed text-ink-soft">
              <p className="font-semibold text-ink">Coming soon: clinician portal</p>
              <p className="mt-2">
                Verified clinicians will get a secure portal to browse and claim available product samples, pick up
                reviews, and track payments.
              </p>
            </div>
          </div>
          <div className="card p-6 sm:p-10">
            <ClinicianForm />
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <SectionHeader eyebrow="FAQ" title="Questions from clinicians." />
          <Faq
            items={[
              { q: "Who can join?", a: "Licensed MDs, DOs, and veterinarians (DVM/VMD) in good standing review products. Pharmacists, NPs, PAs, and dietitians can join as advisors and contributors." },
              { q: "Do I need supplement expertise?", a: "No special certification is required. We provide a structured review framework and literature summaries; your clinical judgment does the rest." },
              { q: "Is there a time commitment?", a: "No. You choose which reviews to accept and when." },
              { q: "Will my name be public?", a: "Yes. Every published review names the reviewing clinician and their credentials. That accountability is central to why consumers trust the badges." },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
