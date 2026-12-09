import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="container-x max-w-3xl py-16 sm:py-24">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-muted">Last updated {updated}</p>
      <div className="mt-6 rounded-xl bg-amber-tint p-4 text-sm text-amber">
        Placeholder text. Have counsel review before launch.
      </div>
      <div className="prose-body mt-10">{children}</div>
    </div>
  );
}
