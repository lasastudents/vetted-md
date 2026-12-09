"use client";

import Script from "next/script";

/**
 * Inline Calendly scheduler. Works with any Calendly event link; to use
 * Cal.com or another tool instead, swap this component for that tool's embed.
 */
export function CalendlyEmbed({ url }: { url: string }) {
  const src = `${url}${url.includes("?") ? "&" : "?"}hide_gdpr_banner=1&primary_color=0d7a5f`;
  return (
    <>
      <div className="calendly-inline-widget h-[700px] min-w-[300px] w-full" data-url={src} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <noscript>
        <a href={url}>Open the scheduling page</a>
      </noscript>
    </>
  );
}
