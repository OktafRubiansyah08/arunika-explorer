import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/expeditionsData';
import type { AppLanguage, JournalArticle } from '../types/expedition';

interface JournalPageProps {
  language: AppLanguage;
  onOpenArticle: (article: JournalArticle) => void;
}

export function JournalPage({ language, onOpenArticle }: JournalPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(JOURNAL_ARTICLES.map((a) => a.category)))],
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((article) => {
      if (selectedCategory !== 'All' && article.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return `${article.title} ${article.excerpt} ${article.author} ${article.publisher ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div
      data-testid="journal-page"
      className="min-h-screen bg-white text-[#071C2C] pt-16 md:pt-20 pb-20"
    >
      <div className="bg-[#071C2C] text-white py-12 sm:py-16 px-5 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-3">
            {language === 'id' ? 'Jurnal & Liputan Terverifikasi' : 'Travel Journal & Published Dispatches'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white">
            {language === 'id' ? 'Catatan Lapangan & Laporan Nyata' : 'Field Guides & Published Journalism'}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E8F0F2]/80 max-w-2xl leading-relaxed">
            {language === 'id'
              ? 'Menghimpun laporan asli dari Mongabay, The Guardian, dan panduan referensi UNESCO yang tertaut langsung ke destinasi terverifikasi.'
              : 'Curated real dispatches published by Mongabay and The Guardian alongside verified UNESCO geographic field guides.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#071C2C]/10">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#071C2C] text-white'
                    : 'bg-[#E8F0F2]/60 text-[#103E57] hover:bg-[#E8F0F2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-[#103E57]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'id'
                  ? 'Cari artikel atau penulis...'
                  : 'Search reports, authors, or topics...'
              }
              className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm bg-[#E8F0F2]/40 border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col border border-[#071C2C]/12 bg-white hover:border-[#103E57]/45 transition-colors"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#103E57] cursor-pointer block text-left"
              >
                <img
                  src={article.image.src}
                  alt={article.image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium">
                    <span>{article.publisher ?? article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-xl text-[#071C2C] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#071C2C]/75 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <p className="mt-3 text-xs text-[#103E57]">
                    By {article.author}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#071C2C]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] text-xs font-semibold tracking-[0.14em] uppercase text-[#071C2C] hover:text-[#103E57] cursor-pointer"
                  >
                    <span>Read Brief</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {article.externalUrl && (
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#103E57] hover:text-[#071C2C] underline"
                    >
                      <span>Original</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
