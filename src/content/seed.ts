/*
  Built-in sample content. The site renders this until a Sanity project is
  connected; after that, anything published in the CMS takes priority.
  Names, products and results below are ILLUSTRATIVE PLACEHOLDERS: replace
  them before launch.
*/
import type {
  Author,
  Badge,
  Category,
  Faq,
  PageCopy,
  Post,
  ProductReview,
  TeamMember,
} from "./types";

const pubmed = (q: string) =>
  `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`;

// ---------------------------------------------------------------- Badges
export const badges: Badge[] = [
  {
    slug: "physician-reviewed",
    name: "Physician Reviewed",
    shortName: "Reviewed",
    tone: "verify",
    category: "Review",
    order: 1,
    appliesTo: ["Human", "Pet"],
    summary:
      "A licensed physician (or veterinarian, for pet products) reviewed every active ingredient against the published research.",
    description:
      "The foundation of every certification. A licensed clinician reads the label, checks each active ingredient's form and dose against peer-reviewed human (or animal) studies, and writes a plain-language review that is published with the product.",
    criteria: [
      "Every active ingredient reviewed by a licensed MD, DO, or DVM",
      "Each ingredient's form and dose compared to the studied range",
      "Evidence level assigned per ingredient with cited sources (PubMed and similar)",
      "Known interactions and contraindications noted",
      "Public review page with reviewer name and review date",
    ],
    disqualifiers: [
      "Undisclosed proprietary blends that hide ingredient amounts",
      "Ingredients on the FDA's tainted-supplement or prohibited lists",
    ],
    renewal: "Re-reviewed every 12 months or whenever the formula changes.",
  },
  {
    slug: "claims-verified",
    name: "Claims Verified",
    shortName: "Claims",
    tone: "ink",
    category: "Claims",
    order: 2,
    appliesTo: ["Human", "Pet"],
    summary:
      "Every health and marketing claim on the label, site, and ads was rated by our physician team, and none rated \"Not supported.\"",
    description:
      "We collect claims from the label, product page, and active ads, then rate each one against the evidence. Brands that earn this badge make no claims our reviewers rate as unsupported.",
    criteria: [
      "All claims from label, product page, and current ads submitted",
      "Each claim individually rated on a four-level scale",
      "No claim rated \"Not supported\"",
      "No disease-treatment claims (cure, treat, prevent) outside what regulators allow",
      "Claim ratings published alongside the product review",
    ],
    disqualifiers: [
      "Any claim rated \"Not supported\" that the brand declines to revise",
      "Implied disease claims through testimonials or imagery",
    ],
    renewal: "Re-checked when marketing changes, and at least every 12 months.",
  },
  {
    slug: "contaminant-tested",
    name: "Contaminant Tested",
    shortName: "Tested",
    tone: "brass",
    category: "Testing",
    order: 3,
    appliesTo: ["Human", "Pet"],
    summary:
      "An independent ISO 17025-accredited lab tested a production lot for lead, cadmium, arsenic, and mercury, and results fell under our limits.",
    description:
      "We either coordinate testing at an accredited third-party lab or review results the brand already has. Either way, the lot number, lab, and results are disclosed, and they must meet our published per-serving limits.",
    criteria: [
      "Testing by an ISO/IEC 17025-accredited laboratory independent of the brand",
      "Panel covers lead, cadmium, arsenic, and mercury at minimum",
      "Results at or below our per-daily-serving limits",
      "Certificate of analysis tied to a specific, recent production lot",
      "Retested at least annually",
    ],
    disqualifiers: [
      "Certificates from the brand's own or affiliated lab",
      "Results older than 12 months or not tied to a lot number",
    ],
    renewal: "New lot tested at least every 12 months.",
  },
  {
    slug: "pet-reviewed",
    name: "Veterinarian Reviewed",
    shortName: "Vet Reviewed",
    tone: "pet",
    category: "Review",
    order: 4,
    appliesTo: ["Pet"],
    summary:
      "A licensed veterinarian reviewed the formula for the species it is sold for, including dose-by-weight and species-specific safety.",
    description:
      "Pet supplements raise different questions: ingredients that are fine for people can be harmful to dogs or cats, and dosing depends on body weight. A licensed DVM reviews each ingredient for the labeled species.",
    criteria: [
      "Reviewed by a licensed veterinarian (DVM/VMD)",
      "Species-specific safety checked for every ingredient",
      "Dose-by-weight guidance reviewed against published animal studies",
      "Palatants and inactive ingredients screened for known species toxins",
    ],
    disqualifiers: [
      "Ingredients known to be toxic to the labeled species",
      "No feeding or dosing guidance by weight",
    ],
    renewal: "Re-reviewed every 12 months or on any formula change.",
  },
  {
    slug: "fully-certified",
    name: "Fully Certified",
    shortName: "Certified",
    tone: "verify",
    category: "Certification",
    order: 5,
    appliesTo: ["Human", "Pet"],
    summary:
      "Our highest mark: the product holds a physician review, verified claims, and passing contaminant tests at the same time.",
    description:
      "Fully Certified is awarded only when a product currently holds all three core badges. It signals that the formula, the marketing, and the physical product have each been independently checked.",
    criteria: [
      "Currently holds Physician (or Veterinarian) Reviewed",
      "Currently holds Claims Verified",
      "Currently holds Contaminant Tested",
      "Overall evidence for the product's primary purpose rated Moderate or Strong",
    ],
    disqualifiers: ["Lapse of any one of the three core badges"],
    renewal: "Lapses automatically if any underlying badge lapses.",
  },
];

// ---------------------------------------------------------------- People
export const authors: Record<string, Author> = {
  medical: {
    name: "Dr. Jordan Hale, MD",
    credentials: "MD, Board-certified Internal Medicine",
    role: "Chief Medical Officer (placeholder)",
    bio: "Placeholder bio. Replace with your medical lead's background, training, and why they started reviewing supplements.",
  },
  vet: {
    name: "Dr. Sam Okafor, DVM",
    credentials: "DVM, Small Animal Practice",
    role: "Veterinary Lead (placeholder)",
    bio: "Placeholder bio. Replace with your veterinary reviewer's background.",
  },
  editorial: {
    name: "Editorial Team",
    credentials: "Reviewed by our Medical Review Board",
    role: "Editorial",
  },
};

export const team: TeamMember[] = [
  {
    ...authors.medical,
    group: "Leadership",
  },
  {
    name: "Founder Name",
    credentials: "Founder & CEO",
    role: "Founder & CEO (placeholder)",
    bio: "Placeholder bio. Tell the story of why you started the company.",
    group: "Leadership",
  },
  { ...authors.vet, group: "Medical Review Board" },
  {
    name: "Dr. Priya Raman, MD",
    credentials: "MD, Family Medicine",
    role: "Reviewer (placeholder)",
    group: "Medical Review Board",
  },
  {
    name: "Dr. Elena Vos, DO",
    credentials: "DO, Sports Medicine",
    role: "Reviewer (placeholder)",
    group: "Medical Review Board",
  },
  {
    name: "Dr. Marcus Lee, PharmD",
    credentials: "PharmD, Clinical Pharmacology",
    role: "Interactions Advisor (placeholder)",
    group: "Medical Review Board",
  },
];

// ---------------------------------------------------------------- Blog
export const categories: Category[] = [
  { slug: "ingredient-science", title: "Ingredient Science", description: "What the research says about common supplement ingredients." },
  { slug: "pet-health", title: "Pet Health", description: "Evidence-based guidance on supplements for dogs and cats." },
  { slug: "for-brands", title: "For Brands", description: "Claims, testing, and building trust with shoppers." },
  { slug: "company-news", title: "Company News", description: "Updates from our team." },
];
const cat = (slug: string) => categories.find((c) => c.slug === slug)!;

const p = (text: string) => ({
  _type: "block",
  style: "normal",
  children: [{ _type: "span", text }],
});
const h2 = (text: string) => ({
  _type: "block",
  style: "h2",
  children: [{ _type: "span", text }],
});
const li = (text: string) => ({
  _type: "block",
  style: "normal",
  listItem: "bullet",
  level: 1,
  children: [{ _type: "span", text }],
});

export const posts: Post[] = [
  {
    slug: "how-to-read-a-supplement-facts-panel",
    title: "How to read a Supplement Facts panel in 60 seconds",
    excerpt:
      "Form, dose, and proprietary blends: the three things a physician looks at first, and what they tell you.",
    publishedAt: "2026-11-18",
    category: cat("ingredient-science"),
    author: authors.medical,
    readingMinutes: 5,
    body: [
      p("Most shoppers glance at the front of the bottle. Physicians start with the back. The Supplement Facts panel is the one part of the package regulators require, and it answers most of the questions that matter."),
      h2("1. Look at the form, not just the name"),
      p("\"Magnesium\" can mean magnesium oxide, citrate, or glycinate. They are absorbed differently and have been studied for different purposes. A good label names the form, and a good review checks that the form matches the research."),
      h2("2. Compare the dose to what was studied"),
      p("An ingredient can be well researched and still do little if the dose is a fraction of what was tested. We compare every active ingredient against the range used in published human studies."),
      h2("3. Be cautious with proprietary blends"),
      p("A proprietary blend lists a total weight without breaking out each ingredient. That makes it impossible to know whether any single ingredient is present at a meaningful dose."),
      li("Named form for each ingredient"),
      li("Amounts listed individually"),
      li("Serving size that matches the directions"),
      p("This article is for general education and is not medical advice. Talk to your clinician before starting a new supplement."),
    ],
  },
  {
    slug: "heavy-metals-in-supplements",
    title: "Heavy metals in supplements: what testing does and doesn't tell you",
    excerpt:
      "Why we test per daily serving, which metals we screen for, and how to read a certificate of analysis.",
    publishedAt: "2026-11-04",
    category: cat("for-brands"),
    author: authors.editorial,
    readingMinutes: 6,
    body: [
      p("Plant-based and mineral ingredients can pick up lead, cadmium, arsenic, and mercury from soil and water. Trace amounts are common. What matters is how much ends up in a daily serving."),
      h2("Why per serving matters"),
      p("A result in parts per million says little on its own. We convert every result into micrograms per daily serving, using the label's directions, and compare that to our published limits."),
      h2("What a credible certificate includes"),
      li("An accredited lab independent of the brand"),
      li("A lot number that matches product on the shelf"),
      li("A test date within the last 12 months"),
      li("Method and detection limits for each analyte"),
    ],
  },
  {
    slug: "joint-supplements-for-dogs",
    title: "Joint supplements for dogs: what a veterinarian looks for",
    excerpt:
      "Glucosamine, omega-3s, and green-lipped mussel: separating ingredients with evidence from ones with good marketing.",
    publishedAt: "2026-10-21",
    category: cat("pet-health"),
    author: authors.vet,
    readingMinutes: 7,
    body: [
      p("Joint chews are one of the biggest pet supplement categories. They are also one where dose-by-weight matters most, and where the evidence varies widely by ingredient."),
      h2("Dose depends on the dog"),
      p("A 10 lb dog and a 90 lb dog should not take the same amount. Look for clear dosing by weight band, and be wary of products that list a single serving for all sizes."),
      h2("Check the inactive ingredients"),
      p("Palatants and sweeteners are there to make chews appealing. Some, like xylitol, are dangerous for dogs. Our veterinary review screens every inactive ingredient for the labeled species."),
    ],
  },
];

// ---------------------------------------------------------------- Product reviews
export const reviews: ProductReview[] = [
  {
    slug: "sample-magnesium-sleep-blend",
    productName: "Evening Magnesium Blend (Sample)",
    brand: "Example Brand Co.",
    species: "Human",
    category: "Sleep",
    verdict: "Well-supported formula at studied doses",
    verdictSummary:
      "The two primary ingredients are present in researched forms and within the ranges used in human studies. One secondary ingredient has limited evidence but is dosed conservatively. Illustrative sample, not a real product.",
    reviewedAt: "2026-11-20",
    reviewer: authors.medical,
    badges: ["physician-reviewed", "claims-verified", "contaminant-tested", "fully-certified"],
    keyFindings: [
      "Magnesium is provided as glycinate, a well-absorbed form used in sleep research.",
      "L-theanine dose falls inside the range used in human trials.",
      "No proprietary blends: every ingredient amount is disclosed.",
      "Lead, cadmium, arsenic, and mercury all tested below our per-serving limits.",
    ],
    ingredients: [
      {
        name: "Magnesium",
        form: "Magnesium bisglycinate",
        amount: "200 mg",
        studiedRange: "200–500 mg/day",
        doseVerdict: "Within studied range",
        evidence: "Moderate",
        role: "Primary",
        summary:
          "Studied for sleep quality, especially in adults with low magnesium intake. Glycinate is generally well tolerated.",
        citations: [{ label: "PubMed search: magnesium supplementation sleep", url: pubmed("magnesium supplementation sleep quality randomized") }],
      },
      {
        name: "L-Theanine",
        form: "L-theanine",
        amount: "200 mg",
        studiedRange: "100–400 mg/day",
        doseVerdict: "Within studied range",
        evidence: "Moderate",
        role: "Primary",
        summary:
          "An amino acid from tea studied for relaxation and sleep onset. Human trials show modest effects with good tolerability.",
        citations: [{ label: "PubMed search: L-theanine sleep", url: pubmed("L-theanine sleep randomized controlled trial") }],
      },
      {
        name: "Lemon balm",
        form: "Melissa officinalis leaf extract",
        amount: "150 mg",
        studiedRange: "300–600 mg/day",
        doseVerdict: "Below studied range",
        evidence: "Limited",
        role: "Supporting",
        summary:
          "Small trials suggest calming effects at higher doses. At this dose it is unlikely to contribute much on its own.",
        citations: [{ label: "PubMed search: Melissa officinalis anxiety sleep", url: pubmed("Melissa officinalis sleep anxiety trial") }],
      },
    ],
    claims: [
      { claim: "Supports restful sleep", rating: "Supported", rationale: "Structure/function claim consistent with the evidence for magnesium and L-theanine at these doses." },
      { claim: "Helps you unwind after a long day", rating: "Partially supported", rationale: "Reasonable for L-theanine; less so for lemon balm at this dose." },
      { claim: "Clinically proven formula", rating: "Insufficient evidence", rationale: "Individual ingredients are studied, but this exact formula has not been tested in a clinical trial. Brand agreed to revise." },
    ],
    testing: {
      lab: "Independent ISO 17025 lab (placeholder)",
      date: "2026-10-30",
      lot: "EX-24-1031",
      results: [
        { analyte: "Lead", result: "0.11 µg/serving", limit: "0.5 µg", pass: true },
        { analyte: "Cadmium", result: "0.20 µg/serving", limit: "4.1 µg", pass: true },
        { analyte: "Arsenic (inorganic)", result: "< 0.05 µg/serving", limit: "10 µg", pass: true },
        { analyte: "Mercury", result: "< 0.02 µg/serving", limit: "0.3 µg", pass: true },
      ],
    },
  },
  {
    slug: "sample-canine-joint-chew",
    productName: "Hip & Joint Chews for Dogs (Sample)",
    brand: "Example Pet Co.",
    species: "Pet",
    category: "Joint & Mobility",
    verdict: "Reasonable formula with clear dosing by weight",
    verdictSummary:
      "Omega-3s and glucosamine are present at amounts consistent with canine studies for medium and large dogs. Inactive ingredients screened clean for dogs. Illustrative sample, not a real product.",
    reviewedAt: "2026-11-12",
    reviewer: authors.vet,
    badges: ["pet-reviewed", "claims-verified"],
    keyFindings: [
      "Dosing is given by weight band, from 10 lb to 100+ lb.",
      "Fish-oil EPA/DHA content is disclosed per chew.",
      "No xylitol or other ingredients known to be toxic to dogs.",
    ],
    ingredients: [
      {
        name: "Omega-3 (EPA + DHA)",
        form: "Fish oil",
        amount: "500 mg per chew",
        studiedRange: "~50–100 mg/kg body weight",
        doseVerdict: "Within studied range",
        evidence: "Strong",
        role: "Primary",
        summary: "The best-studied joint ingredient in dogs, with evidence for improved mobility in osteoarthritis.",
        citations: [{ label: "PubMed search: omega-3 dogs osteoarthritis", url: pubmed("omega-3 fatty acids dogs osteoarthritis") }],
      },
      {
        name: "Glucosamine",
        form: "Glucosamine HCl",
        amount: "400 mg per chew",
        studiedRange: "~20 mg/kg body weight",
        doseVerdict: "Within studied range",
        evidence: "Emerging",
        role: "Primary",
        summary: "Widely used; canine trial results are mixed. Generally safe.",
        citations: [{ label: "PubMed search: glucosamine dogs", url: pubmed("glucosamine chondroitin dogs osteoarthritis trial") }],
      },
    ],
    claims: [
      { claim: "Supports hip and joint mobility", rating: "Supported", rationale: "Consistent with omega-3 evidence in dogs." },
      { claim: "Vet-formulated", rating: "Partially supported", rationale: "A veterinarian consulted on the formula; the brand will clarify the wording." },
    ],
  },
];

// ---------------------------------------------------------------- Page copy & FAQs
export const pageCopy: Record<string, PageCopy> = {
  home: {
    eyebrow: "Physician-led supplement certification",
    title: "Shoppers trust doctors. Give them one on every product page.",
    intro:
      "Licensed physicians and veterinarians review your formula ingredient by ingredient, rate every claim, and verify independent lab results, then award badges shoppers recognize.",
  },
  "product-review": {
    eyebrow: "Product Review",
    title: "Every ingredient, read by a licensed physician.",
    intro:
      "A clinician reviews each active ingredient's form and dose against peer-reviewed research and writes a clear, cited review you can publish on your product page.",
    seoTitle: "Physician Product Review for Supplements",
    seoDescription:
      "Licensed physicians review each supplement ingredient against peer-reviewed research (PubMed) and write a cited, ingredient-level review.",
  },
  "claim-review": {
    eyebrow: "Claim Review",
    title: "Every claim, rated by the evidence.",
    intro:
      "We collect the claims on your label, site, and ads, and our physician team rates each one, so you know what you can say with confidence and shoppers can see you checked.",
    seoTitle: "Supplement Claim Review & Ratings",
    seoDescription:
      "Our physician team evaluates the marketing and health claims a supplement brand makes and assigns an evidence-based rating to each claim.",
  },
  "product-testing": {
    eyebrow: "Product Testing",
    title: "What's in the bottle, independently verified.",
    intro:
      "Accredited third-party lab testing for lead, heavy metals, and related contaminants. We can coordinate testing for you, or review the results you already have.",
    seoTitle: "Third-Party Heavy Metal & Contaminant Testing",
    seoDescription:
      "Independent ISO 17025 lab testing for lead, cadmium, arsenic, and mercury in supplements, or expert review of your existing certificates of analysis.",
  },
  badges: {
    eyebrow: "Badges",
    title: "Badges that mean something specific.",
    intro:
      "Each badge has published criteria, a renewal schedule, and a public review behind it. Here is exactly what it takes to earn each one.",
    seoTitle: "Supplement Certification Badges & Criteria",
    seoDescription:
      "See every badge we award, Physician Reviewed, Claims Verified, Contaminant Tested and more, with the exact criteria required to earn each.",
  },
  about: {
    eyebrow: "About",
    title: "Built by clinicians who got tired of guessing.",
    intro:
      "Patients kept asking us which supplements were worth buying. There was no easy, honest answer, so we built one.",
    seoTitle: "About Us",
    seoDescription: "Our story, mission, and the clinicians behind our supplement reviews.",
  },
  clinicians: {
    eyebrow: "For Clinicians",
    title: "Put your expertise to work, on your schedule.",
    intro:
      "Join our network of physicians, veterinarians, and pharmacists who review D2C supplements. Flexible, paid, remote work, plus free product samples.",
    seoTitle: "Join Our Clinician Network",
    seoDescription:
      "Physicians and veterinarians: review supplements remotely on your own schedule, get paid, and receive free product samples.",
  },
  consumers: {
    eyebrow: "For Consumers",
    title: "Why you can trust our badges.",
    intro:
      "Brands pay for a review, never for a result. Here's how our process, independence rules, and published standards keep it that way.",
    seoTitle: "Why Trust Our Reviews",
    seoDescription:
      "How our physician-led supplement reviews work, how we stay independent, and the standards behind every badge.",
  },
  resources: {
    eyebrow: "Resources",
    title: "Evidence, explained plainly.",
    intro: "Ingredient research, pet health, testing, and guidance for brands, from our clinicians and editorial team.",
    seoTitle: "Resources & Blog",
    seoDescription: "Physician-written articles on supplement ingredients, testing, pet health, and claims.",
  },
  "book-a-demo": {
    eyebrow: "Book a Demo",
    title: "See how certification works for your products.",
    intro:
      "A 30-minute call with our team. We'll walk through the review process, look at one of your products together, and answer your questions.",
    seoTitle: "Book a Demo",
    seoDescription: "Book a 1:1 call to learn how physician-led reviews and badges can work for your supplement brand.",
  },
};

export const homeFaqs: Faq[] = [
  { q: "Who actually reviews the products?", a: "Licensed physicians (MD/DO) review human supplements and licensed veterinarians (DVM) review pet products. Each reviewer's name and credentials appear on the published review." },
  { q: "Can a brand pay for a better result?", a: "No. Brands pay a flat fee for the review itself. The outcome, including a product failing to earn a badge, does not change the price, and reviewers are never paid based on results." },
  { q: "Do you review pet supplements?", a: "Yes. Pet products are reviewed by veterinarians, with species-specific safety checks and dose-by-weight review." },
  { q: "How long does a review take?", a: "Most product reviews are completed in 2–3 weeks. Testing adds lab turnaround time, typically 1–2 weeks." },
  { q: "Where do badges appear?", a: "On your product pages, packaging, and ads. Each badge links to a public review page so shoppers can see exactly what was checked." },
];

export const consumerFaqs: Faq[] = [
  { q: "Is a badge an endorsement?", a: "A badge confirms a product met specific, published criteria at the time of review. It is not a guarantee the product will work for you, and it is not medical advice." },
  { q: "What happens if a product changes its formula?", a: "Brands must notify us of formula changes. Badges are re-reviewed when a formula changes and at least every 12 months, and lapse if not renewed." },
  { q: "Can I report a problem with a certified product?", a: "Yes. Email us and our team will investigate. Credible reports can trigger a re-review or retesting." },
];
