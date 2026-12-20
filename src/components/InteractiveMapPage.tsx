import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Layers, MapPin, Plus, RotateCcw, Search } from 'lucide-react';
import type { AppLanguage, Destination, ExpeditionCategory } from '../types/expedition';
import { EXPEDITION_CATEGORIES } from '../data/expeditionsData';
import { TRANSLATIONS } from '../i18n/translations';
import { filterAndSortDestinations } from '../utils/expeditionsLogic';
import { LeafletMapView } from './LeafletMapView';

interface InteractiveMapPageProps {
  destinations: Destination[];
  language: AppLanguage;
  onOpenDestination: (dest: Destination) => void;
  onAddToTrip: (dest: Destination) => void;
}

export function InteractiveMapPage({
  destinations,
  language,
  onOpenDestination,
  onAddToTrip,
}: InteractiveMapPageProps) {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<ExpeditionCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAttractions, setShowAttractions] = useState<boolean>(true);

  const visibleDestinations = useMemo(
    () =>
      filterAndSortDestinations(destinations, {
        category,
        searchQuery,
      }),
    [destinations, category, searchQuery]
  );

  const selectedDestination =
    visibleDestinations.find((d) => d.id === selectedId) ??
    destinations.find((d) => d.id === selectedId) ??
    null;

  return (
    <div
      data-testid="interactive-map-page"
      className="min-h-screen bg-white text-[#071C2C] pt-16 md:pt-20"
    >
      <div className="bg-[#071C2C] text-white py-10 px-5 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8C5A5] mb-2">
              {t.map.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white">
              {t.map.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#E8F0F2]/80">
              {t.map.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="min-h-[42px] px-4 py-2 border border-white/25 text-white hover:bg-white hover:text-[#071C2C] transition-colors inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.map.flyToAll}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-[#071C2C]/12 bg-white shadow-sm p-4 space-y-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#103E57]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.map.searchPlaceholder}
                  aria-label={t.map.searchPlaceholder}
                  className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm bg-[#F4F7FA] rounded-lg border border-[#071C2C]/15 text-[#071C2C] focus:outline-none focus:border-[#071C2C]"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {EXPEDITION_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-2.5 py-1.5 text-[11px] font-medium rounded-md cursor-pointer ${
                      category === cat
                        ? 'bg-[#071C2C] text-white'
                        : 'bg-[#F4F7FA] text-[#103E57] border border-[#071C2C]/12'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-2.5 pt-2 border-t border-[#071C2C]/10 text-xs font-medium text-[#071C2C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAttractions}
                  onChange={(e) => setShowAttractions(e.target.checked)}
                  className="w-4 h-4 accent-[#071C2C]"
                />
                <Layers className="w-3.5 h-3.5 text-[#103E57]" aria-hidden="true" />
                <span>{t.map.showAttractions}</span>
              </label>
            </div>

            <div className="rounded-xl border border-[#071C2C]/12 shadow-sm divide-y divide-[#071C2C]/10 max-h-[440px] overflow-y-auto bg-white">
              {visibleDestinations.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#103E57]">
                  <Compass className="w-6 h-6 mx-auto mb-2" aria-hidden="true" />
                  No destinations match this filter.
                </div>
              ) : (
                visibleDestinations.map((dest) => {
                  const active = dest.id === selectedId;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => setSelectedId(dest.id)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#071C2C] text-white'
                          : 'hover:bg-[#F4F7FA] text-[#071C2C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg">{dest.name}</span>
                        <span
                          className={`text-[11px] tabular-nums ${
                            active ? 'text-[#D8C5A5]' : 'text-[#103E57]'
                          }`}
                        >
                          {dest.country}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1 tabular-nums ${
                          active ? 'text-white/75' : 'text-[#103E57]/80'
                        }`}
                      >
                        {dest.coordinates} · {dest.nearbyAttractions.length} landmarks
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <LeafletMapView
              destinations={visibleDestinations}
              selectedDestinationId={selectedId}
              highlightedDestinationIds={visibleDestinations
                .filter((d) => d.region === 'Indonesia Archipelago')
                .map((d) => d.id)}
              showAttractions={showAttractions}
              heightClassName="h-[460px] lg:h-[560px]"
              center={[15.0, 45.0]}
              zoom={2}
              onSelectDestination={(dest) => setSelectedId(dest.id)}
              onOpenDestinationGuide={onOpenDestination}
              onAddToTrip={onAddToTrip}
            />

            {selectedDestination && (
              <div
                data-testid="map-selected-card"
                className="rounded-xl border border-[#071C2C]/12 bg-white shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={selectedDestination.image.src}
                    alt={selectedDestination.image.alt}
                    referrerPolicy="no-referrer"
                    className="w-24 h-20 rounded-lg object-cover bg-[#103E57] shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#103E57] font-medium">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {selectedDestination.province}, {selectedDestination.country}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{selectedDestination.coordinates}</span>
                    </div>
                    <h2 className="font-display text-2xl text-[#071C2C] mt-1">
                      {selectedDestination.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#071C2C]/75 mt-1">
                      {selectedDestination.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenDestination(selectedDestination)}
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-[#071C2C] text-white hover:bg-[#103E57] inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer"
                  >
                    <span>{t.map.openDetail}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToTrip(selectedDestination)}
                    className="min-h-[40px] px-4 py-2 rounded-lg border border-[#071C2C]/25 bg-white text-[#071C2C] hover:bg-[#E8F0F2] inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.common.addToTrip}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
