import { getPageCopy, getTeam } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui";
import { CtaBand, PageHero } from "@/components/blocks";

export async function generateMetadata() {
  return pageMetadata(await getPageCopy("about"), "/about");
}

const values = [
  { title: "Evidence over enthusiasm", body: "We say what the research shows, including when it shows very little." },
  { title: "Independence by design", body: "Flat fees, named reviewers, and published criteria. No outcome is for sale." },
  { title: "Plain language", body: "If a shopper can't understand the review, it hasn't done its job." },
  { title: "People and pets", body: "Pets deserve the same scrutiny, from clinicians trained for their species." },
];

export default async function AboutPage() {
  const [copy, team] = await Promise.all([getPageCopy("about"), getTeam()]);
  const groups = ["Leadership", "Medical Review Board"] as const;

  return (
    <>
      <PageHero copy={copy} />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeader eyebrow="Our story" title="Why we started." />
          <div className="prose-body">
            <p>
              Placeholder story. Use this space to tell how the company began: the patient questions you couldn&apos;t
              answer, the products you saw making claims nobody had checked, and the moment you decided clinicians
              should be the ones setting the standard.
            </p>
            <p>
              The supplement aisle has moved online. Direct-to-consumer brands now reach shoppers through product pages
              and social ads, where a confident claim is easy to make and hard to verify. We believe the people best
              placed to check those claims are the ones patients already trust: their doctors and veterinarians.
            </p>
            <blockquote>Our mission is to make it easy for anyone to know whether a supplement is worth taking.</blockquote>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeader eyebrow="What we value" title="The principles we review by." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.title} className="card p-7">
              <span className="font-display text-sm text-verify">0{i + 1}</span>
              <h3 className="mt-4 text-xl">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Team" title="The people behind the reviews." />
        {groups.map((g) => {
          const members = team.filter((m) => m.group === g);
          if (!members.length) return null;
          return (
            <div key={g} className="mt-14">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{g}</h3>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {members.map((m) => (
                  <li key={m.name} className="card overflow-hidden">
                    <div className="grid aspect-[4/3] place-items-center bg-cream">
                      {m.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={m.image} alt={m.name} className="size-full object-cover" />
                      ) : (
                        <span className="font-display text-5xl text-ink/25">
                          {m.name.replace(/^Dr\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="font-display text-lg text-ink">{m.name}</p>
                      <p className="mt-1 text-sm text-muted">{m.credentials}</p>
                      {m.bio ? <p className="mt-3 text-sm leading-relaxed text-ink-soft">{m.bio}</p> : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Section>

      <CtaBand title="Let's talk about your products." />
    </>
  );
}
