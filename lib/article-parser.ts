import { extractHeadings, estimateReadingTime, type TocItem } from "@/lib/markdown";
import { toTitleCase } from "@/lib/text";

export type CitationRef = {
  id: number;
  href: string;
  title: string;
  source?: string;
};

export type RenderContext = {
  citations: CitationRef[];
  isReferenceSection: boolean;
  firstCitationIds: Record<number, string>;
};

export type ParsedArticle = {
  title: string;
  bodyMarkdown: string;
  referencesHeading: string;
  references: CitationRef[];
  tocItems: TocItem[];
  readingMinutes: number;
  renderContext: RenderContext;
};

const REFERENCE_HEADING_REGEX = /^##\s+Nguồn trích dẫn\s*$/im;
const CITATION_IN_BODY_REGEX = /(?<!\d)[.!?;:)"'\]](\d{1,2})(?![\d.])/g;
const FOOTNOTE_IN_BODY_REGEX = /\[\^(\d{1,2})]/g;
const REFERENCE_LINE_REGEX = /^\s*(\d+)\.\s+\[(.+?)\]\((https?:\/\/[^\s)]+)\)\s*$/;

export function splitArticleSections(markdown: string): {
  bodyMarkdown: string;
  referencesHeading: string;
  referencesMarkdown: string;
} {
  const match = REFERENCE_HEADING_REGEX.exec(markdown);
  if (!match || match.index === undefined) {
    return {
      bodyMarkdown: markdown.trim(),
      referencesHeading: "Nguồn trích dẫn",
      referencesMarkdown: "",
    };
  }

  const heading = match[0].replace(/^##\s+/i, "").trim() || "Nguồn trích dẫn";
  const bodyMarkdown = markdown.slice(0, match.index).trim();
  const referencesMarkdown = markdown.slice(match.index + match[0].length).trim();

  return {
    bodyMarkdown,
    referencesHeading: heading,
    referencesMarkdown,
  };
}

export function parseCitationReferences(referencesMarkdown: string): CitationRef[] {
  if (!referencesMarkdown.trim()) {
    return [];
  }

  const references: CitationRef[] = [];
  for (const line of referencesMarkdown.split(/\r?\n/)) {
    const match = REFERENCE_LINE_REGEX.exec(line.trim());
    if (!match) {
      continue;
    }

    references.push({
      id: Number(match[1]),
      title: match[2].trim(),
      href: match[3].trim(),
      source: getSourceHost(match[3]),
    });
  }

  return references.sort((a, b) => a.id - b.id);
}

export function buildFirstCitationAnchorMap(bodyMarkdown: string): Record<number, string> {
  const seen: Record<number, number> = {};
  const anchorMap: Record<number, string> = {};

  const register = (citationId: number) => {
    if (!Number.isFinite(citationId)) {
      return;
    }
    seen[citationId] = (seen[citationId] ?? 0) + 1;
    if (!anchorMap[citationId]) {
      anchorMap[citationId] = `cite-${citationId}-${seen[citationId]}`;
    }
  };

  for (const match of bodyMarkdown.matchAll(CITATION_IN_BODY_REGEX)) {
    register(Number(match[1]));
  }

  for (const match of bodyMarkdown.matchAll(FOOTNOTE_IN_BODY_REGEX)) {
    register(Number(match[1]));
  }

  return anchorMap;
}

export function parseArticle(markdown: string): ParsedArticle {
  const rawTitle = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? "Báo cáo nghiên cứu";
  const { bodyMarkdown, referencesHeading, referencesMarkdown } = splitArticleSections(markdown);
  const references = parseCitationReferences(referencesMarkdown);
  const firstCitationIds = buildFirstCitationAnchorMap(bodyMarkdown);
  const tocItems = extractHeadings(bodyMarkdown)
    .map((item) => ({
      ...item,
      text: toTitleCase(item.text),
    }))
    .concat({
      id: "nguon-trich-dan",
      text: toTitleCase(referencesHeading),
      level: 2 as const,
    });
  const readingMinutes = estimateReadingTime(bodyMarkdown);

  return {
    title: toTitleCase(rawTitle),
    bodyMarkdown,
    referencesHeading: toTitleCase(referencesHeading),
    references,
    tocItems,
    readingMinutes,
    renderContext: {
      citations: references,
      isReferenceSection: false,
      firstCitationIds,
    },
  };
}

function getSourceHost(url: string): string | undefined {
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return undefined;
  }
}
