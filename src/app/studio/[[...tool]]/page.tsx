import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityEnabled } from "@/sanity/env";

export const metadata: Metadata = { title: "CMS", robots: { index: false, follow: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export function generateStaticParams() {
  return [{ tool: [] }];
}

// The Studio is an authenticated, client-side app: render it per request.
async function Studio() {
  await connection();
  if (!sanityEnabled) {
    return (
      <div style={{ fontFamily: "system-ui", maxWidth: 560, margin: "15vh auto", padding: 24, lineHeight: 1.6 }}>
        <h1>CMS not connected yet</h1>
        <p>
          Create a free project at <a href="https://www.sanity.io/manage">sanity.io/manage</a>, then set{" "}
          <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> in your environment and restart. See README → &ldquo;Connect the
          CMS&rdquo;.
        </p>
      </div>
    );
  }
  return <NextStudio config={config} />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={null}>
      <Studio />
    </Suspense>
  );
}
