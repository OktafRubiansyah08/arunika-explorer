import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Compass,
  LayoutGrid,
  List,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  DESTINATION_REGIONS,
  EXPEDITION_CATEGORIES,
} from '../data/expeditionsData';
import type {
  AppLanguage,
  Destination,
  DestinationRegion,
  DestinationSortOption,
  ExpeditionCategory,
} from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';
import {
  filterAndSortDestinations,
  paginateItems,
} from '../utils/expeditionsLogic';

interface ExplorePageProps {
  destinations: Destination[];
  favoriteIds: string[];
  language: AppLanguage;
  onToggleFavorite: (destinationId: string) => void;
  onOpenDestination: (dest: Destination) => void;
  onAddToTrip: (dest: Destination) => void;
}

const PAGE_STEP = 6;

export function ExplorePage({
  destinations,
  favoriteIds,
  language,
  onToggleFavorite,
  onOpenDestination,
  onAddToTrip,
}: ExplorePageProps) {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [region, setRegion] = useState<DestinationRegion>('All');
  const [category, setCategory] = useState<ExpeditionCategory>('All');
  const [sortBy, setSortBy] = useState<DestinationSortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [limit, setLimit] = useState<number>(PAGE_STEP);

  const filtered = useMemo(
    () =>
      filterAndSortDestinations(destinations, {
        searchQuery,
        region,
        category,
        sortBy,
      }),
    [destinations, searchQuery, region, category, sortBy]
  );

  const visible = useMemo(() => paginateItems(filtered, limit), [filtered, limit]);
  const hasMore = visible.length < filtered.length;

  const resetAll = () => {
    setSearchQuery('');
    setRegion('All');
    setCategory('All');
    setSortBy('featured');
    setLimit(PAGE_STEP);
  };

  return (
    <div
      data-testid="explore-page"
      className="min-h-screen bg-white text-[#071C2C] pt-20 pb-20"
    >
      <div className="bg-[#071C2C] text-white py-12 sm:py-16 px-5 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-3">
              {t.explore.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-white leading-[1.12] text-balance">
              {t.explore.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#E8F0F2]/80 leading-relaxed">
              {t.explore.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#D8C5A5] tabular-nums tracking-wider uppercase">
            {filtered.length} / {destinations.length}{' '}
            {language === 'id' ? 'Destinasi Terverifikasi' : 'Verified Destinations'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        <div className="border border-[#071C2C]/12 bg-[#E8F0F2]/40 p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="explore-search-input"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
              >
                {language === 'id' ? 'Kata Kunci' : 'Search Directory'}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#103E57]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="explore-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.explore.searchPlaceholder}
                  className="w-full min-h-[44px] pl-10 pr-10 py-2.5 text-sm bg-white border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#103E57] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="explore-region-select"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
              >
                {t.explore.regionLabel}
              </label>
              <select
                id="explore-region-select"
                value={region}
                onChange={(e) => setRegion(e.target.value as DestinationRegion)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
              >
                {DESTINATION_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="explore-sort-select"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#103E57] mb-2"
              >
                {t.explore.sortLabel}
              </label>
              <select
                id="explore-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as DestinationSortOption)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#071C2C]/20 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
              >
                <option value="featured">Featured</option>
                <option value="name_asc">Name (A–Z)</option>
                <option value="name_desc">Name (Z–A)</option>
                <option value="season">Season Window</option>
              </select>
            </div>

            <div className="md:col-span-2 flex items-center justify-end gap-1.5">
              <div
                role="group"
                aria-label="Layout view switch"
                className="inline-flex border border-[#071C2C]/20 bg-white p-1 w-full md:w-auto"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 md:flex-initial min-h-[36px] px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#071C2C] text-white'
                      : 'text-[#103E57] hover:text-[#071C2C]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.explore.gridView}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  className={`flex-1 md:flex-initial min-h-[36px] px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#071C2C] text-white'
                      : 'text-[#103E57] hover:text-[#071C2C]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.explore.listView}</span>
                </button>
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label={t.explore.categoryLabel}
            className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#071C2C]/10"
          >
            {EXPEDITION_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#071C2C] text-white'
                      : 'bg-white text-[#103E57] border border-[#071C2C]/15 hover:border-[#071C2C]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="mt-12 border border-[#071C2C]/15 bg-[#E8F0F2]/30 p-12 text-center space-y-4">
            <Compass className="w-8 h-8 text-[#103E57] mx-auto" aria-hidden="true" />
            <h2 className="font-display text-2xl text-[#071C2C]">{t.explore.noResultsTitle}</h2>
            <p className="text-sm text-[#103E57]/85 max-w-md mx-auto">
              {t.explore.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="min-h-[44px] px-6 py-2.5 bg-[#071C2C] text-white hover:bg-[#103E57] text-xs font-semibold tracking-[0.15em] uppercase cursor-pointer"
            >
              {t.explore.resetFilters}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div
            data-testid="explore-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {visible.map((dest) => {
              const isFav = favoriteIds.includes(dest.id);
              return (
                <article
                  key={dest.id}
                  data-testid={`explore-card-${dest.id}`}
                  className="group flex flex-col border border-[#071C2C]/12 bg-white hover:border-[#103E57]/45 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenDestination(dest)}
                    aria-label={`Open ${dest.name} destination guide`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#103E57] block text-left cursor-pointer"
                  >
                    <img
                      src={dest.image.src}
                      alt={dest.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium">
                        <span>{dest.country}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dest.province}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dest.category}</span>
                      </div>

                      <h2 className="mt-2.5 font-display text-2xl text-[#071C2C]">
                        {dest.name}
                      </h2>

                      <p className="mt-2.5 text-sm text-[#071C2C]/75 leading-relaxed">
                        {dest.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#071C2C]/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(dest.id)}
                          aria-pressed={isFav}
                          aria-label={`${isFav ? 'Remove' : 'Save'} ${dest.name} to favorites`}
                          className={`min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-medium border cursor-pointer transition-colors ${
                            isFav
                              ? 'bg-[#071C2C] text-white border-[#071C2C]'
                              : 'border-[#071C2C]/20 text-[#103E57] hover:border-[#071C2C]'
                          }`}
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{isFav ? t.common.savedFavorite : t.common.saveFavorite}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onAddToTrip(dest)}
                          aria-label={`Add ${dest.name} to trip`}
                          className="min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1 text-xs font-medium border border-[#071C2C]/20 text-[#103E57] hover:border-[#071C2C] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.common.addToTrip}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenDestination(dest)}
                        className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#071C2C] hover:text-[#103E57] cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div data-testid="explore-list" className="mt-10 space-y-5">
            {visible.map((dest) => {
              const isFav = favoriteIds.includes(dest.id);
              return (
                <article
                  key={dest.id}
                  className="grid grid-cols-1 md:grid-cols-12 border border-[#071C2C]/12 bg-white hover:border-[#103E57]/45 transition-colors items-stretch"
                >
                  <button
                    type="button"
                    onClick={() => onOpenDestination(dest)}
                    className="md:col-span-4 aspect-[16/10] md:aspect-auto overflow-hidden bg-[#103E57] cursor-pointer block"
                  >
                    <img
                      src={dest.image.src}
                      alt={dest.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="md:col-span-8 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium">
                        <span>{dest.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dest.country}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dest.coordinates}</span>
                      </div>
                      <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#071C2C]">
                        {dest.name}
                      </h2>
                      <p className="mt-2 text-sm text-[#071C2C]/80 leading-relaxed">
                        {dest.fullOverview}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#071C2C]/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#103E57]">
                        Best Window: {dest.bestVisitingPeriod}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(dest.id)}
                          className={`min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-medium border cursor-pointer ${
                            isFav
                              ? 'bg-[#071C2C] text-white border-[#071C2C]'
                              : 'border-[#071C2C]/20 text-[#103E57]'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isFav ? t.common.savedFavorite : t.common.saveFavorite}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToTrip(dest)}
                          className="min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1 text-xs font-medium border border-[#071C2C]/20 text-[#103E57] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.common.addToTrip}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenDestination(dest)}
                          className="min-h-[38px] px-4 py-1.5 bg-[#071C2C] text-white hover:bg-[#103E57] text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                        >
                          {t.common.viewDestination}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              data-testid="explore-load-more"
              onClick={() => setLimit((prev) => prev + PAGE_STEP)}
              className="min-h-[48px] px-8 py-3 border border-[#071C2C] text-[#071C2C] hover:bg-[#071C2C] hover:text-white transition-colors text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer"
            >
              {t.explore.loadMore} ({filtered.length - visible.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
