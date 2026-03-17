"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full border border-gold-soft bg-white/85 px-4 py-2 text-sm text-violet-deep shadow-sm hover:border-gold"
      aria-label="In hoặc lưu PDF"
    >
      <Printer className="h-4 w-4" />
      In / PDF
    </button>
  );
}

