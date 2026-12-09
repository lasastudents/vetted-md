// Shared content shapes. Sanity documents are mapped into these, and the
// seed content uses them directly, so pages never care where data came from.

export type BadgeTone = "verify" | "ink" | "brass" | "pet";

export type Badge = {
  slug: string;
  name: string;
  shortName: string;
  tone: BadgeTone;
  category: "Review" | "Claims" | "Testing" | "Certification";
  summary: string;
  description: string;
  criteria: string[];
  disqualifiers: string[];
  renewal: string;
  appliesTo: ("Human" | "Pet")[];
  order: number;
};

export type Category = { slug: string; title: string; description?: string };

export type Author = {
  name: string;
  credentials: string;
  role: string;
  bio?: string;
  image?: string;
};

// Portable-text compatible rich text (what Sanity stores). The seed uses the same shape.
export type RichText = Array<Record<string, unknown>>;

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: Category;
  author: Author;
  readingMinutes: number;
  coverImage?: string;
  body: RichText;
  seoTitle?: string;
  seoDescription?: string;
};

export type ClaimRating =
  | "Supported"
  | "Partially supported"
  | "Insufficient evidence"
  | "Not supported";

export type EvidenceLevel = "Strong" | "Moderate" | "Emerging" | "Limited";

export type IngredientReview = {
  name: string;
  form: string;
  amount: string;
  studiedRange: string;
  doseVerdict: "Within studied range" | "Below studied range" | "Above studied range" | "No established range";
  evidence: EvidenceLevel;
  role: string;
  summary: string;
  citations: { label: string; pmid?: string; url?: string }[];
};

export type ProductReview = {
  slug: string;
  productName: string;
  brand: string;
  species: "Human" | "Pet";
  category: string;
  verdict: string;
  verdictSummary: string;
  reviewedAt: string;
  reviewer: Author;
  badges: string[]; // badge slugs
  keyFindings: string[];
  ingredients: IngredientReview[];
  claims: { claim: string; rating: ClaimRating; rationale: string }[];
  testing?: {
    lab: string;
    date: string;
    lot: string;
    results: { analyte: string; result: string; limit: string; pass: boolean }[];
  };
};

export type TeamMember = Author & { group: "Leadership" | "Medical Review Board" };

export type Faq = { q: string; a: string };

// Editable page copy (hero text etc.). Every field is optional in the CMS;
// anything left blank falls back to the defaults in seed.ts.
export type PageCopy = {
  eyebrow?: string;
  title: string;
  intro: string;
  seoTitle?: string;
  seoDescription?: string;
};
