import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/react";
import type { RichText as RichTextValue } from "@/content/types";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: { url?: string; alt?: string; caption?: string } }) =>
      value?.url ? (
        <figure className="my-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value.url} alt={value.alt ?? ""} className="w-full rounded-2xl" loading="lazy" />
          {value.caption ? <figcaption className="mt-3 text-center text-sm text-muted">{value.caption}</figcaption> : null}
        </figure>
      ) : null,
    callout: ({ value }: { value: { text?: string } }) => (
      <aside className="my-8 rounded-2xl bg-verify-tint p-6 text-ink">{value.text}</aside>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = (value as { href?: string })?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export function RichText({ value }: { value: RichTextValue }) {
  return (
    <div className="prose-body">
      <PortableText value={value as unknown as PortableTextBlock[]} components={components} />
    </div>
  );
}
