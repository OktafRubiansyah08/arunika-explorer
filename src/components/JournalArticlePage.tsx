import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Compass, ExternalLink } from 'lucide-react';
import type { Destination, JournalArticle } from '../types/expedition';
import { getRelatedDestinations } from '../utils/expeditionsLogic';

interface JournalArticlePageProps {
  article: JournalArticle;
  allDestinations: Destination[];
  onBackToJournal: () => void;
  onSelectDestination: (destination: Destination) => void;
  onInquireDestination: (destinationId: string) => void;
}

export function JournalArticlePage({
  article,
  allDestinations,
  onBackToJournal,
  onSelectDestination,
  onInquireDestination,
}: JournalArticlePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [article.id]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBackToJournal();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onBackToJournal]);

  const relatedDestinations = getRelatedDestinations(
    allDestinations,
    article.relatedDestinationIds
  );

  return (
    <div
      data-testid="journal-article-page"
      className="min-h-screen bg-white text-[#071C2C] pt-16 md:pt-20 pb-20"
    >
      <div className="bg-[#071C2C] text-white py-5 px-5 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToJournal}
            className="inline-flex items-center gap-2 min-h-[44px] py-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#D8C5A5] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Travel Journal</span>
          </button>

          <span className="text-xs text-[#E8F0F2]/75 hidden sm:inline">
            {article.publisher ?? article.category} · {article.readTime}
          </span>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium tracking-wide">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.publisher ?? article.readTime}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-[#071C2C] leading-[1.15] text-balance">
          {article.title}
        </h1>

        <p className="mt-3 text-sm text-[#103E57]/85">
          By {article.author}
          {article.publisher ? ` · Published by ${article.publisher}` : ''}
        </p>

        <figure className="mt-8">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#103E57] border border-[#071C2C]/10">
            <img
              src={article.image.src}
              alt={article.image.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs text-[#103E57] flex flex-wrap items-center justify-between gap-2">
            <span>{article.image.caption}</span>
            <a
              href={article.image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline hover:text-[#071C2C]"
            >
              <span>
                {article.image.photographer} ({article.image.license})
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </figcaption>
        </figure>

        <div className="mt-10 space-y-6 text-base sm:text-lg text-[#071C2C]/85 leading-relaxed">
          <p className="font-medium text-[#071C2C] text-lg sm:text-xl leading-relaxed">
            {article.excerpt}
          </p>
          {article.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {article.externalUrl && (
          <div className="mt-8 p-5 border border-[#071C2C]/15 bg-[#E8F0F2]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#103E57]">
                Original Verified Source
              </p>
              <p className="text-sm text-[#071C2C] mt-1">
                Read the full external publication directly at {article.publisher ?? 'Source'}.
              </p>
            </div>
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase shrink-0"
            >
              <span>Open Original Article</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}

        {relatedDestinations.length > 0 && (
          <section
            aria-label="Related Destinations"
            className="mt-14 pt-10 border-t border-[#071C2C]/15"
          >
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#103E57] mb-5">
              Related Destinations
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="border border-[#071C2C]/12 bg-[#E8F0F2]/35 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={dest.image.src}
                      alt={dest.image.alt}
                      referrerPolicy="no-referrer"
                      className="w-24 h-20 object-cover shrink-0 bg-[#103E57]"
                    />
                    <div>
                      <p className="text-xs text-[#103E57] font-medium">
                        {dest.province} · {dest.country}
                      </p>
                      <h3 className="font-display text-xl text-[#071C2C] mt-0.5">
                        {dest.name}
                      </h3>
                      <p className="text-xs text-[#071C2C]/75 mt-1">
                        Best visiting period: {dest.bestVisitingPeriod}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#071C2C]/10">
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] hover:text-[#071C2C] cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Destination Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onInquireDestination(dest.id)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold tracking-[0.14em] uppercase text-[#071C2C] hover:text-[#103E57] cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 pt-8 border-t border-[#071C2C]/10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToJournal}
            className="inline-flex items-center gap-2 min-h-[44px] bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Journal</span>
          </button>
        </div>
      </article>
    </div>
  );
}
