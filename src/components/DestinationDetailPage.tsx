import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Compass,
  ExternalLink,
  Heart,
  MapPin,
  Plus,
  Share2,
} from 'lucide-react';
import type { AppLanguage, Destination } from '../types/expedition';
import { TRANSLATIONS } from '../i18n/translations';
import { getRelatedDestinations } from '../utils/expeditionsLogic';
import { LeafletMapView } from './LeafletMapView';
import { Lightbox } from './Lightbox';

interface DestinationDetailPageProps {
  destination: Destination;
  allDestinations: Destination[];
  favoriteIds: string[];
  language: AppLanguage;
  onBackToExplore: () => void;
  onToggleFavorite: (destinationId: string) => void;
  onAddToTrip: (destination: Destination) => void;
  onOpenDestination: (destination: Destination) => void;
  onInquire: (destinationId: string) => void;
}

export function DestinationDetailPage({
  destination,
  allDestinations,
  favoriteIds,
  language,
  onBackToExplore,
  onToggleFavorite,
  onAddToTrip,
  onOpenDestination,
  onInquire,
}: DestinationDetailPageProps) {
  const t = TRANSLATIONS[language];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [expandedDay, setExpandedDay] = useState<number>(1);
  const [shareCopied, setShareCopied] = useState(false);

  const isFav = favoriteIds.includes(destination.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLightboxIndex(null);
    setExpandedDay(destination.suggestedItinerary[0]?.day ?? 1);
    setShareCopied(false);
  }, [destination.id, destination.suggestedItinerary]);

  const related = getRelatedDestinations(allDestinations, destination.relatedIds);
  const sidePhotos = destination.gallery.slice(1, 3);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#destination/${destination.slug}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2400);
    } catch {
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2400);
    }
  };

  return (
    <div
      data-testid="destination-detail-page"
      className="min-h-screen bg-white text-[#071C2C] pt-16 md:pt-20 pb-20"
    >
      <article className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Clean Editorial Back Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#103E57] pb-4 border-b border-[#071C2C]/8">
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex items-center gap-1.5 font-semibold text-[#071C2C] hover:text-[#103E57] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.common.backToExplore}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{destination.region}</span>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#071C2C]">{destination.name}</span>
        </div>

        {/* Pathfinder Editorial Title Header + Right Share / Save Pill Buttons */}
        <header className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#071C2C] leading-[1.1] text-balance">
              {destination.name}: {destination.category}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#103E57]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#071C2C]">
                <MapPin className="w-3.5 h-3.5 text-[#103E57]" aria-hidden="true" />
                {destination.actualLocation}
              </span>
              <span className="tabular-nums">· {destination.coordinates}</span>
              <span>
                · {t.common.verifiedSourceLabel}: {destination.sourceVerification.sourceName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="min-h-[40px] px-4 py-2 rounded-lg border border-[#071C2C]/20 bg-white text-[#071C2C] hover:bg-[#F4F7FA] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors"
            >
              {shareCopied ? (
                <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
              ) : (
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {shareCopied
                  ? language === 'id'
                    ? 'Tautan Disalin'
                    : 'Link Copied'
                  : language === 'id'
                    ? 'Bagikan'
                    : 'Share'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(destination.id)}
              aria-pressed={isFav}
              className={`min-h-[40px] px-4 py-2 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold border cursor-pointer ${
                isFav
                  ? 'bg-[#D8C5A5] text-[#071C2C] border-[#D8C5A5]'
                  : 'bg-white text-[#071C2C] border-[#071C2C]/20 hover:bg-[#F4F7FA]'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isFav ? t.common.savedFavorite : t.common.saveFavorite}</span>
            </button>
          </div>
        </header>

        {/* Pathfinder Asymmetric 1 + 2 Rounded Photo Mosaic */}
        <section aria-label={t.detail.galleryHeading} className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className={`${
                sidePhotos.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'
              } relative h-[240px] sm:h-[340px] lg:h-[420px] w-full rounded-xl overflow-hidden bg-[#103E57] border border-[#071C2C]/10 cursor-pointer group`}
            >
              <img
                src={destination.gallery[0]?.src ?? destination.image.src}
                alt={destination.gallery[0]?.alt ?? destination.image.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>

            {sidePhotos.length > 0 && (
              <div
                className={`lg:col-span-4 grid gap-3.5 lg:h-[420px] ${
                  sidePhotos.length === 2
                    ? 'grid-cols-2 lg:grid-cols-1 lg:grid-rows-2'
                    : 'grid-cols-1'
                }`}
              >
                {sidePhotos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxIndex(idx + 1)}
                    className="relative h-[170px] sm:h-[210px] lg:h-full w-full rounded-xl overflow-hidden bg-[#103E57] border border-[#071C2C]/10 cursor-pointer group"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#103E57]">
            <span>{destination.image.caption}</span>
            <a
              href={destination.image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline hover:text-[#071C2C]"
            >
              <span>
                {destination.image.photographer} ({destination.image.license})
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Pathfinder Split: Left Summary & Spec Card + Right Editorial DESCRIPTION */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Floating Summary Card */}
          <div className="lg:col-span-5 rounded-xl border border-[#071C2C]/12 bg-white shadow-sm p-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl text-[#071C2C] leading-snug">
                {destination.name} · {destination.province}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#071C2C]/75 leading-relaxed">
                {destination.shortDescription}
              </p>
            </div>

            {/* 3 Spec Boxes Matching Pathfinder Reference */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[#071C2C]/12 p-2.5 bg-[#F8FAFC]">
                <p className="text-[10px] uppercase tracking-wider text-[#64748B]">
                  {language === 'id' ? 'Gerbang' : 'Gateway'}
                </p>
                <p className="text-xs font-semibold text-[#071C2C] mt-0.5 truncate">
                  {destination.travelInfo.accessHub.split('(')[0].split(',')[0]}
                </p>
              </div>
              <div className="rounded-lg border border-[#071C2C]/12 p-2.5 bg-[#F8FAFC]">
                <p className="text-[10px] uppercase tracking-wider text-[#64748B]">
                  {language === 'id' ? 'Musim' : 'Season'}
                </p>
                <p className="text-xs font-semibold text-[#071C2C] mt-0.5 truncate">
                  {destination.bestVisitingPeriod}
                </p>
              </div>
              <div className="rounded-lg border border-[#071C2C]/12 p-2.5 bg-[#F8FAFC]">
                <p className="text-[10px] uppercase tracking-wider text-[#64748B]">
                  {language === 'id' ? 'Situs' : 'Landmarks'}
                </p>
                <p className="text-xs font-semibold text-[#071C2C] mt-0.5 tabular-nums">
                  {destination.nearbyAttractions.length}{' '}
                  {language === 'id' ? 'Lokasi' : 'Sites'}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#071C2C]/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                  {language === 'id' ? 'Kerangka Rencana' : 'Route Planning'}
                </p>
                <p className="text-sm font-semibold text-[#071C2C]">
                  {language === 'id' ? 'Kalkulator Biaya Mandiri' : 'Custom Cost Estimator'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onAddToTrip(destination)}
                className="min-h-[42px] px-5 py-2 rounded-full bg-[#071C2C] hover:bg-[#103E57] text-white text-xs font-semibold cursor-pointer transition-colors inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.common.addToTrip}</span>
              </button>
            </div>
          </div>

          {/* Right Editorial DESCRIPTION Block */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B]">
              {language === 'id' ? 'DESKRIPSI DESTINASI' : 'DESCRIPTION'}
            </p>
            <p className="text-base text-[#071C2C]/85 leading-relaxed">
              {destination.fullOverview}
            </p>
            <p className="text-sm text-[#103E57] leading-relaxed bg-[#F4F7FA] rounded-xl p-4 border border-[#071C2C]/8">
              <strong className="font-semibold text-[#071C2C]">
                {language === 'id' ? 'Catatan Musim: ' : 'Seasonality: '}
              </strong>
              {destination.seasonNotes}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onInquire(destination.id)}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-[#071C2C] underline hover:text-[#103E57] cursor-pointer"
              >
                {language === 'id' ? 'Kirim Pertanyaan Rute →' : 'Send Route Inquiry →'}
              </button>
              <span className="text-xs text-[#64748B] tabular-nums">
                {t.common.lastVerifiedLabel}: {destination.sourceVerification.lastVerified}
              </span>
            </div>
          </div>
        </section>

        {/* Pathfinder Split: Travel Plans Interactive Numbered Itinerary + Embedded Positron Map */}
        <section className="mt-14 pt-10 border-t border-[#071C2C]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B]">
                {language === 'id' ? 'RENCANA PERJALANAN' : 'TRAVEL PLANS'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C] mt-1">
                {language === 'id' ? 'Rencana Perjalanan Anda' : 'Your Travel Itinerary'}
              </h2>
              <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                {t.detail.itineraryDisclaimer}
              </p>
            </div>

            <div className="divide-y divide-[#071C2C]/10 border-y border-[#071C2C]/10">
              {destination.suggestedItinerary.map((dayPlan) => {
                const isOpen = expandedDay === dayPlan.day;
                return (
                  <div key={dayPlan.day} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setExpandedDay(isOpen ? -1 : dayPlan.day)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-medium text-[#071C2C] group-hover:text-[#103E57] tabular-nums">
                        {dayPlan.day}. {dayPlan.title}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 text-[#103E57] shrink-0 transition-transform ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <ul className="mt-3 pl-5 space-y-1.5 text-sm text-[#071C2C]/80 list-disc">
                        {dayPlan.activities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B]">
                {t.detail.mapHeading}
              </p>
              <span className="text-xs text-[#103E57] tabular-nums">
                {destination.coordinates}
              </span>
            </div>
            <LeafletMapView
              destinations={[destination]}
              selectedDestinationId={destination.id}
              highlightedDestinationIds={[destination.id]}
              showAttractions={true}
              heightClassName="h-[340px]"
              center={destination.numericCoords}
              zoom={9}
            />
          </div>
        </section>

        {/* Pathfinder Section: Travel Highlights & Attractions */}
        <section className="mt-14 pt-10 border-t border-[#071C2C]/10 space-y-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B]">
              {language === 'id' ? 'SOROTAN PERJALANAN' : 'TRAVEL HIGHLIGHTS'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C] mt-1">
              {language === 'id'
                ? `Pengalaman Autentik di ${destination.name}`
                : `Unforgettable Experiences in ${destination.name}`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-3">
              {destination.nearbyAttractions.map((attr) => (
                <div
                  key={attr.id}
                  className="rounded-xl border border-[#071C2C]/10 p-4 bg-[#F8FAFC]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#103E57]">
                    {attr.kind}
                  </p>
                  <h3 className="font-display text-lg text-[#071C2C] mt-0.5">
                    {attr.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#071C2C]/75 mt-1 leading-relaxed">
                    {attr.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#071C2C]/10 p-6 bg-white space-y-4">
              <h3 className="font-display text-xl text-[#071C2C]">
                {t.detail.attractionsHeading}
              </h3>
              <ul className="space-y-2.5">
                {destination.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-3 text-sm text-[#071C2C]/85"
                  >
                    <Compass
                      className="w-4 h-4 text-[#103E57] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Access, Permits & Conservation Information ("What's Covered / Field Context") */}
        <section className="mt-14 pt-10 border-t border-[#071C2C]/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B]">
              {language === 'id' ? 'LOGISTIK & AKSES' : 'FIELD LOGISTICS'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C]">
              {t.detail.travelInfoHeading}
            </h2>

            <dl className="divide-y divide-[#071C2C]/10 border-y border-[#071C2C]/10 text-sm">
              {[
                { label: t.detail.accessHub, value: destination.travelInfo.accessHub },
                { label: t.detail.localTransit, value: destination.travelInfo.localTransit },
                {
                  label: t.detail.conservationStatus,
                  value: destination.travelInfo.conservationStatus,
                },
                { label: t.detail.terrainNotes, value: destination.travelInfo.terrainNotes },
                {
                  label: t.detail.entryFeeNote,
                  value: destination.travelInfo.entryFeeNote || t.common.informationUnavailable,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2"
                >
                  <dt className="font-semibold text-[#071C2C]">{row.label}</dt>
                  <dd className="sm:col-span-2 text-[#071C2C]/80">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-[#071C2C]/12 bg-[#F8FAFC] p-6 space-y-4 self-start">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#103E57]">
              {t.detail.referencesHeading}
            </p>
            <ul className="space-y-2.5 text-sm">
              {destination.referenceLinks.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#103E57] hover:text-[#071C2C] underline"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#071C2C]/10 flex items-center gap-2 text-xs text-[#64748B]">
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {destination.bestVisitingPeriod} · {destination.sourceVerification.sourceName}
              </span>
            </div>
          </div>
        </section>

        {/* Closing Editorial Callout Card (Pathfinder Dark Atmospheric Banner) */}
        <section className="mt-14 relative rounded-2xl overflow-hidden bg-[#071C2C] text-white min-h-[220px] flex items-center p-8 sm:p-12">
          <img
            src={destination.image.src}
            alt={destination.image.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071C2C]/90 via-[#071C2C]/70 to-[#071C2C]/55"
          />
          <div className="relative z-10 max-w-2xl space-y-4">
            <h2 className="font-display text-2xl sm:text-4xl text-white">
              {language === 'id'
                ? `Susun Rute ${destination.name} Anda Sendiri`
                : `Uncover ${destination.name} with Your Custom Itinerary`}
            </h2>
            <p className="text-xs sm:text-sm text-[#E8F0F2]/85 leading-relaxed">
              {language === 'id'
                ? 'Simpan destinasi ini ke perencana perjalanan untuk mengatur jadwal harian dan catatan anggaran pribadi.'
                : 'Add this verified destination to your Arunika planner to organize daily waypoints and track personal travel expenses.'}
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onAddToTrip(destination)}
                className="min-h-[42px] px-6 py-2.5 rounded-full bg-white text-[#071C2C] hover:bg-[#D8C5A5] text-xs font-semibold cursor-pointer transition-colors"
              >
                {t.common.addToTrip}
              </button>
              <button
                type="button"
                onClick={() => onInquire(destination.id)}
                className="min-h-[42px] px-6 py-2.5 rounded-full border border-white/40 text-white hover:bg-white/15 text-xs font-semibold cursor-pointer transition-colors"
              >
                {language === 'id' ? 'Hubungi Concierge' : 'Route Inquiry'}
              </button>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#071C2C]/10">
            <h2 className="font-display text-2xl sm:text-3xl text-[#071C2C] mb-6">
              {t.detail.relatedHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#071C2C]/12 p-4 flex items-center justify-between gap-4 hover:border-[#103E57]/45"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      referrerPolicy="no-referrer"
                      className="w-24 h-20 rounded-lg object-cover bg-[#103E57] shrink-0"
                    />
                    <div>
                      <p className="text-xs text-[#103E57]">
                        {item.province} · {item.country}
                      </p>
                      <h3 className="font-display text-xl text-[#071C2C]">{item.name}</h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenDestination(item)}
                    className="min-h-[40px] px-4 py-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#071C2C] hover:text-[#103E57] cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      {lightboxIndex !== null && (
        <Lightbox
          images={destination.gallery}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </div>
  );
}
