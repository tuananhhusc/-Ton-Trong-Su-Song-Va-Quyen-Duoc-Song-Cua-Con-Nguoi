"use client";

import { useEffect, useState } from "react";
import { ListTree, X } from "lucide-react";
import TableOfContents from "@/components/TableOfContents";
import type { TocItem } from "@/lib/markdown";

type MobileTocDockProps = {
  items: TocItem[];
};

export default function MobileTocDock({ items }: MobileTocDockProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mobile-toc-fab fixed right-4 z-[65] inline-flex items-center gap-2 rounded-full border border-gold-soft bg-white/95 px-3 py-2 text-sm font-medium text-violet-deep shadow-editorial backdrop-blur lg:hidden no-print"
        aria-label="Mở mục lục"
      >
        <ListTree className="h-4 w-4" />
        Mục lục
      </button>

      {open ? (
        <div className="fixed inset-0 z-[80] lg:hidden no-print">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-charcoal/35 backdrop-blur-[1px]"
            aria-label="Đóng mục lục"
          />

          <aside className="absolute right-0 top-0 h-full w-[min(90vw,22rem)] border-l border-gold-soft/70 bg-ivory p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-heading text-lg text-violet-deep">Mục lục</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md border border-gold-soft bg-white p-2 text-violet-deep"
                aria-label="Đóng bảng mục lục"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <TableOfContents
              items={items}
              className="max-h-[calc(100dvh-6.5rem)] overflow-hidden"
              onNavigate={() => setOpen(false)}
            />
          </aside>
        </div>
      ) : null}
    </>
  );
}
