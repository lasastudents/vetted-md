import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import type { Faq as FaqItem, PageCopy } from "@/content/types";
import { Button } from "./ui";

export function PageHero({
  copy,
  children,
  aside,
}: {
  copy: PageCopy;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.25fr_1fr]">
        <div>
          {copy.eyebrow ? <p className="eyebrow">{copy.eyebrow}</p> : null}
          <h1 className="h-display mt-5">{copy.title}</h1>
          <p className="lead mt-6 max-w-2xl">{copy.intro}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {aside ? <div className="relative">{aside}</div> : null}
      </div>
    </section>
  );
}

export function Steps({
  steps,
  invert = false,
}: {
  steps: { title: string; body: string }[];
  invert?: boolean;
}) {
  return (
    <ol className={`grid gap-6 sm:grid-cols-2 ${steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {steps.map((s, i) => (
        <li
          key={s.title}
          className={`rounded-[var(--radius-card)] p-7 ${
            invert ? "border border-white/10 bg-white/5" : "border border-line bg-white"
          }`}
        >
          <span
            className={`font-display text-sm font-semibold tracking-wide ${invert ? "text-[#5fd3ae]" : "text-verify"}`}
          >
            STEP {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-xl">{s.title}</h3>
          <p className={`mt-3 leading-relaxed ${invert ? "text-white/70" : "text-ink-soft"}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-display text-lg text-ink sm:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="size-5 shrink-0 text-verify transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "See what a physician review looks like for your product.",
  body = "Book a 30-minute call. We'll walk through the process and review one of your products together.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-14 sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-verify/30 blur-3xl"
          />
          <div className="relative grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <h2 className="h-section text-white">{title}</h2>
              <p className="mt-5 max-w-xl text-lg text-white/70">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button href="/book-a-demo" variant="light" size="lg">
                Book a Demo
              </Button>
              <Button
                href="/badges"
                size="lg"
                className="border border-white/25 bg-transparent text-white hover:bg-white/10"
              >
                View Badges
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-ink sm:text-5xl">{value}</p>
      <p className="mt-2 text-sm leading-snug text-muted">{label}</p>
    </div>
  );
}
