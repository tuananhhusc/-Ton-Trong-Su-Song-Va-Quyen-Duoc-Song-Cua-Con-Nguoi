import type { CitationRef } from "@/lib/article-parser";

type ReferenceListProps = {
  heading: string;
  references: CitationRef[];
  firstCitationIds: Record<number, string>;
};

export default function ReferenceList({
  heading,
  references,
  firstCitationIds,
}: ReferenceListProps) {
  return (
    <section id="nguon-trich-dan" className="mt-12 scroll-mt-24">
      <h2 className="mb-4 border-b border-gold-soft pb-2 font-heading text-3xl text-violet-deep">{heading}</h2>
      <ol className="reference-list space-y-2">
        {references.map((reference) => (
          <li
            key={reference.id}
            id={`ref-${reference.id}`}
            className="rounded-md border border-gold-soft/60 bg-ivory/60 px-3 py-2"
          >
            <a
              href={reference.href}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-violet hover:text-gold-deep"
            >
              [{reference.id}] {reference.title}
            </a>
            {reference.source ? (
              <span className="ml-2 rounded-full border border-gold-soft px-2 py-0.5 text-xs text-charcoal/70">
                {reference.source}
              </span>
            ) : null}
            {firstCitationIds[reference.id] ? (
              <a
                href={`#${firstCitationIds[reference.id]}`}
                className="ml-3 text-xs text-charcoal/70 underline-offset-2 hover:underline"
                aria-label={`Quay lại vị trí trích dẫn ${reference.id}`}
              >
                quay lại trích dẫn
              </a>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

