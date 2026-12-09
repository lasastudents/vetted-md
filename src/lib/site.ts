// Central brand + navigation config. Rename the business here and it updates everywhere.
export const site = {
  name: "Vetted MD",
  shortName: "Vetted",
  tagline: "Physician-led reviews for the supplements people actually buy.",
  description:
    "Licensed physicians review D2C supplements for people and pets: ingredient-level evidence, claim ratings, and independent contaminant testing, summarized in badges shoppers can trust.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    "https://calendly.com/your-team/intro-call",
  email: "hello@example.com",
  copyrightYear: 2026,
  social: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
};

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "How It Works",
    href: "/how-it-works",
    children: [
      {
        label: "Product Review",
        href: "/how-it-works/product-review",
        description: "Ingredient-level review by a licensed physician",
      },
      {
        label: "Claim Review",
        href: "/how-it-works/claim-review",
        description: "Every marketing claim checked and rated",
      },
      {
        label: "Product Testing",
        href: "/how-it-works/product-testing",
        description: "Independent lab testing for lead and heavy metals",
      },
      {
        label: "Badges",
        href: "/badges",
        description: "What each badge means and how it is earned",
      },
    ],
  },
  { label: "Resources", href: "/resources" },
  { label: "Clinicians", href: "/clinicians" },
  { label: "Consumers", href: "/consumers" },
  { label: "About", href: "/about" },
];

export const footerNav: { heading: string; links: NavItem[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Product Review", href: "/how-it-works/product-review" },
      { label: "Claim Review", href: "/how-it-works/claim-review" },
      { label: "Product Testing", href: "/how-it-works/product-testing" },
      { label: "Badges", href: "/badges" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Sample Review", href: "/reviews" },
      { label: "Resources", href: "/resources" },
      { label: "For Consumers", href: "/consumers" },
      { label: "For Clinicians", href: "/clinicians" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Book a Demo", href: "/book-a-demo" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
