import type { Metadata } from "next";
import type { PageCopy } from "@/content/types";

/** Build page metadata from editable page copy, with a canonical URL. */
export function pageMetadata(copy: PageCopy, path: string): Metadata {
  const title = copy.seoTitle || copy.title;
  const description = copy.seoDescription || copy.intro;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}
