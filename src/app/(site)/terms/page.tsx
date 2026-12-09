import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <h2>Not medical advice</h2>
      <p>Content on this site, including product reviews and badges, is for educational purposes and is not a substitute for professional medical or veterinary advice.</p>
      <h2>Reviews and badges</h2>
      <p>Badges indicate that a product met our published criteria at the time of review. Badge artwork may only be used by brands with an active certification and must link to the corresponding public review.</p>
      <h2>Use of the site</h2>
      <p>You may not copy, scrape, or republish our reviews without permission.</p>
    </LegalPage>
  );
}
