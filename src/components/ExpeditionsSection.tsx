import { useState } from 'react';
import { ArrowRight, Compass, Search, X } from 'lucide-react';
import type { Destination, ExpeditionCategory } from '../types/expedition';
import { EXPEDITION_CATEGORIES } from '../data/expeditionsData';
import { filterDestinations, getCategoryCounts } from '../utils/expeditionsLogic';

interface ExpeditionsSectionProps {
  destinations: Destination[];
  selectedCategory: ExpeditionCategory;
  searchQuery: string;
  onSelectCategory: (category: ExpeditionCategory) => void;
  onSearchChange: (value: string) => void;
  onExploreDestination: (destination: Destination) => void;
}

export function ExpeditionsSection({
  destinations,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onExploreDestination,
}: ExpeditionsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const visibleDestinations = filterDestinations(
    destinations,
    selectedCategory,
    searchQuery
  );
  const categoryCounts = getCategoryCounts(destinations);

  return (
    <section
      id="expeditions"
      aria-labelledby="expeditions-heading"
      className="bg-white text-[#071C2C] py-16 sm:py-20 md:py-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6 pb-8 border-b border-[#071C2C]/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#103E57] mb-3">
                Indonesian Archipelago Destinations
              </p>
              <h2
                id="expeditions-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#071C2C] leading-[1.15] text-balance"
              >
                Featured Expeditions
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#103E57]/85 leading-relaxed">
                Explore real coastal, marine, and highland destinations across Indonesia—search by region or activity, or filter by landscape.
              </p>
            </div>

            <div className="w-full lg:w-80">
              <label htmlFor="destination-search" className="sr-only">
                Search destinations, provinces, or activities
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#103E57]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="destination-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search island, province, or activity..."
                  className="w-full min-h-[44px] pl-10 pr-10 py-2.5 text-sm bg-[#E8F0F2]/55 border border-[#071C2C]/15 text-[#071C2C] placeholder:text-[#103E57]/55 focus:outline-none focus:border-[#071C2C] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear destination search"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#103E57] hover:text-[#071C2C] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter expeditions by category"
              className="flex flex-wrap items-center gap-1.5 bg-[#E8F0F2] p-1.5"
            >
              {EXPEDITION_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectCategory(category)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E57] ${
                      active
                        ? 'bg-[#071C2C] text-white'
                        : 'text-[#103E57] hover:text-[#071C2C] hover:bg-white/60'
                    }`}
                  >
                    {category}{' '}
                    <span className="tabular-nums opacity-75">
                      ({categoryCounts[category]})
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#103E57]/80 tabular-nums">
              Showing {visibleDestinations.length} of {destinations.length} destinations
            </p>
          </div>
        </div>

        {visibleDestinations.length === 0 ? (
          <div
            data-testid="expeditions-empty-state"
            className="mt-12 border border-[#071C2C]/15 bg-[#E8F0F2]/40 p-10 text-center space-y-4"
          >
            <Compass
              className="w-8 h-8 text-[#103E57] mx-auto"
              aria-hidden="true"
            />
            <h3 className="font-display text-2xl text-[#071C2C]">
              No matching destinations found
            </h3>
            <p className="text-sm text-[#103E57]/85 max-w-md mx-auto">
              No expeditions matched &ldquo;{searchQuery}&rdquo; in the {selectedCategory} category. Clear your filters to view all six archipelago destinations.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('All');
              }}
              className="min-h-[44px] bg-[#071C2C] text-white hover:bg-[#103E57] transition-colors px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="expeditions-grid"
            className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 sm:gap-y-12"
          >
            {visibleDestinations.map((destination) => {
              const hasFailed = failedImages[destination.id];
              return (
                <article
                  key={destination.id}
                  data-testid={`destination-card-${destination.id}`}
                  className="group flex flex-col bg-white border border-[#071C2C]/10 transition-colors duration-200 hover:border-[#103E57]/40"
                >
                  <button
                    type="button"
                    onClick={() => onExploreDestination(destination)}
                    aria-label={`View expedition details for ${destination.name}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#103E57] block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E57]"
                  >
                    {!hasFailed ? (
                      <img
                        src={destination.image.src}
                        alt={destination.image.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [destination.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#071C2C] to-[#103E57] text-[#E8F0F2] p-6">
                        <Compass className="w-8 h-8 text-[#D8C5A5]" aria-hidden="true" />
                        <span className="font-display text-lg">{destination.name}</span>
                      </div>
                    )}
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium tracking-wide">
                        <span>{destination.province}</span>
                        <span aria-hidden="true">·</span>
                        <span>{destination.category}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl text-[#071C2C] leading-snug">
                        {destination.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#071C2C]/75 leading-relaxed">
                        {destination.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#071C2C]/10 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#103E57]/85">
                        Best: {destination.bestVisitingPeriod}
                      </span>

                      <button
                        type="button"
                        onClick={() => onExploreDestination(destination)}
                        aria-label={`Explore ${destination.name}`}
                        className="inline-flex items-center gap-2 min-h-[44px] py-2 px-1 text-xs font-semibold tracking-[0.16em] uppercase text-[#071C2C] hover:text-[#103E57] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E57]"
                      >
                        <span>Explore</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
