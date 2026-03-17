import GithubSlugger from "github-slugger";

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

const headingRegex = /^(#{2,3})\s+(.+?)\s*$/gm;

function cleanHeadingText(value: string): string {
  return value
    .replace(/\s+#+\s*$/, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .trim();
}

export function extractHeadings(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const tocItems: TocItem[] = [];

  for (const match of markdown.matchAll(headingRegex)) {
    const level = match[1].length as 2 | 3;
    const text = cleanHeadingText(match[2]);

    if (!text) {
      continue;
    }

    tocItems.push({
      id: slugger.slug(text),
      text,
      level,
    });
  }

  return tocItems;
}

export function estimateReadingTime(markdown: string, wordsPerMinute = 220): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/[#>*_~\-`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plainText) {
    return 1;
  }

  const totalWords = plainText.split(" ").filter(Boolean).length;
  return Math.max(1, Math.ceil(totalWords / wordsPerMinute));
}
