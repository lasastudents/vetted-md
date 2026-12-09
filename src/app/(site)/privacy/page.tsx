import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <h2>What we collect</h2>
      <p>When you submit a form we collect the details you provide, such as your name, email, company, and professional credentials. We also use analytics cookies to understand how the site is used.</p>
      <h2>How we use it</h2>
      <p>We use your information to respond to inquiries, verify clinician credentials, and improve our services. We do not sell personal information.</p>
      <h2>Service providers</h2>
      <p>We use trusted providers for hosting, data storage, email delivery, scheduling, and analytics, who process data on our behalf.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
