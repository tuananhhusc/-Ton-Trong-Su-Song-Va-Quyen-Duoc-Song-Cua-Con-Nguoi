import { cache } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { BookOpenText, Clock3 } from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import ReadingProgress from "@/components/ReadingProgress";
import TableOfContents from "@/components/TableOfContents";
import MobileTocDock from "@/components/MobileTocDock";
import PrintButton from "@/components/PrintButton";
import BackToTopButton from "@/components/BackToTopButton";
import ArticleSearch from "@/components/ArticleSearch";
import ReferenceList from "@/components/ReferenceList";
import { parseArticle, type ParsedArticle } from "@/lib/article-parser";

const CONTENT_PATH = path.join(process.cwd(), "content", "report.txt");
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const UI_TEXT = {
  defaultTitle: "Báo Cáo Nghiên Cứu",
  missingFile: "Không tìm thấy tệp content/report.txt. Hãy tạo tệp này bằng Markdown.",
  footerText:
    "2026 Lập Trường Và Giáo Huấn Của Giáo Hội Công Giáo Về Việc Tôn Trọng Sự Sống Và Quyền Được Sống Của Con Người",
  heroTag: "Nghiên Cứu Học Thuật Công Giáo",
  readingTime: "Thời Gian Đọc Ước Tính",
};

const getParsedArticle = cache(async (): Promise<ParsedArticle> => {
  try {
    const markdown = await readFile(CONTENT_PATH, "utf8");
    return parseArticle(markdown);
  } catch {
    const fallback = [
      `# ${UI_TEXT.defaultTitle}`,
      "",
      UI_TEXT.missingFile,
      "",
      "## Nguồn trích dẫn",
    ].join("\n");
    return parseArticle(fallback);
  }
});

export default async function Home() {
  const article = await getParsedArticle();

  const scholarlyArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    inLanguage: "vi",
    headline: article.title,
    datePublished: "2026-03-17",
    dateModified: "2026-03-17",
    author: [
      {
        "@type": "Organization",
        name: "Nghiên Cứu Học Thuật Công Giáo",
      },
    ],
    isPartOf: {
      "@type": "WebSite",
      name: article.title,
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/`,
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="skip-link sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm"
      >
        Bỏ qua và đến nội dung chính
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyArticleJsonLd) }}
      />

      <ReadingProgress />

      <header className="hero-motif border-b border-gold-soft/80 no-print">
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-soft bg-white/85 px-4 py-1 text-sm text-violet-deep shadow-sm">
              <BookOpenText className="h-4 w-4 text-violet" />
              {UI_TEXT.heroTag}
            </p>
            <PrintButton />
          </div>

          <h1 className="max-w-4xl font-heading text-4xl font-semibold leading-tight text-violet-deep md:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-light px-4 py-2 text-sm text-violet-deep">
            <Clock3 className="h-4 w-4" />
            {UI_TEXT.readingTime}: {article.readingMinutes} phút
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-6 pb-24 sm:px-6 sm:py-8 sm:pb-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12 lg:py-12"
      >
        <aside className="hidden lg:block no-print">
          <div className="sticky top-10">
            <TableOfContents items={article.tocItems} />
          </div>
        </aside>

        <section id="article-shell">
          <ArticleSearch />

          <div className="rounded-editorial border border-gold-soft/70 bg-white px-4 py-5 shadow-editorial sm:px-8 sm:py-10">
            <MarkdownRenderer content={article.bodyMarkdown} renderContext={article.renderContext} />
            <ReferenceList
              heading={article.referencesHeading}
              references={article.references}
              firstCitationIds={article.renderContext.firstCitationIds}
            />
          </div>
        </section>
      </main>

      <footer className="hero-motif border-t border-gold-soft/70 bg-white/70 no-print">
        <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-charcoal/75">{UI_TEXT.footerText}</div>
      </footer>

      <MobileTocDock items={article.tocItems} />
      <BackToTopButton />
    </div>
  );
}
