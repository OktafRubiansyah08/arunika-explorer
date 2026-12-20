import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/expeditionsData';
import type { JournalArticle } from '../types/expedition';

interface JournalSectionProps {
  onOpenArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onOpenArticle }: JournalSectionProps) {
  const featured = JOURNAL_ARTICLES.find((item) => item.featured) ?? JOURNAL_ARTICLES[0];
  const secondary = JOURNAL_ARTICLES.filter((item) => item.id !== featured.id);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="bg-white text-[#071C2C] py-16 sm:py-20 md:py-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#071C2C]/10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#103E57] mb-3">
              Travel Journal
            </p>
            <h2
              id="journal-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#071C2C] leading-[1.15] text-balance"
            >
              Field Dispatches From the Archipelago
            </h2>
          </div>
          <p className="text-sm text-[#103E57]/85 max-w-sm leading-relaxed">
            Coastal geography, conservation field notes, and regional heritage essays linked directly to each destination.
          </p>
        </div>

        <article className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#071C2C]/10 bg-[#E8F0F2]/35 items-stretch group">
          <button
            type="button"
            onClick={() => onOpenArticle(featured)}
            aria-label={`Read featured article: ${featured.title}`}
            className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#103E57] cursor-pointer block text-left"
          >
            <img
              src={featured.image.src}
              alt={featured.image.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </button>

          <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium tracking-wide">
                <span>Featured Dispatch</span>
                <span aria-hidden="true">·</span>
                <span>{featured.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl sm:text-3xl text-[#071C2C] leading-snug">
                {featured.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#071C2C]/75 leading-relaxed">
                {featured.excerpt}
              </p>

              <p className="mt-4 text-xs text-[#103E57]/80">
                By {featured.author}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#071C2C]/10">
              <button
                type="button"
                onClick={() => onOpenArticle(featured)}
                className="inline-flex items-center gap-2.5 min-h-[44px] py-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#071C2C] hover:text-[#103E57] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E57]"
              >
                <span>Read More</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </article>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {secondary.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col border border-[#071C2C]/10 bg-white transition-colors hover:border-[#103E57]/35"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                aria-label={`Read article: ${article.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#103E57] block text-left cursor-pointer"
              >
                <img
                  src={article.image.src}
                  alt={article.image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium tracking-wide">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl text-[#071C2C] leading-snug">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#071C2C]/75 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#071C2C]/10 flex items-center justify-between">
                  <span className="text-xs text-[#103E57]/75">{article.readTime}</span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    aria-label={`Read More about ${article.title}`}
                    className="inline-flex items-center gap-2 min-h-[44px] py-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#071C2C] hover:text-[#103E57] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E57]"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
