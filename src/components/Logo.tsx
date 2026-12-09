import { site } from "@/lib/site";

/** Wordmark: a stethoscope-meets-checkmark glyph plus the brand name. */
export function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="9" className={invert ? "fill-white" : "fill-ink"} />
        <path
          d="M9 16.5l4.5 4.5L23 11.5"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-verify"
          style={{ stroke: invert ? "#0d7a5f" : "#5fd3ae" }}
        />
      </svg>
      <span
        className={`font-display text-[1.35rem] font-semibold tracking-tight ${invert ? "text-white" : "text-ink"}`}
      >
        {site.name}
      </span>
    </span>
  );
}
