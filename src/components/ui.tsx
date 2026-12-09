import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost" | "light";
  size?: "md" | "lg";
};

export function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 whitespace-nowrap";
  const sizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base" };
  const variants = {
    primary: "bg-ink text-white hover:bg-verify-dark",
    secondary: "border border-ink/15 bg-white text-ink hover:border-ink/40",
    ghost: "text-ink hover:text-verify",
    light: "bg-white text-ink hover:bg-verify-tint",
  };
  return <Link className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props} />;
}

export function Section({
  children,
  className = "",
  tone = "white",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "paper" | "ink" | "cream";
  id?: string;
}) {
  const tones = {
    white: "bg-white",
    paper: "bg-paper",
    cream: "bg-cream",
    ink: "bg-ink text-white [&_h2]:text-white [&_h3]:text-white",
  };
  return (
    <section id={id} className={`${tones[tone]} py-20 sm:py-28 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p className={`eyebrow ${invert ? "text-verify-tint" : ""}`}>{eyebrow}</p>
      ) : null}
      <h2 className="h-section mt-4">{title}</h2>
      {intro ? (
        <p className={`mt-5 text-lg leading-relaxed ${invert ? "text-white/70" : "text-ink-soft"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`size-5 shrink-0 ${className}`}>
      <circle cx="10" cy="10" r="10" className="fill-verify-tint" />
      <path
        d="M6 10.4l2.6 2.6L14.2 7.4"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-verify"
      />
    </svg>
  );
}

export function Cross({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`size-5 shrink-0 ${className}`}>
      <circle cx="10" cy="10" r="10" className="fill-alert-tint" />
      <path
        d="M7 7l6 6M13 7l-6 6"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="stroke-alert"
      />
    </svg>
  );
}

export function formatDate(iso: string) {
  return new Date(iso + (iso.length === 10 ? "T12:00:00Z" : "")).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
