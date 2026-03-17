"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, ListTree } from "lucide-react";
import type { TocItem } from "@/lib/markdown";

type TableOfContentsProps = {
  items: TocItem[];
  mobile?: boolean;
  className?: string;
  onNavigate?: () => void;
};

const UI_TEXT = {
  title: "\u004d\u1ee5c l\u1ee5c",
  ariaLabel: "\u004d\u1ee5c l\u1ee5c b\u00e0i vi\u1ebft",
  collapse: "Thu g\u1ecdn",
  expand: "M\u1edf r\u1ed9ng",
  collapseSub: "Thu m\u1ee5c con",
  expandSub: "M\u1edf m\u1ee5c con",
  empty:
    "Ch\u01b0a c\u00f3 ti\u00eau \u0111\u1ec1 Markdown. H\u00e3y d\u00f9ng ## v\u00e0 ### trong t\u1ec7p n\u1ed9i dung.",
};

export default function TableOfContents({
  items,
  mobile = false,
  className = "",
  onNavigate,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [isOpen, setIsOpen] = useState(!mobile);
  const [collapseSubsections, setCollapseSubsections] = useState(false);

  useEffect(() => {
    if (!items.length) {
      setActiveId("");
      return;
    }

    if (!items.some((item) => item.id === activeId)) {
      setActiveId(items[0].id);
    }
  }, [items, activeId]);

  useEffect(() => {
    if (!mobile) {
      setIsOpen(true);
    }
  }, [mobile]);

  useEffect(() => {
    if (!items.length) {
      return;
    }

    const syncFromHash = () => {
      const hash = decodeURIComponent(window.location.hash).replace(/^#/, "");
      if (hash && items.some((item) => item.id === hash)) {
        setActiveId(hash);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);

    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [items]);

  useEffect(() => {
    if (!items.length) {
      return;
    }

    const getHeadings = () =>
      items
        .map((item) => {
          const element = document.getElementById(item.id);
          if (!element) return null;
          return { id: item.id, top: element.offsetTop };
        })
        .filter((entry): entry is { id: string; top: number } => entry !== null)
        .sort((a, b) => a.top - b.top);

    const updateActiveByScroll = () => {
      const headings = getHeadings();
      if (!headings.length) {
        return;
      }

      const anchorOffset = 150;
      const currentPosition = window.scrollY + anchorOffset;

      let nextActive = headings[0].id;
      for (const heading of headings) {
        if (currentPosition >= heading.top) {
          nextActive = heading.id;
        } else {
          break;
        }
      }

      setActiveId((prev) => (prev === nextActive ? prev : nextActive));
    };

    updateActiveByScroll();
    window.addEventListener("scroll", updateActiveByScroll, { passive: true });
    window.addEventListener("resize", updateActiveByScroll);

    return () => {
      window.removeEventListener("scroll", updateActiveByScroll);
      window.removeEventListener("resize", updateActiveByScroll);
    };
  }, [items]);

  const navItems = useMemo(
    () =>
      items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={() => {
                setActiveId(item.id);
                if (mobile) {
                  setIsOpen(false);
                }
                onNavigate?.();
              }}
              aria-current={isActive ? "location" : undefined}
              className={[
                "block border-l-2 py-1.5 pr-2 text-sm transition-colors",
                item.level === 3 ? "pl-5" : "pl-3",
                collapseSubsections && item.level === 3 ? "hidden" : "",
                isActive
                  ? "border-violet text-violet-deep font-semibold"
                  : "border-transparent text-charcoal/75 hover:border-gold hover:text-violet-deep",
              ].join(" ")}
            >
              {item.text}
            </a>
          </li>
        );
      }),
    [activeId, items, mobile, collapseSubsections, onNavigate],
  );

  return (
    <nav
      aria-label={UI_TEXT.ariaLabel}
      className={[
        "rounded-editorial border border-gold-soft/70 bg-white/80 backdrop-blur-sm shadow-editorial",
        className,
      ].join(" ")}
    >
      <div className="border-b border-gold-soft px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base text-violet-deep">{UI_TEXT.title}</h2>
          {mobile ? (
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm text-violet hover:text-violet-deep"
            >
              <ListTree className="h-4 w-4" />
              {isOpen ? (
                <>
                  {UI_TEXT.collapse} <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  {UI_TEXT.expand} <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setCollapseSubsections((prev) => !prev)}
          className="mt-2 inline-flex items-center rounded-md border border-gold-soft px-2 py-1 text-xs text-charcoal/80 hover:border-gold hover:text-violet-deep"
        >
          {collapseSubsections ? UI_TEXT.expandSub : UI_TEXT.collapseSub}
        </button>
      </div>

      {isOpen ? (
        <div className="max-h-[70vh] overflow-y-auto px-2 py-3">
          {items.length ? (
            <ol className="space-y-0.5">{navItems}</ol>
          ) : (
            <p className="px-3 py-2 text-sm text-charcoal/70">{UI_TEXT.empty}</p>
          )}
        </div>
      ) : null}
    </nav>
  );
}
