import type { ClaimRating, EvidenceLevel, IngredientReview } from "@/content/types";

const evidenceStyles: Record<EvidenceLevel, string> = {
  Strong: "bg-verify text-white",
  Moderate: "bg-verify-tint text-verify-dark",
  Emerging: "bg-amber-tint text-amber",
  Limited: "bg-cream text-ink-soft",
};

export function EvidencePill({ level }: { level: EvidenceLevel }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${evidenceStyles[level]}`}
    >
      <EvidenceBars level={level} />
      {level}
    </span>
  );
}

function EvidenceBars({ level }: { level: EvidenceLevel }) {
  const n = { Strong: 4, Moderate: 3, Emerging: 2, Limited: 1 }[level];
  return (
    <span className="flex items-end gap-0.5" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`w-[3px] rounded-sm bg-current ${i <= n ? "opacity-100" : "opacity-25"}`}
          style={{ height: 4 + i * 2 }}
        />
      ))}
    </span>
  );
}

export const claimStyles: Record<ClaimRating, { pill: string; dot: string; desc: string }> = {
  Supported: {
    pill: "bg-verify-tint text-verify-dark",
    dot: "bg-verify",
    desc: "Consistent with good-quality evidence at the dose and form provided.",
  },
  "Partially supported": {
    pill: "bg-amber-tint text-amber",
    dot: "bg-amber",
    desc: "Some evidence, but the claim overstates it, or holds only for some ingredients or people.",
  },
  "Insufficient evidence": {
    pill: "bg-cream text-ink-soft",
    dot: "bg-muted",
    desc: "Not enough quality research to support or refute the claim as worded.",
  },
  "Not supported": {
    pill: "bg-alert-tint text-alert",
    dot: "bg-alert",
    desc: "Contradicted by the evidence, or a disease claim supplements cannot make.",
  },
};

export function ClaimPill({ rating }: { rating: ClaimRating }) {
  const s = claimStyles[rating];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${s.pill}`}>
      <span className={`size-1.5 rounded-full ${s.dot}`} aria-hidden />
      {rating}
    </span>
  );
}

export function DoseTag({ verdict }: { verdict: IngredientReview["doseVerdict"] }) {
  const ok = verdict === "Within studied range";
  return (
    <span
      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${
        ok ? "bg-verify-tint text-verify-dark" : "bg-amber-tint text-amber"
      }`}
    >
      {verdict}
    </span>
  );
}
