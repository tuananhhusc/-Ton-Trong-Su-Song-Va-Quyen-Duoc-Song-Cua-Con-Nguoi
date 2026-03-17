import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { RenderContext } from "@/lib/article-parser";
import { toTitleCase } from "@/lib/text";

type MarkdownRendererProps = {
  content: string;
  renderContext: RenderContext;
};

const CITATION_REGEX = /(?<!\d)([.!?;:)"'\]])(\d{1,2})(?![\d.])/g;

function injectCitationMarks(
  text: string,
  keyPrefix: string,
  occurrenceCounter: Record<number, number>,
): ReactNode {
  const matches = Array.from(text.matchAll(CITATION_REGEX));
  if (!matches.length) {
    return text;
  }

  const parts: ReactNode[] = [];
  let cursor = 0;

  matches.forEach((match, index) => {
    const full = match[0];
    const punctuation = match[1];
    const citation = Number(match[2]);
    const start = match.index ?? 0;

    if (start > cursor) {
      parts.push(text.slice(cursor, start));
    }

    occurrenceCounter[citation] = (occurrenceCounter[citation] ?? 0) + 1;
    const anchorId = `cite-${citation}-${occurrenceCounter[citation]}`;

    parts.push(punctuation);
    parts.push(
      <sup
        key={`${keyPrefix}-${index}-${citation}`}
        id={anchorId}
        className="citation-ref ml-0.5 align-super text-[0.72em] font-semibold tracking-wide text-violet"
      >
        <a
          href={`#ref-${citation}`}
          className="rounded-sm border-b-0 no-underline transition-colors hover:text-gold-deep"
          aria-label={`Đi tới tài liệu tham khảo số ${citation}`}
        >
          [{citation}]
        </a>
      </sup>,
    );

    cursor = start + full.length;
  });

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts;
}

function enhanceCitationNodes(
  children: ReactNode,
  keyPrefix: string,
  occurrenceCounter: Record<number, number>,
): ReactNode {
  return Children.map(children, (child, index) => {
    const childKey = `${keyPrefix}-${index}`;

    if (typeof child === "string") {
      return injectCitationMarks(child, childKey, occurrenceCounter);
    }

    if (!isValidElement(child)) {
      return child;
    }

    const element = child as ReactElement<{ children?: ReactNode }>;
    const nestedChildren = element.props.children;

    if (nestedChildren === undefined) {
      return child;
    }

    return cloneElement(element, {
      children: enhanceCitationNodes(nestedChildren, childKey, occurrenceCounter),
    });
  });
}

function titleCaseNodes(children: ReactNode): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      return toTitleCase(child);
    }

    if (!isValidElement(child)) {
      return child;
    }

    const element = child as ReactElement<{ children?: ReactNode }>;
    if (element.props.children === undefined) {
      return child;
    }

    return cloneElement(element, {
      children: titleCaseNodes(element.props.children),
    });
  });
}

export default function MarkdownRenderer({ content, renderContext }: MarkdownRendererProps) {
  const occurrenceCounter: Record<number, number> = {};

  return (
    <article
      id="article-content"
      className={[
        "academic-article prose prose-lg max-w-3xl text-charcoal",
        "prose-headings:font-heading prose-headings:text-violet-deep",
        "prose-p:leading-[1.9] prose-p:text-[1.14rem] prose-p:my-5",
        "prose-li:leading-[1.8] prose-li:my-1.5",
        "prose-a:text-violet prose-a:no-underline prose-a:border-b prose-a:border-gold hover:prose-a:text-gold-deep",
        "prose-strong:text-charcoal prose-hr:border-gold-soft",
        "prose-blockquote:border-l-[5px] prose-blockquote:border-violet prose-blockquote:bg-violet-light",
        "prose-blockquote:px-5 prose-blockquote:py-4 prose-blockquote:italic prose-blockquote:font-heading prose-blockquote:text-[1.2em]",
        "prose-th:bg-violet-light prose-th:text-violet-deep prose-th:font-semibold",
        "prose-table:shadow-sm prose-table:rounded-lg prose-table:overflow-hidden",
        "prose-code:text-violet-deep prose-pre:bg-violet-light",
      ].join(" ")}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          p: ({ children, ...props }) => (
            <p {...props}>
              {renderContext.isReferenceSection
                ? children
                : enhanceCitationNodes(children, "p", occurrenceCounter)}
            </p>
          ),
          h2: ({ children, ...props }) => (
            <h2
              className="scroll-mt-24 border-b border-gold-soft pb-2 pt-6 text-3xl leading-tight"
              {...props}
            >
              {titleCaseNodes(children)}
            </h2>
          ),
          h3: ({ children, ...props }) => (
            <h3 className="scroll-mt-24 pt-4 text-2xl leading-tight" {...props}>
              {children}
            </h3>
          ),
          table: ({ children, ...props }) => (
            <div className="my-8 overflow-x-auto rounded-lg border border-gold-soft/80">
              <table {...props}>{children}</table>
            </div>
          ),
          tbody: ({ children, ...props }) => (
            <tbody className="[&_tr:nth-child(even)]:bg-gold-soft/40" {...props}>
              {children}
            </tbody>
          ),
          a: ({ href, children, ...props }) => (
            <a
              href={href}
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noreferrer noopener" : undefined}
              {...props}
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
