"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="card flex w-full items-center gap-3 p-5 text-left text-sm font-semibold text-ink hover:text-verify"
    >
      <Printer className="size-4" aria-hidden /> Print this review
    </button>
  );
}
