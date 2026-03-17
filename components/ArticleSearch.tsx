"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ChevronUp, ChevronDown, X } from "lucide-react";

const MIN_QUERY = 2;
const SEARCH_TARGET_IDS = ["article-content", "nguon-trich-dan"];

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getSearchTargets(): HTMLElement[] {
  return SEARCH_TARGET_IDS.map((id) => document.getElementById(id)).filter(
    (element): element is HTMLElement => element !== null,
  );
}

function clearHighlights(targets: HTMLElement[]) {
  targets.forEach((target) => {
    const marks = target.querySelectorAll("mark[data-search-hit='true']");
    marks.forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent ?? ""), mark);
      parent.normalize();
    });
  });
}

function highlightMatches(targets: HTMLElement[], query: string): HTMLElement[] {
  const hits: HTMLElement[] = [];
  const regex = new RegExp(escapeRegExp(query), "gi");

  targets.forEach((target) => {
    const textNodes: Text[] = [];
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);

    let node = walker.nextNode();
    while (node) {
      const textNode = node as Text;
      if (textNode.nodeValue?.trim()) {
        const parentElement = textNode.parentElement;
        if (parentElement && !parentElement.closest("script, style, mark, button, code, pre")) {
          textNodes.push(textNode);
        }
      }
      node = walker.nextNode();
    }

    for (const textNode of textNodes) {
      const text = textNode.nodeValue ?? "";
      if (!regex.test(text)) continue;
      regex.lastIndex = 0;

      const fragment = document.createDocumentFragment();
      let lastIndex = 0;
      let match = regex.exec(text);
      while (match) {
        if (match.index > lastIndex) {
          fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }

        const mark = document.createElement("mark");
        mark.dataset.searchHit = "true";
        mark.className = "search-hit rounded-sm bg-gold-soft px-0.5 text-violet-deep";
        mark.textContent = match[0];
        fragment.appendChild(mark);
        hits.push(mark);

        lastIndex = match.index + match[0].length;
        match = regex.exec(text);
      }

      if (lastIndex < text.length) {
        fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
      }

      textNode.parentNode?.replaceChild(fragment, textNode);
    }
  });

  return hits;
}

export default function ArticleSearch() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<HTMLElement[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const stats = useMemo(
    () => ({
      total: hits.length,
      active: hits.length ? activeIndex + 1 : 0,
    }),
    [hits, activeIndex],
  );

  useEffect(() => {
    const targets = getSearchTargets();
    if (!targets.length) return;

    clearHighlights(targets);
    setHits([]);
    setActiveIndex(0);

    if (query.trim().length < MIN_QUERY) {
      return;
    }

    const nextHits = highlightMatches(targets, query.trim());
    setHits(nextHits);
    setActiveIndex(0);

    return () => {
      clearHighlights(targets);
    };
  }, [query]);

  useEffect(() => {
    hits.forEach((hit, index) => {
      hit.classList.toggle("ring-2", index === activeIndex);
      hit.classList.toggle("ring-violet", index === activeIndex);
    });

    if (hits[activeIndex]) {
      hits[activeIndex].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [hits, activeIndex]);

  const canNavigate = hits.length > 0;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-editorial border border-gold-soft bg-white/80 p-3 no-print">
      <label htmlFor="article-search" className="sr-only">
        Tìm kiếm trong bài viết
      </label>
      <div className="relative flex min-w-[16rem] flex-1 items-center">
        <Search className="pointer-events-none absolute left-2 h-4 w-4 text-charcoal/50" />
        <input
          id="article-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Tìm trong bài viết..."
          className="w-full rounded-md border border-gold-soft bg-ivory py-2 pl-8 pr-9 text-sm text-charcoal placeholder:text-charcoal/55 focus:border-gold focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-1.5 rounded-md p-1 text-charcoal/60 hover:bg-gold-soft/40 hover:text-violet-deep"
            aria-label="Xóa tìm kiếm"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      <span className="text-xs text-charcoal/70">
        {stats.total ? `${stats.active}/${stats.total}` : query.length >= MIN_QUERY ? "Không có kết quả" : "0 kết quả"}
      </span>
      <button
        type="button"
        onClick={() => setActiveIndex((prev) => (prev <= 0 ? hits.length - 1 : prev - 1))}
        disabled={!canNavigate}
        className="rounded-md border border-gold-soft p-2 disabled:opacity-40"
        aria-label="Kết quả trước"
      >
        <ChevronUp className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => setActiveIndex((prev) => (prev + 1) % hits.length)}
        disabled={!canNavigate}
        className="rounded-md border border-gold-soft p-2 disabled:opacity-40"
        aria-label="Kết quả tiếp theo"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  );
}
